"""
NexusGate AI API Gateway — Main FastAPI Application.

Provides:
  - OpenAI-compatible Chat Completions API (/v1/chat/completions)
  - Anthropic-compatible Messages API (/v1/messages) for Claude Code
  - Unified Model Discovery API (/v1/models)
  - Protected Admin API (/admin/api/*) & Single-Page Dashboard (/)
  - Cloud Run / Kubernetes Health Check (/health)
"""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import secrets
import time
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, AsyncIterator

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, Header, HTTPException, Query, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, JSONResponse, StreamingResponse
from sqlalchemy import case, delete, desc, func, select, text
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from anthropic_adapter import (
    anthropic_to_openai_request,
    openai_sse_to_anthropic_sse,
    openai_to_anthropic_response,
)
from database import AsyncSessionLocal, IS_SQLITE, close_db, get_db, init_db
from models import (
    AliasRoute,
    AuthLoginRequest,
    ClientApiKey,
    ClientKeyCreate,
    ClientKeyUpdate,
    ModelAlias,
    ModelAliasCreate,
    ModelAliasUpdate,
    Provider,
    ProviderCreate,
    ProviderKey,
    ProviderKeyCreate,
    ProviderKeyUpdate,
    ProviderUpdate,
    RequestLog,
    SanitizePreviewRequest,
    SystemSetting,
    mask_secret,
)
from router_engine import (
    RoutingError,
    close_http_client,
    estimate_request_tokens,
    execute_chat_completion,
    fetch_provider_models,
    test_provider_connection,
    validate_upstream_base_url,
)
from schema_sanitizer import sanitize_json_schema

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent
TEMPLATES_DIR = BASE_DIR / "templates"

# Ephemeral fallback secret ensures tokens remain verifiable within process lifetime
# if SESSION_SECRET is not set in environment variables.
_RUNTIME_SESSION_SECRET = os.getenv("SESSION_SECRET", "").strip() or secrets.token_hex(32)
ADMIN_SESSION_TTL_SECONDS = int(os.getenv("ADMIN_SESSION_TTL_SECONDS", "43200"))

# In-memory sliding window rate limiter for Client API Keys: key_id -> deque[timestamp]
_RPM_WINDOWS: dict[int, deque[float]] = defaultdict(deque)


@asynccontextmanager
async def lifespan(_app: FastAPI):
    await init_db()
    yield
    await close_http_client()
    await close_db()


app = FastAPI(
    title="NexusGate AI API Gateway",
    version="1.0.0",
    description="Self-hosted universal AI API Gateway and intelligent multi-provider router.",
    lifespan=lifespan,
)

raw_cors = os.getenv("CORS_ORIGINS", "*").strip()
cors_origins = [o.strip() for o in raw_cors.split(",") if o.strip()] or ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------------------
# Security Helpers (Admin Auth & Client API Key Auth)
# ---------------------------------------------------------------------------


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _hash_client_key(raw_key: str) -> str:
    return hashlib.sha256(raw_key.encode("utf-8")).hexdigest()


def _hash_admin_password(password: str, salt: bytes | None = None) -> str:
    used_salt = salt or secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode("utf-8"), salt=used_salt, n=16384, r=8, p=1, dklen=32
    )
    return f"scrypt${base64.b64encode(used_salt).decode()}${base64.b64encode(derived).decode()}"


def _verify_admin_password_hash(password: str, stored_hash: str) -> bool:
    try:
        scheme, salt_b64, dk_b64 = stored_hash.split("$", 2)
        if scheme != "scrypt":
            return False
        salt = base64.b64decode(salt_b64)
        expected = base64.b64decode(dk_b64)
        actual = hashlib.scrypt(
            password.encode("utf-8"), salt=salt, n=16384, r=8, p=1, dklen=32
        )
        return hmac.compare_digest(actual, expected)
    except Exception:
        return False


def _issue_admin_token() -> str:
    exp = int(time.time()) + ADMIN_SESSION_TTL_SECONDS
    payload_bytes = json.dumps({"exp": exp, "nonce": secrets.token_hex(8)}).encode("utf-8")
    payload_b64 = base64.urlsafe_b64encode(payload_bytes).decode("ascii")
    sig = hmac.new(
        _RUNTIME_SESSION_SECRET.encode("utf-8"),
        payload_b64.encode("ascii"),
        hashlib.sha256,
    ).hexdigest()
    return f"{payload_b64}.{sig}"


def _verify_admin_token(token: str) -> bool:
    try:
        payload_b64, sig = token.split(".", 1)
        expected_sig = hmac.new(
            _RUNTIME_SESSION_SECRET.encode("utf-8"),
            payload_b64.encode("ascii"),
            hashlib.sha256,
        ).hexdigest()
        if not hmac.compare_digest(sig, expected_sig):
            return False
        padded = payload_b64 + "=" * (-len(payload_b64) % 4)
        data = json.loads(base64.urlsafe_b64decode(padded).decode("utf-8"))
        return int(data.get("exp", 0)) > int(time.time())
    except Exception:
        return False


def _extract_bearer(authorization: str | None, x_api_key: str | None = None) -> str | None:
    if authorization:
        parts = authorization.strip().split(" ", 1)
        if len(parts) == 2 and parts[0].lower() == "bearer":
            return parts[1].strip()
    if x_api_key:
        return x_api_key.strip()
    return None


async def require_admin(
    authorization: str | None = Header(default=None),
) -> None:
    token = _extract_bearer(authorization)
    if not token or not _verify_admin_token(token):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Admin authentication required",
        )


async def authenticate_client_key(
    db: AsyncSession,
    authorization: str | None,
    x_api_key: str | None,
) -> ClientApiKey:
    raw_key = _extract_bearer(authorization, x_api_key)
    if not raw_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing API key. Pass Authorization: Bearer sk-agent-... or x-api-key header.",
        )

    key_hash = _hash_client_key(raw_key)
    res = await db.execute(
        select(ClientApiKey).where(ClientApiKey.key_hash == key_hash)
    )
    client_key = res.scalar_one_or_none()
    if client_key and client_key.expiry_date is not None:
        exp = client_key.expiry_date
        if exp.tzinfo is None:
            exp = exp.replace(tzinfo=timezone.utc)
        if exp <= _utcnow():
            if not client_key.revoked:
                client_key.revoked = True
                await db.commit()
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Client API key has expired and was automatically revoked.",
            )

    if not client_key or client_key.revoked:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or revoked client API key.",
        )

    if client_key.rpm_limit and client_key.rpm_limit > 0:
        now = time.monotonic()
        window = _RPM_WINDOWS[client_key.id]
        while window and now - window[0] > 60.0:
            window.popleft()
        if len(window) >= client_key.rpm_limit:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail=f"Client key RPM limit ({client_key.rpm_limit}/min) exceeded.",
            )
        window.append(now)

    return client_key


async def _record_gateway_telemetry(
    client_key_id: int | None,
    client_key_label: str | None,
    endpoint: str,
    requested_alias: str,
    routed_provider: str | None,
    routed_model: str | None,
    protocol_used: str | None,
    status_code: int,
    prompt_tokens: int,
    completion_tokens: int,
    has_tool_calls: bool,
    fallback_used: bool,
    fallback_reason: str | None,
    latency_ms: int,
    error_message: str | None = None,
) -> None:
    """Persist RequestLog and ClientApiKey counters in an isolated async session."""
    total_tokens = prompt_tokens + completion_tokens
    async with AsyncSessionLocal() as session:
        if client_key_id is not None:
            ck_res = await session.execute(
                select(ClientApiKey).where(ClientApiKey.id == client_key_id)
            )
            ck = ck_res.scalar_one_or_none()
            if ck:
                ck.total_requests += 1
                ck.total_tokens += total_tokens
                ck.last_used_at = _utcnow()

        log = RequestLog(
            client_key_label=client_key_label,
            endpoint=endpoint,
            requested_alias=requested_alias,
            routed_provider=routed_provider,
            routed_model=routed_model,
            protocol_used=protocol_used,
            status_code=status_code,
            prompt_tokens=prompt_tokens,
            completion_tokens=completion_tokens,
            total_tokens=total_tokens,
            has_tool_calls=has_tool_calls,
            fallback_used=fallback_used,
            fallback_reason=fallback_reason[:250] if fallback_reason else None,
            latency_ms=latency_ms,
            error_message=error_message[:1000] if error_message else None,
        )
        session.add(log)
        await session.commit()


# ---------------------------------------------------------------------------
# Root Dashboard & Health Check
# ---------------------------------------------------------------------------


@app.get("/", response_class=HTMLResponse, include_in_schema=False)
async def serve_dashboard() -> HTMLResponse:
    index_path = TEMPLATES_DIR / "index.html"
    if not index_path.exists():
        return HTMLResponse("<h1>Dashboard template not found</h1>", status_code=500)
    return HTMLResponse(index_path.read_text(encoding="utf-8"))


@app.get("/health")
async def health_check(db: AsyncSession = Depends(get_db)) -> dict[str, Any]:
    await db.execute(text("SELECT 1"))
    return {
        "status": "ok",
        "database": "connected",
        "engine": "sqlite" if IS_SQLITE else "postgresql",
        "version": "1.0.0",
    }


# ---------------------------------------------------------------------------
# Admin Auth Endpoints
# ---------------------------------------------------------------------------


@app.get("/admin/api/auth/status")
async def admin_auth_status(
    authorization: str | None = Header(default=None),
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    env_pw = os.getenv("ADMIN_PASSWORD", "").strip()
    if env_pw:
        configured = True
        source = "env"
    else:
        res = await db.execute(
            select(SystemSetting).where(SystemSetting.key == "admin_password_hash")
        )
        configured = res.scalar_one_or_none() is not None
        source = "database" if configured else "unclaimed"

    token = _extract_bearer(authorization)
    authenticated = bool(token and _verify_admin_token(token))
    return {
        "configured": configured,
        "authenticated": authenticated,
        "source": source,
    }


@app.post("/admin/api/auth/setup")
async def admin_first_run_setup(
    body: AuthLoginRequest,
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    if os.getenv("ADMIN_PASSWORD", "").strip():
        raise HTTPException(
            status_code=403,
            detail="ADMIN_PASSWORD is set via environment variables; setup is disabled.",
        )

    existing = await db.execute(
        select(SystemSetting).where(SystemSetting.key == "admin_password_hash")
    )
    if existing.scalar_one_or_none() is not None:
        raise HTTPException(
            status_code=403, detail="Admin password is already configured."
        )

    if len(body.password) < 6:
        raise HTTPException(
            status_code=400, detail="Admin password must be at least 6 characters."
        )

    pw_hash = _hash_admin_password(body.password)
    db.add(SystemSetting(key="admin_password_hash", value=pw_hash))
    await db.commit()
    return {"token": _issue_admin_token(), "configured": True}


@app.post("/admin/api/auth/login")
async def admin_login(
    body: AuthLoginRequest,
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    env_pw = os.getenv("ADMIN_PASSWORD", "").strip()
    if env_pw:
        if not hmac.compare_digest(body.password, env_pw):
            raise HTTPException(status_code=401, detail="Invalid admin password.")
        return {"token": _issue_admin_token()}

    res = await db.execute(
        select(SystemSetting).where(SystemSetting.key == "admin_password_hash")
    )
    setting = res.scalar_one_or_none()
    if not setting:
        raise HTTPException(
            status_code=400,
            detail="Admin password not yet configured. Complete first-run setup.",
        )
    if not _verify_admin_password_hash(body.password, setting.value):
        raise HTTPException(status_code=401, detail="Invalid admin password.")
    return {"token": _issue_admin_token()}


# ---------------------------------------------------------------------------
# Admin API: Providers & Key Pool
# ---------------------------------------------------------------------------


async def _get_provider_usage_stats_map(
    db: AsyncSession, provider_name: str | None = None
) -> dict[str, dict[str, Any]]:
    stmt = (
        select(
            RequestLog.routed_provider,
            func.count(RequestLog.id).label("total_requests"),
            func.coalesce(func.sum(RequestLog.total_tokens), 0).label("total_tokens"),
            func.coalesce(
                func.sum(case((RequestLog.status_code >= 400, 1), else_=0)), 0
            ).label("error_count"),
        )
        .where(RequestLog.routed_provider.is_not(None))
        .group_by(RequestLog.routed_provider)
    )
    if provider_name is not None:
        stmt = stmt.where(RequestLog.routed_provider == provider_name)
    res = await db.execute(stmt)
    stats_map: dict[str, dict[str, Any]] = {}
    for row in res.all():
        name = row.routed_provider
        if not name:
            continue
        total_req = int(row.total_requests or 0)
        total_tok = int(row.total_tokens or 0)
        err_cnt = int(row.error_count or 0)
        err_rate = round((err_cnt / total_req) * 100, 1) if total_req > 0 else 0.0
        stats_map[name] = {
            "total_requests": total_req,
            "total_tokens": total_tok,
            "error_count": err_cnt,
            "error_rate": err_rate,
        }
    return stats_map


def _serialize_provider(
    provider: Provider, usage_stats: dict[str, Any] | None = None
) -> dict[str, Any]:
    now = _utcnow()
    try:
        headers_obj = json.loads(provider.default_headers_json or "{}")
    except json.JSONDecodeError:
        headers_obj = {}

    serialized_keys = []
    for k in provider.keys:
        cd = k.cooldown_until
        if cd and cd.tzinfo is None:
            cd = cd.replace(tzinfo=timezone.utc)
        cooldown_remaining = (
            max(0, int((cd - now).total_seconds())) if cd and cd > now else 0
        )
        serialized_keys.append(
            {
                "id": k.id,
                "label": k.label,
                "masked_key": mask_secret(k.api_key),
                "enabled": k.enabled,
                "cooldown_seconds_remaining": cooldown_remaining,
                "total_requests": k.total_requests,
                "total_errors": k.total_errors,
                "last_used_at": k.last_used_at.isoformat() if k.last_used_at else None,
            }
        )

    stats = usage_stats or {
        "total_requests": 0,
        "total_tokens": 0,
        "error_count": 0,
        "error_rate": 0.0,
    }

    return {
        "id": provider.id,
        "name": provider.name,
        "base_url": provider.base_url,
        "protocol": provider.protocol,
        "sanitize_tool_schema": provider.sanitize_tool_schema,
        "default_headers": headers_obj,
        "enabled": provider.enabled,
        "created_at": provider.created_at.isoformat(),
        "keys": serialized_keys,
        "usage_stats": stats,
    }


@app.get("/admin/api/providers", dependencies=[Depends(require_admin)])
async def list_providers(db: AsyncSession = Depends(get_db)) -> list[dict[str, Any]]:
    res = await db.execute(
        select(Provider)
        .options(selectinload(Provider.keys))
        .order_by(Provider.id.asc())
    )
    stats_map = await _get_provider_usage_stats_map(db)
    return [_serialize_provider(p, stats_map.get(p.name)) for p in res.scalars().all()]


@app.post("/admin/api/providers", dependencies=[Depends(require_admin)])
async def create_provider(
    body: ProviderCreate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    try:
        clean_url = validate_upstream_base_url(body.base_url)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    existing = await db.execute(select(Provider).where(Provider.name == body.name))
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=409, detail=f"Provider '{body.name}' already exists."
        )

    provider = Provider(
        name=body.name.strip(),
        base_url=clean_url,
        protocol=body.protocol,
        sanitize_tool_schema=body.sanitize_tool_schema,
        default_headers_json=json.dumps(body.default_headers),
        enabled=body.enabled,
    )
    db.add(provider)
    await db.commit()

    res = await db.execute(
        select(Provider)
        .where(Provider.id == provider.id)
        .options(selectinload(Provider.keys))
    )
    return _serialize_provider(res.scalar_one())


@app.patch("/admin/api/providers/{provider_id}", dependencies=[Depends(require_admin)])
async def update_provider(
    provider_id: int, body: ProviderUpdate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(
        select(Provider)
        .where(Provider.id == provider_id)
        .options(selectinload(Provider.keys))
    )
    provider = res.scalar_one_or_none()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    if body.name is not None:
        provider.name = body.name.strip()
    if body.base_url is not None:
        try:
            provider.base_url = validate_upstream_base_url(body.base_url)
        except ValueError as exc:
            raise HTTPException(status_code=400, detail=str(exc))
    if body.protocol is not None:
        provider.protocol = body.protocol
    if body.sanitize_tool_schema is not None:
        provider.sanitize_tool_schema = body.sanitize_tool_schema
    if body.default_headers is not None:
        provider.default_headers_json = json.dumps(body.default_headers)
    if body.enabled is not None:
        provider.enabled = body.enabled

    await db.commit()
    await db.refresh(provider)
    stats_map = await _get_provider_usage_stats_map(db, provider.name)
    return _serialize_provider(provider, stats_map.get(provider.name))


@app.delete("/admin/api/providers/{provider_id}", dependencies=[Depends(require_admin)])
async def delete_provider(
    provider_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, bool]:
    res = await db.execute(select(Provider).where(Provider.id == provider_id))
    provider = res.scalar_one_or_none()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    await db.delete(provider)
    await db.commit()
    return {"deleted": True}


@app.post(
    "/admin/api/providers/{provider_id}/keys", dependencies=[Depends(require_admin)]
)
async def add_provider_key(
    provider_id: int, body: ProviderKeyCreate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(select(Provider).where(Provider.id == provider_id))
    provider = res.scalar_one_or_none()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")

    key_obj = ProviderKey(
        provider_id=provider_id,
        label=body.label.strip(),
        api_key=body.api_key.strip(),
        enabled=body.enabled,
    )
    db.add(key_obj)
    await db.commit()
    await db.refresh(key_obj)
    return {
        "id": key_obj.id,
        "label": key_obj.label,
        "masked_key": mask_secret(key_obj.api_key),
        "enabled": key_obj.enabled,
    }


@app.patch("/admin/api/keys/{key_id}", dependencies=[Depends(require_admin)])
async def update_provider_key(
    key_id: int, body: ProviderKeyUpdate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(select(ProviderKey).where(ProviderKey.id == key_id))
    key_obj = res.scalar_one_or_none()
    if not key_obj:
        raise HTTPException(status_code=404, detail="Provider key not found")

    if body.label is not None:
        key_obj.label = body.label.strip()
    if body.enabled is not None:
        key_obj.enabled = body.enabled
    if body.reset_cooldown:
        key_obj.cooldown_until = None
    await db.commit()
    return {"updated": True}


@app.delete("/admin/api/keys/{key_id}", dependencies=[Depends(require_admin)])
async def delete_provider_key(
    key_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, bool]:
    res = await db.execute(select(ProviderKey).where(ProviderKey.id == key_id))
    key_obj = res.scalar_one_or_none()
    if not key_obj:
        raise HTTPException(status_code=404, detail="Provider key not found")
    await db.delete(key_obj)
    await db.commit()
    return {"deleted": True}


@app.post(
    "/admin/api/providers/{provider_id}/test", dependencies=[Depends(require_admin)]
)
async def test_provider(
    provider_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(
        select(Provider)
        .where(Provider.id == provider_id)
        .options(selectinload(Provider.keys))
    )
    provider = res.scalar_one_or_none()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    return await test_provider_connection(provider)


@app.get(
    "/admin/api/providers/{provider_id}/models", dependencies=[Depends(require_admin)]
)
async def discover_provider_models(
    provider_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(
        select(Provider)
        .where(Provider.id == provider_id)
        .options(selectinload(Provider.keys))
    )
    provider = res.scalar_one_or_none()
    if not provider:
        raise HTTPException(status_code=404, detail="Provider not found")
    try:
        return await fetch_provider_models(provider)
    except Exception as exc:
        raise HTTPException(status_code=502, detail=f"Failed to fetch models: {exc}")


# ---------------------------------------------------------------------------
# Admin API: Model Aliases & Routing
# ---------------------------------------------------------------------------


def _serialize_alias(alias: ModelAlias) -> dict[str, Any]:
    return {
        "id": alias.id,
        "alias_name": alias.alias_name,
        "description": alias.description,
        "max_context_tokens": alias.max_context_tokens,
        "safe_context_trimming": alias.safe_context_trimming,
        "supports_function_calling": alias.supports_function_calling,
        "enabled": alias.enabled,
        "created_at": alias.created_at.isoformat(),
        "routes": [
            {
                "id": r.id,
                "provider_id": r.provider_id,
                "provider_name": r.provider.name if r.provider else "Unknown",
                "provider_protocol": r.provider.protocol if r.provider else "openai",
                "upstream_model": r.upstream_model,
                "priority": r.priority,
                "max_context_tokens": r.max_context_tokens,
                "enabled": r.enabled,
            }
            for r in sorted(alias.routes, key=lambda x: (x.priority, x.id))
        ],
    }


@app.get("/admin/api/aliases", dependencies=[Depends(require_admin)])
async def list_aliases(db: AsyncSession = Depends(get_db)) -> list[dict[str, Any]]:
    res = await db.execute(
        select(ModelAlias)
        .options(selectinload(ModelAlias.routes).selectinload(AliasRoute.provider))
        .order_by(ModelAlias.id.asc())
    )
    return [_serialize_alias(a) for a in res.scalars().all()]


@app.post("/admin/api/aliases", dependencies=[Depends(require_admin)])
async def create_alias(
    body: ModelAliasCreate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    existing = await db.execute(
        select(ModelAlias).where(ModelAlias.alias_name == body.alias_name.strip())
    )
    if existing.scalar_one_or_none():
        raise HTTPException(
            status_code=409, detail=f"Alias '{body.alias_name}' already exists."
        )

    alias = ModelAlias(
        alias_name=body.alias_name.strip(),
        description=body.description.strip(),
        max_context_tokens=body.max_context_tokens,
        safe_context_trimming=body.safe_context_trimming,
        supports_function_calling=body.supports_function_calling,
        enabled=body.enabled,
    )
    db.add(alias)
    await db.flush()

    for idx, r in enumerate(body.routes, start=1):
        db.add(
            AliasRoute(
                alias_id=alias.id,
                provider_id=r.provider_id,
                upstream_model=r.upstream_model.strip(),
                priority=r.priority or idx,
                max_context_tokens=r.max_context_tokens,
                enabled=r.enabled,
            )
        )
    await db.commit()

    res = await db.execute(
        select(ModelAlias)
        .where(ModelAlias.id == alias.id)
        .options(selectinload(ModelAlias.routes).selectinload(AliasRoute.provider))
    )
    return _serialize_alias(res.scalar_one())


@app.put("/admin/api/aliases/{alias_id}", dependencies=[Depends(require_admin)])
async def update_alias(
    alias_id: int, body: ModelAliasUpdate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    res = await db.execute(
        select(ModelAlias)
        .where(ModelAlias.id == alias_id)
        .options(selectinload(ModelAlias.routes).selectinload(AliasRoute.provider))
    )
    alias = res.scalar_one_or_none()
    if not alias:
        raise HTTPException(status_code=404, detail="Model alias not found")

    if body.alias_name is not None:
        alias.alias_name = body.alias_name.strip()
    if body.description is not None:
        alias.description = body.description.strip()
    if body.max_context_tokens is not None:
        alias.max_context_tokens = body.max_context_tokens
    if body.safe_context_trimming is not None:
        alias.safe_context_trimming = body.safe_context_trimming
    if body.supports_function_calling is not None:
        alias.supports_function_calling = body.supports_function_calling
    if body.enabled is not None:
        alias.enabled = body.enabled

    if body.routes is not None:
        await db.execute(delete(AliasRoute).where(AliasRoute.alias_id == alias.id))
        for idx, r in enumerate(body.routes, start=1):
            db.add(
                AliasRoute(
                    alias_id=alias.id,
                    provider_id=r.provider_id,
                    upstream_model=r.upstream_model.strip(),
                    priority=r.priority or idx,
                    max_context_tokens=r.max_context_tokens,
                    enabled=r.enabled,
                )
            )

    await db.commit()
    res = await db.execute(
        select(ModelAlias)
        .where(ModelAlias.id == alias.id)
        .options(selectinload(ModelAlias.routes).selectinload(AliasRoute.provider))
    )
    return _serialize_alias(res.scalar_one())


@app.delete("/admin/api/aliases/{alias_id}", dependencies=[Depends(require_admin)])
async def delete_alias(
    alias_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, bool]:
    res = await db.execute(select(ModelAlias).where(ModelAlias.id == alias_id))
    alias = res.scalar_one_or_none()
    if not alias:
        raise HTTPException(status_code=404, detail="Model alias not found")
    await db.delete(alias)
    await db.commit()
    return {"deleted": True}


# ---------------------------------------------------------------------------
# Admin API: Client API Keys
# ---------------------------------------------------------------------------


@app.get("/admin/api/client-keys", dependencies=[Depends(require_admin)])
async def list_client_keys(db: AsyncSession = Depends(get_db)) -> list[dict[str, Any]]:
    res = await db.execute(select(ClientApiKey).order_by(ClientApiKey.id.desc()))
    keys = res.scalars().all()
    now = _utcnow()
    changed = False
    serialized: list[dict[str, Any]] = []

    for k in keys:
        exp = k.expiry_date
        if exp and exp.tzinfo is None:
            exp = exp.replace(tzinfo=timezone.utc)
        is_expired = bool(exp and exp <= now)
        if is_expired and not k.revoked:
            k.revoked = True
            changed = True
        expires_in_seconds = (
            max(0, int((exp - now).total_seconds())) if exp else None
        )
        serialized.append(
            {
                "id": k.id,
                "label": k.label,
                "key_prefix": k.key_prefix,
                "rpm_limit": k.rpm_limit,
                "total_requests": k.total_requests,
                "total_tokens": k.total_tokens,
                "revoked": k.revoked,
                "tag": k.tag,
                "tag_color": k.tag_color or "cyan",
                "expiry_date": exp.isoformat() if exp else None,
                "is_expired": is_expired,
                "expires_in_seconds": expires_in_seconds,
                "last_used_at": k.last_used_at.isoformat() if k.last_used_at else None,
                "created_at": k.created_at.isoformat(),
            }
        )

    if changed:
        await db.commit()
    return serialized


@app.post("/admin/api/client-keys", dependencies=[Depends(require_admin)])
async def create_client_key(
    body: ClientKeyCreate, db: AsyncSession = Depends(get_db)
) -> dict[str, Any]:
    raw_secret = f"sk-agent-{secrets.token_urlsafe(24)}"
    key_prefix = f"{raw_secret[:15]}...{raw_secret[-4:]}"
    if body.expiry_date and body.expiry_date <= _utcnow():
        raise HTTPException(
            status_code=400, detail="expiry_date must be in the future."
        )
    key_obj = ClientApiKey(
        label=body.label.strip(),
        key_hash=_hash_client_key(raw_secret),
        key_prefix=key_prefix,
        rpm_limit=body.rpm_limit,
        tag=body.tag,
        tag_color=body.tag_color,
        expiry_date=body.expiry_date,
        revoked=False,
    )
    db.add(key_obj)
    await db.commit()
    await db.refresh(key_obj)
    return {
        "id": key_obj.id,
        "label": key_obj.label,
        "raw_key": raw_secret,  # Displayed once upon creation
        "key_prefix": key_obj.key_prefix,
        "rpm_limit": key_obj.rpm_limit,
        "tag": key_obj.tag,
        "tag_color": key_obj.tag_color,
        "expiry_date": key_obj.expiry_date.isoformat() if key_obj.expiry_date else None,
    }


@app.patch("/admin/api/client-keys/{key_id}", dependencies=[Depends(require_admin)])
async def update_client_key(
    key_id: int, body: ClientKeyUpdate, db: AsyncSession = Depends(get_db)
) -> dict[str, bool]:
    res = await db.execute(select(ClientApiKey).where(ClientApiKey.id == key_id))
    key_obj = res.scalar_one_or_none()
    if not key_obj:
        raise HTTPException(status_code=404, detail="Client API key not found")
    if body.label is not None:
        key_obj.label = body.label.strip()
    if body.rpm_limit is not None:
        key_obj.rpm_limit = body.rpm_limit if body.rpm_limit > 0 else None
    if body.clear_tag:
        key_obj.tag = None
    elif body.tag is not None:
        key_obj.tag = body.tag
    if body.tag_color is not None:
        key_obj.tag_color = body.tag_color
    if body.clear_expiry:
        key_obj.expiry_date = None
    elif body.expiry_date is not None:
        key_obj.expiry_date = body.expiry_date
    if body.revoked is not None:
        if not body.revoked and key_obj.expiry_date is not None:
            exp = key_obj.expiry_date
            if exp.tzinfo is None:
                exp = exp.replace(tzinfo=timezone.utc)
            if exp <= _utcnow():
                raise HTTPException(
                    status_code=400,
                    detail="Cannot restore an expired key without setting a future expiry_date or clearing it.",
                )
        key_obj.revoked = body.revoked
    await db.commit()
    return {"updated": True}


@app.delete("/admin/api/client-keys/{key_id}", dependencies=[Depends(require_admin)])
async def delete_client_key(
    key_id: int, db: AsyncSession = Depends(get_db)
) -> dict[str, bool]:
    res = await db.execute(select(ClientApiKey).where(ClientApiKey.id == key_id))
    key_obj = res.scalar_one_or_none()
    if not key_obj:
        raise HTTPException(status_code=404, detail="Client API key not found")
    await db.delete(key_obj)
    await db.commit()
    return {"deleted": True}


# ---------------------------------------------------------------------------
# Admin API: Live Request Logs & Schema Sanitizer Preview
# ---------------------------------------------------------------------------


@app.get("/admin/api/logs", dependencies=[Depends(require_admin)])
async def list_request_logs(
    limit: int = Query(default=100, ge=1, le=500),
    db: AsyncSession = Depends(get_db),
) -> list[dict[str, Any]]:
    res = await db.execute(
        select(RequestLog).order_by(desc(RequestLog.id)).limit(limit)
    )
    return [
        {
            "id": log.id,
            "client_key_label": log.client_key_label,
            "endpoint": log.endpoint,
            "requested_alias": log.requested_alias,
            "routed_provider": log.routed_provider,
            "routed_model": log.routed_model,
            "protocol_used": log.protocol_used,
            "status_code": log.status_code,
            "prompt_tokens": log.prompt_tokens,
            "completion_tokens": log.completion_tokens,
            "total_tokens": log.total_tokens,
            "has_tool_calls": log.has_tool_calls,
            "fallback_used": log.fallback_used,
            "fallback_reason": log.fallback_reason,
            "latency_ms": log.latency_ms,
            "error_message": log.error_message,
            "created_at": log.created_at.isoformat(),
        }
        for log in res.scalars().all()
    ]


@app.delete("/admin/api/logs", dependencies=[Depends(require_admin)])
async def clear_request_logs(db: AsyncSession = Depends(get_db)) -> dict[str, bool]:
    await db.execute(delete(RequestLog))
    await db.commit()
    return {"cleared": True}


@app.post("/admin/api/tools/sanitize-preview", dependencies=[Depends(require_admin)])
async def preview_schema_sanitizer(body: SanitizePreviewRequest) -> dict[str, Any]:
    return {
        "openai_strict": sanitize_json_schema(body.schema_obj, gemini_native=False),
        "gemini_native": sanitize_json_schema(body.schema_obj, gemini_native=True),
    }


# ---------------------------------------------------------------------------
# Public Agent Gateway API (/v1/models, /v1/chat/completions, /v1/messages)
# ---------------------------------------------------------------------------


@app.get("/v1/models")
async def list_unified_models(
    authorization: str | None = Header(default=None),
    x_api_key: str | None = Header(default=None),
    db: AsyncSession = Depends(get_db),
) -> dict[str, Any]:
    await authenticate_client_key(db, authorization, x_api_key)
    res = await db.execute(
        select(ModelAlias)
        .where(ModelAlias.enabled.is_(True))
        .options(selectinload(ModelAlias.routes))
        .order_by(ModelAlias.alias_name.asc())
    )
    aliases = res.scalars().all()
    data = []
    for a in aliases:
        max_ctx = max(
            [a.max_context_tokens]
            + [r.max_context_tokens for r in a.routes if r.max_context_tokens]
        )
        data.append(
            {
                "id": a.alias_name,
                "object": "model",
                "created": int(a.created_at.timestamp()),
                "owned_by": "nexusgate",
                "description": a.description,
                "context_length": max_ctx,
                "supports_function_calling": a.supports_function_calling,
            }
        )
    return {"object": "list", "data": data}


@app.post("/v1/chat/completions")
async def openai_chat_completions(
    request: Request,
    authorization: str | None = Header(default=None),
    x_api_key: str | None = Header(default=None),
    db: AsyncSession = Depends(get_db),
):
    client_key = await authenticate_client_key(db, authorization, x_api_key)
    payload: dict[str, Any] = await request.json()
    stream = bool(payload.get("stream", False))
    requested_alias = str(payload.get("model") or "")
    has_tools = bool(payload.get("tools"))
    started = time.perf_counter()

    try:
        result = await execute_chat_completion(db, payload, stream=stream)
    except RoutingError as exc:
        latency_ms = int((time.perf_counter() - started) * 1000)
        await _record_gateway_telemetry(
            client_key.id,
            client_key.label,
            "/v1/chat/completions",
            requested_alias,
            None,
            None,
            None,
            exc.status_code,
            estimate_request_tokens(payload),
            0,
            has_tools,
            bool(exc.details),
            exc.details,
            latency_ms,
            exc.message,
        )
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": {"message": exc.message, "type": "gateway_error"}},
        )

    if not stream:
        resp_json = result["response"]
        usage = resp_json.get("usage") or {}
        prompt_tok = int(usage.get("prompt_tokens") or result["estimated_prompt_tokens"])
        comp_tok = int(usage.get("completion_tokens") or 0)
        choices = resp_json.get("choices") or [{}]
        msg = choices[0].get("message") or {}
        detected_tool_calls = has_tools or bool(msg.get("tool_calls"))
        latency_ms = int((time.perf_counter() - started) * 1000)

        await _record_gateway_telemetry(
            client_key.id,
            client_key.label,
            "/v1/chat/completions",
            requested_alias,
            result["provider_name"],
            result["upstream_model"],
            result["protocol"],
            200,
            prompt_tok,
            comp_tok,
            detected_tool_calls,
            result["fallback_used"],
            result["fallback_reason"],
            latency_ms,
        )
        return JSONResponse(content=resp_json)

    async def _openai_sse_stream() -> AsyncIterator[str]:
        prompt_tok = result["estimated_prompt_tokens"]
        comp_tok = 0
        detected_tool_calls = has_tools
        try:
            async for chunk in result["chunks"]:
                usage = chunk.get("usage")
                if isinstance(usage, dict):
                    if usage.get("prompt_tokens"):
                        prompt_tok = int(usage["prompt_tokens"])
                    if usage.get("completion_tokens"):
                        comp_tok = int(usage["completion_tokens"])
                choices = chunk.get("choices") or []
                if choices:
                    delta = choices[0].get("delta") or {}
                    if delta.get("tool_calls"):
                        detected_tool_calls = True
                    if isinstance(delta.get("content"), str):
                        comp_tok += max(1, len(delta["content"]) // 4)
                yield f"data: {json.dumps(chunk, ensure_ascii=False)}\n\n"
            yield "data: [DONE]\n\n"
        finally:
            latency_ms = int((time.perf_counter() - started) * 1000)
            await _record_gateway_telemetry(
                client_key.id,
                client_key.label,
                "/v1/chat/completions",
                requested_alias,
                result["provider_name"],
                result["upstream_model"],
                result["protocol"],
                200,
                prompt_tok,
                comp_tok,
                detected_tool_calls,
                result["fallback_used"],
                result["fallback_reason"],
                latency_ms,
            )

    return StreamingResponse(
        _openai_sse_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@app.post("/v1/messages")
async def anthropic_messages(
    request: Request,
    authorization: str | None = Header(default=None),
    x_api_key: str | None = Header(default=None),
    db: AsyncSession = Depends(get_db),
):
    """Anthropic Messages API endpoint for Claude Code (`ANTHROPIC_BASE_URL`)."""
    client_key = await authenticate_client_key(db, authorization, x_api_key)
    ant_payload: dict[str, Any] = await request.json()
    openai_payload = anthropic_to_openai_request(ant_payload)
    stream = bool(openai_payload.get("stream", False))
    requested_alias = str(openai_payload.get("model") or "")
    has_tools = bool(openai_payload.get("tools"))
    started = time.perf_counter()

    try:
        result = await execute_chat_completion(db, openai_payload, stream=stream)
    except RoutingError as exc:
        latency_ms = int((time.perf_counter() - started) * 1000)
        await _record_gateway_telemetry(
            client_key.id,
            client_key.label,
            "/v1/messages",
            requested_alias,
            None,
            None,
            None,
            exc.status_code,
            estimate_request_tokens(openai_payload),
            0,
            has_tools,
            bool(exc.details),
            exc.details,
            latency_ms,
            exc.message,
        )
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "type": "error",
                "error": {"type": "api_error", "message": exc.message},
            },
        )

    if not stream:
        ant_resp = openai_to_anthropic_response(result["response"], requested_alias)
        usage = ant_resp.get("usage") or {}
        prompt_tok = int(usage.get("input_tokens") or result["estimated_prompt_tokens"])
        comp_tok = int(usage.get("output_tokens") or 0)
        detected_tool_calls = has_tools or any(
            b.get("type") == "tool_use" for b in ant_resp.get("content", [])
        )
        latency_ms = int((time.perf_counter() - started) * 1000)

        await _record_gateway_telemetry(
            client_key.id,
            client_key.label,
            "/v1/messages",
            requested_alias,
            result["provider_name"],
            result["upstream_model"],
            result["protocol"],
            200,
            prompt_tok,
            comp_tok,
            detected_tool_calls,
            result["fallback_used"],
            result["fallback_reason"],
            latency_ms,
        )
        return JSONResponse(content=ant_resp)

    async def _anthropic_sse_stream() -> AsyncIterator[str]:
        prompt_tok = result["estimated_prompt_tokens"]
        comp_tok = 0
        detected_tool_calls = has_tools
        try:
            async for sse_frame in openai_sse_to_anthropic_sse(
                result["chunks"], requested_alias, prompt_tok
            ):
                if '"type": "tool_use"' in sse_frame:
                    detected_tool_calls = True
                if '"type": "message_delta"' in sse_frame:
                    for line in sse_frame.splitlines():
                        if line.startswith("data: "):
                            try:
                                d = json.loads(line[6:])
                                u = d.get("usage") or {}
                                prompt_tok = int(u.get("input_tokens") or prompt_tok)
                                comp_tok = int(u.get("output_tokens") or comp_tok)
                            except json.JSONDecodeError:
                                pass
                yield sse_frame
        finally:
            latency_ms = int((time.perf_counter() - started) * 1000)
            await _record_gateway_telemetry(
                client_key.id,
                client_key.label,
                "/v1/messages",
                requested_alias,
                result["provider_name"],
                result["upstream_model"],
                result["protocol"],
                200,
                prompt_tok,
                comp_tok,
                detected_tool_calls,
                result["fallback_used"],
                result["fallback_reason"],
                latency_ms,
            )

    return StreamingResponse(
        _anthropic_sse_stream(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


if __name__ == "__main__":
    import uvicorn

    port = int(os.getenv("PORT", "8080"))
    uvicorn.run("main:app", host="0.0.0.0", port=port, reload=False)
