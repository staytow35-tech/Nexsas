"""
SQLAlchemy ORM models and Pydantic v2 validation schemas for NexusGate.
"""

from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Literal

from pydantic import BaseModel, Field, field_validator
from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from database import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


# ---------------------------------------------------------------------------
# SQLAlchemy ORM Models
# ---------------------------------------------------------------------------


class Provider(Base):
    __tablename__ = "providers"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    name: Mapped[str] = mapped_column(String(100), unique=True, nullable=False)
    base_url: Mapped[str] = mapped_column(String(500), nullable=False)
    protocol: Mapped[str] = mapped_column(
        String(32), nullable=False, default="openai"
    )  # openai | gemini | anthropic
    sanitize_tool_schema: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False
    )
    default_headers_json: Mapped[str] = mapped_column(
        Text, nullable=False, default="{}"
    )
    enabled: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    keys: Mapped[list["ProviderKey"]] = relationship(
        "ProviderKey",
        back_populates="provider",
        cascade="all, delete-orphan",
        order_by="ProviderKey.id.asc()",
    )
    routes: Mapped[list["AliasRoute"]] = relationship(
        "AliasRoute",
        back_populates="provider",
        cascade="all, delete-orphan",
    )


class ProviderKey(Base):
    __tablename__ = "provider_keys"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    provider_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("providers.id", ondelete="CASCADE"), nullable=False
    )
    label: Mapped[str] = mapped_column(String(100), nullable=False, default="Default Key")
    api_key: Mapped[str] = mapped_column(Text, nullable=False)
    enabled: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    cooldown_until: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    total_requests: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    total_errors: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    last_used_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    provider: Mapped["Provider"] = relationship("Provider", back_populates="keys")


class ModelAlias(Base):
    __tablename__ = "model_aliases"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    alias_name: Mapped[str] = mapped_column(String(120), unique=True, nullable=False)
    description: Mapped[str] = mapped_column(String(255), nullable=False, default="")
    max_context_tokens: Mapped[int] = mapped_column(
        Integer, nullable=False, default=128000
    )
    safe_context_trimming: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False
    )
    supports_function_calling: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    enabled: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )

    routes: Mapped[list["AliasRoute"]] = relationship(
        "AliasRoute",
        back_populates="alias",
        cascade="all, delete-orphan",
        order_by="AliasRoute.priority.asc(), AliasRoute.id.asc()",
    )


class AliasRoute(Base):
    __tablename__ = "alias_routes"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    alias_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("model_aliases.id", ondelete="CASCADE"), nullable=False
    )
    provider_id: Mapped[int] = mapped_column(
        Integer, ForeignKey("providers.id", ondelete="CASCADE"), nullable=False
    )
    upstream_model: Mapped[str] = mapped_column(String(200), nullable=False)
    priority: Mapped[int] = mapped_column(Integer, nullable=False, default=1)
    max_context_tokens: Mapped[int | None] = mapped_column(Integer, nullable=True)
    enabled: Mapped[bool] = mapped_column(Boolean, nullable=False, default=True)

    alias: Mapped["ModelAlias"] = relationship("ModelAlias", back_populates="routes")
    provider: Mapped["Provider"] = relationship("Provider", back_populates="routes")


class ClientApiKey(Base):
    __tablename__ = "client_api_keys"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    label: Mapped[str] = mapped_column(String(100), nullable=False)
    key_hash: Mapped[str] = mapped_column(String(128), unique=True, nullable=False)
    key_prefix: Mapped[str] = mapped_column(String(32), nullable=False)
    rpm_limit: Mapped[int | None] = mapped_column(Integer, nullable=True)
    total_requests: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    total_tokens: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    revoked: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    tag: Mapped[str | None] = mapped_column(String(40), nullable=True)
    tag_color: Mapped[str] = mapped_column(String(20), nullable=False, default="cyan")
    expiry_date: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    last_used_at: Mapped[datetime | None] = mapped_column(
        DateTime(timezone=True), nullable=True
    )
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class RequestLog(Base):
    __tablename__ = "request_logs"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    client_key_label: Mapped[str | None] = mapped_column(String(100), nullable=True)
    endpoint: Mapped[str] = mapped_column(String(64), nullable=False)
    requested_alias: Mapped[str] = mapped_column(String(120), nullable=False)
    routed_provider: Mapped[str | None] = mapped_column(String(100), nullable=True)
    routed_model: Mapped[str | None] = mapped_column(String(200), nullable=True)
    protocol_used: Mapped[str | None] = mapped_column(String(32), nullable=True)
    status_code: Mapped[int] = mapped_column(Integer, nullable=False)
    prompt_tokens: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    completion_tokens: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    total_tokens: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    has_tool_calls: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    fallback_used: Mapped[bool] = mapped_column(Boolean, nullable=False, default=False)
    fallback_reason: Mapped[str | None] = mapped_column(String(255), nullable=True)
    latency_ms: Mapped[int] = mapped_column(Integer, nullable=False, default=0)
    error_message: Mapped[str | None] = mapped_column(Text, nullable=True)
    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, default=utcnow
    )


class SystemSetting(Base):
    __tablename__ = "system_settings"

    key: Mapped[str] = mapped_column(String(64), primary_key=True)
    value: Mapped[str] = mapped_column(Text, nullable=False)


# ---------------------------------------------------------------------------
# Pydantic Schemas (Admin API & Gateway API)
# ---------------------------------------------------------------------------


ProtocolType = Literal["openai", "gemini", "anthropic"]


class AuthLoginRequest(BaseModel):
    password: str = Field(min_length=1, max_length=256)


class ProviderCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    base_url: str = Field(min_length=1, max_length=500)
    protocol: ProtocolType = "openai"
    sanitize_tool_schema: bool = False
    default_headers: dict[str, str] = Field(default_factory=dict)
    enabled: bool = True

    @field_validator("base_url")
    @classmethod
    def validate_url(cls, v: str) -> str:
        cleaned = v.strip().rstrip("/")
        if not (cleaned.startswith("http://") or cleaned.startswith("https://")):
            raise ValueError("base_url must start with http:// or https://")
        return cleaned


class ProviderUpdate(BaseModel):
    name: str | None = Field(default=None, min_length=1, max_length=100)
    base_url: str | None = Field(default=None, min_length=1, max_length=500)
    protocol: ProtocolType | None = None
    sanitize_tool_schema: bool | None = None
    default_headers: dict[str, str] | None = None
    enabled: bool | None = None

    @field_validator("base_url")
    @classmethod
    def validate_url(cls, v: str | None) -> str | None:
        if v is None:
            return None
        cleaned = v.strip().rstrip("/")
        if not (cleaned.startswith("http://") or cleaned.startswith("https://")):
            raise ValueError("base_url must start with http:// or https://")
        return cleaned


class ProviderKeyCreate(BaseModel):
    label: str = Field(default="Key", min_length=1, max_length=100)
    api_key: str = Field(min_length=1, max_length=2000)
    enabled: bool = True


class ProviderKeyUpdate(BaseModel):
    label: str | None = Field(default=None, min_length=1, max_length=100)
    enabled: bool | None = None
    reset_cooldown: bool | None = None


class AliasRouteInput(BaseModel):
    provider_id: int
    upstream_model: str = Field(min_length=1, max_length=200)
    priority: int = Field(default=1, ge=1, le=100)
    max_context_tokens: int | None = Field(default=None, ge=512, le=10000000)
    enabled: bool = True


class ModelAliasCreate(BaseModel):
    alias_name: str = Field(min_length=1, max_length=120)
    description: str = Field(default="", max_length=255)
    max_context_tokens: int = Field(default=128000, ge=512, le=10000000)
    safe_context_trimming: bool = False
    supports_function_calling: bool = True
    enabled: bool = True
    routes: list[AliasRouteInput] = Field(default_factory=list)


class ModelAliasUpdate(BaseModel):
    alias_name: str | None = Field(default=None, min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=255)
    max_context_tokens: int | None = Field(default=None, ge=512, le=10000000)
    safe_context_trimming: bool | None = None
    supports_function_calling: bool | None = None
    enabled: bool | None = None
    routes: list[AliasRouteInput] | None = None


def _parse_optional_expiry(val: Any) -> datetime | None:
    if val is None or val == "":
        return None
    if isinstance(val, datetime):
        return val if val.tzinfo else val.replace(tzinfo=timezone.utc)
    if isinstance(val, str):
        s = val.strip()
        if not s:
            return None
        # Support date-only YYYY-MM-DD as end of day UTC
        if len(s) == 10 and s[4] == "-" and s[7] == "-":
            s = f"{s}T23:59:59+00:00"
        dt = datetime.fromisoformat(s.replace("Z", "+00:00"))
        return dt if dt.tzinfo else dt.replace(tzinfo=timezone.utc)
    raise ValueError("Invalid expiry_date format")


TagColorType = Literal["slate", "emerald", "cyan", "amber", "indigo", "rose", "violet"]


def _normalize_optional_tag(val: Any) -> str | None:
    if val is None:
        return None
    s = str(val).strip()
    if not s:
        return None
    if len(s) > 40:
        raise ValueError("tag must be 40 characters or fewer")
    return s


class ClientKeyCreate(BaseModel):
    label: str = Field(min_length=1, max_length=100)
    rpm_limit: int | None = Field(default=None, ge=1, le=100000)
    expiry_date: datetime | None = None
    tag: str | None = None
    tag_color: TagColorType = "cyan"

    @field_validator("expiry_date", mode="before")
    @classmethod
    def normalize_expiry(cls, v: Any) -> datetime | None:
        return _parse_optional_expiry(v)

    @field_validator("tag", mode="before")
    @classmethod
    def normalize_tag(cls, v: Any) -> str | None:
        return _normalize_optional_tag(v)


class ClientKeyUpdate(BaseModel):
    label: str | None = Field(default=None, min_length=1, max_length=100)
    rpm_limit: int | None = Field(default=None, ge=0, le=100000)
    revoked: bool | None = None
    expiry_date: datetime | None = None
    clear_expiry: bool | None = None
    tag: str | None = None
    tag_color: TagColorType | None = None
    clear_tag: bool | None = None

    @field_validator("expiry_date", mode="before")
    @classmethod
    def normalize_expiry(cls, v: Any) -> datetime | None:
        return _parse_optional_expiry(v)

    @field_validator("tag", mode="before")
    @classmethod
    def normalize_tag(cls, v: Any) -> str | None:
        return _normalize_optional_tag(v)


class SanitizePreviewRequest(BaseModel):
    schema_obj: dict[str, Any]


def mask_secret(secret: str) -> str:
    """Return a masked representation of a secret API key."""
    if not secret:
        return ""
    if len(secret) <= 8:
        return "*" * len(secret)
    return f"{secret[:5]}...{secret[-4:]}"
