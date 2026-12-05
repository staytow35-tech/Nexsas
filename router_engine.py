"""
Intelligent Routing Engine for NexusGate AI API Gateway.

Handles:
  - Token estimation & Smart Context Window Routing
  - Safe Context Trimming (preserving system prompts and atomic tool_call/tool_result groups)
  - Multi-Key Pool Round-Robin Rotation & HTTP 429 Cooldowns
  - Multi-Protocol Upstream Execution (OpenAI-Compatible, Gemini Native, Anthropic Native)
  - Seamless Auto-Fallback across keys & priority-ordered models without dropping streams
  - Upstream /models discovery & connection diagnostics
"""

from __future__ import annotations

import asyncio
import copy
import ipaddress
import json
import math
import os
import time
import uuid
from datetime import datetime, timedelta, timezone
from typing import Any, AsyncIterator
from urllib.parse import urlparse

import httpx
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from anthropic_adapter import (
    anthropic_to_openai_response,
    openai_to_anthropic_request,
)
from models import AliasRoute, ModelAlias, Provider, ProviderKey
from schema_sanitizer import sanitize_openai_tools

DEFAULT_COOLDOWN_SECONDS = int(os.getenv("KEY_COOLDOWN_SECONDS", "60"))
REQUEST_TIMEOUT_SECONDS = float(os.getenv("UPSTREAM_TIMEOUT_SECONDS", "120"))

# Per-provider round-robin cursor state protected by an asyncio lock
_RR_LOCK = asyncio.Lock()
_RR_CURSORS: dict[int, int] = {}

# Shared persistent HTTPX client pool for connection reuse
_HTTP_CLIENT: httpx.AsyncClient | None = None


def get_http_client() -> httpx.AsyncClient:
    global _HTTP_CLIENT
    if _HTTP_CLIENT is None or _HTTP_CLIENT.is_closed:
        _HTTP_CLIENT = httpx.AsyncClient(
            timeout=httpx.Timeout(
                connect=15.0,
                read=REQUEST_TIMEOUT_SECONDS,
                write=30.0,
                pool=10.0,
            ),
            limits=httpx.Limits(max_connections=200, max_keepalive_connections=40),
            follow_redirects=False,
        )
    return _HTTP_CLIENT


async def close_http_client() -> None:
    global _HTTP_CLIENT
    if _HTTP_CLIENT is not None and not _HTTP_CLIENT.is_closed:
        await _HTTP_CLIENT.aclose()
        _HTTP_CLIENT = None


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _ensure_aware(dt: datetime | None) -> datetime | None:
    if dt is None:
        return None
    if dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


# ---------------------------------------------------------------------------
# SSRF Protection for User-Configured Upstream URLs
# ---------------------------------------------------------------------------

BLOCKED_HOSTS = {
    "metadata.google.internal",
    "metadata",
    "169.254.169.254",
    "100.100.100.200",
}


def validate_upstream_base_url(base_url: str) -> str:
    """Validate provider base URLs, permitting localhost/Ollama while blocking cloud metadata IPs."""
    parsed = urlparse(base_url.strip())
    if parsed.scheme not in {"http", "https"} or not parsed.netloc:
        raise ValueError("Invalid provider URL: must use http:// or https://")

    hostname = (parsed.hostname or "").lower()
    if hostname in BLOCKED_HOSTS:
        raise ValueError(f"Blocked metadata host: {hostname}")

    try:
        ip = ipaddress.ip_address(hostname)
        if ip.is_link_local:
            raise ValueError("Link-local IP addresses are not allowed")
    except ValueError as exc:
        if "Link-local" in str(exc):
            raise
        # Hostname is a DNS name rather than an IP literal -> allowed

    return base_url.strip().rstrip("/")


# ---------------------------------------------------------------------------
# Token Estimation & Safe Context Trimming
# ---------------------------------------------------------------------------


def _estimate_text_tokens(text: str) -> int:
    if not text:
        return 0
    # ~3.6 chars per token gives a conservative safety margin for JSON/code + prose
    return max(1, math.ceil(len(text) / 3.6))


def estimate_message_tokens(msg: dict[str, Any]) -> int:
    total = 6  # role & framing overhead
    content = msg.get("content")
    if isinstance(content, str):
        total += _estimate_text_tokens(content)
    elif isinstance(content, list):
        for part in content:
            if isinstance(part, dict):
                if part.get("type") == "text":
                    total += _estimate_text_tokens(str(part.get("text", "")))
                elif part.get("type") == "image_url":
                    total += 512  # conservative image token estimate
                else:
                    total += _estimate_text_tokens(json.dumps(part, ensure_ascii=False))
    for tc in msg.get("tool_calls") or []:
        total += _estimate_text_tokens(json.dumps(tc, ensure_ascii=False))
    return total


def estimate_request_tokens(payload: dict[str, Any]) -> int:
    total = 16
    for msg in payload.get("messages") or []:
        if isinstance(msg, dict):
            total += estimate_message_tokens(msg)
    tools = payload.get("tools")
    if isinstance(tools, list) and tools:
        total += _estimate_text_tokens(json.dumps(tools, ensure_ascii=False))
    return total


def _group_atomic_turns(messages: list[dict[str, Any]]) -> tuple[list[dict[str, Any]], list[list[dict[str, Any]]]]:
    """
    Separate leading system messages from conversation messages, grouping
    assistant tool_calls with all immediately following role='tool' messages
    into atomic turns so trimming never orphans tool results.
    """
    system_msgs: list[dict[str, Any]] = []
    idx = 0
    while idx < len(messages) and messages[idx].get("role") == "system":
        system_msgs.append(messages[idx])
        idx += 1

    groups: list[list[dict[str, Any]]] = []
    while idx < len(messages):
        msg = messages[idx]
        if msg.get("role") == "assistant" and msg.get("tool_calls"):
            group = [msg]
            idx += 1
            while idx < len(messages) and messages[idx].get("role") == "tool":
                group.append(messages[idx])
                idx += 1
            groups.append(group)
        elif msg.get("role") == "tool":
            # Orphaned tool message from client; attach to previous group if any
            if groups:
                groups[-1].append(msg)
            else:
                groups.append([msg])
            idx += 1
        else:
            groups.append([msg])
            idx += 1

    return system_msgs, groups


def trim_messages_safely(
    messages: list[dict[str, Any]],
    tools: list[dict[str, Any]] | None,
    target_tokens: int,
) -> tuple[list[dict[str, Any]], int, bool]:
    """
    Safely trim older middle conversation turns while strictly keeping system
    prompts, the newest turns, and intact tool_call/tool_result pairs.
    Returns (trimmed_messages, new_estimated_tokens, was_trimmed).
    """
    current_est = estimate_request_tokens({"messages": messages, "tools": tools})
    if current_est <= target_tokens:
        return messages, current_est, False

    system_msgs, groups = _group_atomic_turns(messages)
    if len(groups) <= 1:
        return messages, current_est, False

    # Preserve the very first user turn if possible (anchor) and trim oldest middle turns
    kept_groups = list(groups)
    was_trimmed = False
    while len(kept_groups) > 1:
        candidate = system_msgs + [m for grp in kept_groups for m in grp]
        est = estimate_request_tokens({"messages": candidate, "tools": tools})
        if est <= target_tokens:
            return candidate, est, was_trimmed
        # Drop the oldest non-anchor turn if >2 groups, else drop index 0
        drop_idx = 1 if len(kept_groups) > 2 and kept_groups[0][0].get("role") == "user" else 0
        kept_groups.pop(drop_idx)
        was_trimmed = True

    final_msgs = system_msgs + [m for grp in kept_groups for m in grp]
    return final_msgs, estimate_request_tokens({"messages": final_msgs, "tools": tools}), was_trimmed


# ---------------------------------------------------------------------------
# Key Pool Rotation & Cooldown Management
# ---------------------------------------------------------------------------


async def select_available_keys_ordered(
    provider: Provider, exclude_key_ids: set[int]
) -> list[ProviderKey]:
    """Return enabled, non-cooled-down keys rotated via round-robin."""
    now = utcnow()
    eligible = []
    for k in provider.keys:
        if not k.enabled or k.id in exclude_key_ids:
            continue
        cd = _ensure_aware(k.cooldown_until)
        if cd is not None and cd > now:
            continue
        eligible.append(k)

    if not eligible:
        return []

    async with _RR_LOCK:
        cursor = _RR_CURSORS.get(provider.id, 0) % len(eligible)
        _RR_CURSORS[provider.id] = (cursor + 1) % len(eligible)

    return eligible[cursor:] + eligible[:cursor]


async def mark_key_cooldown(
    db: AsyncSession, key_id: int, retry_after_header: str | None = None
) -> None:
    seconds = DEFAULT_COOLDOWN_SECONDS
    if retry_after_header:
        try:
            seconds = max(5, min(600, int(float(retry_after_header))))
        except ValueError:
            pass

    result = await db.execute(select(ProviderKey).where(ProviderKey.id == key_id))
    key_obj = result.scalar_one_or_none()
    if key_obj:
        key_obj.cooldown_until = utcnow() + timedelta(seconds=seconds)
        key_obj.total_errors += 1
        await db.commit()


async def record_key_result(
    db: AsyncSession, key_id: int, *, success: bool
) -> None:
    result = await db.execute(select(ProviderKey).where(ProviderKey.id == key_id))
    key_obj = result.scalar_one_or_none()
    if key_obj:
        key_obj.total_requests += 1
        key_obj.last_used_at = utcnow()
        if not success:
            key_obj.total_errors += 1
        await db.commit()


# ---------------------------------------------------------------------------
# Gemini Native Translation Helpers
# ---------------------------------------------------------------------------


def _build_gemini_endpoint(base_url: str, upstream_model: str, stream: bool) -> str:
    clean = base_url.rstrip("/")
    if clean.endswith("/openai"):
        clean = clean[: -len("/openai")]
    if not (clean.endswith("/v1beta") or clean.endswith("/v1")):
        clean = f"{clean}/v1beta"
    action = "streamGenerateContent?alt=sse" if stream else "generateContent"
    model_name = upstream_model.removeprefix("models/")
    return f"{clean}/models/{model_name}:{action}"


def _openai_to_gemini_payload(
    openai_payload: dict[str, Any], sanitize_tools: bool = True
) -> dict[str, Any]:
    system_texts: list[str] = []
    contents: list[dict[str, Any]] = []
    call_id_to_name: dict[str, str] = {}

    for msg in openai_payload.get("messages") or []:
        role = msg.get("role")
        content = msg.get("content")

        if role == "system":
            if isinstance(content, str) and content:
                system_texts.append(content)
            elif isinstance(content, list):
                for part in content:
                    if isinstance(part, dict) and part.get("type") == "text":
                        system_texts.append(str(part.get("text", "")))
            continue

        if role == "assistant":
            parts: list[dict[str, Any]] = []
            if isinstance(content, str) and content:
                parts.append({"text": content})
            for tc in msg.get("tool_calls") or []:
                fn = tc.get("function") or {}
                fn_name = fn.get("name") or "tool"
                if tc.get("id"):
                    call_id_to_name[tc["id"]] = fn_name
                raw_args = fn.get("arguments") or "{}"
                try:
                    parsed_args = json.loads(raw_args) if isinstance(raw_args, str) else raw_args
                    if not isinstance(parsed_args, dict):
                        parsed_args = {"value": parsed_args}
                except json.JSONDecodeError:
                    parsed_args = {}
                fc_part: dict[str, Any] = {
                    "functionCall": {"name": fn_name, "args": parsed_args}
                }
                if tc.get("thought_signature"):
                    fc_part["thoughtSignature"] = tc["thought_signature"]
                parts.append(fc_part)

            if parts:
                contents.append({"role": "model", "parts": parts})

        elif role == "tool":
            tc_id = msg.get("tool_call_id") or ""
            fn_name = call_id_to_name.get(tc_id) or msg.get("name") or "tool"
            raw_res = content if isinstance(content, str) else json.dumps(content, ensure_ascii=False)
            try:
                parsed_res = json.loads(raw_res)
                if not isinstance(parsed_res, dict):
                    parsed_res = {"result": parsed_res}
            except (json.JSONDecodeError, TypeError):
                parsed_res = {"result": str(raw_res or "")}

            fr_part = {
                "functionResponse": {
                    "name": fn_name,
                    "response": parsed_res,
                }
            }
            if contents and contents[-1]["role"] == "user" and any(
                "functionResponse" in p for p in contents[-1]["parts"]
            ):
                contents[-1]["parts"].append(fr_part)
            else:
                contents.append({"role": "user", "parts": [fr_part]})

        else:
            # user
            parts = []
            if isinstance(content, str):
                parts.append({"text": content})
            elif isinstance(content, list):
                for part in content:
                    if not isinstance(part, dict):
                        continue
                    if part.get("type") == "text":
                        parts.append({"text": str(part.get("text", ""))})
                    elif part.get("type") == "image_url":
                        url = (part.get("image_url") or {}).get("url", "")
                        if url.startswith("data:") and ";base64," in url:
                            header, b64 = url.split(";base64,", 1)
                            mime = header.replace("data:", "")
                            parts.append(
                                {"inlineData": {"mimeType": mime, "data": b64}}
                            )
            if parts:
                contents.append({"role": "user", "parts": parts})

    gemini_body: dict[str, Any] = {"contents": contents}
    if system_texts:
        gemini_body["systemInstruction"] = {
            "parts": [{"text": "\n\n".join(system_texts)}]
        }

    gen_cfg: dict[str, Any] = {}
    if openai_payload.get("temperature") is not None:
        gen_cfg["temperature"] = openai_payload["temperature"]
    if openai_payload.get("top_p") is not None:
        gen_cfg["topP"] = openai_payload["top_p"]
    if openai_payload.get("max_tokens") is not None:
        gen_cfg["maxOutputTokens"] = openai_payload["max_tokens"]
    if openai_payload.get("stop"):
        stop = openai_payload["stop"]
        gen_cfg["stopSequences"] = stop if isinstance(stop, list) else [stop]
    if gen_cfg:
        gemini_body["generationConfig"] = gen_cfg

    raw_tools = openai_payload.get("tools")
    if isinstance(raw_tools, list) and raw_tools:
        prepared_tools = (
            sanitize_openai_tools(raw_tools, gemini_native=True)
            if sanitize_tools
            else raw_tools
        )
        declarations: list[dict[str, Any]] = []
        for tool in prepared_tools or []:
            fn = tool.get("function") or {}
            decl: dict[str, Any] = {"name": fn.get("name", "")}
            if fn.get("description"):
                decl["description"] = fn["description"]
            if fn.get("parameters"):
                decl["parameters"] = fn["parameters"]
            declarations.append(decl)
        if declarations:
            gemini_body["tools"] = [{"functionDeclarations": declarations}]

    tc = openai_payload.get("tool_choice")
    if tc == "none":
        gemini_body["toolConfig"] = {"functionCallingConfig": {"mode": "NONE"}}
    elif tc == "required":
        gemini_body["toolConfig"] = {"functionCallingConfig": {"mode": "ANY"}}
    elif isinstance(tc, dict) and tc.get("type") == "function":
        fn_name = (tc.get("function") or {}).get("name")
        if fn_name:
            gemini_body["toolConfig"] = {
                "functionCallingConfig": {
                    "mode": "ANY",
                    "allowedFunctionNames": [fn_name],
                }
            }

    return gemini_body


def _gemini_response_to_openai(
    gem_resp: dict[str, Any], model_name: str
) -> dict[str, Any]:
    candidates = gem_resp.get("candidates") or [{}]
    cand = candidates[0] if candidates else {}
    parts = (cand.get("content") or {}).get("parts") or []

    text_chunks: list[str] = []
    tool_calls: list[dict[str, Any]] = []
    for part in parts:
        if "text" in part and not part.get("thought"):
            text_chunks.append(part["text"])
        if "functionCall" in part:
            fc = part["functionCall"]
            tc_entry: dict[str, Any] = {
                "id": f"call_{uuid.uuid4().hex[:16]}",
                "type": "function",
                "function": {
                    "name": fc.get("name", ""),
                    "arguments": json.dumps(fc.get("args") or {}, ensure_ascii=False),
                },
            }
            if part.get("thoughtSignature"):
                tc_entry["thought_signature"] = part["thoughtSignature"]
            tool_calls.append(tc_entry)

    gem_finish = cand.get("finishReason", "STOP")
    finish_map = {
        "STOP": "tool_calls" if tool_calls else "stop",
        "MAX_TOKENS": "length",
        "SAFETY": "content_filter",
        "RECITATION": "content_filter",
    }
    usage_meta = gem_resp.get("usageMetadata") or {}
    in_tok = int(usage_meta.get("promptTokenCount", 0) or 0)
    out_tok = int(usage_meta.get("candidatesTokenCount", 0) or 0)

    msg: dict[str, Any] = {
        "role": "assistant",
        "content": "".join(text_chunks) if text_chunks else None,
    }
    if tool_calls:
        msg["tool_calls"] = tool_calls
    if msg["content"] is None and not tool_calls:
        msg["content"] = ""

    return {
        "id": f"chatcmpl-{uuid.uuid4().hex[:20]}",
        "object": "chat.completion",
        "created": int(time.time()),
        "model": model_name,
        "choices": [
            {
                "index": 0,
                "message": msg,
                "finish_reason": finish_map.get(gem_finish, "stop"),
            }
        ],
        "usage": {
            "prompt_tokens": in_tok,
            "completion_tokens": out_tok,
            "total_tokens": int(usage_meta.get("totalTokenCount") or (in_tok + out_tok)),
        },
    }


# ---------------------------------------------------------------------------
# Upstream Invocation Builders & SSE Parsers
# ---------------------------------------------------------------------------


def _prepare_upstream_request(
    provider: Provider,
    api_key: str,
    upstream_model: str,
    openai_payload: dict[str, Any],
    stream: bool,
) -> tuple[str, dict[str, str], dict[str, Any]]:
    base_url = validate_upstream_base_url(provider.base_url)
    extra_headers: dict[str, str] = {}
    try:
        parsed_headers = json.loads(provider.default_headers_json or "{}")
        if isinstance(parsed_headers, dict):
            extra_headers = {str(k): str(v) for k, v in parsed_headers.items()}
    except json.JSONDecodeError:
        pass

    payload = copy.deepcopy(openai_payload)
    payload["model"] = upstream_model
    payload["stream"] = stream

    # Apply JSON schema sanitization if enabled on provider or Gemini protocol
    if payload.get("tools") and (provider.sanitize_tool_schema or provider.protocol == "gemini"):
        payload["tools"] = sanitize_openai_tools(
            payload["tools"], gemini_native=(provider.protocol == "gemini")
        )

    if provider.protocol == "gemini":
        url = _build_gemini_endpoint(base_url, upstream_model, stream=stream)
        headers = {
            "Content-Type": "application/json",
            "x-goog-api-key": api_key,
            **extra_headers,
        }
        body = _openai_to_gemini_payload(
            payload, sanitize_tools=provider.sanitize_tool_schema
        )
        return url, headers, body

    if provider.protocol == "anthropic":
        clean = base_url.rstrip("/")
        url = f"{clean}/messages" if clean.endswith("/v1") else f"{clean}/v1/messages"
        headers = {
            "Content-Type": "application/json",
            "x-api-key": api_key,
            "anthropic-version": "2023-06-01",
            **extra_headers,
        }
        body = openai_to_anthropic_request(payload)
        return url, headers, body

    # Default: OpenAI-compatible protocol
    url = f"{base_url.rstrip('/')}/chat/completions"
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {api_key}",
        **extra_headers,
    }
    if stream:
        payload.setdefault("stream_options", {"include_usage": True})
    return url, headers, payload


async def _parse_openai_sse(response: httpx.Response) -> AsyncIterator[dict[str, Any]]:
    async for line in response.aiter_lines():
        if not line or not line.startswith("data:"):
            continue
        raw = line[5:].strip()
        if raw == "[DONE]":
            break
        try:
            yield json.loads(raw)
        except json.JSONDecodeError:
            continue


async def _parse_gemini_sse(
    response: httpx.Response, model_name: str
) -> AsyncIterator[dict[str, Any]]:
    chunk_id = f"chatcmpl-{uuid.uuid4().hex[:20]}"
    created = int(time.time())
    tool_index = 0
    async for line in response.aiter_lines():
        if not line or not line.startswith("data:"):
            continue
        raw = line[5:].strip()
        if not raw or raw == "[DONE]":
            continue
        try:
            gem = json.loads(raw)
        except json.JSONDecodeError:
            continue

        candidates = gem.get("candidates") or []
        usage_meta = gem.get("usageMetadata") or {}
        usage_obj = None
        if usage_meta:
            in_tok = int(usage_meta.get("promptTokenCount", 0) or 0)
            out_tok = int(usage_meta.get("candidatesTokenCount", 0) or 0)
            usage_obj = {
                "prompt_tokens": in_tok,
                "completion_tokens": out_tok,
                "total_tokens": int(usage_meta.get("totalTokenCount") or (in_tok + out_tok)),
            }

        if not candidates:
            if usage_obj:
                yield {
                    "id": chunk_id,
                    "object": "chat.completion.chunk",
                    "created": created,
                    "model": model_name,
                    "choices": [],
                    "usage": usage_obj,
                }
            continue

        cand = candidates[0]
        parts = (cand.get("content") or {}).get("parts") or []
        delta: dict[str, Any] = {}
        text_buf: list[str] = []
        tc_deltas: list[dict[str, Any]] = []

        for part in parts:
            if "text" in part and not part.get("thought"):
                text_buf.append(part["text"])
            if "functionCall" in part:
                fc = part["functionCall"]
                tc_deltas.append(
                    {
                        "index": tool_index,
                        "id": f"call_{uuid.uuid4().hex[:16]}",
                        "type": "function",
                        "function": {
                            "name": fc.get("name", ""),
                            "arguments": json.dumps(fc.get("args") or {}, ensure_ascii=False),
                        },
                    }
                )
                tool_index += 1

        if text_buf:
            delta["content"] = "".join(text_buf)
        if tc_deltas:
            delta["tool_calls"] = tc_deltas

        finish_reason = None
        gem_finish = cand.get("finishReason")
        if gem_finish:
            if tool_index > 0 and gem_finish == "STOP":
                finish_reason = "tool_calls"
            elif gem_finish == "MAX_TOKENS":
                finish_reason = "length"
            elif gem_finish in {"SAFETY", "RECITATION"}:
                finish_reason = "content_filter"
            else:
                finish_reason = "stop"

        chunk: dict[str, Any] = {
            "id": chunk_id,
            "object": "chat.completion.chunk",
            "created": created,
            "model": model_name,
            "choices": [
                {
                    "index": 0,
                    "delta": delta,
                    "finish_reason": finish_reason,
                }
            ],
        }
        if usage_obj:
            chunk["usage"] = usage_obj
        yield chunk


async def _parse_anthropic_sse_to_openai(
    response: httpx.Response, model_name: str
) -> AsyncIterator[dict[str, Any]]:
    chunk_id = f"chatcmpl-{uuid.uuid4().hex[:20]}"
    created = int(time.time())
    current_event = ""
    block_to_tool_idx: dict[int, int] = {}
    next_tool_idx = 0
    input_tokens = 0

    async for line in response.aiter_lines():
        if line.startswith("event:"):
            current_event = line[6:].strip()
            continue
        if not line.startswith("data:"):
            continue
        raw = line[5:].strip()
        if not raw:
            continue
        try:
            evt = json.loads(raw)
        except json.JSONDecodeError:
            continue

        etype = evt.get("type") or current_event
        if etype == "message_start":
            usage = (evt.get("message") or {}).get("usage") or {}
            input_tokens = int(usage.get("input_tokens", 0) or 0)
        elif etype == "content_block_start":
            cb = evt.get("content_block") or {}
            idx = int(evt.get("index", 0))
            if cb.get("type") == "tool_use":
                t_idx = next_tool_idx
                next_tool_idx += 1
                block_to_tool_idx[idx] = t_idx
                yield {
                    "id": chunk_id,
                    "object": "chat.completion.chunk",
                    "created": created,
                    "model": model_name,
                    "choices": [
                        {
                            "index": 0,
                            "delta": {
                                "tool_calls": [
                                    {
                                        "index": t_idx,
                                        "id": cb.get("id") or f"call_{uuid.uuid4().hex[:16]}",
                                        "type": "function",
                                        "function": {
                                            "name": cb.get("name", ""),
                                            "arguments": "",
                                        },
                                    }
                                ]
                            },
                            "finish_reason": None,
                        }
                    ],
                }
        elif etype == "content_block_delta":
            idx = int(evt.get("index", 0))
            delta = evt.get("delta") or {}
            if delta.get("type") == "text_delta":
                yield {
                    "id": chunk_id,
                    "object": "chat.completion.chunk",
                    "created": created,
                    "model": model_name,
                    "choices": [
                        {
                            "index": 0,
                            "delta": {"content": delta.get("text", "")},
                            "finish_reason": None,
                        }
                    ],
                }
            elif delta.get("type") == "input_json_delta":
                t_idx = block_to_tool_idx.get(idx, 0)
                yield {
                    "id": chunk_id,
                    "object": "chat.completion.chunk",
                    "created": created,
                    "model": model_name,
                    "choices": [
                        {
                            "index": 0,
                            "delta": {
                                "tool_calls": [
                                    {
                                        "index": t_idx,
                                        "function": {
                                            "arguments": delta.get("partial_json", "")
                                        },
                                    }
                                ]
                            },
                            "finish_reason": None,
                        }
                    ],
                }
        elif etype == "message_delta":
            d = evt.get("delta") or {}
            usage = evt.get("usage") or {}
            out_tok = int(usage.get("output_tokens", 0) or 0)
            stop_map = {
                "end_turn": "stop",
                "tool_use": "tool_calls",
                "max_tokens": "length",
                "refusal": "content_filter",
            }
            yield {
                "id": chunk_id,
                "object": "chat.completion.chunk",
                "created": created,
                "model": model_name,
                "choices": [
                    {
                        "index": 0,
                        "delta": {},
                        "finish_reason": stop_map.get(d.get("stop_reason", "end_turn"), "stop"),
                    }
                ],
                "usage": {
                    "prompt_tokens": input_tokens,
                    "completion_tokens": out_tok,
                    "total_tokens": input_tokens + out_tok,
                },
            }


# ---------------------------------------------------------------------------
# Route Resolution & Execution
# ---------------------------------------------------------------------------


class RoutingError(Exception):
    def __init__(self, status_code: int, message: str, details: str | None = None):
        super().__init__(message)
        self.status_code = status_code
        self.message = message
        self.details = details


async def _load_alias_with_routes(
    db: AsyncSession, model_name: str
) -> tuple[ModelAlias | None, list[AliasRoute]]:
    stmt = (
        select(ModelAlias)
        .where(ModelAlias.alias_name == model_name, ModelAlias.enabled.is_(True))
        .options(
            selectinload(ModelAlias.routes)
            .selectinload(AliasRoute.provider)
            .selectinload(Provider.keys)
        )
    )
    res = await db.execute(stmt)
    alias = res.scalar_one_or_none()
    if not alias:
        return None, []
    routes = sorted(
        [r for r in alias.routes if r.enabled and r.provider and r.provider.enabled],
        key=lambda r: (r.priority, r.id),
    )
    return alias, routes


def _effective_route_limit(alias: ModelAlias, route: AliasRoute, is_primary: bool) -> int:
    if route.max_context_tokens is not None:
        return route.max_context_tokens
    if is_primary:
        return alias.max_context_tokens
    return max(alias.max_context_tokens, 128000)


def _plan_candidate_routes(
    alias: ModelAlias,
    routes: list[AliasRoute],
    payload: dict[str, Any],
) -> tuple[list[tuple[AliasRoute, dict[str, Any], int]], str | None]:
    """
    Order candidate routes taking Smart Context Window Routing & Safe Trimming into account.
    Returns list of (route, prepared_payload, estimated_tokens) and optional fallback reason.
    """
    est_tokens = estimate_request_tokens(payload)
    fitting_routes: list[tuple[AliasRoute, dict[str, Any], int]] = []
    skipped_reasons: list[str] = []

    for idx, route in enumerate(routes):
        limit = _effective_route_limit(alias, route, is_primary=(idx == 0))
        if est_tokens <= limit:
            fitting_routes.append((route, payload, est_tokens))
        else:
            skipped_reasons.append(
                f"{route.provider.name}/{route.upstream_model} context {est_tokens}>{limit}"
            )

    if fitting_routes:
        reason = "; ".join(skipped_reasons) if skipped_reasons else None
        return fitting_routes, reason

    # No route fits the raw prompt size.
    if alias.safe_context_trimming and routes:
        # Pick the highest-context route first and safely trim messages to fit it.
        ranked = sorted(
            enumerate(routes),
            key=lambda pair: _effective_route_limit(alias, pair[1], pair[0] == 0),
            reverse=True,
        )
        planned: list[tuple[AliasRoute, dict[str, Any], int]] = []
        for idx, route in ranked:
            limit = _effective_route_limit(alias, route, is_primary=(idx == 0))
            trimmed_msgs, new_est, was_trimmed = trim_messages_safely(
                payload.get("messages") or [],
                payload.get("tools"),
                limit,
            )
            mod_payload = copy.deepcopy(payload)
            mod_payload["messages"] = trimmed_msgs
            planned.append((route, mod_payload, new_est))
        return planned, f"Safe-trimmed prompt from {est_tokens} tokens"

    # Last resort: still try highest-capacity route first so provider handles or errors explicitly
    ranked = sorted(
        enumerate(routes),
        key=lambda pair: _effective_route_limit(alias, pair[1], pair[0] == 0),
        reverse=True,
    )
    return [(r, payload, est_tokens) for _, r in ranked], "; ".join(skipped_reasons)


async def execute_chat_completion(
    db: AsyncSession,
    openai_payload: dict[str, Any],
    *,
    stream: bool,
) -> dict[str, Any]:
    """
    Execute a chat completion request through the router engine.
    For non-streaming: returns dict with response JSON + routing metadata.
    For streaming: returns dict with an open async generator + routing metadata,
    having already verified HTTP 200 from upstream before returning!
    """
    requested_model = str(openai_payload.get("model") or "").strip()
    if not requested_model:
        raise RoutingError(400, "Missing 'model' field in request")

    alias, routes = await _load_alias_with_routes(db, requested_model)
    if not alias:
        raise RoutingError(
            404,
            f"Model alias '{requested_model}' not found or disabled. Configure it in the NexusGate Admin Dashboard.",
        )
    if not routes:
        raise RoutingError(
            503,
            f"Model alias '{requested_model}' has no enabled upstream provider routes.",
        )

    candidates, context_skip_reason = _plan_candidate_routes(alias, routes, openai_payload)
    client = get_http_client()
    fallback_used = bool(context_skip_reason)
    fallback_reasons: list[str] = [context_skip_reason] if context_skip_reason else []
    last_error = "All upstream routes failed"
    last_status = 502

    for route_idx, (route, route_payload, est_tokens) in enumerate(candidates):
        provider = route.provider
        if route_idx > 0:
            fallback_used = True

        # Local Ollama or keyless local endpoints may work without an API key if none configured
        keys = await select_available_keys_ordered(provider, exclude_key_ids=set())
        if not keys:
            if provider.base_url.startswith("http://localhost") or provider.base_url.startswith(
                "http://127.0.0.1"
            ) or "ollama" in provider.name.lower():
                key_attempts: list[tuple[int | None, str]] = [(None, "ollama")]
            else:
                fallback_reasons.append(f"{provider.name}: no active keys (all in cooldown)")
                last_error = f"No available API keys for provider '{provider.name}'"
                last_status = 429
                continue
        else:
            key_attempts = [(k.id, k.api_key) for k in keys]

        for key_id, api_key in key_attempts:
            try:
                url, headers, upstream_body = _prepare_upstream_request(
                    provider, api_key, route.upstream_model, route_payload, stream=stream
                )
            except ValueError as exc:
                fallback_reasons.append(f"{provider.name}: {exc}")
                last_error = str(exc)
                last_status = 400
                break

            if not stream:
                try:
                    resp = await client.post(url, headers=headers, json=upstream_body)
                except httpx.RequestError as exc:
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    fallback_reasons.append(f"{provider.name} network error: {exc}")
                    last_error = str(exc)
                    last_status = 502
                    continue

                if resp.status_code == 429:
                    if key_id is not None:
                        await mark_key_cooldown(db, key_id, resp.headers.get("retry-after"))
                    fallback_reasons.append(f"{provider.name} HTTP 429 rate limit")
                    last_error = resp.text[:400]
                    last_status = 429
                    fallback_used = True
                    continue

                if resp.status_code in {413, 500, 502, 503, 504}:
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    fallback_reasons.append(
                        f"{provider.name}/{route.upstream_model} HTTP {resp.status_code}"
                    )
                    last_error = resp.text[:400]
                    last_status = resp.status_code
                    fallback_used = True
                    break  # Move to next model route on 413/5xx

                if resp.status_code >= 400:
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    last_error = resp.text[:500]
                    last_status = resp.status_code
                    fallback_reasons.append(
                        f"{provider.name}/{route.upstream_model} HTTP {resp.status_code}"
                    )
                    break

                # Success!
                if key_id is not None:
                    await record_key_result(db, key_id, success=True)
                raw_json = resp.json()
                if provider.protocol == "gemini":
                    normalized = _gemini_response_to_openai(raw_json, requested_model)
                elif provider.protocol == "anthropic":
                    normalized = anthropic_to_openai_response(raw_json, requested_model)
                else:
                    normalized = raw_json
                    normalized["model"] = requested_model

                return {
                    "stream": False,
                    "response": normalized,
                    "provider_name": provider.name,
                    "upstream_model": route.upstream_model,
                    "protocol": provider.protocol,
                    "fallback_used": fallback_used,
                    "fallback_reason": " | ".join(fallback_reasons) if fallback_reasons else None,
                    "estimated_prompt_tokens": est_tokens,
                }

            else:
                # Streaming: acquire response headers before returning iterator so
                # 429/413/5xx retries happen transparently without breaking the SSE stream.
                stream_ctx = client.stream("POST", url, headers=headers, json=upstream_body)
                try:
                    resp = await stream_ctx.__aenter__()
                except httpx.RequestError as exc:
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    fallback_reasons.append(f"{provider.name} stream error: {exc}")
                    last_error = str(exc)
                    last_status = 502
                    continue

                if resp.status_code == 429:
                    err_body = (await resp.aread()).decode("utf-8", errors="replace")[:400]
                    retry_after = resp.headers.get("retry-after")
                    await stream_ctx.__aexit__(None, None, None)
                    if key_id is not None:
                        await mark_key_cooldown(db, key_id, retry_after)
                    fallback_reasons.append(f"{provider.name} HTTP 429 rate limit")
                    last_error = err_body
                    last_status = 429
                    fallback_used = True
                    continue

                if resp.status_code in {413, 500, 502, 503, 504}:
                    err_body = (await resp.aread()).decode("utf-8", errors="replace")[:400]
                    await stream_ctx.__aexit__(None, None, None)
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    fallback_reasons.append(
                        f"{provider.name}/{route.upstream_model} HTTP {resp.status_code}"
                    )
                    last_error = err_body
                    last_status = resp.status_code
                    fallback_used = True
                    break

                if resp.status_code >= 400:
                    err_body = (await resp.aread()).decode("utf-8", errors="replace")[:500]
                    await stream_ctx.__aexit__(None, None, None)
                    if key_id is not None:
                        await record_key_result(db, key_id, success=False)
                    fallback_reasons.append(
                        f"{provider.name}/{route.upstream_model} HTTP {resp.status_code}"
                    )
                    last_error = err_body
                    last_status = resp.status_code
                    break

                # Stream established (200 OK)!
                if key_id is not None:
                    await record_key_result(db, key_id, success=True)

                async def _chunk_iterator() -> AsyncIterator[dict[str, Any]]:
                    try:
                        if provider.protocol == "gemini":
                            async for c in _parse_gemini_sse(resp, requested_model):
                                yield c
                        elif provider.protocol == "anthropic":
                            async for c in _parse_anthropic_sse_to_openai(
                                resp, requested_model
                            ):
                                yield c
                        else:
                            async for c in _parse_openai_sse(resp):
                                c["model"] = requested_model
                                yield c
                    finally:
                        await stream_ctx.__aexit__(None, None, None)

                return {
                    "stream": True,
                    "chunks": _chunk_iterator(),
                    "provider_name": provider.name,
                    "upstream_model": route.upstream_model,
                    "protocol": provider.protocol,
                    "fallback_used": fallback_used,
                    "fallback_reason": " | ".join(fallback_reasons) if fallback_reasons else None,
                    "estimated_prompt_tokens": est_tokens,
                }

    raise RoutingError(last_status, last_error, " | ".join(fallback_reasons))


# ---------------------------------------------------------------------------
# Upstream Discovery (/models) & Connection Test
# ---------------------------------------------------------------------------


async def fetch_provider_models(provider: Provider) -> dict[str, Any]:
    """Fetch available model IDs from an upstream provider using its configured protocol."""
    base_url = validate_upstream_base_url(provider.base_url)
    keys = await select_available_keys_ordered(provider, exclude_key_ids=set())
    api_key = keys[0].api_key if keys else ""

    extra_headers: dict[str, str] = {}
    try:
        parsed_headers = json.loads(provider.default_headers_json or "{}")
        if isinstance(parsed_headers, dict):
            extra_headers = {str(k): str(v) for k, v in parsed_headers.items()}
    except json.JSONDecodeError:
        pass

    client = get_http_client()
    if provider.protocol == "gemini":
        clean = base_url.rstrip("/")
        if clean.endswith("/openai"):
            clean = clean[: -len("/openai")]
        if not (clean.endswith("/v1beta") or clean.endswith("/v1")):
            clean = f"{clean}/v1beta"
        url = f"{clean}/models"
        headers = {"x-goog-api-key": api_key, **extra_headers} if api_key else extra_headers
        resp = await client.get(url, headers=headers)
        resp.raise_for_status()
        data = resp.json()
        models = [
            m.get("name", "").removeprefix("models/")
            for m in data.get("models", [])
            if m.get("name")
        ]
        return {"ok": True, "models": sorted(set(models))}

    if provider.protocol == "anthropic":
        clean = base_url.rstrip("/")
        url = f"{clean}/models" if clean.endswith("/v1") else f"{clean}/v1/models"
        headers = {
            "x-api-key": api_key,
            "anthropic-version": "2023-06-01",
            **extra_headers,
        }
        resp = await client.get(url, headers=headers)
        resp.raise_for_status()
        data = resp.json()
        models = [m.get("id") for m in data.get("data", []) if m.get("id")]
        return {"ok": True, "models": sorted(set(models))}

    # OpenAI-compatible
    url = f"{base_url.rstrip('/')}/models"
    headers = {**extra_headers}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"
    resp = await client.get(url, headers=headers)
    resp.raise_for_status()
    data = resp.json()
    raw_list = data.get("data") or data.get("models") or []
    models = []
    for item in raw_list:
        if isinstance(item, dict) and (item.get("id") or item.get("name")):
            models.append(str(item.get("id") or item.get("name")))
        elif isinstance(item, str):
            models.append(item)
    return {"ok": True, "models": sorted(set(models))}


async def test_provider_connection(provider: Provider) -> dict[str, Any]:
    """Verify upstream reachability and credentials via /models."""
    started = time.perf_counter()
    try:
        res = await fetch_provider_models(provider)
        latency_ms = int((time.perf_counter() - started) * 1000)
        return {
            "ok": True,
            "latency_ms": latency_ms,
            "model_count": len(res.get("models", [])),
            "sample_models": res.get("models", [])[:5],
        }
    except httpx.HTTPStatusError as exc:
        latency_ms = int((time.perf_counter() - started) * 1000)
        return {
            "ok": False,
            "latency_ms": latency_ms,
            "error": f"HTTP {exc.response.status_code}: {exc.response.text[:250]}",
        }
    except Exception as exc:
        latency_ms = int((time.perf_counter() - started) * 1000)
        return {"ok": False, "latency_ms": latency_ms, "error": str(exc)}
