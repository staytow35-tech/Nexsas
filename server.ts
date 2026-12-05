import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import pg from 'pg';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const localEnvPath = path.resolve(__dirname, '.env');
if (fs.existsSync(localEnvPath)) {
  const parsedEnv = dotenv.parse(fs.readFileSync(localEnvPath, 'utf8'));
  for (const [k, v] of Object.entries(parsedEnv)) {
    const trimmedVal = v.trim();
    const curVal = (process.env[k] || '').trim();
    if (trimmedVal && (!curVal || (k === 'DATABASE_URL' && curVal.startsWith('sqlite')))) {
      process.env[k] = trimmedVal;
    }
  }
}

const PORT = Number(process.env.PORT || 3000);
let SESSION_SECRET = (process.env.SESSION_SECRET || '').trim();
const ADMIN_SESSION_TTL_SEC = Number(process.env.ADMIN_SESSION_TTL_SECONDS || 43200);
const KEY_COOLDOWN_SECONDS = Number(process.env.KEY_COOLDOWN_SECONDS || 60);
const UPSTREAM_TIMEOUT_MS = Number(process.env.UPSTREAM_TIMEOUT_SECONDS || 120) * 1000;
const DB_PATH = path.resolve(__dirname, process.env.SQLITE_PATH || 'gateway.db');

// ---------------------------------------------------------------------------
// Dual Database Adapter (PostgreSQL via pg or SQLite via node:sqlite)
// ---------------------------------------------------------------------------

function normalizeDatabaseUrl(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('postgresql+asyncpg://')) {
    return `postgresql://${trimmed.slice('postgresql+asyncpg://'.length)}`;
  }
  if (trimmed.startsWith('postgres+asyncpg://')) {
    return `postgres://${trimmed.slice('postgres+asyncpg://'.length)}`;
  }
  return trimmed;
}

const DATABASE_URL = normalizeDatabaseUrl(process.env.DATABASE_URL || '');
const IS_POSTGRES =
  DATABASE_URL.startsWith('postgres://') || DATABASE_URL.startsWith('postgresql://');
const dbEngine: 'postgresql' | 'sqlite' = IS_POSTGRES ? 'postgresql' : 'sqlite';

type SqlParam = string | number | bigint | Uint8Array | null;

let pgPool: pg.Pool | null = null;
let sqliteDb: DatabaseSync | null = null;

if (IS_POSTGRES) {
  let cleanConnStr = DATABASE_URL;
  let useSsl = false;
  try {
    const parsed = new URL(DATABASE_URL);
    const host = parsed.hostname.toLowerCase();
    const sslMode = (parsed.searchParams.get('sslmode') || '').toLowerCase();
    if (sslMode !== 'disable' && host !== 'localhost' && host !== '127.0.0.1' && host !== '::1') {
      useSsl = true;
      parsed.searchParams.delete('sslmode');
      cleanConnStr = parsed.toString();
    }
  } catch {
    useSsl = DATABASE_URL.includes('.render.com') || DATABASE_URL.includes('sslmode=require');
  }
  pgPool = new pg.Pool({
    connectionString: cleanConnStr,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000,
  });
  pgPool.on('error', (err) => {
    console.error('PostgreSQL pool error:', err.message);
  });
} else {
  sqliteDb = new DatabaseSync(DB_PATH);
  sqliteDb.exec('PRAGMA journal_mode = WAL;');
  sqliteDb.exec('PRAGMA synchronous = NORMAL;');
  sqliteDb.exec('PRAGMA foreign_keys = ON;');
}

function toPgSql(sql: string): string {
  let out = '';
  let paramIdx = 1;
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < sql.length; i++) {
    const ch = sql[i];
    if (ch === "'" && !inDouble) {
      out += ch;
      if (inSingle && sql[i + 1] === "'") {
        out += "'";
        i++;
      } else {
        inSingle = !inSingle;
      }
      continue;
    }
    if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
      out += ch;
      continue;
    }
    if (ch === '?' && !inSingle && !inDouble) {
      out += `$${paramIdx++}`;
    } else {
      out += ch;
    }
  }
  return out;
}

async function dbGet<T = Record<string, unknown>>(
  sql: string,
  ...params: SqlParam[]
): Promise<T | undefined> {
  if (IS_POSTGRES && pgPool) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows[0] as T | undefined;
  }
  return sqliteDb!.prepare(sql).get(...params) as T | undefined;
}

async function dbAll<T = Record<string, unknown>>(
  sql: string,
  ...params: SqlParam[]
): Promise<T[]> {
  if (IS_POSTGRES && pgPool) {
    const res = await pgPool.query(toPgSql(sql), params);
    return res.rows as T[];
  }
  return sqliteDb!.prepare(sql).all(...params) as T[];
}

async function dbRun(
  sql: string,
  ...params: SqlParam[]
): Promise<{ changes: number; lastInsertRowid: number }> {
  if (IS_POSTGRES && pgPool) {
    let pgSql = toPgSql(sql).trim().replace(/;+$/, '');
    const isInsert = /^\s*INSERT\s+INTO\s+/i.test(pgSql);
    const hasReturning = /\bRETURNING\b/i.test(pgSql);
    const isSystemSettings = /^\s*INSERT\s+INTO\s+system_settings\b/i.test(pgSql);
    const hasOnConflict = /\bON\s+CONFLICT\b/i.test(pgSql);
    if (isInsert && !hasReturning && !isSystemSettings && !hasOnConflict) {
      pgSql = `${pgSql} RETURNING id`;
    }
    const res = await pgPool.query(pgSql, params);
    const insertedId = res.rows[0]?.id !== undefined ? Number(res.rows[0].id) : 0;
    return {
      changes: res.rowCount ?? 0,
      lastInsertRowid: insertedId,
    };
  }
  const info = sqliteDb!.prepare(sql).run(...params);
  return {
    changes: Number(info.changes ?? 0),
    lastInsertRowid: Number(info.lastInsertRowid ?? 0),
  };
}

async function dbExec(sql: string): Promise<void> {
  if (IS_POSTGRES && pgPool) {
    await pgPool.query(sql);
    return;
  }
  sqliteDb!.exec(sql);
}

const asyncHandler =
  (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((err) => {
      console.error('Unhandled route error:', err);
      if (!res.headersSent) {
        res.status(500).json({ detail: (err as Error).message || 'Internal server error' });
      } else {
        next(err);
      }
    });
  };

async function initDatabase(): Promise<void> {
  const PK = IS_POSTGRES ? 'SERIAL PRIMARY KEY' : 'INTEGER PRIMARY KEY AUTOINCREMENT';

  await dbExec(`
    CREATE TABLE IF NOT EXISTS providers (
      id ${PK},
      name TEXT UNIQUE NOT NULL,
      base_url TEXT NOT NULL,
      protocol TEXT NOT NULL DEFAULT 'openai',
      sanitize_tool_schema INTEGER NOT NULL DEFAULT 0,
      default_headers_json TEXT NOT NULL DEFAULT '{}',
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS provider_keys (
      id ${PK},
      provider_id INTEGER NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
      label TEXT NOT NULL DEFAULT 'Default Key',
      api_key TEXT NOT NULL,
      enabled INTEGER NOT NULL DEFAULT 1,
      cooldown_until TEXT,
      total_requests INTEGER NOT NULL DEFAULT 0,
      total_errors INTEGER NOT NULL DEFAULT 0,
      last_used_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS model_aliases (
      id ${PK},
      alias_name TEXT UNIQUE NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      max_context_tokens INTEGER NOT NULL DEFAULT 128000,
      safe_context_trimming INTEGER NOT NULL DEFAULT 0,
      supports_function_calling INTEGER NOT NULL DEFAULT 1,
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS alias_routes (
      id ${PK},
      alias_id INTEGER NOT NULL REFERENCES model_aliases(id) ON DELETE CASCADE,
      provider_id INTEGER NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
      upstream_model TEXT NOT NULL,
      priority INTEGER NOT NULL DEFAULT 1,
      max_context_tokens INTEGER,
      enabled INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS client_api_keys (
      id ${PK},
      label TEXT NOT NULL,
      key_hash TEXT UNIQUE NOT NULL,
      key_prefix TEXT NOT NULL,
      rpm_limit INTEGER,
      total_requests INTEGER NOT NULL DEFAULT 0,
      total_tokens INTEGER NOT NULL DEFAULT 0,
      revoked INTEGER NOT NULL DEFAULT 0,
      tag TEXT,
      tag_color TEXT NOT NULL DEFAULT 'cyan',
      expiry_date TEXT,
      last_used_at TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS request_logs (
      id ${PK},
      client_key_label TEXT,
      endpoint TEXT NOT NULL,
      requested_alias TEXT NOT NULL,
      routed_provider TEXT,
      routed_model TEXT,
      protocol_used TEXT,
      status_code INTEGER NOT NULL,
      prompt_tokens INTEGER NOT NULL DEFAULT 0,
      completion_tokens INTEGER NOT NULL DEFAULT 0,
      total_tokens INTEGER NOT NULL DEFAULT 0,
      has_tool_calls INTEGER NOT NULL DEFAULT 0,
      fallback_used INTEGER NOT NULL DEFAULT 0,
      fallback_reason TEXT,
      latency_ms INTEGER NOT NULL DEFAULT 0,
      error_message TEXT,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS system_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS webhooks (
      id ${PK},
      url TEXT NOT NULL,
      secret TEXT DEFAULT '',
      events_json TEXT NOT NULL DEFAULT '["key_cooldown","error_spike","unauthorized_access"]',
      enabled INTEGER NOT NULL DEFAULT 1,
      last_event TEXT,
      last_triggered_at TEXT,
      total_triggers INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  if (IS_POSTGRES) {
    await dbExec(`
      ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS expiry_date TEXT;
      ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS tag TEXT;
      ALTER TABLE client_api_keys ADD COLUMN IF NOT EXISTS tag_color TEXT NOT NULL DEFAULT 'cyan';
      ALTER TABLE webhooks ADD COLUMN IF NOT EXISTS events_json TEXT NOT NULL DEFAULT '["key_cooldown","error_spike","unauthorized_access"]';
      ALTER TABLE webhooks ADD COLUMN IF NOT EXISTS last_event TEXT;
    `);
  } else {
    const cols = await dbAll<{ name: string }>('PRAGMA table_info(client_api_keys)');
    const colNames = new Set(cols.map((c) => c.name));
    if (!colNames.has('expiry_date')) {
      await dbExec('ALTER TABLE client_api_keys ADD COLUMN expiry_date TEXT;');
    }
    if (!colNames.has('tag')) {
      await dbExec('ALTER TABLE client_api_keys ADD COLUMN tag TEXT;');
    }
    if (!colNames.has('tag_color')) {
      await dbExec("ALTER TABLE client_api_keys ADD COLUMN tag_color TEXT NOT NULL DEFAULT 'cyan';");
    }

    const whCols = await dbAll<{ name: string }>('PRAGMA table_info(webhooks)');
    const whColNames = new Set(whCols.map((c) => c.name));
    if (!whColNames.has('events_json')) {
      await dbExec(
        "ALTER TABLE webhooks ADD COLUMN events_json TEXT NOT NULL DEFAULT '[\"key_cooldown\",\"error_spike\",\"unauthorized_access\"]';"
      );
    }
    if (!whColNames.has('last_event')) {
      await dbExec('ALTER TABLE webhooks ADD COLUMN last_event TEXT;');
    }
  }

  // Repair accidental dashboard URLs saved as API base_urls
  const dashboardUrlRepairs: Array<[string, string]> = [
    ['platform.openai.com', 'https://api.openai.com/v1'],
    ['console.anthropic.com', 'https://api.anthropic.com/v1'],
    ['console.groq.com', 'https://api.groq.com/openai/v1'],
    ['aistudio.google.com', 'https://generativelanguage.googleapis.com/v1beta'],
  ];
  const existingProviders = await dbAll<{ id: number; base_url: string }>(
    'SELECT id, base_url FROM providers'
  );
  for (const row of existingProviders) {
    try {
      const host = new URL(row.base_url).hostname.toLowerCase();
      const match = dashboardUrlRepairs.find(([badHost]) => host === badHost);
      if (match) {
        await dbRun('UPDATE providers SET base_url = ? WHERE id = ?', match[1], row.id);
      }
    } catch {
      // ignore invalid URLs here
    }
  }

  // Startup route repairs & fallback route seeding
  try {
    const provs = await dbAll<{ id: number; name: string }>('SELECT id, name FROM providers');
    const pMap = new Map(provs.map((p) => [p.name, p.id]));
    const geminiId = pMap.get('Google Gemini (Native)');
    const groqId = pMap.get('Groq');
    const aionId = pMap.get('AionLabs');

    if (groqId) {
      await dbRun(
        "UPDATE alias_routes SET upstream_model = 'qwen/qwen3.8-27b' WHERE provider_id = ? AND upstream_model = 'qwen/qwen3-32b'",
        groqId
      );
    }

    const testKeyRaw = 'sk-agent-playground-test-key-12345';
    const testKeyHash = crypto.createHash('sha256').update(testKeyRaw, 'utf8').digest('hex');
    const existingTestKey = await dbGet<{ id: number }>(
      'SELECT id FROM client_api_keys WHERE key_hash = ?',
      testKeyHash
    );
    if (!existingTestKey) {
      await dbRun(
        'INSERT INTO client_api_keys (label, key_hash, key_prefix, rpm_limit, total_requests, total_tokens, revoked, tag, tag_color, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON CONFLICT (key_hash) DO NOTHING',
        'Playground Master Key',
        testKeyHash,
        'sk-agent-playground-test-key-12345',
        null,
        0,
        0,
        0,
        'Playground',
        'amber',
        new Date().toISOString()
      );
    }

    const smart = await dbGet<{ id: number }>(
      "SELECT id FROM model_aliases WHERE alias_name = 'agent-smart'"
    );
    if (!smart) {
      await dbRun(
        'INSERT INTO model_aliases (alias_name, description, max_context_tokens, safe_context_trimming, supports_function_calling, enabled, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        'agent-smart',
        'Smart auto-fallback routing across top LLM providers',
        128000,
        1,
        1,
        1,
        new Date().toISOString()
      );
    }

    const ensureRoute = async (
      aliasName: string,
      provId: number | undefined,
      modelName: string,
      prio: number
    ) => {
      if (!provId) return;
      const a = await dbGet<{ id: number }>(
        'SELECT id FROM model_aliases WHERE alias_name = ?',
        aliasName
      );
      if (!a) return;
      const existing = await dbGet<{ id: number }>(
        'SELECT id FROM alias_routes WHERE alias_id = ? AND provider_id = ?',
        a.id,
        provId
      );
      if (!existing) {
        await dbRun(
          'INSERT INTO alias_routes (alias_id, provider_id, upstream_model, priority, max_context_tokens, enabled) VALUES (?, ?, ?, ?, ?, ?)',
          a.id,
          provId,
          modelName,
          prio,
          128000,
          1
        );
      }
    };

    if (geminiId) {
      await ensureRoute('agent-secend', geminiId, 'gemini-2.5-flash', 2);
      await ensureRoute('agent-fast', geminiId, 'gemini-2.5-flash', 2);
      await ensureRoute('agent-smart', geminiId, 'gemini-2.5-flash', 1);
      await ensureRoute('agent-thard', geminiId, 'gemini-2.5-flash', 1);
    }
    if (groqId) {
      await ensureRoute('agent-secend', groqId, 'qwen/qwen3.8-27b', 3);
      await ensureRoute('agent-smart', groqId, 'qwen/qwen3.8-27b', 2);
      await ensureRoute('agent-thard', groqId, 'qwen/qwen3.8-27b', 2);
    }
    if (aionId) {
      await ensureRoute('agent-secend', aionId, 'aion-labs/aion-2.0', 4);
      await ensureRoute('agent-fast', aionId, 'aion-labs/aion-2.0', 3);
      await ensureRoute('agent-smart', aionId, 'aion-labs/aion-2.0', 3);
      await ensureRoute('agent-thard', aionId, 'aion-labs/aion-2.0', 3);
    }
  } catch (err) {
    console.error('Startup route repair error:', err);
  }

  if (!SESSION_SECRET) {
    const existingSecret = await dbGet<{ value: string }>(
      "SELECT value FROM system_settings WHERE key = 'session_secret'"
    );
    if (existingSecret?.value) {
      SESSION_SECRET = existingSecret.value;
    } else {
      SESSION_SECRET = crypto.randomBytes(32).toString('hex');
      await dbRun(
        'INSERT INTO system_settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value',
        'session_secret',
        SESSION_SECRET
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Helpers: Security, Masking & SSRF Validation
// ---------------------------------------------------------------------------

function nowIso(): string {
  return new Date().toISOString();
}

function maskSecret(secret: string): string {
  if (!secret) return '';
  if (secret.length <= 8) return '*'.repeat(secret.length);
  return `${secret.slice(0, 5)}...${secret.slice(-4)}`;
}

function hashClientKey(rawKey: string): string {
  return crypto.createHash('sha256').update(rawKey, 'utf8').digest('hex');
}

function hashAdminPassword(password: string): string {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(password, salt, 32, { N: 16384, r: 8, p: 1 });
  return `scrypt$${salt.toString('base64')}$${derived.toString('base64')}`;
}

function verifyAdminPasswordHash(password: string, storedHash: string): boolean {
  try {
    const parts = storedHash.split('$');
    if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
    const salt = Buffer.from(parts[1], 'base64');
    const expected = Buffer.from(parts[2], 'base64');
    const actual = crypto.scryptSync(password, salt, 32, { N: 16384, r: 8, p: 1 });
    return actual.length === expected.length && crypto.timingSafeEqual(actual, expected);
  } catch {
    return false;
  }
}

function compareConstantTime(a: string, b: string): boolean {
  const ha = crypto.createHash('sha256').update(a, 'utf8').digest();
  const hb = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(ha, hb);
}

function issueAdminToken(): string {
  const exp = Math.floor(Date.now() / 1000) + ADMIN_SESSION_TTL_SEC;
  const payloadB64 = Buffer.from(
    JSON.stringify({ exp, nonce: crypto.randomBytes(8).toString('hex') }),
    'utf8'
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payloadB64).digest('hex');
  return `${payloadB64}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  try {
    const dotIdx = token.indexOf('.');
    if (dotIdx <= 0) return false;
    const payloadB64 = token.slice(0, dotIdx);
    const sig = token.slice(dotIdx + 1);
    const expectedSig = crypto
      .createHmac('sha256', SESSION_SECRET)
      .update(payloadB64)
      .digest('hex');
    if (sig.length !== expectedSig.length) return false;
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expectedSig))) return false;
    const data = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8')) as {
      exp?: number;
    };
    return Number(data.exp || 0) > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

function extractBearer(req: Request): string | null {
  const auth = req.header('authorization');
  if (auth) {
    const parts = auth.trim().split(/\s+/);
    if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
      return parts[1].trim();
    }
  }
  const xApiKey = req.header('x-api-key');
  return xApiKey ? xApiKey.trim() : null;
}

const BLOCKED_HOSTS = new Set([
  'metadata.google.internal',
  'metadata',
  '169.254.169.254',
  '100.100.100.200',
]);

const DASHBOARD_TO_API_BASE_URL: Record<string, string> = {
  'platform.openai.com': 'https://api.openai.com/v1',
  'console.anthropic.com': 'https://api.anthropic.com/v1',
  'console.groq.com': 'https://api.groq.com/openai/v1',
  'aistudio.google.com': 'https://generativelanguage.googleapis.com/v1beta',
};

function validateUpstreamBaseUrl(rawUrl: string): string {
  const parsed = new URL(rawUrl.trim());
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('base_url must start with http:// or https://');
  }
  const host = parsed.hostname.toLowerCase();
  if (BLOCKED_HOSTS.has(host) || host.startsWith('169.254.')) {
    throw new Error(`Blocked metadata host: ${host}`);
  }
  if (DASHBOARD_TO_API_BASE_URL[host]) {
    return DASHBOARD_TO_API_BASE_URL[host];
  }
  return rawUrl.trim().replace(/\/+$/, '');
}

// ---------------------------------------------------------------------------
// JSON Schema Sanitizer (mirrors schema_sanitizer.py)
// ---------------------------------------------------------------------------

const UNSUPPORTED_SCHEMA_KEYS = new Set([
  '$schema',
  '$id',
  '$comment',
  '$vocabulary',
  '$dynamicRef',
  '$dynamicAnchor',
  '$defs',
  'definitions',
  'additionalProperties',
  'unevaluatedProperties',
  'unevaluatedItems',
  'patternProperties',
  'dependentRequired',
  'dependentSchemas',
  'dependencies',
  'propertyNames',
  'strict',
  'examples',
  'readOnly',
  'writeOnly',
  'deprecated',
  'contentMediaType',
  'contentEncoding',
  'if',
  'then',
  'else',
  'not',
  'allOf',
  'exclusiveMinimum',
  'exclusiveMaximum',
  'multipleOf',
  'minProperties',
  'maxProperties',
  'minContains',
  'maxContains',
  'uniqueItems',
]);

const GEMINI_STRING_FORMATS = new Set(['enum', 'date-time']);

function inferType(val: unknown): string {
  if (typeof val === 'boolean') return 'boolean';
  if (typeof val === 'number') return Number.isInteger(val) ? 'integer' : 'number';
  if (Array.isArray(val)) return 'array';
  if (val && typeof val === 'object') return 'object';
  return 'string';
}

function resolveSchemaRef(ref: string, defs: Record<string, unknown>): Record<string, unknown> | null {
  if (!ref.startsWith('#/')) return null;
  const parts = ref.slice(2).split('/');
  if (parts.length >= 2 && (parts[0] === '$defs' || parts[0] === 'definitions')) {
    const target = defs[parts[1]];
    if (target && typeof target === 'object' && !Array.isArray(target)) {
      return structuredClone(target) as Record<string, unknown>;
    }
  }
  return null;
}

function sanitizeSchemaNode(
  node: unknown,
  defs: Record<string, unknown>,
  geminiNative: boolean,
  seenRefs = new Set<string>()
): Record<string, unknown> {
  if (!node || typeof node !== 'object' || Array.isArray(node)) {
    return { type: 'string' };
  }
  const seen = new Set(seenRefs);
  let work = structuredClone(node) as Record<string, unknown>;

  if (typeof work.$ref === 'string') {
    const ref = work.$ref;
    delete work.$ref;
    if (!seen.has(ref)) {
      const resolved = resolveSchemaRef(ref, defs);
      if (resolved) {
        seen.add(ref);
        const siblingDesc = work.description;
        work = { ...resolved, ...work };
        if (siblingDesc) work.description = siblingDesc;
      }
    }
  }

  if (Array.isArray(work.allOf)) {
    const mergedProps: Record<string, unknown> = {};
    const mergedReq: string[] = [];
    for (const sub of work.allOf) {
      if (sub && typeof sub === 'object') {
        const cleanedSub = sanitizeSchemaNode(sub, defs, geminiNative, seen);
        if (cleanedSub.properties && typeof cleanedSub.properties === 'object') {
          Object.assign(mergedProps, cleanedSub.properties);
        }
        if (Array.isArray(cleanedSub.required)) {
          for (const req of cleanedSub.required) mergedReq.push(String(req));
        }
        if (cleanedSub.type && !work.type) work.type = cleanedSub.type;
        if (cleanedSub.description && !work.description) work.description = cleanedSub.description;
      }
    }
    if (Object.keys(mergedProps).length > 0) {
      if (!work.type) work.type = 'object';
      work.properties = {
        ...mergedProps,
        ...((work.properties as Record<string, unknown>) || {}),
      };
    }
    if (mergedReq.length > 0) {
      const existingReq = Array.isArray(work.required) ? (work.required as string[]) : [];
      work.required = Array.from(new Set([...existingReq, ...mergedReq]));
    }
  }

  let nullable = false;
  for (const unionKey of ['anyOf', 'oneOf']) {
    if (Array.isArray(work[unionKey])) {
      const branches = work[unionKey] as unknown[];
      delete work[unionKey];
      const nonNull: Record<string, unknown>[] = [];
      for (const b of branches) {
        if (!b || typeof b !== 'object' || Array.isArray(b)) continue;
        if ((b as Record<string, unknown>).type === 'null') {
          nullable = true;
        } else {
          nonNull.push(b as Record<string, unknown>);
        }
      }
      if (nonNull.length > 0) {
        const chosen =
          nonNull.find((c) => c.type === 'object' && 'properties' in c) || nonNull[0];
        const desc = work.description;
        work = { ...structuredClone(chosen), ...work };
        if (desc) work.description = desc;
      }
    }
  }

  if ('const' in work) {
    const constVal = work.const;
    delete work.const;
    if (constVal !== null && constVal !== undefined) {
      work.enum = [constVal];
      if (!work.type) work.type = inferType(constVal);
    }
  }

  if (Array.isArray(work.type)) {
    const types = work.type as string[];
    if (types.includes('null')) nullable = true;
    const nonNullTypes = types.filter((t) => t !== 'null');
    work.type = nonNullTypes[0] || 'string';
  }

  if ('default' in work) {
    const defVal = work.default;
    delete work.default;
    if (defVal !== null && defVal !== undefined && typeof defVal !== 'object') {
      const desc = String(work.description || '').trim();
      const hint = `(default: ${String(defVal)})`;
      if (!desc.includes(hint)) {
        work.description = `${desc} ${hint}`.trim();
      }
    }
  }

  for (const bad of UNSUPPORTED_SCHEMA_KEYS) {
    delete work[bad];
  }

  if (!work.type) {
    if (work.properties) work.type = 'object';
    else if (work.items) work.type = 'array';
    else if (Array.isArray(work.enum) && work.enum.length > 0) work.type = inferType(work.enum[0]);
    else work.type = 'string';
  }

  if (work.type === 'string') {
    if (typeof work.format === 'string' && !GEMINI_STRING_FORMATS.has(work.format)) {
      delete work.format;
    }
  } else {
    delete work.format;
  }

  if (Array.isArray(work.enum)) {
    if (work.type === 'string') {
      work.enum = (work.enum as unknown[])
        .filter((x) => x !== null && x !== undefined)
        .map((x) => String(x));
    }
    if ((work.enum as unknown[]).length === 0) delete work.enum;
  }

  if (work.type === 'object') {
    const rawProps = work.properties;
    if (rawProps && typeof rawProps === 'object' && !Array.isArray(rawProps) && Object.keys(rawProps).length > 0) {
      const cleanProps: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(rawProps)) {
        cleanProps[k] = sanitizeSchemaNode(v, defs, geminiNative, seen);
      }
      work.properties = cleanProps;
      if (Array.isArray(work.required)) {
        const validReq = (work.required as string[]).filter((r) => r in cleanProps);
        if (validReq.length > 0) work.required = validReq;
        else delete work.required;
      }
    } else {
      delete work.properties;
      delete work.required;
      if (geminiNative) work.type = 'string';
    }
  }

  if (work.type === 'array') {
    let rawItems = work.items;
    if (Array.isArray(rawItems)) rawItems = rawItems[0] || { type: 'string' };
    work.items =
      rawItems && typeof rawItems === 'object'
        ? sanitizeSchemaNode(rawItems, defs, geminiNative, seen)
        : { type: 'string' };
  }

  if (nullable && geminiNative) work.nullable = true;
  else delete work.nullable;

  if (geminiNative) {
    for (const k of [
      'title',
      'minLength',
      'maxLength',
      'pattern',
      'minimum',
      'maximum',
      'minItems',
      'maxItems',
    ]) {
      delete work[k];
    }
  }

  return work;
}

function sanitizeJsonSchema(
  schema: Record<string, unknown> | undefined | null,
  geminiNative = false
): Record<string, unknown> | null {
  if (!schema || typeof schema !== 'object') {
    return geminiNative ? null : { type: 'object', properties: {} };
  }
  const defs: Record<string, unknown> = {
    ...((schema.$defs as Record<string, unknown>) || {}),
    ...((schema.definitions as Record<string, unknown>) || {}),
  };

  if (
    schema.type === 'object' &&
    (!schema.properties || Object.keys(schema.properties as object).length === 0) &&
    !schema.allOf &&
    !schema.$ref
  ) {
    return geminiNative ? null : { type: 'object', properties: {} };
  }

  let cleaned = sanitizeSchemaNode(schema, defs, geminiNative);
  if (cleaned.type !== 'object') cleaned = { type: 'object', properties: {} };
  if (geminiNative && !cleaned.properties) return null;
  return cleaned;
}

function sanitizeOpenAiTools(
  tools: Array<Record<string, unknown>> | undefined,
  geminiNative = false
): Array<Record<string, unknown>> | undefined {
  if (!tools) return tools;
  return tools.map((tool) => {
    const copy = structuredClone(tool);
    if (copy.type === 'function' && copy.function && typeof copy.function === 'object') {
      const fn = copy.function as Record<string, unknown>;
      delete fn.strict;
      const cleaned = sanitizeJsonSchema(
        fn.parameters as Record<string, unknown> | undefined,
        geminiNative
      );
      if (cleaned === null) delete fn.parameters;
      else fn.parameters = cleaned;
    }
    return copy;
  });
}

// ---------------------------------------------------------------------------
// Anthropic Adapter (mirrors anthropic_adapter.py)
// ---------------------------------------------------------------------------

function stringifyContent(content: unknown): string {
  if (content === null || content === undefined) return '';
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          const obj = item as Record<string, unknown>;
          if (obj.type === 'text') return String(obj.text || '');
          return JSON.stringify(obj);
        }
        return String(item);
      })
      .filter(Boolean)
      .join('\n');
  }
  if (typeof content === 'object') return JSON.stringify(content);
  return String(content);
}

function anthropicToOpenaiRequest(payload: Record<string, unknown>): Record<string, unknown> {
  const messages: Array<Record<string, unknown>> = [];
  if (payload.system) {
    const sysText = stringifyContent(payload.system);
    if (sysText) messages.push({ role: 'system', content: sysText });
  }

  for (const rawMsg of (payload.messages as Array<Record<string, unknown>>) || []) {
    const role = String(rawMsg.role || 'user');
    const content = rawMsg.content;
    if (typeof content === 'string') {
      messages.push({ role, content });
      continue;
    }
    if (!Array.isArray(content)) {
      messages.push({ role, content: stringifyContent(content) });
      continue;
    }

    if (role === 'assistant') {
      const textParts: string[] = [];
      const toolCalls: Array<Record<string, unknown>> = [];
      for (const block of content as Array<Record<string, unknown>>) {
        if (!block || typeof block !== 'object') continue;
        if (block.type === 'text') {
          textParts.push(String(block.text || ''));
        } else if (block.type === 'tool_use') {
          const tcId = String(block.id || `call_${crypto.randomBytes(8).toString('hex')}`);
          const tcInput = block.input;
          toolCalls.push({
            id: tcId,
            type: 'function',
            function: {
              name: String(block.name || ''),
              arguments:
                typeof tcInput === 'string'
                  ? tcInput
                  : JSON.stringify(tcInput !== undefined ? tcInput : {}),
            },
          });
        }
      }
      const msgObj: Record<string, unknown> = {
        role: 'assistant',
        content: textParts.length > 0 ? textParts.join('\n') : toolCalls.length > 0 ? null : '',
      };
      if (toolCalls.length > 0) msgObj.tool_calls = toolCalls;
      messages.push(msgObj);
    } else {
      const userParts: Array<Record<string, unknown>> = [];
      for (const block of content as Array<Record<string, unknown>>) {
        if (!block || typeof block !== 'object') continue;
        if (block.type === 'tool_result') {
          let resultContent = stringifyContent(block.content);
          if (block.is_error && resultContent) resultContent = `ERROR: ${resultContent}`;
          messages.push({
            role: 'tool',
            tool_call_id: String(block.tool_use_id || ''),
            content: resultContent || '(empty tool result)',
          });
        } else if (block.type === 'text') {
          userParts.push({ type: 'text', text: String(block.text || '') });
        } else if (block.type === 'image') {
          const src = (block.source as Record<string, unknown>) || {};
          if (src.type === 'base64') {
            userParts.push({
              type: 'image_url',
              image_url: {
                url: `data:${String(src.media_type || 'image/png')};base64,${String(src.data || '')}`,
              },
            });
          } else if (src.type === 'url') {
            userParts.push({ type: 'image_url', image_url: { url: String(src.url || '') } });
          }
        }
      }
      if (userParts.length === 1 && userParts[0].type === 'text') {
        messages.push({ role: 'user', content: userParts[0].text });
      } else if (userParts.length > 0) {
        messages.push({ role: 'user', content: userParts });
      }
    }
  }

  const out: Record<string, unknown> = {
    model: payload.model || '',
    messages,
    stream: Boolean(payload.stream),
  };
  if (payload.max_tokens !== undefined) out.max_tokens = payload.max_tokens;
  if (payload.temperature !== undefined) out.temperature = payload.temperature;
  if (payload.top_p !== undefined) out.top_p = payload.top_p;
  if (payload.stop_sequences) out.stop = payload.stop_sequences;

  if (Array.isArray(payload.tools) && payload.tools.length > 0) {
    out.tools = (payload.tools as Array<Record<string, unknown>>)
      .filter((t) => t && t.name)
      .map((t) => ({
        type: 'function',
        function: {
          name: t.name,
          description: t.description || undefined,
          parameters: t.input_schema || { type: 'object', properties: {} },
        },
      }));
  }

  const tc = payload.tool_choice as Record<string, unknown> | undefined;
  if (tc && typeof tc === 'object') {
    if (tc.type === 'auto') out.tool_choice = 'auto';
    else if (tc.type === 'any') out.tool_choice = 'required';
    else if (tc.type === 'none') out.tool_choice = 'none';
    else if (tc.type === 'tool' && tc.name) {
      out.tool_choice = { type: 'function', function: { name: tc.name } };
    }
  }
  return out;
}

function mapFinishReasonToAnthropic(reason?: string | null): string {
  const map: Record<string, string> = {
    stop: 'end_turn',
    tool_calls: 'tool_use',
    function_call: 'tool_use',
    length: 'max_tokens',
    content_filter: 'refusal',
  };
  return map[reason || 'stop'] || 'end_turn';
}

function openaiToAnthropicResponse(
  openaiResp: Record<string, unknown>,
  requestedModel: string
): Record<string, unknown> {
  const choices = (openaiResp.choices as Array<Record<string, unknown>>) || [{}];
  const choice = choices[0] || {};
  const msg = (choice.message as Record<string, unknown>) || {};
  const contentBlocks: Array<Record<string, unknown>> = [];

  if (typeof msg.content === 'string' && msg.content) {
    contentBlocks.push({ type: 'text', text: msg.content });
  }
  for (const tc of (msg.tool_calls as Array<Record<string, unknown>>) || []) {
    const fn = (tc.function as Record<string, unknown>) || {};
    let parsedInput: unknown = {};
    try {
      parsedInput =
        typeof fn.arguments === 'string'
          ? JSON.parse(fn.arguments || '{}')
          : fn.arguments || {};
      if (!parsedInput || typeof parsedInput !== 'object' || Array.isArray(parsedInput)) {
        parsedInput = { value: parsedInput };
      }
    } catch {
      parsedInput = { raw: fn.arguments };
    }
    contentBlocks.push({
      type: 'tool_use',
      id: tc.id || `toolu_${crypto.randomBytes(8).toString('hex')}`,
      name: fn.name || 'unknown_tool',
      input: parsedInput,
    });
  }
  if (contentBlocks.length === 0) contentBlocks.push({ type: 'text', text: '' });

  const usage = (openaiResp.usage as Record<string, number>) || {};
  let finishReason = choice.finish_reason as string | undefined;
  if (Array.isArray(msg.tool_calls) && msg.tool_calls.length > 0 && !finishReason) {
    finishReason = 'tool_calls';
  }

  return {
    id: openaiResp.id || `msg_${crypto.randomBytes(10).toString('hex')}`,
    type: 'message',
    role: 'assistant',
    model: requestedModel,
    content: contentBlocks,
    stop_reason: mapFinishReasonToAnthropic(finishReason),
    stop_sequence: null,
    usage: {
      input_tokens: Number(usage.prompt_tokens || 0),
      output_tokens: Number(usage.completion_tokens || 0),
    },
  };
}

function openaiToAnthropicRequest(openaiPayload: Record<string, unknown>): Record<string, unknown> {
  const systemParts: string[] = [];
  const antMessages: Array<Record<string, unknown>> = [];

  for (const msg of (openaiPayload.messages as Array<Record<string, unknown>>) || []) {
    const role = msg.role;
    const content = msg.content;
    if (role === 'system') {
      const txt = stringifyContent(content);
      if (txt) systemParts.push(txt);
      continue;
    }
    if (role === 'assistant') {
      const blocks: Array<Record<string, unknown>> = [];
      if (typeof content === 'string' && content) blocks.push({ type: 'text', text: content });
      for (const tc of (msg.tool_calls as Array<Record<string, unknown>>) || []) {
        const fn = (tc.function as Record<string, unknown>) || {};
        let parsed: Record<string, unknown> = {};
        try {
          const p = typeof fn.arguments === 'string' ? JSON.parse(fn.arguments || '{}') : fn.arguments;
          parsed = p && typeof p === 'object' && !Array.isArray(p) ? p : { value: p };
        } catch {
          parsed = {};
        }
        blocks.push({
          type: 'tool_use',
          id: tc.id || `toolu_${crypto.randomBytes(8).toString('hex')}`,
          name: fn.name || 'tool',
          input: parsed,
        });
      }
      if (blocks.length === 0) blocks.push({ type: 'text', text: '' });
      antMessages.push({ role: 'assistant', content: blocks });
    } else if (role === 'tool') {
      const block = {
        type: 'tool_result',
        tool_use_id: msg.tool_call_id || '',
        content: stringifyContent(content),
      };
      const last = antMessages[antMessages.length - 1];
      if (last && last.role === 'user' && Array.isArray(last.content)) {
        (last.content as unknown[]).push(block);
      } else {
        antMessages.push({ role: 'user', content: [block] });
      }
    } else {
      const blocks: Array<Record<string, unknown>> = [];
      if (typeof content === 'string') {
        blocks.push({ type: 'text', text: content });
      } else if (Array.isArray(content)) {
        for (const p of content as Array<Record<string, unknown>>) {
          if (p.type === 'text') blocks.push({ type: 'text', text: String(p.text || '') });
          else if (p.type === 'image_url') {
            const url = String(((p.image_url as Record<string, unknown>) || {}).url || '');
            if (url.startsWith('data:') && url.includes(';base64,')) {
              const [header, b64] = url.split(';base64,', 2);
              blocks.push({
                type: 'image',
                source: { type: 'base64', media_type: header.replace('data:', ''), data: b64 },
              });
            } else if (url) {
              blocks.push({ type: 'image', source: { type: 'url', url } });
            }
          }
        }
      }
      if (blocks.length === 0) blocks.push({ type: 'text', text: stringifyContent(content) });
      const last = antMessages[antMessages.length - 1];
      if (last && last.role === 'user' && Array.isArray(last.content)) {
        (last.content as unknown[]).push(...blocks);
      } else {
        antMessages.push({ role: 'user', content: blocks });
      }
    }
  }

  const req: Record<string, unknown> = {
    model: openaiPayload.model || '',
    messages: antMessages,
    max_tokens: Number(openaiPayload.max_tokens || 4096),
    stream: Boolean(openaiPayload.stream),
  };
  if (systemParts.length > 0) req.system = systemParts.join('\n\n');
  if (openaiPayload.temperature !== undefined) req.temperature = openaiPayload.temperature;
  if (openaiPayload.top_p !== undefined) req.top_p = openaiPayload.top_p;
  if (openaiPayload.stop) {
    req.stop_sequences = Array.isArray(openaiPayload.stop)
      ? openaiPayload.stop
      : [openaiPayload.stop];
  }
  if (Array.isArray(openaiPayload.tools) && openaiPayload.tools.length > 0) {
    req.tools = (openaiPayload.tools as Array<Record<string, unknown>>).map((t) => {
      const fn = (t.function as Record<string, unknown>) || {};
      return {
        name: fn.name || '',
        description: fn.description || '',
        input_schema: fn.parameters || { type: 'object', properties: {} },
      };
    });
  }
  const tc = openaiPayload.tool_choice;
  if (tc === 'auto') req.tool_choice = { type: 'auto' };
  else if (tc === 'required') req.tool_choice = { type: 'any' };
  else if (tc === 'none') req.tool_choice = { type: 'none' };
  else if (tc && typeof tc === 'object' && (tc as Record<string, unknown>).type === 'function') {
    const fn = (tc as Record<string, unknown>).function as Record<string, unknown> | undefined;
    if (fn?.name) req.tool_choice = { type: 'tool', name: fn.name };
  }
  return req;
}

function anthropicToOpenaiResponse(
  antResp: Record<string, unknown>,
  modelName: string
): Record<string, unknown> {
  const textParts: string[] = [];
  const toolCalls: Array<Record<string, unknown>> = [];
  for (const block of (antResp.content as Array<Record<string, unknown>>) || []) {
    if (block.type === 'text') textParts.push(String(block.text || ''));
    else if (block.type === 'tool_use') {
      toolCalls.push({
        id: block.id || `call_${crypto.randomBytes(8).toString('hex')}`,
        type: 'function',
        function: {
          name: block.name || '',
          arguments: JSON.stringify(block.input || {}),
        },
      });
    }
  }
  const stopMap: Record<string, string> = {
    end_turn: 'stop',
    tool_use: 'tool_calls',
    max_tokens: 'length',
    stop_sequence: 'stop',
    refusal: 'content_filter',
  };
  const usage = (antResp.usage as Record<string, number>) || {};
  const inTok = Number(usage.input_tokens || 0);
  const outTok = Number(usage.output_tokens || 0);
  const msg: Record<string, unknown> = {
    role: 'assistant',
    content: textParts.length > 0 ? textParts.join('\n') : toolCalls.length > 0 ? null : '',
  };
  if (toolCalls.length > 0) msg.tool_calls = toolCalls;
  return {
    id: antResp.id || `chatcmpl-${crypto.randomBytes(10).toString('hex')}`,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: modelName,
    choices: [
      {
        index: 0,
        message: msg,
        finish_reason: stopMap[String(antResp.stop_reason || 'end_turn')] || 'stop',
      },
    ],
    usage: { prompt_tokens: inTok, completion_tokens: outTok, total_tokens: inTok + outTok },
  };
}

// ---------------------------------------------------------------------------
// Token Estimation, Context Trimming & Gemini Native Translation
// ---------------------------------------------------------------------------

function estimateTextTokens(text: string): number {
  return text ? Math.max(1, Math.ceil(text.length / 3.6)) : 0;
}

function estimateRequestTokens(payload: Record<string, unknown>): number {
  let total = 16;
  for (const msg of (payload.messages as Array<Record<string, unknown>>) || []) {
    total += 6;
    if (typeof msg.content === 'string') {
      total += estimateTextTokens(msg.content);
    } else if (Array.isArray(msg.content)) {
      for (const p of msg.content as Array<Record<string, unknown>>) {
        if (p.type === 'text') total += estimateTextTokens(String(p.text || ''));
        else if (p.type === 'image_url') total += 512;
        else total += estimateTextTokens(JSON.stringify(p));
      }
    }
    if (Array.isArray(msg.tool_calls)) {
      total += estimateTextTokens(JSON.stringify(msg.tool_calls));
    }
  }
  if (Array.isArray(payload.tools) && payload.tools.length > 0) {
    total += estimateTextTokens(JSON.stringify(payload.tools));
  }
  return total;
}

function trimMessagesSafely(
  messages: Array<Record<string, unknown>>,
  tools: Array<Record<string, unknown>> | undefined,
  targetTokens: number
): { messages: Array<Record<string, unknown>>; tokens: number } {
  const initialEst = estimateRequestTokens({ messages, tools });
  if (initialEst <= targetTokens) return { messages, tokens: initialEst };

  const systemMsgs: Array<Record<string, unknown>> = [];
  let idx = 0;
  while (idx < messages.length && messages[idx].role === 'system') {
    systemMsgs.push(messages[idx]);
    idx++;
  }

  const groups: Array<Array<Record<string, unknown>>> = [];
  while (idx < messages.length) {
    const m = messages[idx];
    if (m.role === 'assistant' && Array.isArray(m.tool_calls) && m.tool_calls.length > 0) {
      const grp = [m];
      idx++;
      while (idx < messages.length && messages[idx].role === 'tool') {
        grp.push(messages[idx]);
        idx++;
      }
      groups.push(grp);
    } else if (m.role === 'tool' && groups.length > 0) {
      groups[groups.length - 1].push(m);
      idx++;
    } else {
      groups.push([m]);
      idx++;
    }
  }

  const kept = [...groups];
  while (kept.length > 1) {
    const candidate = [...systemMsgs, ...kept.flat()];
    const est = estimateRequestTokens({ messages: candidate, tools });
    if (est <= targetTokens) return { messages: candidate, tokens: est };
    const dropIdx = kept.length > 2 && kept[0][0]?.role === 'user' ? 1 : 0;
    kept.splice(dropIdx, 1);
  }
  const finalMsgs = [...systemMsgs, ...kept.flat()];
  return { messages: finalMsgs, tokens: estimateRequestTokens({ messages: finalMsgs, tools }) };
}

function buildGeminiEndpoint(baseUrl: string, model: string, stream: boolean): string {
  let clean = baseUrl.replace(/\/+$/, '');
  if (clean.endsWith('/openai')) clean = clean.slice(0, -'/openai'.length);
  if (!clean.endsWith('/v1beta') && !clean.endsWith('/v1')) clean = `${clean}/v1beta`;
  const action = stream ? 'streamGenerateContent?alt=sse' : 'generateContent';
  return `${clean}/models/${model.replace(/^models\//, '')}:${action}`;
}

function openaiToGeminiPayload(
  openaiPayload: Record<string, unknown>,
  sanitizeTools: boolean
): Record<string, unknown> {
  const systemTexts: string[] = [];
  const contents: Array<Record<string, unknown>> = [];
  const callIdToName = new Map<string, string>();

  for (const msg of (openaiPayload.messages as Array<Record<string, unknown>>) || []) {
    if (msg.role === 'system') {
      const txt = stringifyContent(msg.content);
      if (txt) systemTexts.push(txt);
      continue;
    }
    if (msg.role === 'assistant') {
      const parts: Array<Record<string, unknown>> = [];
      if (typeof msg.content === 'string' && msg.content) parts.push({ text: msg.content });
      for (const tc of (msg.tool_calls as Array<Record<string, unknown>>) || []) {
        const fn = (tc.function as Record<string, unknown>) || {};
        const fnName = String(fn.name || 'tool');
        if (tc.id) callIdToName.set(String(tc.id), fnName);
        let argsObj: Record<string, unknown> = {};
        try {
          const p = typeof fn.arguments === 'string' ? JSON.parse(fn.arguments || '{}') : fn.arguments;
          argsObj = p && typeof p === 'object' && !Array.isArray(p) ? p : { value: p };
        } catch {
          argsObj = {};
        }
        const fcPart: Record<string, unknown> = { functionCall: { name: fnName, args: argsObj } };
        if (tc.thought_signature) fcPart.thoughtSignature = tc.thought_signature;
        parts.push(fcPart);
      }
      if (parts.length > 0) contents.push({ role: 'model', parts });
    } else if (msg.role === 'tool') {
      const fnName =
        callIdToName.get(String(msg.tool_call_id || '')) || String(msg.name || 'tool');
      const raw = stringifyContent(msg.content);
      let respObj: Record<string, unknown>;
      try {
        const p = JSON.parse(raw);
        respObj = p && typeof p === 'object' && !Array.isArray(p) ? p : { result: p };
      } catch {
        respObj = { result: raw };
      }
      const frPart = { functionResponse: { name: fnName, response: respObj } };
      const last = contents[contents.length - 1];
      if (
        last &&
        last.role === 'user' &&
        (last.parts as Array<Record<string, unknown>>).some((p) => 'functionResponse' in p)
      ) {
        (last.parts as unknown[]).push(frPart);
      } else {
        contents.push({ role: 'user', parts: [frPart] });
      }
    } else {
      const parts: Array<Record<string, unknown>> = [];
      if (typeof msg.content === 'string') {
        parts.push({ text: msg.content });
      } else if (Array.isArray(msg.content)) {
        for (const p of msg.content as Array<Record<string, unknown>>) {
          if (p.type === 'text') parts.push({ text: String(p.text || '') });
          else if (p.type === 'image_url') {
            const url = String(((p.image_url as Record<string, unknown>) || {}).url || '');
            if (url.startsWith('data:') && url.includes(';base64,')) {
              const [header, b64] = url.split(';base64,', 2);
              parts.push({ inlineData: { mimeType: header.replace('data:', ''), data: b64 } });
            }
          }
        }
      }
      if (parts.length > 0) contents.push({ role: 'user', parts });
    }
  }

  const body: Record<string, unknown> = { contents };
  if (systemTexts.length > 0) {
    body.systemInstruction = { parts: [{ text: systemTexts.join('\n\n') }] };
  }
  const genCfg: Record<string, unknown> = {};
  if (openaiPayload.temperature !== undefined) genCfg.temperature = openaiPayload.temperature;
  if (openaiPayload.top_p !== undefined) genCfg.topP = openaiPayload.top_p;
  if (openaiPayload.max_tokens !== undefined) genCfg.maxOutputTokens = openaiPayload.max_tokens;
  if (openaiPayload.stop) {
    genCfg.stopSequences = Array.isArray(openaiPayload.stop)
      ? openaiPayload.stop
      : [openaiPayload.stop];
  }
  if (Object.keys(genCfg).length > 0) body.generationConfig = genCfg;

  const rawTools = openaiPayload.tools as Array<Record<string, unknown>> | undefined;
  if (Array.isArray(rawTools) && rawTools.length > 0) {
    const prepared = sanitizeTools ? sanitizeOpenAiTools(rawTools, true) : rawTools;
    const declarations = (prepared || []).map((t) => {
      const fn = (t.function as Record<string, unknown>) || {};
      const decl: Record<string, unknown> = { name: fn.name || '' };
      if (fn.description) decl.description = fn.description;
      if (fn.parameters) decl.parameters = fn.parameters;
      return decl;
    });
    if (declarations.length > 0) body.tools = [{ functionDeclarations: declarations }];
  }
  return body;
}

function geminiResponseToOpenai(
  gemResp: Record<string, unknown>,
  modelName: string
): Record<string, unknown> {
  const candidates = (gemResp.candidates as Array<Record<string, unknown>>) || [{}];
  const cand = candidates[0] || {};
  const parts = ((cand.content as Record<string, unknown>)?.parts as Array<Record<string, unknown>>) || [];
  const textChunks: string[] = [];
  const toolCalls: Array<Record<string, unknown>> = [];

  for (const part of parts) {
    if (typeof part.text === 'string' && !part.thought) textChunks.push(part.text);
    if (part.functionCall && typeof part.functionCall === 'object') {
      const fc = part.functionCall as Record<string, unknown>;
      const tc: Record<string, unknown> = {
        id: `call_${crypto.randomBytes(8).toString('hex')}`,
        type: 'function',
        function: {
          name: fc.name || '',
          arguments: JSON.stringify(fc.args || {}),
        },
      };
      if (part.thoughtSignature) tc.thought_signature = part.thoughtSignature;
      toolCalls.push(tc);
    }
  }

  const finishMap: Record<string, string> = {
    STOP: toolCalls.length > 0 ? 'tool_calls' : 'stop',
    MAX_TOKENS: 'length',
    SAFETY: 'content_filter',
    RECITATION: 'content_filter',
  };
  const usageMeta = (gemResp.usageMetadata as Record<string, number>) || {};
  const inTok = Number(usageMeta.promptTokenCount || 0);
  const outTok = Number(usageMeta.candidatesTokenCount || 0);

  const msg: Record<string, unknown> = {
    role: 'assistant',
    content: textChunks.length > 0 ? textChunks.join('') : toolCalls.length > 0 ? null : '',
  };
  if (toolCalls.length > 0) msg.tool_calls = toolCalls;

  return {
    id: `chatcmpl-${crypto.randomBytes(10).toString('hex')}`,
    object: 'chat.completion',
    created: Math.floor(Date.now() / 1000),
    model: modelName,
    choices: [
      {
        index: 0,
        message: msg,
        finish_reason: finishMap[String(cand.finishReason || 'STOP')] || 'stop',
      },
    ],
    usage: {
      prompt_tokens: inTok,
      completion_tokens: outTok,
      total_tokens: Number(usageMeta.totalTokenCount || inTok + outTok),
    },
  };
}

// ---------------------------------------------------------------------------
// SSE Stream Parsers
// ---------------------------------------------------------------------------

async function* iterateSseLines(stream: ReadableStream<Uint8Array>): AsyncGenerator<string> {
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      let nlIdx: number;
      while ((nlIdx = buffer.indexOf('\n')) !== -1) {
        const line = buffer.slice(0, nlIdx).replace(/\r$/, '');
        buffer = buffer.slice(nlIdx + 1);
        yield line;
      }
    }
    if (buffer.trim()) yield buffer.replace(/\r$/, '');
  } finally {
    reader.releaseLock();
  }
}

async function* parseOpenAiSse(
  stream: ReadableStream<Uint8Array>,
  requestedModel: string
): AsyncGenerator<Record<string, unknown>> {
  for await (const line of iterateSseLines(stream)) {
    if (!line.startsWith('data:')) continue;
    const raw = line.slice(5).trim();
    if (!raw || raw === '[DONE]') break;
    try {
      const chunk = JSON.parse(raw) as Record<string, unknown>;
      chunk.model = requestedModel;
      yield chunk;
    } catch {
      continue;
    }
  }
}

async function* parseGeminiSse(
  stream: ReadableStream<Uint8Array>,
  modelName: string
): AsyncGenerator<Record<string, unknown>> {
  const chunkId = `chatcmpl-${crypto.randomBytes(10).toString('hex')}`;
  const created = Math.floor(Date.now() / 1000);
  let toolIndex = 0;

  for await (const line of iterateSseLines(stream)) {
    if (!line.startsWith('data:')) continue;
    const raw = line.slice(5).trim();
    if (!raw || raw === '[DONE]') continue;
    let gem: Record<string, unknown>;
    try {
      gem = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      continue;
    }

    const candidates = (gem.candidates as Array<Record<string, unknown>>) || [];
    const usageMeta = (gem.usageMetadata as Record<string, number>) || {};
    const usage =
      Object.keys(usageMeta).length > 0
        ? {
            prompt_tokens: Number(usageMeta.promptTokenCount || 0),
            completion_tokens: Number(usageMeta.candidatesTokenCount || 0),
            total_tokens: Number(
              usageMeta.totalTokenCount ||
                Number(usageMeta.promptTokenCount || 0) + Number(usageMeta.candidatesTokenCount || 0)
            ),
          }
        : undefined;

    if (candidates.length === 0) {
      if (usage) {
        yield { id: chunkId, object: 'chat.completion.chunk', created, model: modelName, choices: [], usage };
      }
      continue;
    }

    const cand = candidates[0];
    const parts = ((cand.content as Record<string, unknown>)?.parts as Array<Record<string, unknown>>) || [];
    const textBuf: string[] = [];
    const tcDeltas: Array<Record<string, unknown>> = [];

    for (const part of parts) {
      if (typeof part.text === 'string' && !part.thought) textBuf.push(part.text);
      if (part.functionCall && typeof part.functionCall === 'object') {
        const fc = part.functionCall as Record<string, unknown>;
        tcDeltas.push({
          index: toolIndex++,
          id: `call_${crypto.randomBytes(8).toString('hex')}`,
          type: 'function',
          function: { name: fc.name || '', arguments: JSON.stringify(fc.args || {}) },
        });
      }
    }

    const delta: Record<string, unknown> = {};
    if (textBuf.length > 0) delta.content = textBuf.join('');
    if (tcDeltas.length > 0) delta.tool_calls = tcDeltas;

    let finishReason: string | null = null;
    const gemFinish = cand.finishReason as string | undefined;
    if (gemFinish) {
      if (toolIndex > 0 && gemFinish === 'STOP') finishReason = 'tool_calls';
      else if (gemFinish === 'MAX_TOKENS') finishReason = 'length';
      else if (gemFinish === 'SAFETY' || gemFinish === 'RECITATION') finishReason = 'content_filter';
      else finishReason = 'stop';
    }

    const out: Record<string, unknown> = {
      id: chunkId,
      object: 'chat.completion.chunk',
      created,
      model: modelName,
      choices: [{ index: 0, delta, finish_reason: finishReason }],
    };
    if (usage) out.usage = usage;
    yield out;
  }
}

async function* parseAnthropicSseToOpenai(
  stream: ReadableStream<Uint8Array>,
  modelName: string
): AsyncGenerator<Record<string, unknown>> {
  const chunkId = `chatcmpl-${crypto.randomBytes(10).toString('hex')}`;
  const created = Math.floor(Date.now() / 1000);
  let currentEvent = '';
  const blockToToolIdx = new Map<number, number>();
  let nextToolIdx = 0;
  let inputTokens = 0;

  for await (const line of iterateSseLines(stream)) {
    if (line.startsWith('event:')) {
      currentEvent = line.slice(6).trim();
      continue;
    }
    if (!line.startsWith('data:')) continue;
    const raw = line.slice(5).trim();
    if (!raw) continue;
    let evt: Record<string, unknown>;
    try {
      evt = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      continue;
    }

    const etype = String(evt.type || currentEvent);
    if (etype === 'message_start') {
      const msg = (evt.message as Record<string, unknown>) || {};
      const u = (msg.usage as Record<string, number>) || {};
      inputTokens = Number(u.input_tokens || 0);
    } else if (etype === 'content_block_start') {
      const cb = (evt.content_block as Record<string, unknown>) || {};
      const idx = Number(evt.index || 0);
      if (cb.type === 'tool_use') {
        const tIdx = nextToolIdx++;
        blockToToolIdx.set(idx, tIdx);
        yield {
          id: chunkId,
          object: 'chat.completion.chunk',
          created,
          model: modelName,
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [
                  {
                    index: tIdx,
                    id: cb.id || `call_${crypto.randomBytes(8).toString('hex')}`,
                    type: 'function',
                    function: { name: cb.name || '', arguments: '' },
                  },
                ],
              },
              finish_reason: null,
            },
          ],
        };
      }
    } else if (etype === 'content_block_delta') {
      const idx = Number(evt.index || 0);
      const delta = (evt.delta as Record<string, unknown>) || {};
      if (delta.type === 'text_delta') {
        yield {
          id: chunkId,
          object: 'chat.completion.chunk',
          created,
          model: modelName,
          choices: [{ index: 0, delta: { content: delta.text || '' }, finish_reason: null }],
        };
      } else if (delta.type === 'input_json_delta') {
        const tIdx = blockToToolIdx.get(idx) ?? 0;
        yield {
          id: chunkId,
          object: 'chat.completion.chunk',
          created,
          model: modelName,
          choices: [
            {
              index: 0,
              delta: {
                tool_calls: [{ index: tIdx, function: { arguments: delta.partial_json || '' } }],
              },
              finish_reason: null,
            },
          ],
        };
      }
    } else if (etype === 'message_delta') {
      const d = (evt.delta as Record<string, unknown>) || {};
      const u = (evt.usage as Record<string, number>) || {};
      const outTok = Number(u.output_tokens || 0);
      const stopMap: Record<string, string> = {
        end_turn: 'stop',
        tool_use: 'tool_calls',
        max_tokens: 'length',
        refusal: 'content_filter',
      };
      yield {
        id: chunkId,
        object: 'chat.completion.chunk',
        created,
        model: modelName,
        choices: [
          { index: 0, delta: {}, finish_reason: stopMap[String(d.stop_reason || 'end_turn')] || 'stop' },
        ],
        usage: {
          prompt_tokens: inputTokens,
          completion_tokens: outTok,
          total_tokens: inputTokens + outTok,
        },
      };
    }
  }
}

async function* openaiChunksToAnthropicSse(
  chunks: AsyncGenerator<Record<string, unknown>>,
  requestedModel: string,
  estimatedInputTokens: number
): AsyncGenerator<string> {
  const sse = (event: string, data: Record<string, unknown>) =>
    `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  const msgId = `msg_${crypto.randomBytes(10).toString('hex')}`;

  yield sse('message_start', {
    type: 'message_start',
    message: {
      id: msgId,
      type: 'message',
      role: 'assistant',
      model: requestedModel,
      content: [],
      stop_reason: null,
      stop_sequence: null,
      usage: { input_tokens: estimatedInputTokens, output_tokens: 0 },
    },
  });
  yield sse('ping', { type: 'ping' });

  let nextBlockIdx = 0;
  let textBlockIdx: number | null = null;
  const toolBlocks = new Map<number, number>();
  let finishReason: string | null = null;
  let inputTokens = estimatedInputTokens;
  let outputTokens = 0;

  for await (const chunk of chunks) {
    const usage = chunk.usage as Record<string, number> | undefined;
    if (usage) {
      if (usage.prompt_tokens) inputTokens = Number(usage.prompt_tokens);
      if (usage.completion_tokens) outputTokens = Number(usage.completion_tokens);
    }
    const choices = (chunk.choices as Array<Record<string, unknown>>) || [];
    if (choices.length === 0) continue;
    const choice = choices[0];
    if (choice.finish_reason) finishReason = String(choice.finish_reason);
    const delta = (choice.delta as Record<string, unknown>) || {};

    if (typeof delta.content === 'string' && delta.content.length > 0) {
      if (textBlockIdx === null) {
        textBlockIdx = nextBlockIdx++;
        yield sse('content_block_start', {
          type: 'content_block_start',
          index: textBlockIdx,
          content_block: { type: 'text', text: '' },
        });
      }
      outputTokens += Math.max(1, Math.floor(delta.content.length / 4));
      yield sse('content_block_delta', {
        type: 'content_block_delta',
        index: textBlockIdx,
        delta: { type: 'text_delta', text: delta.content },
      });
    }

    for (const tc of (delta.tool_calls as Array<Record<string, unknown>>) || []) {
      const tcIdx = Number(tc.index || 0);
      if (!toolBlocks.has(tcIdx)) {
        if (textBlockIdx !== null) {
          yield sse('content_block_stop', { type: 'content_block_stop', index: textBlockIdx });
          textBlockIdx = null;
        }
        const bIdx = nextBlockIdx++;
        toolBlocks.set(tcIdx, bIdx);
        const fn = (tc.function as Record<string, unknown>) || {};
        yield sse('content_block_start', {
          type: 'content_block_start',
          index: bIdx,
          content_block: {
            type: 'tool_use',
            id: tc.id || `toolu_${crypto.randomBytes(8).toString('hex')}`,
            name: fn.name || 'tool',
            input: {},
          },
        });
      }
      const bIdx = toolBlocks.get(tcIdx)!;
      const fn = (tc.function as Record<string, unknown>) || {};
      if (typeof fn.arguments === 'string' && fn.arguments.length > 0) {
        outputTokens += Math.max(1, Math.floor(fn.arguments.length / 4));
        yield sse('content_block_delta', {
          type: 'content_block_delta',
          index: bIdx,
          delta: { type: 'input_json_delta', partial_json: fn.arguments },
        });
      }
    }
  }

  if (textBlockIdx !== null) {
    yield sse('content_block_stop', { type: 'content_block_stop', index: textBlockIdx });
  }
  for (const bIdx of Array.from(toolBlocks.values()).sort((a, b) => a - b)) {
    yield sse('content_block_stop', { type: 'content_block_stop', index: bIdx });
  }
  if (toolBlocks.size > 0 && (!finishReason || finishReason === 'stop')) {
    finishReason = 'tool_calls';
  }
  yield sse('message_delta', {
    type: 'message_delta',
    delta: { stop_reason: mapFinishReasonToAnthropic(finishReason), stop_sequence: null },
    usage: { input_tokens: inputTokens, output_tokens: outputTokens },
  });
  yield sse('message_stop', { type: 'message_stop' });
}

// ---------------------------------------------------------------------------
// Router Engine & Upstream Execution
// ---------------------------------------------------------------------------

interface ProviderRow {
  id: number;
  name: string;
  base_url: string;
  protocol: 'openai' | 'gemini' | 'anthropic';
  sanitize_tool_schema: number;
  default_headers_json: string;
  enabled: number;
  created_at: string;
}

interface ProviderKeyRow {
  id: number;
  provider_id: number;
  label: string;
  api_key: string;
  enabled: number;
  cooldown_until: string | null;
  total_requests: number;
  total_errors: number;
  last_used_at: string | null;
  created_at: string;
}

interface AliasRow {
  id: number;
  alias_name: string;
  description: string;
  max_context_tokens: number;
  safe_context_trimming: number;
  supports_function_calling: number;
  enabled: number;
  created_at: string;
}

interface RouteRow {
  id: number;
  alias_id: number;
  provider_id: number;
  upstream_model: string;
  priority: number;
  max_context_tokens: number | null;
  enabled: number;
}

const rrCursors = new Map<number, number>();
const rpmWindows = new Map<number, number[]>();

async function selectAvailableKeysOrdered(providerId: number): Promise<ProviderKeyRow[]> {
  const keys = await dbAll<ProviderKeyRow>(
    'SELECT * FROM provider_keys WHERE provider_id = ? AND enabled = 1 ORDER BY id ASC',
    providerId
  );
  const nowMs = Date.now();
  const eligible = keys.filter(
    (k) => !k.cooldown_until || Date.parse(k.cooldown_until) <= nowMs
  );
  if (eligible.length === 0) return [];
  const cursor = (rrCursors.get(providerId) ?? 0) % eligible.length;
  rrCursors.set(providerId, (cursor + 1) % eligible.length);
  return [...eligible.slice(cursor), ...eligible.slice(0, cursor)];
}

async function markKeyCooldown(
  keyId: number,
  retryAfterHeader: string | null,
  reason = 'HTTP 429 rate limit'
): Promise<void> {
  let secs = KEY_COOLDOWN_SECONDS;
  if (retryAfterHeader) {
    const parsed = Number.parseFloat(retryAfterHeader);
    if (!Number.isNaN(parsed)) secs = Math.max(5, Math.min(600, Math.round(parsed)));
  }
  const until = new Date(Date.now() + secs * 1000).toISOString();
  await dbRun(
    'UPDATE provider_keys SET cooldown_until = ?, total_errors = total_errors + 1 WHERE id = ?',
    until,
    keyId
  );

  try {
    const info = await dbGet<{ label: string; api_key: string; provider_name: string }>(
      `SELECT pk.label, pk.api_key, p.name AS provider_name
       FROM provider_keys pk
       JOIN providers p ON p.id = pk.provider_id
       WHERE pk.id = ?`,
      keyId
    );
    if (info) {
      void dispatchWebhookEvent('key_cooldown', {
        provider: info.provider_name,
        key_id: keyId,
        key_label: info.label,
        key_masked: maskSecret(info.api_key),
        cooldown_seconds: secs,
        cooldown_until: until,
        reason,
      });
    }
  } catch (err) {
    console.error('Failed to trigger key_cooldown webhook:', err);
  }
}

async function recordKeyResult(keyId: number, success: boolean): Promise<void> {
  if (success) {
    await dbRun(
      'UPDATE provider_keys SET total_requests = total_requests + 1, last_used_at = ? WHERE id = ?',
      nowIso(),
      keyId
    );
  } else {
    await dbRun(
      'UPDATE provider_keys SET total_requests = total_requests + 1, total_errors = total_errors + 1, last_used_at = ? WHERE id = ?',
      nowIso(),
      keyId
    );
  }
}

function prepareUpstreamRequest(
  provider: ProviderRow,
  apiKey: string,
  upstreamModel: string,
  openaiPayload: Record<string, unknown>,
  stream: boolean
): { url: string; headers: Record<string, string>; body: Record<string, unknown> } {
  const baseUrl = validateUpstreamBaseUrl(provider.base_url);
  let extraHeaders: Record<string, string> = {};
  try {
    const parsed = JSON.parse(provider.default_headers_json || '{}');
    if (parsed && typeof parsed === 'object') {
      for (const [k, v] of Object.entries(parsed)) extraHeaders[k] = String(v);
    }
  } catch {
    extraHeaders = {};
  }

  const payload = structuredClone(openaiPayload);
  payload.model = upstreamModel;
  payload.stream = stream;

  if (
    Array.isArray(payload.tools) &&
    (provider.sanitize_tool_schema === 1 || provider.protocol === 'gemini')
  ) {
    payload.tools = sanitizeOpenAiTools(
      payload.tools as Array<Record<string, unknown>>,
      provider.protocol === 'gemini'
    );
  }

  if (provider.protocol === 'gemini') {
    return {
      url: buildGeminiEndpoint(baseUrl, upstreamModel, stream),
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
        ...extraHeaders,
      },
      body: openaiToGeminiPayload(payload, provider.sanitize_tool_schema === 1),
    };
  }

  if (provider.protocol === 'anthropic') {
    const clean = baseUrl.replace(/\/+$/, '');
    const url = clean.endsWith('/v1') ? `${clean}/messages` : `${clean}/v1/messages`;
    return {
      url,
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        ...extraHeaders,
      },
      body: openaiToAnthropicRequest(payload),
    };
  }

  if (stream && !payload.stream_options) {
    payload.stream_options = { include_usage: true };
  }
  return {
    url: `${baseUrl.replace(/\/+$/, '')}/chat/completions`,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      ...extraHeaders,
    },
    body: payload,
  };
}

function cleanErrorMessage(raw: string): string {
  if (!raw) return 'Unknown upstream error';
  const trimmed = raw.trim();
  if ((trimmed.startsWith('{') && trimmed.endsWith('}')) || (trimmed.startsWith('[') && trimmed.endsWith(']'))) {
    try {
      const obj = JSON.parse(trimmed);
      if (typeof obj === 'string') return cleanErrorMessage(obj);
      if (obj && typeof obj === 'object') {
        if (typeof obj.message === 'string' && obj.message) {
          return cleanErrorMessage(obj.message);
        }
        if (obj.error) {
          if (typeof obj.error === 'string') return cleanErrorMessage(obj.error);
          if (typeof obj.error.message === 'string') return cleanErrorMessage(obj.error.message);
        }
        if (typeof obj.detail === 'string') return cleanErrorMessage(obj.detail);
        if (Array.isArray(obj.detail) && obj.detail[0]?.msg) return String(obj.detail[0].msg);
      }
    } catch {
      // ignore JSON parse error
    }
  }
  return trimmed.replace(/\s+/g, ' ').slice(0, 300);
}

async function findEmergencyFallbackCandidate(excludedProviderIds: Set<number>): Promise<{
  provider: ProviderRow;
  key: string;
  keyId: number | null;
  upstreamModel: string;
} | null> {
  const preferred = [
    { name: 'Google Gemini (Native)', model: 'gemini-2.5-flash' },
    { name: 'Groq', model: 'qwen/qwen3.8-27b' },
    { name: 'AionLabs', model: 'aion-labs/aion-2.0' },
  ];

  for (const pref of preferred) {
    const prov = await dbGet<ProviderRow>(
      'SELECT * FROM providers WHERE name = ? AND enabled = 1',
      pref.name
    );
    if (!prov || excludedProviderIds.has(prov.id)) continue;

    const keys = await selectAvailableKeysOrdered(prov.id);
    if (keys.length > 0) {
      return {
        provider: prov,
        key: keys[0].api_key,
        keyId: keys[0].id,
        upstreamModel: pref.model,
      };
    }
  }
  return null;
}

class RoutingError extends Error {
  statusCode: number;
  details: string | null;
  constructor(statusCode: number, message: string, details: string | null = null) {
    super(message);
    this.statusCode = statusCode;
    this.details = details;
  }
}

async function executeChatCompletion(
  openaiPayload: Record<string, unknown>,
  stream: boolean
): Promise<{
  stream: boolean;
  response?: Record<string, unknown>;
  chunks?: AsyncGenerator<Record<string, unknown>>;
  providerName: string;
  upstreamModel: string;
  protocol: string;
  fallbackUsed: boolean;
  fallbackReason: string | null;
  estimatedPromptTokens: number;
}> {
  const requestedModel = String(openaiPayload.model || '').trim();
  if (!requestedModel) throw new RoutingError(400, "Missing 'model' field in request");

  const alias = await dbGet<AliasRow>(
    'SELECT * FROM model_aliases WHERE alias_name = ? AND enabled = 1',
    requestedModel
  );
  if (!alias) {
    throw new RoutingError(
      404,
      `Model alias '${requestedModel}' not found or disabled. Configure it in the NexusGate Admin Dashboard.`
    );
  }

  const rawRoutes = await dbAll<
    RouteRow & {
      p_id: number;
      p_name: string;
      p_base_url: string;
      p_protocol: 'openai' | 'gemini' | 'anthropic';
      p_sanitize: number;
      p_headers: string;
      p_enabled: number;
    }
  >(
    `SELECT r.*, p.id as p_id, p.name as p_name, p.base_url as p_base_url,
            p.protocol as p_protocol, p.sanitize_tool_schema as p_sanitize,
            p.default_headers_json as p_headers, p.enabled as p_enabled
     FROM alias_routes r
     JOIN providers p ON p.id = r.provider_id
     WHERE r.alias_id = ? AND r.enabled = 1 AND p.enabled = 1
     ORDER BY r.priority ASC, r.id ASC`,
    alias.id
  );

  if (rawRoutes.length === 0) {
    throw new RoutingError(
      503,
      `Model alias '${requestedModel}' has no enabled upstream provider routes.`
    );
  }

  const estTokens = estimateRequestTokens(openaiPayload);
  const effectiveLimit = (r: RouteRow, idx: number) =>
    r.max_context_tokens ?? (idx === 0 ? alias.max_context_tokens : Math.max(alias.max_context_tokens, 128000));

  const fitting: Array<{
    route: (typeof rawRoutes)[number];
    payload: Record<string, unknown>;
    est: number;
  }> = [];
  const skippedReasons: string[] = [];

  rawRoutes.forEach((r, idx) => {
    const limit = effectiveLimit(r, idx);
    if (estTokens <= limit) {
      fitting.push({ route: r, payload: openaiPayload, est: estTokens });
    } else {
      skippedReasons.push(`${r.p_name}/${r.upstream_model} context ${estTokens}>${limit}`);
    }
  });

  let candidates = fitting;
  let contextSkipReason: string | null = skippedReasons.length > 0 ? skippedReasons.join('; ') : null;

  if (candidates.length === 0) {
    const ranked = rawRoutes
      .map((r, idx) => ({ r, limit: effectiveLimit(r, idx) }))
      .sort((a, b) => b.limit - a.limit);
    if (alias.safe_context_trimming === 1) {
      candidates = ranked.map(({ r, limit }) => {
        const trimmed = trimMessagesSafely(
          (openaiPayload.messages as Array<Record<string, unknown>>) || [],
          openaiPayload.tools as Array<Record<string, unknown>> | undefined,
          limit
        );
        const mod = structuredClone(openaiPayload);
        mod.messages = trimmed.messages;
        return { route: r, payload: mod, est: trimmed.tokens };
      });
      contextSkipReason = `Safe-trimmed prompt from ${estTokens} tokens`;
    } else {
      candidates = ranked.map(({ r }) => ({ route: r, payload: openaiPayload, est: estTokens }));
    }
  }

  let fallbackUsed = Boolean(contextSkipReason);
  const fallbackReasons: string[] = contextSkipReason ? [contextSkipReason] : [];
  let lastError = 'All upstream routes failed';
  let lastStatus = 502;

  for (let routeIdx = 0; routeIdx < candidates.length; routeIdx++) {
    const { route, payload: routePayload, est } = candidates[routeIdx];
    if (routeIdx > 0) fallbackUsed = true;

    const provider: ProviderRow = {
      id: route.p_id,
      name: route.p_name,
      base_url: route.p_base_url,
      protocol: route.p_protocol,
      sanitize_tool_schema: route.p_sanitize,
      default_headers_json: route.p_headers,
      enabled: route.p_enabled,
      created_at: '',
    };

    const keys = await selectAvailableKeysOrdered(provider.id);
    let keyAttempts: Array<{ id: number | null; apiKey: string }>;
    if (keys.length === 0) {
      if (
        provider.base_url.startsWith('http://localhost') ||
        provider.base_url.startsWith('http://127.0.0.1') ||
        provider.name.toLowerCase().includes('ollama')
      ) {
        keyAttempts = [{ id: null, apiKey: 'ollama' }];
      } else {
        fallbackReasons.push(`${provider.name}: no active keys (all in cooldown)`);
        lastError = `No available API keys for provider '${provider.name}'`;
        lastStatus = 429;
        continue;
      }
    } else {
      keyAttempts = keys.map((k) => ({ id: k.id, apiKey: k.api_key }));
    }

    for (const { id: keyId, apiKey } of keyAttempts) {
      let reqSpec: ReturnType<typeof prepareUpstreamRequest>;
      try {
        reqSpec = prepareUpstreamRequest(provider, apiKey, route.upstream_model, routePayload, stream);
      } catch (err) {
        fallbackReasons.push(`${provider.name}: ${(err as Error).message}`);
        lastError = (err as Error).message;
        lastStatus = 400;
        break;
      }

      let resp: globalThis.Response;
      try {
        resp = await fetch(reqSpec.url, {
          method: 'POST',
          headers: reqSpec.headers,
          body: JSON.stringify(reqSpec.body),
          signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
        });
      } catch (err) {
        if (keyId !== null) await recordKeyResult(keyId, false);
        fallbackReasons.push(`${provider.name} network error: ${(err as Error).message}`);
        lastError = (err as Error).message;
        lastStatus = 502;
        continue;
      }

      if (resp.status === 429) {
        const errText = (await resp.text()).slice(0, 400);
        if (keyId !== null) await markKeyCooldown(keyId, resp.headers.get('retry-after'), 'HTTP 429 rate limit');
        fallbackReasons.push(`${provider.name} HTTP 429 rate limit`);
        lastError = cleanErrorMessage(errText);
        lastStatus = 429;
        fallbackUsed = true;
        continue;
      }

      if (resp.status === 402) {
        const errText = (await resp.text()).slice(0, 600);
        const cleanMsg = cleanErrorMessage(errText);
        if (keyId !== null) {
          await recordKeyResult(keyId, false);
          await markKeyCooldown(keyId, '900', `HTTP 402 (${cleanMsg.slice(0, 120)})`);
        }
        fallbackReasons.push(`${provider.name} HTTP 402 (${cleanMsg})`);
        lastError = `${provider.name}: ${cleanMsg}`;
        lastStatus = 402;
        fallbackUsed = true;
        break;
      }

      if (resp.status === 404) {
        const errText = (await resp.text()).slice(0, 600);
        const cleanMsg = cleanErrorMessage(errText);
        if (keyId !== null) await recordKeyResult(keyId, false);
        fallbackReasons.push(`${provider.name}/${route.upstream_model} HTTP 404 (${cleanMsg})`);
        lastError = `${provider.name}/${route.upstream_model}: ${cleanMsg}`;
        lastStatus = 404;
        fallbackUsed = true;
        break;
      }

      if (resp.status === 401 || resp.status === 403) {
        const errText = (await resp.text()).slice(0, 600);
        const cleanMsg = cleanErrorMessage(errText);
        if (keyId !== null) {
          await recordKeyResult(keyId, false);
          await markKeyCooldown(keyId, '600', `HTTP ${resp.status} (${cleanMsg.slice(0, 120)})`);
        }
        fallbackReasons.push(`${provider.name} HTTP ${resp.status} (${cleanMsg})`);
        lastError = `${provider.name}: ${cleanMsg}`;
        lastStatus = resp.status;
        fallbackUsed = true;
        continue;
      }

      if (resp.status === 413 || resp.status >= 500) {
        const errText = (await resp.text()).slice(0, 400);
        const cleanMsg = cleanErrorMessage(errText);
        if (keyId !== null) await recordKeyResult(keyId, false);
        fallbackReasons.push(`${provider.name}/${route.upstream_model} HTTP ${resp.status}`);
        lastError = `${provider.name}: ${cleanMsg}`;
        lastStatus = resp.status;
        fallbackUsed = true;
        break;
      }

      if (!resp.ok) {
        const errText = (await resp.text()).slice(0, 500);
        const cleanMsg = cleanErrorMessage(errText);
        if (keyId !== null) await recordKeyResult(keyId, false);
        fallbackReasons.push(`${provider.name}/${route.upstream_model} HTTP ${resp.status} (${cleanMsg})`);
        lastError = `${provider.name}: ${cleanMsg}`;
        lastStatus = resp.status;
        fallbackUsed = true;
        break;
      }

      if (keyId !== null) await recordKeyResult(keyId, true);

      if (!stream) {
        const rawJson = (await resp.json()) as Record<string, unknown>;
        let normalized: Record<string, unknown>;
        if (provider.protocol === 'gemini') {
          normalized = geminiResponseToOpenai(rawJson, requestedModel);
        } else if (provider.protocol === 'anthropic') {
          normalized = anthropicToOpenaiResponse(rawJson, requestedModel);
        } else {
          normalized = rawJson;
          normalized.model = requestedModel;
        }
        return {
          stream: false,
          response: normalized,
          providerName: provider.name,
          upstreamModel: route.upstream_model,
          protocol: provider.protocol,
          fallbackUsed,
          fallbackReason: fallbackReasons.length > 0 ? fallbackReasons.join(' | ') : null,
          estimatedPromptTokens: est,
        };
      }

      if (!resp.body) {
        fallbackReasons.push(`${provider.name}: empty stream body`);
        lastStatus = 502;
        continue;
      }

      const chunks =
        provider.protocol === 'gemini'
          ? parseGeminiSse(resp.body, requestedModel)
          : provider.protocol === 'anthropic'
          ? parseAnthropicSseToOpenai(resp.body, requestedModel)
          : parseOpenAiSse(resp.body, requestedModel);

      return {
        stream: true,
        chunks,
        providerName: provider.name,
        upstreamModel: route.upstream_model,
        protocol: provider.protocol,
        fallbackUsed,
        fallbackReason: fallbackReasons.length > 0 ? fallbackReasons.join(' | ') : null,
        estimatedPromptTokens: est,
      };
    }
  }

  // If all alias candidate routes failed (or no candidate routes), try emergency failover to any healthy provider
  const triedProviderIds = new Set(candidates.map((c) => c.route.p_id));
  const emergency = await findEmergencyFallbackCandidate(triedProviderIds);
  if (emergency) {
    try {
      const emergencySpec = prepareUpstreamRequest(
        emergency.provider,
        emergency.key,
        emergency.upstreamModel,
        openaiPayload,
        stream
      );
      const resp = await fetch(emergencySpec.url, {
        method: 'POST',
        headers: emergencySpec.headers,
        body: JSON.stringify(emergencySpec.body),
        signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
      });

      if (resp.ok) {
        if (emergency.keyId !== null) await recordKeyResult(emergency.keyId, true);
        const emergReason = `${fallbackReasons.join(' | ')} -> Emergency failover to ${emergency.provider.name}/${emergency.upstreamModel}`;
        if (!stream) {
          const rawJson = (await resp.json()) as Record<string, unknown>;
          let normalized: Record<string, unknown>;
          if (emergency.provider.protocol === 'gemini') {
            normalized = geminiResponseToOpenai(rawJson, requestedModel);
          } else if (emergency.provider.protocol === 'anthropic') {
            normalized = anthropicToOpenaiResponse(rawJson, requestedModel);
          } else {
            normalized = rawJson;
            normalized.model = requestedModel;
          }
          return {
            stream: false,
            response: normalized,
            providerName: emergency.provider.name,
            upstreamModel: emergency.upstreamModel,
            protocol: emergency.provider.protocol,
            fallbackUsed: true,
            fallbackReason: emergReason,
            estimatedPromptTokens: estTokens,
          };
        }

        if (resp.body) {
          const chunks =
            emergency.provider.protocol === 'gemini'
              ? parseGeminiSse(resp.body, requestedModel)
              : emergency.provider.protocol === 'anthropic'
              ? parseAnthropicSseToOpenai(resp.body, requestedModel)
              : parseOpenAiSse(resp.body, requestedModel);
          return {
            stream: true,
            chunks,
            providerName: emergency.provider.name,
            upstreamModel: emergency.upstreamModel,
            protocol: emergency.provider.protocol,
            fallbackUsed: true,
            fallbackReason: emergReason,
            estimatedPromptTokens: estTokens,
          };
        }
      } else {
        const emergErr = (await resp.text()).slice(0, 300);
        fallbackReasons.push(`Emergency failover ${emergency.provider.name} failed: ${cleanErrorMessage(emergErr)}`);
      }
    } catch (emergEx) {
      fallbackReasons.push(`Emergency failover ${emergency.provider.name} error: ${(emergEx as Error).message}`);
    }
  }

  throw new RoutingError(lastStatus, cleanErrorMessage(lastError), fallbackReasons.join(' | '));
}

async function parseUpstreamJson(resp: globalThis.Response, expectedHint: string): Promise<unknown> {
  const raw = await resp.text();
  const trimmed = raw.trim();
  if (!trimmed) {
    throw new Error('Upstream returned an empty response');
  }
  if (trimmed.startsWith('<') || (resp.headers.get('content-type') || '').includes('text/html')) {
    throw new Error(
      `Upstream returned HTML instead of JSON. Check that Base URL is an API endpoint (e.g. ${expectedHint}).`
    );
  }
  try {
    return JSON.parse(trimmed);
  } catch {
    throw new Error(`Upstream returned invalid JSON: ${trimmed.slice(0, 120)}`);
  }
}

async function fetchProviderModels(provider: ProviderRow): Promise<string[]> {
  const baseUrl = validateUpstreamBaseUrl(provider.base_url);
  const keys = await selectAvailableKeysOrdered(provider.id);
  const apiKey = keys[0]?.api_key || '';
  let extraHeaders: Record<string, string> = {};
  try {
    extraHeaders = JSON.parse(provider.default_headers_json || '{}') as Record<string, string>;
  } catch {
    extraHeaders = {};
  }

  if (provider.protocol === 'gemini') {
    let clean = baseUrl.replace(/\/+$/, '');
    if (clean.endsWith('/openai')) clean = clean.slice(0, -'/openai'.length);
    if (!clean.endsWith('/v1beta') && !clean.endsWith('/v1')) clean = `${clean}/v1beta`;
    const headers: Record<string, string> = { ...extraHeaders };
    if (apiKey) headers['x-goog-api-key'] = apiKey;
    const resp = await fetch(`${clean}/models`, { headers, signal: AbortSignal.timeout(15000) });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
    const data = (await parseUpstreamJson(
      resp,
      'https://generativelanguage.googleapis.com/v1beta'
    )) as { models?: Array<{ name?: string }> };
    return Array.from(
      new Set((data.models || []).map((m) => (m.name || '').replace(/^models\//, '')).filter(Boolean))
    ).sort();
  }

  if (provider.protocol === 'anthropic') {
    const clean = baseUrl.replace(/\/+$/, '');
    const url = clean.endsWith('/v1') ? `${clean}/models` : `${clean}/v1/models`;
    const resp = await fetch(url, {
      headers: { 'x-api-key': apiKey, 'anthropic-version': '2023-06-01', ...extraHeaders },
      signal: AbortSignal.timeout(15000),
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
    const data = (await parseUpstreamJson(resp, 'https://api.anthropic.com/v1')) as {
      data?: Array<{ id?: string }>;
    };
    return Array.from(new Set((data.data || []).map((m) => m.id || '').filter(Boolean))).sort();
  }

  const headers: Record<string, string> = { ...extraHeaders };
  if (apiKey) headers.Authorization = `Bearer ${apiKey}`;
  const resp = await fetch(`${baseUrl.replace(/\/+$/, '')}/models`, {
    headers,
    signal: AbortSignal.timeout(15000),
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status}: ${(await resp.text()).slice(0, 200)}`);
  const data = (await parseUpstreamJson(resp, 'https://api.openai.com/v1')) as {
    data?: Array<{ id?: string; name?: string } | string>;
    models?: Array<{ id?: string; name?: string } | string>;
  };
  const rawList = data.data || data.models || [];
  const ids = rawList
    .map((item) => (typeof item === 'string' ? item : item.id || item.name || ''))
    .filter(Boolean);
  return Array.from(new Set(ids)).sort();
}

// ---------------------------------------------------------------------------
// Express App & Middleware
// ---------------------------------------------------------------------------

const app = express();
app.use(express.json({ limit: '25mb' }));

// CORS for agent APIs (/v1/*)
app.use('/v1', (req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGINS || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type, x-api-key, anthropic-version');
  if (req.method === 'OPTIONS') return res.status(204).end();
  next();
});

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = extractBearer(req);
  if (!token || !verifyAdminToken(token)) {
    return res.status(401).json({ detail: 'Admin authentication required' });
  }
  next();
}

interface ClientKeyRow {
  id: number;
  label: string;
  key_hash: string;
  key_prefix: string;
  rpm_limit: number | null;
  total_requests: number;
  total_tokens: number;
  revoked: number;
  tag: string | null;
  tag_color: string;
  expiry_date: string | null;
}

const ALLOWED_TAG_COLORS = new Set([
  'slate',
  'emerald',
  'cyan',
  'amber',
  'indigo',
  'rose',
  'violet',
]);

function normalizeOptionalTag(raw: unknown): string | null {
  if (raw === null || raw === undefined) return null;
  const s = String(raw).trim();
  if (!s) return null;
  if (s.length > 40) {
    throw new Error('tag must be 40 characters or fewer');
  }
  return s;
}

function normalizeTagColor(raw: unknown, fallback = 'cyan'): string {
  if (raw === null || raw === undefined || raw === '') return fallback;
  const c = String(raw).trim().toLowerCase();
  if (!ALLOWED_TAG_COLORS.has(c)) {
    throw new Error('Invalid tag_color');
  }
  return c;
}

function parseOptionalExpiry(raw: unknown): string | null {
  if (raw === null || raw === undefined || raw === '') return null;
  let str = String(raw).trim();
  if (!str) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    str = `${str}T23:59:59.000Z`;
  }
  const ms = Date.parse(str);
  if (Number.isNaN(ms)) {
    throw new Error('Invalid expiry_date format');
  }
  return new Date(ms).toISOString();
}

function getClientIp(req: Request): string {
  const fwd = req.header('x-forwarded-for');
  if (fwd) return fwd.split(',')[0].trim();
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

async function authenticateClientKey(req: Request, res: Response): Promise<ClientKeyRow | null> {
  const raw = extractBearer(req);
  if (!raw) {
    void dispatchWebhookEvent('unauthorized_access', {
      scope: 'gateway_api',
      endpoint: req.path,
      client_ip: getClientIp(req),
      reason: 'Missing API key',
    });
    res.status(401).json({
      detail: 'Missing API key. Pass Authorization: Bearer sk-agent-... or x-api-key header.',
    });
    return null;
  }
  const key = await dbGet<ClientKeyRow>(
    'SELECT * FROM client_api_keys WHERE key_hash = ?',
    hashClientKey(raw)
  );
  if (key && key.expiry_date) {
    const expMs = Date.parse(key.expiry_date);
    if (!Number.isNaN(expMs) && expMs <= Date.now()) {
      if (key.revoked !== 1) {
        await dbRun('UPDATE client_api_keys SET revoked = 1 WHERE id = ?', key.id);
      }
      void dispatchWebhookEvent('unauthorized_access', {
        scope: 'gateway_api',
        endpoint: req.path,
        client_ip: getClientIp(req),
        key_prefix: key.key_prefix,
        reason: 'Expired client API key',
      });
      res.status(401).json({
        detail: 'Client API key has expired and was automatically revoked.',
      });
      return null;
    }
  }
  if (!key || key.revoked === 1) {
    void dispatchWebhookEvent('unauthorized_access', {
      scope: 'gateway_api',
      endpoint: req.path,
      client_ip: getClientIp(req),
      key_prefix: raw.length > 10 ? `${raw.slice(0, 10)}...` : 'invalid',
      reason: key ? 'Revoked client API key' : 'Invalid client API key',
    });
    res.status(401).json({ detail: 'Invalid or revoked client API key.' });
    return null;
  }
  if (key.rpm_limit && key.rpm_limit > 0) {
    const now = Date.now();
    const win = (rpmWindows.get(key.id) || []).filter((t) => now - t <= 60000);
    if (win.length >= key.rpm_limit) {
      rpmWindows.set(key.id, win);
      res.status(429).json({ detail: `Client key RPM limit (${key.rpm_limit}/min) exceeded.` });
      return null;
    }
    win.push(now);
    rpmWindows.set(key.id, win);
  }
  return key;
}

async function recordTelemetry(params: {
  clientKeyId: number | null;
  clientKeyLabel: string | null;
  endpoint: string;
  requestedAlias: string;
  routedProvider: string | null;
  routedModel: string | null;
  protocolUsed: string | null;
  statusCode: number;
  promptTokens: number;
  completionTokens: number;
  hasToolCalls: boolean;
  fallbackUsed: boolean;
  fallbackReason: string | null;
  latencyMs: number;
  errorMessage?: string | null;
}): Promise<void> {
  try {
    const totalTokens = params.promptTokens + params.completionTokens;
    if (params.clientKeyId !== null) {
      await dbRun(
        'UPDATE client_api_keys SET total_requests = total_requests + 1, total_tokens = total_tokens + ?, last_used_at = ? WHERE id = ?',
        totalTokens,
        nowIso(),
        params.clientKeyId
      );
    }
    await dbRun(
      `INSERT INTO request_logs (
        client_key_label, endpoint, requested_alias, routed_provider, routed_model,
        protocol_used, status_code, prompt_tokens, completion_tokens, total_tokens,
        has_tool_calls, fallback_used, fallback_reason, latency_ms, error_message, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      params.clientKeyLabel,
      params.endpoint,
      params.requestedAlias,
      params.routedProvider,
      params.routedModel,
      params.protocolUsed,
      params.statusCode,
      params.promptTokens,
      params.completionTokens,
      totalTokens,
      params.hasToolCalls ? 1 : 0,
      params.fallbackUsed ? 1 : 0,
      params.fallbackReason ? params.fallbackReason.slice(0, 250) : null,
      params.latencyMs,
      params.errorMessage ? params.errorMessage.slice(0, 1000) : null,
      nowIso()
    );
    if (params.routedProvider) {
      await checkAndFireWebhookAlerts(params.routedProvider);
    }
  } catch (err) {
    console.error('Telemetry recording error:', err);
  }
}

type WebhookEventType = 'key_cooldown' | 'error_spike' | 'unauthorized_access';

const VALID_WEBHOOK_EVENTS: WebhookEventType[] = [
  'key_cooldown',
  'error_spike',
  'unauthorized_access',
];

const webhookThrottleMap = new Map<string, number>();

function isBlockedPrivateOrLoopbackHost(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/^\[|\]$/g, '');
  if (
    !host ||
    host === 'localhost' ||
    host.endsWith('.localhost') ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host === '::' ||
    BLOCKED_HOSTS.has(host)
  ) {
    return true;
  }
  if (
    host.startsWith('127.') ||
    host.startsWith('10.') ||
    host.startsWith('192.168.') ||
    host.startsWith('169.254.') ||
    host.startsWith('fc') ||
    host.startsWith('fd') ||
    host.startsWith('fe80:')
  ) {
    return true;
  }
  const m172 = /^172\.(\d{1,3})\./.exec(host);
  if (m172) {
    const second = Number(m172[1]);
    if (second >= 16 && second <= 31) return true;
  }
  return false;
}

function validateWebhookUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('Webhook URL is required.');
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Invalid webhook URL format.');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('Webhook URL must start with http:// or https://');
  }
  if (isBlockedPrivateOrLoopbackHost(parsed.hostname)) {
    throw new Error('Webhook URL cannot target loopback, private, or link-local metadata hosts.');
  }
  return parsed.toString();
}

function parseWebhookEvents(rawJson: string | null | undefined): WebhookEventType[] {
  if (!rawJson) return [...VALID_WEBHOOK_EVENTS];
  try {
    const parsed = JSON.parse(rawJson);
    if (Array.isArray(parsed)) {
      const valid = parsed.filter((ev): ev is WebhookEventType =>
        VALID_WEBHOOK_EVENTS.includes(ev as WebhookEventType)
      );
      if (valid.length > 0) return Array.from(new Set(valid));
    }
  } catch {
    /* ignore malformed json */
  }
  return [...VALID_WEBHOOK_EVENTS];
}

function normalizeWebhookEventsInput(input: unknown): WebhookEventType[] {
  if (!Array.isArray(input) || input.length === 0) {
    return [...VALID_WEBHOOK_EVENTS];
  }
  const valid = input.filter((ev): ev is WebhookEventType =>
    VALID_WEBHOOK_EVENTS.includes(String(ev) as WebhookEventType)
  );
  if (valid.length === 0) {
    throw new Error('Select at least one valid webhook event type.');
  }
  return Array.from(new Set(valid));
}

async function dispatchWebhookEvent(
  eventType: WebhookEventType,
  payloadData: Record<string, unknown>
): Promise<void> {
  try {
    const webhooks = await dbAll<{
      id: number;
      url: string;
      secret: string | null;
      events_json: string | null;
    }>('SELECT id, url, secret, events_json FROM webhooks WHERE enabled = 1');

    if (webhooks.length === 0) return;

    const nowMs = Date.now();
    const cooldownMs = eventType === 'error_spike' ? 300000 : 60000;

    for (const wh of webhooks) {
      const subscribed = parseWebhookEvents(wh.events_json);
      if (!subscribed.includes(eventType)) continue;

      let safeUrl: string;
      try {
        safeUrl = validateWebhookUrl(wh.url);
      } catch {
        continue;
      }

      const throttleKey = `${wh.id}:${eventType}`;
      const lastSent = webhookThrottleMap.get(throttleKey) ?? 0;
      if (nowMs - lastSent < cooldownMs) {
        continue;
      }
      webhookThrottleMap.set(throttleKey, nowMs);

      const payload = {
        event: eventType,
        ...payloadData,
        timestamp: new Date().toISOString(),
      };
      const bodyStr = JSON.stringify(payload);
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-NexusGate-Event': eventType,
      };
      if (wh.secret) {
        const sig = crypto.createHmac('sha256', wh.secret).update(bodyStr).digest('hex');
        headers['X-NexusGate-Signature'] = `sha256=${sig}`;
      }

      fetch(safeUrl, {
        method: 'POST',
        headers,
        body: bodyStr,
        signal: AbortSignal.timeout(8000),
      })
        .then(async () => {
          await dbRun(
            'UPDATE webhooks SET last_triggered_at = ?, last_event = ?, total_triggers = total_triggers + 1 WHERE id = ?',
            nowIso(),
            eventType,
            wh.id
          );
        })
        .catch((err) => {
          console.error(`Failed to deliver ${eventType} webhook to ${safeUrl}:`, err);
        });
    }
  } catch (err) {
    console.error('Webhook dispatch error:', err);
  }
}

async function checkAndFireWebhookAlerts(providerName: string): Promise<void> {
  try {
    const stats = await dbGet<{ total: number | string; errors: number | string }>(
      `SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END), 0) AS errors
       FROM request_logs WHERE routed_provider = ?`,
      providerName
    );

    const total = Number(stats?.total || 0);
    const errors = Number(stats?.errors || 0);
    if (total < 5) return;
    const errorRate = (errors / total) * 100;
    if (errorRate > 15) {
      void dispatchWebhookEvent('error_spike', {
        provider: providerName,
        error_rate: Number(errorRate.toFixed(2)),
        total_requests: total,
        total_errors: errors,
      });
    }
  } catch (err) {
    console.error('Webhook alert check error:', err);
  }
}

// ---------------------------------------------------------------------------
// Health & Direct Admin Template Route
// ---------------------------------------------------------------------------

app.get(
  '/health',
  asyncHandler(async (_req, res) => {
    await dbGet('SELECT 1');
    res.json({ status: 'ok', database: 'connected', engine: dbEngine, version: '1.0.0' });
  })
);

app.get('/dashboard', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const htmlPath = path.resolve(__dirname, 'templates', 'index.html');
  res.type('html').send(fs.readFileSync(htmlPath, 'utf8'));
});

app.use('/admin/api', (req, res, next) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') return res.status(204).end();
  next();
});

// ---------------------------------------------------------------------------
// Admin Auth Endpoints
// ---------------------------------------------------------------------------

app.get(
  '/admin/api/auth/status',
  asyncHandler(async (req, res) => {
    const envPw = (process.env.ADMIN_PASSWORD || '').trim();
    let configured = Boolean(envPw);
    let source = configured ? 'env' : 'unclaimed';
    if (!configured) {
      const row = await dbGet<{ value: string }>(
        "SELECT value FROM system_settings WHERE key = 'admin_password_hash'"
      );
      if (row) {
        configured = true;
        source = 'database';
      }
    }
    const token = extractBearer(req);
    res.json({
      configured,
      authenticated: Boolean(token && verifyAdminToken(token)),
      source,
    });
  })
);

app.post(
  '/admin/api/auth/setup',
  asyncHandler(async (req, res) => {
    if ((process.env.ADMIN_PASSWORD || '').trim()) {
      return res.status(403).json({ detail: 'ADMIN_PASSWORD is set via environment variables.' });
    }
    const existing = await dbGet<{ value: string }>(
      "SELECT value FROM system_settings WHERE key = 'admin_password_hash'"
    );
    if (existing) {
      return res.status(403).json({ detail: 'Admin password is already configured.' });
    }
    const password = String(req.body?.password || '');
    if (password.length < 6) {
      return res.status(400).json({ detail: 'Admin password must be at least 6 characters.' });
    }
    await dbRun(
      'INSERT INTO system_settings (key, value) VALUES (?, ?)',
      'admin_password_hash',
      hashAdminPassword(password)
    );
    res.json({ token: issueAdminToken(), configured: true });
  })
);

app.post(
  '/admin/api/auth/login',
  asyncHandler(async (req, res) => {
    const password = String(req.body?.password || '');
    const envPw = (process.env.ADMIN_PASSWORD || '').trim();
    if (envPw) {
      if (!compareConstantTime(password, envPw)) {
        void dispatchWebhookEvent('unauthorized_access', {
          scope: 'admin_login',
          endpoint: '/admin/api/auth/login',
          client_ip: getClientIp(req),
          reason: 'Invalid admin password attempt',
        });
        return res.status(401).json({ detail: 'Invalid admin password.' });
      }
      return res.json({ token: issueAdminToken() });
    }
    const row = await dbGet<{ value: string }>(
      "SELECT value FROM system_settings WHERE key = 'admin_password_hash'"
    );
    if (!row) {
      return res.status(400).json({ detail: 'Admin password not yet configured.' });
    }
    if (!verifyAdminPasswordHash(password, row.value)) {
      void dispatchWebhookEvent('unauthorized_access', {
        scope: 'admin_login',
        endpoint: '/admin/api/auth/login',
        client_ip: getClientIp(req),
        reason: 'Invalid admin password attempt',
      });
      return res.status(401).json({ detail: 'Invalid admin password.' });
    }
    res.json({ token: issueAdminToken() });
  })
);

// ---------------------------------------------------------------------------
// Admin API: Providers & Key Pool
// ---------------------------------------------------------------------------

interface ProviderUsageStats {
  total_requests: number;
  total_tokens: number;
  error_count: number;
  error_rate: number;
}

async function getProviderUsageStatsMap(
  providerName?: string
): Promise<Record<string, ProviderUsageStats>> {
  const rows = providerName
    ? await dbAll<{
        routed_provider: string;
        total_requests: number | string;
        total_tokens: number | string;
        error_count: number | string;
      }>(
        `SELECT routed_provider,
                COUNT(*) AS total_requests,
                COALESCE(SUM(total_tokens), 0) AS total_tokens,
                COALESCE(SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END), 0) AS error_count
         FROM request_logs
         WHERE routed_provider = ?
         GROUP BY routed_provider`,
        providerName
      )
    : await dbAll<{
        routed_provider: string;
        total_requests: number | string;
        total_tokens: number | string;
        error_count: number | string;
      }>(
        `SELECT routed_provider,
                COUNT(*) AS total_requests,
                COALESCE(SUM(total_tokens), 0) AS total_tokens,
                COALESCE(SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END), 0) AS error_count
         FROM request_logs
         WHERE routed_provider IS NOT NULL
         GROUP BY routed_provider`
      );
  const map: Record<string, ProviderUsageStats> = {};
  for (const row of rows) {
    if (!row.routed_provider) continue;
    const totalReq = Number(row.total_requests || 0);
    const totalTok = Number(row.total_tokens || 0);
    const errCnt = Number(row.error_count || 0);
    const errRate = totalReq > 0 ? Math.round((errCnt / totalReq) * 1000) / 10 : 0;
    map[row.routed_provider] = {
      total_requests: totalReq,
      total_tokens: totalTok,
      error_count: errCnt,
      error_rate: errRate,
    };
  }
  return map;
}

async function serializeProvider(p: ProviderRow, usageStats?: ProviderUsageStats) {
  const keys = await dbAll<ProviderKeyRow>(
    'SELECT * FROM provider_keys WHERE provider_id = ? ORDER BY id ASC',
    p.id
  );
  const nowMs = Date.now();
  let defaultHeaders = {};
  try {
    defaultHeaders = JSON.parse(p.default_headers_json || '{}');
  } catch {
    defaultHeaders = {};
  }
  return {
    id: p.id,
    name: p.name,
    base_url: p.base_url,
    protocol: p.protocol,
    sanitize_tool_schema: p.sanitize_tool_schema === 1,
    default_headers: defaultHeaders,
    enabled: p.enabled === 1,
    created_at: p.created_at,
    usage_stats: usageStats || {
      total_requests: 0,
      total_tokens: 0,
      error_count: 0,
      error_rate: 0,
    },
    keys: keys.map((k) => {
      const cdRem = k.cooldown_until
        ? Math.max(0, Math.round((Date.parse(k.cooldown_until) - nowMs) / 1000))
        : 0;
      return {
        id: k.id,
        label: k.label,
        masked_key: maskSecret(k.api_key),
        enabled: k.enabled === 1,
        cooldown_seconds_remaining: cdRem,
        total_requests: Number(k.total_requests || 0),
        total_errors: Number(k.total_errors || 0),
        last_used_at: k.last_used_at,
      };
    }),
  };
}

app.get(
  '/admin/api/providers',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const [rows, statsMap] = await Promise.all([
      dbAll<ProviderRow>('SELECT * FROM providers ORDER BY id ASC'),
      getProviderUsageStatsMap(),
    ]);
    const serialized = await Promise.all(
      rows.map((p) => serializeProvider(p, statsMap[p.name]))
    );
    res.json(serialized);
  })
);

app.post(
  '/admin/api/providers',
  requireAdmin,
  asyncHandler(async (req, res) => {
    try {
      const name = String(req.body?.name || '').trim();
      const baseUrl = validateUpstreamBaseUrl(String(req.body?.base_url || ''));
      const protocol = String(req.body?.protocol || 'openai');
      if (!name) return res.status(400).json({ detail: 'Provider name is required.' });
      const existing = await dbGet<{ id: number }>('SELECT id FROM providers WHERE name = ?', name);
      if (existing) return res.status(409).json({ detail: `Provider '${name}' already exists.` });

      const info = await dbRun(
        'INSERT INTO providers (name, base_url, protocol, sanitize_tool_schema, default_headers_json, enabled, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        name,
        baseUrl,
        protocol,
        req.body?.sanitize_tool_schema ? 1 : 0,
        JSON.stringify(req.body?.default_headers || {}),
        req.body?.enabled === false ? 0 : 1,
        nowIso()
      );
      const created = (await dbGet<ProviderRow>(
        'SELECT * FROM providers WHERE id = ?',
        Number(info.lastInsertRowid)
      ))!;
      const statsMap = await getProviderUsageStatsMap(created.name);
      res.json(await serializeProvider(created, statsMap[created.name]));
    } catch (err) {
      res.status(400).json({ detail: (err as Error).message });
    }
  })
);

app.patch(
  '/admin/api/providers/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const p = await dbGet<ProviderRow>('SELECT * FROM providers WHERE id = ?', id);
    if (!p) return res.status(404).json({ detail: 'Provider not found' });
    try {
      const name = req.body?.name !== undefined ? String(req.body.name).trim() : p.name;
      const baseUrl =
        req.body?.base_url !== undefined ? validateUpstreamBaseUrl(String(req.body.base_url)) : p.base_url;
      const protocol = req.body?.protocol !== undefined ? String(req.body.protocol) : p.protocol;
      const sanitize =
        req.body?.sanitize_tool_schema !== undefined
          ? req.body.sanitize_tool_schema
            ? 1
            : 0
          : p.sanitize_tool_schema;
      const headersJson =
        req.body?.default_headers !== undefined
          ? JSON.stringify(req.body.default_headers)
          : p.default_headers_json;
      const enabled =
        req.body?.enabled !== undefined ? (req.body.enabled ? 1 : 0) : p.enabled;

      await dbRun(
        'UPDATE providers SET name = ?, base_url = ?, protocol = ?, sanitize_tool_schema = ?, default_headers_json = ?, enabled = ? WHERE id = ?',
        name,
        baseUrl,
        protocol,
        sanitize,
        headersJson,
        enabled,
        id
      );
      const updated = (await dbGet<ProviderRow>('SELECT * FROM providers WHERE id = ?', id))!;
      const statsMap = await getProviderUsageStatsMap(updated.name);
      res.json(await serializeProvider(updated, statsMap[updated.name]));
    } catch (err) {
      res.status(400).json({ detail: (err as Error).message });
    }
  })
);

app.delete(
  '/admin/api/providers/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const info = await dbRun('DELETE FROM providers WHERE id = ?', Number(req.params.id));
    if (info.changes === 0) return res.status(404).json({ detail: 'Provider not found' });
    res.json({ deleted: true });
  })
);

app.get(
  '/admin/api/analytics/hourly',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const providerName = String(req.query.provider || '').trim();
    const rawRows = providerName
      ? (
          await dbAll<Record<string, unknown>>(
            `SELECT 
               substr(created_at, 1, 13) as hour_bucket,
               routed_provider,
               COUNT(*) as requests,
               COALESCE(SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END), 0) as errors,
               COALESCE(SUM(prompt_tokens), 0) as prompt_tokens,
               COALESCE(SUM(completion_tokens), 0) as completion_tokens,
               COALESCE(SUM(total_tokens), 0) as tokens
             FROM request_logs
             WHERE routed_provider = ?
             GROUP BY substr(created_at, 1, 13), routed_provider
             ORDER BY hour_bucket DESC
             LIMIT 48`,
            providerName
          )
        ).reverse()
      : (
          await dbAll<Record<string, unknown>>(
            `SELECT 
               substr(created_at, 1, 13) as hour_bucket,
               routed_provider,
               COUNT(*) as requests,
               COALESCE(SUM(CASE WHEN status_code >= 400 THEN 1 ELSE 0 END), 0) as errors,
               COALESCE(SUM(prompt_tokens), 0) as prompt_tokens,
               COALESCE(SUM(completion_tokens), 0) as completion_tokens,
               COALESCE(SUM(total_tokens), 0) as tokens
             FROM request_logs
             WHERE routed_provider IS NOT NULL
             GROUP BY substr(created_at, 1, 13), routed_provider
             ORDER BY hour_bucket DESC
             LIMIT 200`
          )
        ).reverse();
    res.json(
      rawRows.map((r) => ({
        hour_bucket: String(r.hour_bucket || ''),
        routed_provider: r.routed_provider ? String(r.routed_provider) : null,
        requests: Number(r.requests || 0),
        errors: Number(r.errors || 0),
        prompt_tokens: Number(r.prompt_tokens || 0),
        completion_tokens: Number(r.completion_tokens || 0),
        tokens: Number(r.tokens || 0),
      }))
    );
  })
);

app.post(
  '/admin/api/providers/:id/keys',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const providerId = Number(req.params.id);
    const p = await dbGet<{ id: number }>('SELECT id FROM providers WHERE id = ?', providerId);
    if (!p) return res.status(404).json({ detail: 'Provider not found' });
    const label = String(req.body?.label || 'Key').trim();
    const apiKey = String(req.body?.api_key || '').trim();
    if (!apiKey) return res.status(400).json({ detail: 'API key is required' });
    const info = await dbRun(
      'INSERT INTO provider_keys (provider_id, label, api_key, enabled, created_at) VALUES (?, ?, ?, ?, ?)',
      providerId,
      label,
      apiKey,
      req.body?.enabled === false ? 0 : 1,
      nowIso()
    );
    res.json({
      id: Number(info.lastInsertRowid),
      label,
      masked_key: maskSecret(apiKey),
      enabled: req.body?.enabled !== false,
    });
  })
);

app.patch(
  '/admin/api/keys/:keyId',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const keyId = Number(req.params.keyId);
    const k = await dbGet<ProviderKeyRow>('SELECT * FROM provider_keys WHERE id = ?', keyId);
    if (!k) return res.status(404).json({ detail: 'Provider key not found' });
    const label = req.body?.label !== undefined ? String(req.body.label).trim() : k.label;
    const enabled = req.body?.enabled !== undefined ? (req.body.enabled ? 1 : 0) : k.enabled;
    const cooldown = req.body?.reset_cooldown ? null : k.cooldown_until;
    await dbRun(
      'UPDATE provider_keys SET label = ?, enabled = ?, cooldown_until = ? WHERE id = ?',
      label,
      enabled,
      cooldown,
      keyId
    );
    res.json({ updated: true });
  })
);

app.delete(
  '/admin/api/keys/:keyId',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const info = await dbRun('DELETE FROM provider_keys WHERE id = ?', Number(req.params.keyId));
    if (info.changes === 0) return res.status(404).json({ detail: 'Provider key not found' });
    res.json({ deleted: true });
  })
);

app.post(
  '/admin/api/providers/:id/test',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const p = await dbGet<ProviderRow>(
      'SELECT * FROM providers WHERE id = ?',
      Number(req.params.id)
    );
    if (!p) return res.status(404).json({ detail: 'Provider not found' });
    const started = Date.now();
    try {
      const models = await fetchProviderModels(p);
      res.json({
        ok: true,
        latency_ms: Date.now() - started,
        model_count: models.length,
        sample_models: models.slice(0, 5),
      });
    } catch (err) {
      res.json({
        ok: false,
        latency_ms: Date.now() - started,
        error: (err as Error).message,
      });
    }
  })
);

app.get(
  '/admin/api/providers/:id/models',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const p = await dbGet<ProviderRow>(
      'SELECT * FROM providers WHERE id = ?',
      Number(req.params.id)
    );
    if (!p) return res.status(404).json({ detail: 'Provider not found' });
    try {
      const models = await fetchProviderModels(p);
      res.json({ ok: true, models });
    } catch (err) {
      res.status(502).json({ detail: `Failed to fetch models: ${(err as Error).message}` });
    }
  })
);

// ---------------------------------------------------------------------------
// Admin API: Model Aliases & Routing
// ---------------------------------------------------------------------------

async function serializeAlias(
  a: AliasRow,
  providerStatsMap?: Record<string, ProviderUsageStats>
) {
  const routes = await dbAll<
    RouteRow & { provider_name?: string; provider_protocol?: string; provider_enabled?: number }
  >(
    `SELECT r.*, p.name as provider_name, p.protocol as provider_protocol, p.enabled as provider_enabled
     FROM alias_routes r
     LEFT JOIN providers p ON p.id = r.provider_id
     WHERE r.alias_id = ?
     ORDER BY r.priority ASC, r.id ASC`,
    a.id
  );
  const statsMap = providerStatsMap || (await getProviderUsageStatsMap());
  const serializedRoutes = routes.map((r) => {
    const pStats = r.provider_name ? statsMap[r.provider_name] : undefined;
    const errorRate = pStats ? pStats.error_rate : 0;
    const totalRequests = pStats ? pStats.total_requests : 0;
    const errorCount = pStats ? pStats.error_count : 0;
    let healthStatus: 'healthy' | 'degraded' | 'critical' | 'disabled' = 'healthy';
    if (r.enabled === 0 || r.provider_enabled === 0) {
      healthStatus = 'disabled';
    } else if (totalRequests > 0) {
      if (errorRate > 20) {
        healthStatus = 'critical';
      } else if (errorRate > 5) {
        healthStatus = 'degraded';
      } else {
        healthStatus = 'healthy';
      }
    }
    return {
      id: r.id,
      provider_id: r.provider_id,
      provider_name: r.provider_name || 'Unknown',
      provider_protocol: r.provider_protocol || 'openai',
      upstream_model: r.upstream_model,
      priority: r.priority,
      max_context_tokens: r.max_context_tokens,
      enabled: r.enabled === 1,
      provider_error_rate: errorRate,
      provider_total_requests: totalRequests,
      provider_error_count: errorCount,
      health_status: healthStatus,
    };
  });

  const activeRoutes = serializedRoutes.filter((r) => r.enabled && r.health_status !== 'disabled');
  let overallHealth: 'healthy' | 'degraded' | 'critical' | 'idle' = 'healthy';
  if (activeRoutes.length === 0) {
    overallHealth = 'idle';
  } else if (activeRoutes.every((r) => r.health_status === 'critical')) {
    overallHealth = 'critical';
  } else if (activeRoutes.some((r) => r.health_status === 'critical' || r.health_status === 'degraded')) {
    overallHealth = 'degraded';
  } else {
    overallHealth = 'healthy';
  }

  return {
    id: a.id,
    alias_name: a.alias_name,
    description: a.description,
    max_context_tokens: a.max_context_tokens,
    safe_context_trimming: a.safe_context_trimming === 1,
    supports_function_calling: a.supports_function_calling === 1,
    enabled: a.enabled === 1,
    created_at: a.created_at,
    overall_health: overallHealth,
    routes: serializedRoutes,
  };
}

app.get(
  '/admin/api/aliases',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const [statsMap, rows] = await Promise.all([
      getProviderUsageStatsMap(),
      dbAll<AliasRow>('SELECT * FROM model_aliases ORDER BY id ASC'),
    ]);
    const serialized = await Promise.all(rows.map((a) => serializeAlias(a, statsMap)));
    res.json(serialized);
  })
);

// Webhooks Admin API
app.get(
  '/admin/api/webhooks',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const rows = await dbAll<{
      id: number;
      url: string;
      secret_masked: string;
      events_json: string | null;
      enabled: number;
      last_event: string | null;
      last_triggered_at: string | null;
      total_triggers: number | string;
      created_at: string;
    }>(
      "SELECT id, url, CASE WHEN secret IS NOT NULL AND secret != '' THEN '••••••••' ELSE '' END AS secret_masked, events_json, enabled, last_event, last_triggered_at, total_triggers, created_at FROM webhooks ORDER BY id DESC"
    );
    res.json(
      rows.map((r) => ({
        id: r.id,
        url: r.url,
        secret_masked: r.secret_masked,
        events: parseWebhookEvents(r.events_json),
        enabled: Boolean(r.enabled),
        last_event: r.last_event,
        last_triggered_at: r.last_triggered_at,
        total_triggers: Number(r.total_triggers || 0),
        created_at: r.created_at,
      }))
    );
  })
);

app.post(
  '/admin/api/webhooks',
  requireAdmin,
  asyncHandler(async (req, res) => {
    let safeUrl: string;
    let events: WebhookEventType[];
    try {
      safeUrl = validateWebhookUrl(String(req.body?.url || ''));
      events = normalizeWebhookEventsInput(req.body?.events);
    } catch (err) {
      return res.status(400).json({ detail: (err as Error).message });
    }

    const secret = String(req.body?.secret || '').trim();
    const createdAt = nowIso();
    const info = await dbRun(
      'INSERT INTO webhooks (url, secret, events_json, enabled, created_at) VALUES (?, ?, ?, ?, ?)',
      safeUrl,
      secret,
      JSON.stringify(events),
      req.body?.enabled === false ? 0 : 1,
      createdAt
    );

    res.json({
      id: Number(info.lastInsertRowid),
      url: safeUrl,
      secret_masked: secret ? '••••••••' : '',
      events,
      enabled: req.body?.enabled !== false,
      last_event: null,
      last_triggered_at: null,
      total_triggers: 0,
      created_at: createdAt,
    });
  })
);

app.patch(
  '/admin/api/webhooks/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const wh = await dbGet<{
      id: number;
      url: string;
      secret: string;
      events_json: string;
      enabled: number;
    }>('SELECT * FROM webhooks WHERE id = ?', id);
    if (!wh) return res.status(404).json({ detail: 'Webhook not found' });

    let safeUrl = wh.url;
    let events = parseWebhookEvents(wh.events_json);
    try {
      if (req.body?.url !== undefined) {
        safeUrl = validateWebhookUrl(String(req.body.url));
      }
      if (req.body?.events !== undefined) {
        events = normalizeWebhookEventsInput(req.body.events);
      }
    } catch (err) {
      return res.status(400).json({ detail: (err as Error).message });
    }

    const rawSecret = req.body?.secret !== undefined ? String(req.body.secret).trim() : '';
    const secret = rawSecret ? rawSecret : wh.secret;
    const enabled = req.body?.enabled !== undefined ? (req.body.enabled ? 1 : 0) : wh.enabled;

    await dbRun(
      'UPDATE webhooks SET url = ?, secret = ?, events_json = ?, enabled = ? WHERE id = ?',
      safeUrl,
      secret,
      JSON.stringify(events),
      enabled,
      id
    );
    res.json({ updated: true, events });
  })
);

app.delete(
  '/admin/api/webhooks/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const info = await dbRun('DELETE FROM webhooks WHERE id = ?', Number(req.params.id));
    if (info.changes === 0) return res.status(404).json({ detail: 'Webhook not found' });
    res.json({ deleted: true });
  })
);

app.post(
  '/admin/api/webhooks/:id/test',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const wh = await dbGet<{ id: number; url: string; secret: string | null }>(
      'SELECT * FROM webhooks WHERE id = ?',
      Number(req.params.id)
    );
    if (!wh) return res.status(404).json({ detail: 'Webhook not found' });

    let safeUrl: string;
    try {
      safeUrl = validateWebhookUrl(wh.url);
    } catch (err) {
      return res.status(400).json({ ok: false, status: 0, error: (err as Error).message, latency_ms: 0 });
    }

    const requestedEvent = String(req.body?.event || 'test_webhook_ping');
    const samplePayloads: Record<string, Record<string, unknown>> = {
      key_cooldown: {
        event: 'key_cooldown',
        provider: 'Groq',
        key_label: 'Primary Key #1',
        cooldown_seconds: 60,
        reason: 'Sample simulated HTTP 429 cooldown alert',
      },
      error_spike: {
        event: 'error_spike',
        provider: 'Google Gemini (Native)',
        error_rate: 22.5,
        total_requests: 40,
        total_errors: 9,
      },
      unauthorized_access: {
        event: 'unauthorized_access',
        scope: 'gateway_api',
        endpoint: '/v1/chat/completions',
        client_ip: getClientIp(req),
        reason: 'Sample simulated invalid API key attempt',
      },
      test_webhook_ping: {
        event: 'test_webhook_ping',
        message: 'NexusGate webhook test ping successful.',
      },
    };

    const sampleBase = samplePayloads[requestedEvent] || samplePayloads.test_webhook_ping;
    const eventName = String(sampleBase.event || 'test_webhook_ping');
    const payload: Record<string, unknown> = {
      ...sampleBase,
      event: eventName,
      test: true,
      timestamp: new Date().toISOString(),
    };
    const bodyStr = JSON.stringify(payload);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      'X-NexusGate-Event': eventName,
    };
    if (wh.secret) {
      const sig = crypto.createHmac('sha256', wh.secret).update(bodyStr).digest('hex');
      headers['X-NexusGate-Signature'] = `sha256=${sig}`;
    }

    const started = Date.now();
    try {
      const resp = await fetch(safeUrl, {
        method: 'POST',
        headers,
        body: bodyStr,
        signal: AbortSignal.timeout(10000),
      });
      const latency = Date.now() - started;
      if (resp.ok) {
        await dbRun(
          'UPDATE webhooks SET last_triggered_at = ?, last_event = ?, total_triggers = total_triggers + 1 WHERE id = ?',
          nowIso(),
          eventName,
          wh.id
        );
      }
      res.json({ ok: resp.ok, status: resp.status, latency_ms: latency, event: eventName });
    } catch (err) {
      res.json({
        ok: false,
        status: 0,
        error: (err as Error).message,
        latency_ms: Date.now() - started,
      });
    }
  })
);

app.post(
  '/admin/api/aliases',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const aliasName = String(req.body?.alias_name || '').trim();
    if (!aliasName) return res.status(400).json({ detail: 'alias_name is required' });
    if (await dbGet('SELECT id FROM model_aliases WHERE alias_name = ?', aliasName)) {
      return res.status(409).json({ detail: `Alias '${aliasName}' already exists.` });
    }
    const info = await dbRun(
      'INSERT INTO model_aliases (alias_name, description, max_context_tokens, safe_context_trimming, supports_function_calling, enabled, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      aliasName,
      String(req.body?.description || '').trim(),
      Number(req.body?.max_context_tokens || 128000),
      req.body?.safe_context_trimming ? 1 : 0,
      req.body?.supports_function_calling === false ? 0 : 1,
      req.body?.enabled === false ? 0 : 1,
      nowIso()
    );
    const aliasId = Number(info.lastInsertRowid);
    const routes = Array.isArray(req.body?.routes) ? (req.body.routes as Array<Record<string, unknown>>) : [];
    for (let idx = 0; idx < routes.length; idx++) {
      const r = routes[idx];
      await dbRun(
        'INSERT INTO alias_routes (alias_id, provider_id, upstream_model, priority, max_context_tokens, enabled) VALUES (?, ?, ?, ?, ?, ?)',
        aliasId,
        Number(r.provider_id),
        String(r.upstream_model || '').trim(),
        Number(r.priority || idx + 1),
        r.max_context_tokens ? Number(r.max_context_tokens) : null,
        r.enabled === false ? 0 : 1
      );
    }
    const created = (await dbGet<AliasRow>('SELECT * FROM model_aliases WHERE id = ?', aliasId))!;
    res.json(await serializeAlias(created));
  })
);

app.put(
  '/admin/api/aliases/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const a = await dbGet<AliasRow>('SELECT * FROM model_aliases WHERE id = ?', id);
    if (!a) return res.status(404).json({ detail: 'Model alias not found' });

    await dbRun(
      'UPDATE model_aliases SET alias_name = ?, description = ?, max_context_tokens = ?, safe_context_trimming = ?, supports_function_calling = ?, enabled = ? WHERE id = ?',
      req.body?.alias_name !== undefined ? String(req.body.alias_name).trim() : a.alias_name,
      req.body?.description !== undefined ? String(req.body.description).trim() : a.description,
      req.body?.max_context_tokens !== undefined ? Number(req.body.max_context_tokens) : a.max_context_tokens,
      req.body?.safe_context_trimming !== undefined
        ? req.body.safe_context_trimming
          ? 1
          : 0
        : a.safe_context_trimming,
      req.body?.supports_function_calling !== undefined
        ? req.body.supports_function_calling
          ? 1
          : 0
        : a.supports_function_calling,
      req.body?.enabled !== undefined ? (req.body.enabled ? 1 : 0) : a.enabled,
      id
    );

    if (Array.isArray(req.body?.routes)) {
      await dbRun('DELETE FROM alias_routes WHERE alias_id = ?', id);
      const routes = req.body.routes as Array<Record<string, unknown>>;
      for (let idx = 0; idx < routes.length; idx++) {
        const r = routes[idx];
        await dbRun(
          'INSERT INTO alias_routes (alias_id, provider_id, upstream_model, priority, max_context_tokens, enabled) VALUES (?, ?, ?, ?, ?, ?)',
          id,
          Number(r.provider_id),
          String(r.upstream_model || '').trim(),
          Number(r.priority || idx + 1),
          r.max_context_tokens ? Number(r.max_context_tokens) : null,
          r.enabled === false ? 0 : 1
        );
      }
    }

    const updated = (await dbGet<AliasRow>('SELECT * FROM model_aliases WHERE id = ?', id))!;
    res.json(await serializeAlias(updated));
  })
);

app.delete(
  '/admin/api/aliases/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const info = await dbRun('DELETE FROM model_aliases WHERE id = ?', Number(req.params.id));
    if (info.changes === 0) return res.status(404).json({ detail: 'Model alias not found' });
    res.json({ deleted: true });
  })
);

// ---------------------------------------------------------------------------
// Admin API: Client API Keys & Live Request Logs
// ---------------------------------------------------------------------------

app.get(
  '/admin/api/client-keys',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    const rows = await dbAll<ClientKeyRow & { created_at: string; last_used_at: string | null }>(
      'SELECT * FROM client_api_keys ORDER BY id DESC'
    );
    const nowMs = Date.now();
    const out = await Promise.all(
      rows.map(async (k) => {
        const expMs = k.expiry_date ? Date.parse(k.expiry_date) : Number.NaN;
        const hasExpiry = Boolean(k.expiry_date) && !Number.isNaN(expMs);
        const isExpired = hasExpiry && expMs <= nowMs;
        let revoked = k.revoked === 1;
        if (isExpired && !revoked) {
          await dbRun('UPDATE client_api_keys SET revoked = 1 WHERE id = ?', k.id);
          revoked = true;
        }
        return {
          id: k.id,
          label: k.label,
          key_prefix: k.key_prefix,
          rpm_limit: k.rpm_limit,
          total_requests: Number(k.total_requests || 0),
          total_tokens: Number(k.total_tokens || 0),
          revoked,
          tag: k.tag || null,
          tag_color: k.tag_color || 'cyan',
          expiry_date: hasExpiry ? new Date(expMs).toISOString() : null,
          is_expired: isExpired,
          expires_in_seconds: hasExpiry ? Math.max(0, Math.floor((expMs - nowMs) / 1000)) : null,
          last_used_at: k.last_used_at,
          created_at: k.created_at,
        };
      })
    );
    res.json(out);
  })
);

app.post(
  '/admin/api/client-keys',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const label = String(req.body?.label || '').trim();
    if (!label) return res.status(400).json({ detail: 'label is required' });
    let expiryDate: string | null = null;
    let tag: string | null = null;
    let tagColor = 'cyan';
    try {
      expiryDate = parseOptionalExpiry(req.body?.expiry_date);
      tag = normalizeOptionalTag(req.body?.tag);
      tagColor = normalizeTagColor(req.body?.tag_color, 'cyan');
    } catch (err) {
      return res.status(400).json({ detail: (err as Error).message });
    }
    if (expiryDate && Date.parse(expiryDate) <= Date.now()) {
      return res.status(400).json({ detail: 'expiry_date must be in the future.' });
    }
    const rawSecret = `sk-agent-${crypto.randomBytes(18).toString('base64url')}`;
    const keyPrefix = `${rawSecret.slice(0, 15)}...${rawSecret.slice(-4)}`;
    const rpmLimit = req.body?.rpm_limit ? Number(req.body.rpm_limit) : null;
    const info = await dbRun(
      'INSERT INTO client_api_keys (label, key_hash, key_prefix, rpm_limit, tag, tag_color, expiry_date, revoked, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)',
      label,
      hashClientKey(rawSecret),
      keyPrefix,
      rpmLimit,
      tag,
      tagColor,
      expiryDate,
      nowIso()
    );
    res.json({
      id: Number(info.lastInsertRowid),
      label,
      raw_key: rawSecret,
      key_prefix: keyPrefix,
      rpm_limit: rpmLimit,
      tag,
      tag_color: tagColor,
      expiry_date: expiryDate,
    });
  })
);

app.post(
  '/admin/api/client-keys/import',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const items = req.body?.keys || req.body;
    if (!Array.isArray(items)) {
      return res.status(400).json({
        detail: 'Import payload must be a JSON array of keys or an object with a "keys" array.',
      });
    }

    let importedCount = 0;
    const now = nowIso();
    for (const item of items) {
      const label = String(item?.label || '').trim();
      if (!label) continue;
      const rawSecret =
        String(item?.api_key || item?.raw_key || '').trim() ||
        `sk-agent-${crypto.randomBytes(18).toString('base64url')}`;
      const keyHash = hashClientKey(rawSecret);
      const existing = await dbGet('SELECT id FROM client_api_keys WHERE key_hash = ?', keyHash);
      if (existing) continue;

      const keyPrefix = `${rawSecret.slice(0, 15)}...${rawSecret.slice(-4)}`;
      const rpmLimit = item?.rpm_limit ? Number(item.rpm_limit) : null;
      let expiryDate: string | null = null;
      let tag: string | null = null;
      let tagColor = 'cyan';
      try {
        expiryDate = parseOptionalExpiry(item?.expiry_date);
        tag = normalizeOptionalTag(item?.tag);
        tagColor = normalizeTagColor(item?.tag_color, 'cyan');
      } catch {
        // ignore
      }

      await dbRun(
        'INSERT INTO client_api_keys (label, key_hash, key_prefix, rpm_limit, tag, tag_color, expiry_date, revoked, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)',
        label,
        keyHash,
        keyPrefix,
        rpmLimit,
        tag,
        tagColor,
        expiryDate,
        now
      );
      importedCount++;
    }

    res.json({ imported: importedCount });
  })
);

app.patch(
  '/admin/api/client-keys/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id);
    const k = await dbGet<ClientKeyRow>('SELECT * FROM client_api_keys WHERE id = ?', id);
    if (!k) return res.status(404).json({ detail: 'Client API key not found' });
    const label = req.body?.label !== undefined ? String(req.body.label).trim() : k.label;
    const rpm =
      req.body?.rpm_limit !== undefined
        ? Number(req.body.rpm_limit) > 0
          ? Number(req.body.rpm_limit)
          : null
        : k.rpm_limit;
    let nextTag = k.tag;
    let nextTagColor = k.tag_color || 'cyan';
    let nextExpiry = k.expiry_date;
    try {
      if (req.body?.clear_tag) {
        nextTag = null;
      } else if (req.body?.tag !== undefined) {
        nextTag = normalizeOptionalTag(req.body.tag);
      }
      if (req.body?.tag_color !== undefined) {
        nextTagColor = normalizeTagColor(req.body.tag_color, nextTagColor);
      }
      if (req.body?.clear_expiry) {
        nextExpiry = null;
      } else if (req.body?.expiry_date !== undefined) {
        nextExpiry = parseOptionalExpiry(req.body.expiry_date);
      }
    } catch (err) {
      return res.status(400).json({ detail: (err as Error).message });
    }
    const revoked = req.body?.revoked !== undefined ? (req.body.revoked ? 1 : 0) : k.revoked;
    if (revoked === 0 && nextExpiry && Date.parse(nextExpiry) <= Date.now()) {
      return res.status(400).json({
        detail: 'Cannot restore an expired key without setting a future expiry_date or clearing it.',
      });
    }
    await dbRun(
      'UPDATE client_api_keys SET label = ?, rpm_limit = ?, tag = ?, tag_color = ?, expiry_date = ?, revoked = ? WHERE id = ?',
      label,
      rpm,
      nextTag,
      nextTagColor,
      nextExpiry,
      revoked,
      id
    );
    res.json({ updated: true });
  })
);

app.delete(
  '/admin/api/client-keys/:id',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const info = await dbRun('DELETE FROM client_api_keys WHERE id = ?', Number(req.params.id));
    if (info.changes === 0) return res.status(404).json({ detail: 'Client API key not found' });
    res.json({ deleted: true });
  })
);

app.get(
  '/admin/api/logs',
  requireAdmin,
  asyncHandler(async (req, res) => {
    const limit = Math.min(500, Math.max(1, Number(req.query.limit || 100)));
    const rows = await dbAll<Record<string, unknown>>(
      'SELECT * FROM request_logs ORDER BY id DESC LIMIT ?',
      limit
    );
    res.json(
      rows.map((r) => ({
        ...r,
        has_tool_calls: r.has_tool_calls === 1,
        fallback_used: r.fallback_used === 1,
      }))
    );
  })
);

app.delete(
  '/admin/api/logs',
  requireAdmin,
  asyncHandler(async (_req, res) => {
    await dbRun('DELETE FROM request_logs');
    res.json({ cleared: true });
  })
);

app.post('/admin/api/tools/sanitize-preview', requireAdmin, (req, res) => {
  const schemaObj = (req.body?.schema_obj || {}) as Record<string, unknown>;
  res.json({
    openai_strict: sanitizeJsonSchema(schemaObj, false),
    gemini_native: sanitizeJsonSchema(schemaObj, true),
  });
});

// ---------------------------------------------------------------------------
// Public Agent Gateway Endpoints (/v1/models, /v1/chat/completions, /v1/messages)
// ---------------------------------------------------------------------------

app.get(
  '/v1/models',
  asyncHandler(async (_req, res) => {
    const [aliases, allRoutes] = await Promise.all([
      dbAll<AliasRow>('SELECT * FROM model_aliases WHERE enabled = 1 ORDER BY alias_name ASC'),
      dbAll<{ alias_id: number; max_context_tokens: number | null }>(
        'SELECT alias_id, max_context_tokens FROM alias_routes'
      ),
    ]);
    const routeCtxMap = new Map<number, number[]>();
    for (const r of allRoutes) {
      const list = routeCtxMap.get(r.alias_id) || [];
      list.push(r.max_context_tokens || 0);
      routeCtxMap.set(r.alias_id, list);
    }
    const data = aliases.map((a) => {
      const routeCtx = routeCtxMap.get(a.id) || [];
      const maxCtx = Math.max(a.max_context_tokens, ...routeCtx);
      return {
        id: a.alias_name,
        object: 'model',
        created: Math.floor(Date.parse(a.created_at) / 1000) || Math.floor(Date.now() / 1000),
        owned_by: 'nexusgate',
        description: a.description,
        context_length: maxCtx,
        supports_function_calling: a.supports_function_calling === 1,
      };
    });
    res.json({ object: 'list', data });
  })
);

app.post('/v1/chat/completions', async (req, res) => {
  const clientKey = await authenticateClientKey(req, res);
  if (!clientKey) return;

  const payload = (req.body || {}) as Record<string, unknown>;
  const stream = Boolean(payload.stream);
  const requestedAlias = String(payload.model || '');
  const hasTools = Array.isArray(payload.tools) && payload.tools.length > 0;
  const started = Date.now();

  try {
    const result = await executeChatCompletion(payload, stream);
    if (!stream && result.response) {
      const respJson = result.response;
      const usage = (respJson.usage as Record<string, number>) || {};
      const promptTok = Number(usage.prompt_tokens || result.estimatedPromptTokens);
      const compTok = Number(usage.completion_tokens || 0);
      const choices = (respJson.choices as Array<Record<string, unknown>>) || [{}];
      const msg = (choices[0]?.message as Record<string, unknown>) || {};
      const detectedTools = hasTools || (Array.isArray(msg.tool_calls) && msg.tool_calls.length > 0);
      await recordTelemetry({
        clientKeyId: clientKey.id,
        clientKeyLabel: clientKey.label,
        endpoint: '/v1/chat/completions',
        requestedAlias,
        routedProvider: result.providerName,
        routedModel: result.upstreamModel,
        protocolUsed: result.protocol,
        statusCode: 200,
        promptTokens: promptTok,
        completionTokens: compTok,
        hasToolCalls: detectedTools,
        fallbackUsed: result.fallbackUsed,
        fallbackReason: result.fallbackReason,
        latencyMs: Date.now() - started,
      });
      return res.json(respJson);
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    let promptTok = result.estimatedPromptTokens;
    let compTok = 0;
    let detectedTools = hasTools;

    try {
      for await (const chunk of result.chunks!) {
        const u = chunk.usage as Record<string, number> | undefined;
        if (u) {
          if (u.prompt_tokens) promptTok = Number(u.prompt_tokens);
          if (u.completion_tokens) compTok = Number(u.completion_tokens);
        }
        const choices = (chunk.choices as Array<Record<string, unknown>>) || [];
        if (choices.length > 0) {
          const delta = (choices[0].delta as Record<string, unknown>) || {};
          if (Array.isArray(delta.tool_calls) && delta.tool_calls.length > 0) detectedTools = true;
          if (typeof delta.content === 'string') compTok += Math.max(1, Math.floor(delta.content.length / 4));
        }
        res.write(`data: ${JSON.stringify(chunk)}\n\n`);
      }
      res.write('data: [DONE]\n\n');
    } finally {
      await recordTelemetry({
        clientKeyId: clientKey.id,
        clientKeyLabel: clientKey.label,
        endpoint: '/v1/chat/completions',
        requestedAlias,
        routedProvider: result.providerName,
        routedModel: result.upstreamModel,
        protocolUsed: result.protocol,
        statusCode: 200,
        promptTokens: promptTok,
        completionTokens: compTok,
        hasToolCalls: detectedTools,
        fallbackUsed: result.fallbackUsed,
        fallbackReason: result.fallbackReason,
        latencyMs: Date.now() - started,
      });
      res.end();
    }
  } catch (err) {
    const rErr = err instanceof RoutingError ? err : new RoutingError(500, (err as Error).message);
    const cleanMsg = cleanErrorMessage(rErr.message);
    await recordTelemetry({
      clientKeyId: clientKey.id,
      clientKeyLabel: clientKey.label,
      endpoint: '/v1/chat/completions',
      requestedAlias,
      routedProvider: null,
      routedModel: null,
      protocolUsed: null,
      statusCode: rErr.statusCode,
      promptTokens: estimateRequestTokens(payload),
      completionTokens: 0,
      hasToolCalls: hasTools,
      fallbackUsed: Boolean(rErr.details),
      fallbackReason: rErr.details,
      latencyMs: Date.now() - started,
      errorMessage: cleanMsg,
    });
    res.status(rErr.statusCode).json({ error: { message: cleanMsg, type: 'gateway_error' } });
  }
});

app.post('/v1/messages', async (req, res) => {
  const clientKey = await authenticateClientKey(req, res);
  if (!clientKey) return;

  const antPayload = (req.body || {}) as Record<string, unknown>;
  const openaiPayload = anthropicToOpenaiRequest(antPayload);
  const stream = Boolean(openaiPayload.stream);
  const requestedAlias = String(openaiPayload.model || '');
  const hasTools = Array.isArray(openaiPayload.tools) && openaiPayload.tools.length > 0;
  const started = Date.now();

  try {
    const result = await executeChatCompletion(openaiPayload, stream);
    if (!stream && result.response) {
      const antResp = openaiToAnthropicResponse(result.response, requestedAlias);
      const usage = (antResp.usage as Record<string, number>) || {};
      const promptTok = Number(usage.input_tokens || result.estimatedPromptTokens);
      const compTok = Number(usage.output_tokens || 0);
      const detectedTools =
        hasTools ||
        ((antResp.content as Array<Record<string, unknown>>) || []).some(
          (b) => b.type === 'tool_use'
        );
      await recordTelemetry({
        clientKeyId: clientKey.id,
        clientKeyLabel: clientKey.label,
        endpoint: '/v1/messages',
        requestedAlias,
        routedProvider: result.providerName,
        routedModel: result.upstreamModel,
        protocolUsed: result.protocol,
        statusCode: 200,
        promptTokens: promptTok,
        completionTokens: compTok,
        hasToolCalls: detectedTools,
        fallbackUsed: result.fallbackUsed,
        fallbackReason: result.fallbackReason,
        latencyMs: Date.now() - started,
      });
      return res.json(antResp);
    }

    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    let promptTok = result.estimatedPromptTokens;
    let compTok = 0;
    let detectedTools = hasTools;

    try {
      for await (const frame of openaiChunksToAnthropicSse(
        result.chunks!,
        requestedAlias,
        promptTok
      )) {
        if (frame.includes('"type": "tool_use"') || frame.includes('"type":"tool_use"')) {
          detectedTools = true;
        }
        if (frame.includes('message_delta')) {
          for (const line of frame.split('\n')) {
            if (line.startsWith('data:')) {
              try {
                const d = JSON.parse(line.slice(5).trim()) as {
                  usage?: { input_tokens?: number; output_tokens?: number };
                };
                if (d.usage?.input_tokens) promptTok = d.usage.input_tokens;
                if (d.usage?.output_tokens) compTok = d.usage.output_tokens;
              } catch {
                /* ignore */
              }
            }
          }
        }
        res.write(frame);
      }
    } finally {
      await recordTelemetry({
        clientKeyId: clientKey.id,
        clientKeyLabel: clientKey.label,
        endpoint: '/v1/messages',
        requestedAlias,
        routedProvider: result.providerName,
        routedModel: result.upstreamModel,
        protocolUsed: result.protocol,
        statusCode: 200,
        promptTokens: promptTok,
        completionTokens: compTok,
        hasToolCalls: detectedTools,
        fallbackUsed: result.fallbackUsed,
        fallbackReason: result.fallbackReason,
        latencyMs: Date.now() - started,
      });
      res.end();
    }
  } catch (err) {
    const rErr = err instanceof RoutingError ? err : new RoutingError(500, (err as Error).message);
    const cleanMsg = cleanErrorMessage(rErr.message);
    await recordTelemetry({
      clientKeyId: clientKey.id,
      clientKeyLabel: clientKey.label,
      endpoint: '/v1/messages',
      requestedAlias,
      routedProvider: null,
      routedModel: null,
      protocolUsed: null,
      statusCode: rErr.statusCode,
      promptTokens: estimateRequestTokens(openaiPayload),
      completionTokens: 0,
      hasToolCalls: hasTools,
      fallbackUsed: Boolean(rErr.details),
      fallbackReason: rErr.details,
      latencyMs: Date.now() - started,
      errorMessage: cleanMsg,
    });
    res.status(rErr.statusCode).json({
      type: 'error',
      error: { type: 'api_error', message: cleanMsg },
    });
  }
});

// ---------------------------------------------------------------------------
// Vite Dev Middleware / Production Static Serving
// ---------------------------------------------------------------------------

async function startServer() {
  await initDatabase();
  console.log(`Database initialized (${dbEngine})`);

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NexusGate live server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start NexusGate server:', err);
  process.exit(1);
});
