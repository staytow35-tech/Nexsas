"""
Bidirectional protocol adapter between Anthropic Messages API (/v1/messages)
and OpenAI Chat Completions API (/v1/chat/completions).

Enables Claude Code and other Anthropic SDK clients to route seamlessly through
NexusGate to OpenAI-compatible, Gemini, Ollama, or Anthropic upstreams.
"""

from __future__ import annotations

import json
import time
import uuid
from typing import Any, AsyncIterator


def _stringify_content(content: Any) -> str:
    if content is None:
        return ""
    if isinstance(content, str):
        return content
    if isinstance(content, list):
        parts: list[str] = []
        for item in content:
            if isinstance(item, str):
                parts.append(item)
            elif isinstance(item, dict):
                if item.get("type") == "text":
                    parts.append(str(item.get("text", "")))
                else:
                    parts.append(json.dumps(item, ensure_ascii=False))
            else:
                parts.append(str(item))
        return "\n".join(p for p in parts if p)
    if isinstance(content, dict):
        return json.dumps(content, ensure_ascii=False)
    return str(content)


def anthropic_to_openai_request(payload: dict[str, Any]) -> dict[str, Any]:
    """Translate an Anthropic /v1/messages request payload into OpenAI Chat Completions format."""
    messages: list[dict[str, Any]] = []

    # 1. System prompt (string or list of text blocks)
    system = payload.get("system")
    if system:
        sys_text = _stringify_content(system)
        if sys_text:
            messages.append({"role": "system", "content": sys_text})

    # 2. Conversation messages
    for msg in payload.get("messages", []):
        role = msg.get("role", "user")
        content = msg.get("content")

        if isinstance(content, str):
            messages.append({"role": role, "content": content})
            continue

        if not isinstance(content, list):
            messages.append({"role": role, "content": _stringify_content(content)})
            continue

        if role == "assistant":
            text_parts: list[str] = []
            tool_calls: list[dict[str, Any]] = []
            for block in content:
                if not isinstance(block, dict):
                    continue
                btype = block.get("type")
                if btype == "text":
                    text_parts.append(str(block.get("text", "")))
                elif btype == "tool_use":
                    tc_id = str(block.get("id") or f"call_{uuid.uuid4().hex[:16]}")
                    tc_name = str(block.get("name") or "")
                    tc_input = block.get("input")
                    if isinstance(tc_input, str):
                        args_str = tc_input
                    else:
                        args_str = json.dumps(tc_input if tc_input is not None else {}, ensure_ascii=False)
                    tool_calls.append(
                        {
                            "id": tc_id,
                            "type": "function",
                            "function": {"name": tc_name, "arguments": args_str},
                        }
                    )
                # Ignore thinking / redacted_thinking blocks when forwarding to non-Anthropic APIs
            assistant_msg: dict[str, Any] = {
                "role": "assistant",
                "content": "\n".join(text_parts) if text_parts else None,
            }
            if tool_calls:
                assistant_msg["tool_calls"] = tool_calls
            if assistant_msg["content"] is None and not tool_calls:
                assistant_msg["content"] = ""
            messages.append(assistant_msg)

        else:
            # User message: may contain tool_result blocks + text/image blocks.
            # Emit tool_result blocks as individual role="tool" messages first.
            user_parts: list[dict[str, Any]] = []
            for block in content:
                if not isinstance(block, dict):
                    continue
                btype = block.get("type")
                if btype == "tool_result":
                    tool_use_id = str(block.get("tool_use_id") or "")
                    result_content = _stringify_content(block.get("content"))
                    if block.get("is_error") and result_content:
                        result_content = f"ERROR: {result_content}"
                    messages.append(
                        {
                            "role": "tool",
                            "tool_call_id": tool_use_id,
                            "content": result_content or "(empty tool result)",
                        }
                    )
                elif btype == "text":
                    user_parts.append({"type": "text", "text": str(block.get("text", ""))})
                elif btype == "image":
                    source = block.get("source") or {}
                    if source.get("type") == "base64":
                        media_type = source.get("media_type", "image/png")
                        data = source.get("data", "")
                        user_parts.append(
                            {
                                "type": "image_url",
                                "image_url": {"url": f"data:{media_type};base64,{data}"},
                            }
                        )
                    elif source.get("type") == "url":
                        user_parts.append(
                            {
                                "type": "image_url",
                                "image_url": {"url": str(source.get("url", ""))},
                            }
                        )

            if user_parts:
                if len(user_parts) == 1 and user_parts[0]["type"] == "text":
                    messages.append({"role": "user", "content": user_parts[0]["text"]})
                else:
                    messages.append({"role": "user", "content": user_parts})

    openai_req: dict[str, Any] = {
        "model": payload.get("model", ""),
        "messages": messages,
        "stream": bool(payload.get("stream", False)),
    }

    if payload.get("max_tokens") is not None:
        openai_req["max_tokens"] = payload["max_tokens"]
    if payload.get("temperature") is not None:
        openai_req["temperature"] = payload["temperature"]
    if payload.get("top_p") is not None:
        openai_req["top_p"] = payload["top_p"]
    if payload.get("stop_sequences"):
        openai_req["stop"] = payload["stop_sequences"]

    # Tools translation
    if isinstance(payload.get("tools"), list) and payload["tools"]:
        openai_tools: list[dict[str, Any]] = []
        for tool in payload["tools"]:
            if not isinstance(tool, dict):
                continue
            name = tool.get("name")
            if not name:
                continue
            fn_def: dict[str, Any] = {
                "name": name,
                "parameters": tool.get("input_schema") or {"type": "object", "properties": {}},
            }
            if tool.get("description"):
                fn_def["description"] = tool["description"]
            openai_tools.append({"type": "function", "function": fn_def})
        if openai_tools:
            openai_req["tools"] = openai_tools

    # tool_choice translation
    tc = payload.get("tool_choice")
    if isinstance(tc, dict):
        tc_type = tc.get("type")
        if tc_type == "auto":
            openai_req["tool_choice"] = "auto"
        elif tc_type == "any":
            openai_req["tool_choice"] = "required"
        elif tc_type == "none":
            openai_req["tool_choice"] = "none"
        elif tc_type == "tool" and tc.get("name"):
            openai_req["tool_choice"] = {
                "type": "function",
                "function": {"name": tc["name"]},
            }

    return openai_req


def _map_finish_reason_to_anthropic(finish_reason: str | None) -> str:
    mapping = {
        "stop": "end_turn",
        "tool_calls": "tool_use",
        "function_call": "tool_use",
        "length": "max_tokens",
        "content_filter": "refusal",
    }
    return mapping.get(finish_reason or "stop", "end_turn")


def openai_to_anthropic_response(
    openai_resp: dict[str, Any], requested_model: str
) -> dict[str, Any]:
    """Translate a non-streaming OpenAI Chat Completion response into Anthropic Messages format."""
    choices = openai_resp.get("choices") or [{}]
    choice = choices[0] if choices else {}
    message = choice.get("message") or {}

    content_blocks: list[dict[str, Any]] = []
    text = message.get("content")
    if isinstance(text, str) and text:
        content_blocks.append({"type": "text", "text": text})

    for tc in message.get("tool_calls") or []:
        fn = tc.get("function") or {}
        raw_args = fn.get("arguments") or "{}"
        try:
            parsed_input = json.loads(raw_args) if isinstance(raw_args, str) else raw_args
            if not isinstance(parsed_input, dict):
                parsed_input = {"value": parsed_input}
        except json.JSONDecodeError:
            parsed_input = {"raw": raw_args}

        content_blocks.append(
            {
                "type": "tool_use",
                "id": tc.get("id") or f"toolu_{uuid.uuid4().hex[:16]}",
                "name": fn.get("name") or "unknown_tool",
                "input": parsed_input,
            }
        )

    if not content_blocks:
        content_blocks.append({"type": "text", "text": ""})

    usage = openai_resp.get("usage") or {}
    finish_reason = choice.get("finish_reason")
    if message.get("tool_calls") and not finish_reason:
        finish_reason = "tool_calls"

    return {
        "id": openai_resp.get("id") or f"msg_{uuid.uuid4().hex[:20]}",
        "type": "message",
        "role": "assistant",
        "model": requested_model,
        "content": content_blocks,
        "stop_reason": _map_finish_reason_to_anthropic(finish_reason),
        "stop_sequence": None,
        "usage": {
            "input_tokens": int(usage.get("prompt_tokens", 0) or 0),
            "output_tokens": int(usage.get("completion_tokens", 0) or 0),
        },
    }


def _sse_event(event_name: str, data: dict[str, Any]) -> str:
    return f"event: {event_name}\ndata: {json.dumps(data, ensure_ascii=False)}\n\n"


async def openai_sse_to_anthropic_sse(
    chunks: AsyncIterator[dict[str, Any]],
    requested_model: str,
    estimated_input_tokens: int = 0,
) -> AsyncIterator[str]:
    """
    Convert an async stream of normalized OpenAI chat.completion.chunk dicts
    into Anthropic Messages SSE event frames.
    """
    msg_id = f"msg_{uuid.uuid4().hex[:20]}"
    yield _sse_event(
        "message_start",
        {
            "type": "message_start",
            "message": {
                "id": msg_id,
                "type": "message",
                "role": "assistant",
                "model": requested_model,
                "content": [],
                "stop_reason": None,
                "stop_sequence": None,
                "usage": {
                    "input_tokens": estimated_input_tokens,
                    "output_tokens": 0,
                },
            },
        },
    )
    yield _sse_event("ping", {"type": "ping"})

    next_block_index = 0
    text_block_index: int | None = None
    tool_blocks: dict[int, int] = {}  # openai tool_call index -> anthropic content block index
    finish_reason: str | None = None
    output_tokens = 0
    input_tokens = estimated_input_tokens

    async for chunk in chunks:
        usage = chunk.get("usage")
        if isinstance(usage, dict):
            if usage.get("prompt_tokens"):
                input_tokens = int(usage["prompt_tokens"])
            if usage.get("completion_tokens"):
                output_tokens = int(usage["completion_tokens"])

        choices = chunk.get("choices") or []
        if not choices:
            continue
        choice = choices[0]
        if choice.get("finish_reason"):
            finish_reason = choice["finish_reason"]

        delta = choice.get("delta") or {}

        # Text delta
        delta_text = delta.get("content")
        if isinstance(delta_text, str) and delta_text:
            if text_block_index is None:
                text_block_index = next_block_index
                next_block_index += 1
                yield _sse_event(
                    "content_block_start",
                    {
                        "type": "content_block_start",
                        "index": text_block_index,
                        "content_block": {"type": "text", "text": ""},
                    },
                )
            output_tokens = max(output_tokens, output_tokens + max(1, len(delta_text) // 4))
            yield _sse_event(
                "content_block_delta",
                {
                    "type": "content_block_delta",
                    "index": text_block_index,
                    "delta": {"type": "text_delta", "text": delta_text},
                },
            )

        # Tool call deltas
        for tc in delta.get("tool_calls") or []:
            tc_idx = int(tc.get("index", 0))
            if tc_idx not in tool_blocks:
                # Close open text block before starting tool block
                if text_block_index is not None:
                    yield _sse_event(
                        "content_block_stop",
                        {"type": "content_block_stop", "index": text_block_index},
                    )
                    text_block_index = None

                block_idx = next_block_index
                next_block_index += 1
                tool_blocks[tc_idx] = block_idx
                fn = tc.get("function") or {}
                yield _sse_event(
                    "content_block_start",
                    {
                        "type": "content_block_start",
                        "index": block_idx,
                        "content_block": {
                            "type": "tool_use",
                            "id": tc.get("id") or f"toolu_{uuid.uuid4().hex[:16]}",
                            "name": fn.get("name") or "tool",
                            "input": {},
                        },
                    },
                )

            block_idx = tool_blocks[tc_idx]
            fn = tc.get("function") or {}
            arg_chunk = fn.get("arguments")
            if isinstance(arg_chunk, str) and arg_chunk:
                output_tokens += max(1, len(arg_chunk) // 4)
                yield _sse_event(
                    "content_block_delta",
                    {
                        "type": "content_block_delta",
                        "index": block_idx,
                        "delta": {
                            "type": "input_json_delta",
                            "partial_json": arg_chunk,
                        },
                    },
                )

    # Close any remaining open blocks
    if text_block_index is not None:
        yield _sse_event(
            "content_block_stop",
            {"type": "content_block_stop", "index": text_block_index},
        )
    for block_idx in sorted(tool_blocks.values()):
        yield _sse_event(
            "content_block_stop",
            {"type": "content_block_stop", "index": block_idx},
        )

    if tool_blocks and (finish_reason is None or finish_reason == "stop"):
        finish_reason = "tool_calls"

    yield _sse_event(
        "message_delta",
        {
            "type": "message_delta",
            "delta": {
                "stop_reason": _map_finish_reason_to_anthropic(finish_reason),
                "stop_sequence": None,
            },
            "usage": {
                "input_tokens": input_tokens,
                "output_tokens": output_tokens,
            },
        },
    )
    yield _sse_event("message_stop", {"type": "message_stop"})


# ---------------------------------------------------------------------------
# Outbound OpenAI -> Anthropic Native Adapter (when routing TO Anthropic API)
# ---------------------------------------------------------------------------


def openai_to_anthropic_request(openai_payload: dict[str, Any]) -> dict[str, Any]:
    """Translate internal OpenAI payload into an Anthropic Native /v1/messages request."""
    system_parts: list[str] = []
    anthropic_messages: list[dict[str, Any]] = []

    for msg in openai_payload.get("messages", []):
        role = msg.get("role")
        content = msg.get("content")

        if role == "system":
            text = _stringify_content(content)
            if text:
                system_parts.append(text)
            continue

        if role == "assistant":
            blocks: list[dict[str, Any]] = []
            if isinstance(content, str) and content:
                blocks.append({"type": "text", "text": content})
            for tc in msg.get("tool_calls") or []:
                fn = tc.get("function") or {}
                raw_args = fn.get("arguments") or "{}"
                try:
                    parsed = json.loads(raw_args) if isinstance(raw_args, str) else raw_args
                    if not isinstance(parsed, dict):
                        parsed = {"value": parsed}
                except json.JSONDecodeError:
                    parsed = {}
                blocks.append(
                    {
                        "type": "tool_use",
                        "id": tc.get("id") or f"toolu_{uuid.uuid4().hex[:16]}",
                        "name": fn.get("name") or "tool",
                        "input": parsed,
                    }
                )
            if not blocks:
                blocks.append({"type": "text", "text": ""})
            anthropic_messages.append({"role": "assistant", "content": blocks})

        elif role == "tool":
            tool_result_block = {
                "type": "tool_result",
                "tool_use_id": msg.get("tool_call_id") or "",
                "content": _stringify_content(content),
            }
            # Merge consecutive tool results into a single user turn as Anthropic requires
            if (
                anthropic_messages
                and anthropic_messages[-1]["role"] == "user"
                and isinstance(anthropic_messages[-1]["content"], list)
            ):
                anthropic_messages[-1]["content"].append(tool_result_block)
            else:
                anthropic_messages.append(
                    {"role": "user", "content": [tool_result_block]}
                )

        else:
            # user
            if isinstance(content, str):
                blocks = [{"type": "text", "text": content}]
            elif isinstance(content, list):
                blocks = []
                for part in content:
                    if not isinstance(part, dict):
                        continue
                    if part.get("type") == "text":
                        blocks.append({"type": "text", "text": str(part.get("text", ""))})
                    elif part.get("type") == "image_url":
                        url = (part.get("image_url") or {}).get("url", "")
                        if url.startswith("data:") and ";base64," in url:
                            header, b64 = url.split(";base64,", 1)
                            media_type = header.replace("data:", "")
                            blocks.append(
                                {
                                    "type": "image",
                                    "source": {
                                        "type": "base64",
                                        "media_type": media_type,
                                        "data": b64,
                                    },
                                }
                            )
                        elif url:
                            blocks.append(
                                {
                                    "type": "image",
                                    "source": {"type": "url", "url": url},
                                }
                            )
                if not blocks:
                    blocks = [{"type": "text", "text": ""}]
            else:
                blocks = [{"type": "text", "text": _stringify_content(content)}]

            if (
                anthropic_messages
                and anthropic_messages[-1]["role"] == "user"
                and isinstance(anthropic_messages[-1]["content"], list)
            ):
                anthropic_messages[-1]["content"].extend(blocks)
            else:
                anthropic_messages.append({"role": "user", "content": blocks})

    req: dict[str, Any] = {
        "model": openai_payload.get("model", ""),
        "messages": anthropic_messages,
        "max_tokens": int(openai_payload.get("max_tokens") or 4096),
        "stream": bool(openai_payload.get("stream", False)),
    }
    if system_parts:
        req["system"] = "\n\n".join(system_parts)
    if openai_payload.get("temperature") is not None:
        req["temperature"] = openai_payload["temperature"]
    if openai_payload.get("top_p") is not None:
        req["top_p"] = openai_payload["top_p"]
    if openai_payload.get("stop"):
        stop = openai_payload["stop"]
        req["stop_sequences"] = stop if isinstance(stop, list) else [stop]

    if openai_payload.get("tools"):
        ant_tools = []
        for tool in openai_payload["tools"]:
            fn = tool.get("function") or {}
            ant_tools.append(
                {
                    "name": fn.get("name", ""),
                    "description": fn.get("description", ""),
                    "input_schema": fn.get("parameters") or {"type": "object", "properties": {}},
                }
            )
        req["tools"] = ant_tools

    tc = openai_payload.get("tool_choice")
    if tc == "auto":
        req["tool_choice"] = {"type": "auto"}
    elif tc == "required":
        req["tool_choice"] = {"type": "any"}
    elif tc == "none":
        req["tool_choice"] = {"type": "none"}
    elif isinstance(tc, dict) and tc.get("type") == "function":
        name = (tc.get("function") or {}).get("name")
        if name:
            req["tool_choice"] = {"type": "tool", "name": name}

    return req


def anthropic_to_openai_response(
    ant_resp: dict[str, Any], model_name: str
) -> dict[str, Any]:
    """Translate an Anthropic Native /v1/messages JSON response into OpenAI Chat Completions format."""
    text_parts: list[str] = []
    tool_calls: list[dict[str, Any]] = []

    for block in ant_resp.get("content") or []:
        if not isinstance(block, dict):
            continue
        if block.get("type") == "text":
            text_parts.append(str(block.get("text", "")))
        elif block.get("type") == "tool_use":
            tool_calls.append(
                {
                    "id": block.get("id") or f"call_{uuid.uuid4().hex[:16]}",
                    "type": "function",
                    "function": {
                        "name": block.get("name", ""),
                        "arguments": json.dumps(block.get("input") or {}, ensure_ascii=False),
                    },
                }
            )

    stop_map = {
        "end_turn": "stop",
        "tool_use": "tool_calls",
        "max_tokens": "length",
        "stop_sequence": "stop",
        "refusal": "content_filter",
    }
    finish_reason = stop_map.get(ant_resp.get("stop_reason", "end_turn"), "stop")
    usage = ant_resp.get("usage") or {}
    in_tok = int(usage.get("input_tokens", 0) or 0)
    out_tok = int(usage.get("output_tokens", 0) or 0)

    message: dict[str, Any] = {
        "role": "assistant",
        "content": "\n".join(text_parts) if text_parts else None,
    }
    if tool_calls:
        message["tool_calls"] = tool_calls
    if message["content"] is None and not tool_calls:
        message["content"] = ""

    return {
        "id": ant_resp.get("id") or f"chatcmpl-{uuid.uuid4().hex[:20]}",
        "object": "chat.completion",
        "created": int(time.time()),
        "model": model_name,
        "choices": [
            {
                "index": 0,
                "message": message,
                "finish_reason": finish_reason,
            }
        ],
        "usage": {
            "prompt_tokens": in_tok,
            "completion_tokens": out_tok,
            "total_tokens": in_tok + out_tok,
        },
    }
