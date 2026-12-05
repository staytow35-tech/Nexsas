"""
Hybrid async database configuration for NexusGate AI API Gateway.

Supports:
  - Local development with SQLite: sqlite+aiosqlite:///./gateway.db
  - Cloud Run / production with PostgreSQL: postgresql+asyncpg://...
"""

from __future__ import annotations

import os
from typing import AsyncGenerator
from urllib.parse import parse_qs, urlencode, urlparse, urlunparse

from sqlalchemy import event
from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase


DEFAULT_SQLITE_URL = "sqlite+aiosqlite:///./gateway.db"


def normalize_database_url(raw_url: str | None) -> tuple[str, dict]:
    """Normalize DATABASE_URL for async SQLAlchemy drivers (aiosqlite / asyncpg)."""
    url = (raw_url or "").strip()
    if not url:
        return DEFAULT_SQLITE_URL, {"check_same_thread": False}

    if url.startswith("postgres://"):
        url = "postgresql+asyncpg://" + url[len("postgres://") :]
    elif url.startswith("postgresql://"):
        url = "postgresql+asyncpg://" + url[len("postgresql://") :]
    elif url.startswith("sqlite:///") and not url.startswith("sqlite+aiosqlite:///"):
        url = "sqlite+aiosqlite:///" + url[len("sqlite:///") :]

    connect_args: dict = {}
    if url.startswith("sqlite+aiosqlite"):
        connect_args["check_same_thread"] = False
    elif url.startswith("postgresql+asyncpg"):
        parsed = urlparse(url)
        query_params = parse_qs(parsed.query, keep_blank_values=True)
        # asyncpg uses `ssl="require"` instead of libpq's `sslmode=require`
        sslmode_vals = query_params.pop("sslmode", None)
        query_params.pop("channel_binding", None)
        if sslmode_vals and sslmode_vals[0].lower() in {"require", "verify-ca", "verify-full"}:
            connect_args["ssl"] = "require"
        new_query = urlencode(
            [(k, v) for k, vals in query_params.items() for v in vals]
        )
        url = urlunparse(parsed._replace(query=new_query))

    return url, connect_args


DATABASE_URL, CONNECT_ARGS = normalize_database_url(os.getenv("DATABASE_URL"))
IS_SQLITE = DATABASE_URL.startswith("sqlite")

engine_kwargs: dict = {
    "echo": os.getenv("SQL_ECHO", "false").lower() == "true",
    "pool_pre_ping": True,
    "connect_args": CONNECT_ARGS,
}

if not IS_SQLITE:
    engine_kwargs["pool_size"] = int(os.getenv("DB_POOL_SIZE", "5"))
    engine_kwargs["max_overflow"] = int(os.getenv("DB_MAX_OVERFLOW", "10"))

engine: AsyncEngine = create_async_engine(DATABASE_URL, **engine_kwargs)

if IS_SQLITE:
    @event.listens_for(engine.sync_engine, "connect")
    def _set_sqlite_pragmas(dbapi_connection, _connection_record) -> None:
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL;")
        cursor.execute("PRAGMA synchronous=NORMAL;")
        cursor.execute("PRAGMA foreign_keys=ON;")
        cursor.close()


AsyncSessionLocal = async_sessionmaker(
    bind=engine,
    class_=AsyncSession,
    expire_on_commit=False,
    autoflush=False,
)


class Base(DeclarativeBase):
    """Declarative base for all ORM models."""


async def init_db() -> None:
    """Create all database tables on application startup."""
    import models  # noqa: F401 - ensures ORM models are registered on Base.metadata
    from sqlalchemy import text

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        if IS_SQLITE:
            cols_res = await conn.execute(text("PRAGMA table_info(client_api_keys)"))
            col_names = {row[1] for row in cols_res.fetchall()}
            if "expiry_date" not in col_names:
                await conn.execute(
                    text("ALTER TABLE client_api_keys ADD COLUMN expiry_date DATETIME")
                )
            if "tag" not in col_names:
                await conn.execute(
                    text("ALTER TABLE client_api_keys ADD COLUMN tag VARCHAR(40)")
                )
            if "tag_color" not in col_names:
                await conn.execute(
                    text("ALTER TABLE client_api_keys ADD COLUMN tag_color VARCHAR(20) NOT NULL DEFAULT 'cyan'")
                )
        else:
            await conn.execute(
                text(
                    "ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS expiry_date TIMESTAMPTZ"
                )
            )
            await conn.execute(
                text(
                    "ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS tag VARCHAR(40)"
                )
            )
            await conn.execute(
                text(
                    "ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS tag_color VARCHAR(20) NOT NULL DEFAULT 'cyan'"
                )
            )


async def close_db() -> None:
    """Dispose the async database engine cleanly on shutdown."""
    await engine.dispose()


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """FastAPI dependency yielding an AsyncSession."""
    async with AsyncSessionLocal() as session:
        try:
            yield session
        finally:
            await session.close()
