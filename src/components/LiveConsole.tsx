import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  Database,
  Download,
  Eye,
  EyeOff,
  Gauge,
  KeyRound,
  Lock,
  Menu,
  Play,
  Plus,
  RefreshCw,
  Search,
  Server,
  Shield,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type ConsoleTab = 'providers' | 'aliases' | 'keys' | 'logs' | 'alerts' | 'webhooks';
type ProtocolType = 'openai' | 'gemini' | 'anthropic';

interface HealthStatus {
  status: string;
  engine?: string;
}

interface ProviderKeyItem {
  id: number;
  label: string;
  masked_key: string;
  enabled: boolean;
  cooldown_seconds_remaining: number;
  total_requests: number;
  total_errors: number;
  last_used_at: string | null;
}

interface ProviderUsageStats {
  total_requests: number;
  total_tokens: number;
  error_count: number;
  error_rate: number;
}

interface ProviderItem {
  id: number;
  name: string;
  base_url: string;
  protocol: ProtocolType;
  sanitize_tool_schema: boolean;
  default_headers: Record<string, string>;
  enabled: boolean;
  created_at: string;
  usage_stats?: ProviderUsageStats;
  keys: ProviderKeyItem[];
}

interface AliasRouteItem {
  id?: number;
  provider_id: number | '';
  provider_name?: string;
  provider_protocol?: string;
  upstream_model: string;
  priority?: number;
  max_context_tokens: number | null;
  enabled?: boolean;
  provider_error_rate?: number;
  provider_total_requests?: number;
  provider_error_count?: number;
  health_status?: 'healthy' | 'degraded' | 'critical' | 'disabled';
}

interface AliasItem {
  id: number;
  alias_name: string;
  description: string;
  max_context_tokens: number;
  safe_context_trimming: boolean;
  supports_function_calling: boolean;
  enabled: boolean;
  overall_health?: 'healthy' | 'degraded' | 'critical' | 'idle';
  routes: AliasRouteItem[];
}

interface ClientKeyItem {
  id: number;
  label: string;
  key_prefix: string;
  rpm_limit: number | null;
  total_requests: number;
  total_tokens: number;
  revoked: boolean;
  tag: string | null;
  tag_color: string;
  expiry_date: string | null;
  is_expired?: boolean;
  expires_in_seconds?: number | null;
  last_used_at: string | null;
  created_at: string;
}

interface RequestLogItem {
  id: number;
  client_key_label: string | null;
  endpoint: string;
  requested_alias: string;
  routed_provider: string | null;
  routed_model: string | null;
  protocol_used: string | null;
  status_code: number;
  prompt_tokens: number;
  completion_tokens: number;
  total_tokens: number;
  has_tool_calls: boolean;
  fallback_used: boolean;
  fallback_reason: string | null;
  latency_ms: number;
  error_message: string | null;
  created_at: string;
}

type WebhookEventType = 'key_cooldown' | 'error_spike' | 'unauthorized_access';

const WEBHOOK_EVENT_OPTIONS: Array<{
  key: WebhookEventType;
  label: string;
  description: string;
  badgeClass: string;
}> = [
  {
    key: 'key_cooldown',
    label: 'Key Cooldowns',
    description: 'Fires when an upstream provider key enters cooldown (429 / 401 / 402 / 403).',
    badgeClass:
      'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/35',
  },
  {
    key: 'error_spike',
    label: 'Error Spikes',
    description: 'Fires when a provider error rate exceeds 15% across recent traffic.',
    badgeClass:
      'bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-500/35',
  },
  {
    key: 'unauthorized_access',
    label: 'Unauthorized Access',
    description: 'Fires on missing, invalid, revoked, or expired keys and failed admin logins.',
    badgeClass:
      'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-500/35',
  },
];

interface WebhookItem {
  id: number;
  url: string;
  secret_masked: string;
  events: WebhookEventType[];
  enabled: boolean;
  last_event?: string | null;
  last_triggered_at: string | null;
  total_triggers: number;
  created_at: string;
}

interface ProactiveAlertItem {
  id: string;
  category: 'error_rate' | 'rpm_limit' | 'cooldown' | 'expiry';
  severity: 'critical' | 'warning';
  title: string;
  description: string;
  metric_label: string;
  metric_value: string;
  threshold_label: string;
  resource_type: 'provider' | 'provider_key' | 'client_key';
  resource_id: number;
  provider_id: number | null;
  resource_name: string;
  detected_at: string;
  action_hint: string;
  metrics: Record<string, number | string | null>;
}

interface RpmWatchlistItem {
  id: number;
  label: string;
  key_prefix: string;
  tag: string | null;
  current_rpm: number;
  rpm_limit: number;
  utilization_pct: number;
  total_requests: number;
  last_used_at: string | null;
}

interface AlertsPayload {
  summary: {
    total_alerts: number;
    critical_count: number;
    warning_count: number;
    monitored_rpm_keys: number;
    active_cooldowns: number;
    elevated_error_alerts: number;
    rpm_limit_alerts: number;
  };
  thresholds: {
    error_rate_pct: number;
    rpm_utilization_pct: number;
  };
  alerts: ProactiveAlertItem[];
  rpm_watchlist: RpmWatchlistItem[];
}

interface ProviderDiagnostic {
  ok: boolean;
  pending?: boolean;
  latency_ms?: number;
  message: string;
  models: string[];
}

interface TagStyleOption {
  key: string;
  label: string;
  badge: string;
  dot: string;
}

const TOKEN_STORAGE_KEY = 'nexusgate_admin_token';

const TAG_PRESETS = [
  { label: 'Production', color: 'emerald' },
  { label: 'Testing', color: 'amber' },
  { label: 'Development', color: 'cyan' },
  { label: 'Staging', color: 'indigo' },
];

const TAG_COLOR_OPTIONS: TagStyleOption[] = [
  {
    key: 'emerald',
    label: 'Emerald',
    badge:
      'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/35',
    dot: 'bg-emerald-500 dark:bg-emerald-400',
  },
  {
    key: 'amber',
    label: 'Amber',
    badge:
      'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/35',
    dot: 'bg-amber-500 dark:bg-amber-400',
  },
  {
    key: 'cyan',
    label: 'Cyan',
    badge:
      'bg-cyan-50 dark:bg-cyan-500/15 text-cyan-800 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/35',
    dot: 'bg-cyan-500 dark:bg-cyan-400',
  },
  {
    key: 'indigo',
    label: 'Indigo',
    badge:
      'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-500/35',
    dot: 'bg-indigo-500 dark:bg-indigo-400',
  },
  {
    key: 'violet',
    label: 'Violet',
    badge:
      'bg-violet-50 dark:bg-violet-500/15 text-violet-800 dark:text-violet-300 border-violet-300 dark:border-violet-500/35',
    dot: 'bg-violet-500 dark:bg-violet-400',
  },
  {
    key: 'rose',
    label: 'Rose',
    badge:
      'bg-rose-50 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-500/35',
    dot: 'bg-rose-500 dark:bg-rose-400',
  },
  {
    key: 'slate',
    label: 'Slate',
    badge:
      'bg-slate-100 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-600/70',
    dot: 'bg-slate-500 dark:bg-slate-400',
  },
];

const PROVIDER_PRESETS: Array<{
  name: string;
  base_url: string;
  protocol: ProtocolType;
  sanitize_tool_schema: boolean;
}> = [
  {
    name: 'Google Gemini (Native)',
    base_url: 'https://generativelanguage.googleapis.com/v1beta',
    protocol: 'gemini',
    sanitize_tool_schema: true,
  },
  {
    name: 'OpenAI',
    base_url: 'https://api.openai.com/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Anthropic',
    base_url: 'https://api.anthropic.com/v1',
    protocol: 'anthropic',
    sanitize_tool_schema: false,
  },
  {
    name: 'Groq',
    base_url: 'https://api.groq.com/openai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'OpenRouter',
    base_url: 'https://openrouter.ai/api/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'DeepSeek',
    base_url: 'https://api.deepseek.com/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Cloudflare Workers AI',
    base_url: 'https://api.cloudflare.com/client/v4/ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Agnes AI',
    base_url: 'https://api.agnes.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Chutes',
    base_url: 'https://llm.chutes.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'MuAPI',
    base_url: 'https://api.muapi.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'AionLabs',
    base_url: 'https://api.aionlabs.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Meta API',
    base_url: 'https://api.meta.com/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Cerebras',
    base_url: 'https://api.cerebras.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'SambaNova',
    base_url: 'https://api.sambanova.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'NVIDIA NIM',
    base_url: 'https://integrate.api.nvidia.com/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Mistral',
    base_url: 'https://api.mistral.ai/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
  {
    name: 'Local Ollama',
    base_url: 'http://localhost:11434/v1',
    protocol: 'openai',
    sanitize_tool_schema: false,
  },
];

function getSuggestedApiBaseUrl(rawUrl: string): string | null {
  try {
    const host = new URL(rawUrl.trim()).hostname.toLowerCase();
    const map: Record<string, string> = {
      'platform.openai.com': 'https://api.openai.com/v1',
      'console.anthropic.com': 'https://api.anthropic.com/v1',
      'console.groq.com': 'https://api.groq.com/openai/v1',
      'aistudio.google.com': 'https://generativelanguage.googleapis.com/v1beta',
      'deepseek.com': 'https://api.deepseek.com/v1',
      'openrouter.ai': 'https://openrouter.ai/api/v1',
      'cloudflare.com': 'https://api.cloudflare.com/client/v4/ai/v1',
      'agnes.ai': 'https://api.agnes.ai/v1',
      'chutes.ai': 'https://llm.chutes.ai/v1',
      'muapi.ai': 'https://api.muapi.ai/v1',
      'aionlabs.ai': 'https://api.aionlabs.ai/v1',
    };
    return map[host] || null;
  } catch {
    return null;
  }
}

function readStoredToken(): string {
  try {
    return sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

function writeStoredToken(token: string) {
  try {
    if (token) {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    /* ignore storage errors in restricted contexts */
  }
}

function getTagStyle(colorKey: string | undefined): TagStyleOption {
  return TAG_COLOR_OPTIONS.find((opt) => opt.key === colorKey) || TAG_COLOR_OPTIONS[2];
}

function getExpiryInfo(expiryDate: string | null, nowMs: number) {
  if (!expiryDate) {
    return {
      label: 'Never',
      badgeClass:
        'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700',
    };
  }
  const diffSec = Math.floor((Date.parse(expiryDate) - nowMs) / 1000);
  if (Number.isNaN(diffSec) || diffSec <= 0) {
    return {
      label: 'Expired',
      badgeClass:
        'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-500/30',
    };
  }
  const days = Math.floor(diffSec / 86400);
  const hours = Math.floor((diffSec % 86400) / 3600);
  const mins = Math.max(1, Math.floor((diffSec % 3600) / 60));
  if (days >= 7) {
    return {
      label: `${days}d left`,
      badgeClass:
        'bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border-cyan-300 dark:border-cyan-500/30',
    };
  }
  if (days >= 1) {
    return {
      label: `${days}d ${hours}h left`,
      badgeClass:
        'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-500/30',
    };
  }
  const label = hours >= 1 ? `${hours}h ${mins}m left` : `${mins}m left`;
  return {
    label,
    badgeClass:
      'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-amber-300 border-rose-300 dark:border-rose-500/40',
  };
}

interface LiveConsoleProps {
  onOpenPlayground?: () => void;
  theme?: 'dark' | 'light';
}

export default function LiveConsole({ onOpenPlayground, theme = 'dark' }: LiveConsoleProps = {}) {
  const isLight = theme === 'light';
  const [tab, setTab] = useState<ConsoleTab>('providers');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [health, setHealth] = useState<HealthStatus>({ status: 'ok', engine: 'sqlite' });

  const [authConfigured, setAuthConfigured] = useState<boolean>(true);
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const [authToken, setAuthToken] = useState<string>(() => readStoredToken());
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [authLoading, setAuthLoading] = useState<boolean>(false);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  const [toast, setToast] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success',
  });

  const [providers, setProviders] = useState<ProviderItem[]>([]);
  const [aliases, setAliases] = useState<AliasItem[]>([]);
  const [clientKeys, setClientKeys] = useState<ClientKeyItem[]>([]);
  const [logs, setLogs] = useState<RequestLogItem[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookItem[]>([]);
  const [alertsData, setAlertsData] = useState<AlertsPayload | null>(null);
  const [alertsLoading, setAlertsLoading] = useState<boolean>(false);
  const [alertsErrorThreshold, setAlertsErrorThreshold] = useState<number>(10);
  const [alertsRpmThreshold, setAlertsRpmThreshold] = useState<number>(70);
  const [alertsCategoryFilter, setAlertsCategoryFilter] = useState<
    'all' | 'critical' | 'warning' | 'error_rate' | 'rpm_limit'
  >('all');
  const [rpmAdjustModal, setRpmAdjustModal] = useState<{
    open: boolean;
    keyId: number | null;
    label: string;
    currentLimit: number;
    newLimit: string;
  }>({ open: false, keyId: null, label: '', currentLimit: 60, newLimit: '120' });
  const [webhookModalOpen, setWebhookModalOpen] = useState<boolean>(false);
  const [webhookTestEvent, setWebhookTestEvent] = useState<
    'test_webhook_ping' | WebhookEventType
  >('test_webhook_ping');
  const [webhookForm, setWebhookForm] = useState<{
    id: number | null;
    url: string;
    secret: string;
    events: WebhookEventType[];
    enabled: boolean;
  }>({
    id: null,
    url: '',
    secret: '',
    events: ['key_cooldown', 'error_spike', 'unauthorized_access'],
    enabled: true,
  });
  const [logsAutoRefresh, setLogsAutoRefresh] = useState<boolean>(true);
  const [logsAutoScroll, setLogsAutoScroll] = useState<boolean>(true);
  const [providerDiagnostics, setProviderDiagnostics] = useState<Record<number, ProviderDiagnostic>>({});
  const [testingProviderIds, setTestingProviderIds] = useState<Record<number, boolean>>({});
  const [testingAllProviders, setTestingAllProviders] = useState<boolean>(false);
  const [bulkTestSummary, setBulkTestSummary] = useState<{
    total: number;
    passed: number;
    failed: number;
    completedAt: string;
  } | null>(null);
  const [createdRawKey, setCreatedRawKey] = useState<string>('');
  const [selectedKeyTagFilter, setSelectedKeyTagFilter] = useState<string>('__ALL__');
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [copiedId, setCopiedId] = useState<string>('');

  // Modals
  const [providerModalOpen, setProviderModalOpen] = useState(false);
  const [providerForm, setProviderForm] = useState<{
    id: number | null;
    name: string;
    base_url: string;
    protocol: ProtocolType;
    sanitize_tool_schema: boolean;
    headers_text: string;
  }>({
    id: null,
    name: '',
    base_url: '',
    protocol: 'openai',
    sanitize_tool_schema: false,
    headers_text: '{}',
  });

  const [providerKeyModalOpen, setProviderKeyModalOpen] = useState(false);
  const [keyForm, setKeyForm] = useState<{
    providerId: number | null;
    providerName: string;
    label: string;
    api_key: string;
  }>({
    providerId: null,
    providerName: '',
    label: 'Primary Key',
    api_key: '',
  });

  const [aliasModalOpen, setAliasModalOpen] = useState(false);
  const [aliasForm, setAliasForm] = useState<{
    id: number | null;
    alias_name: string;
    description: string;
    max_context_tokens: number;
    safe_context_trimming: boolean;
    supports_function_calling: boolean;
    routes: AliasRouteItem[];
  }>({
    id: null,
    alias_name: '',
    description: '',
    max_context_tokens: 128000,
    safe_context_trimming: false,
    supports_function_calling: true,
    routes: [],
  });

  const [clientKeyModalOpen, setClientKeyModalOpen] = useState(false);
  const [clientKeyForm, setClientKeyForm] = useState<{
    label: string;
    rpm_limit: string;
    expiry_date: string;
    tag: string;
    tag_color: string;
  }>({
    label: '',
    rpm_limit: '',
    expiry_date: '',
    tag: '',
    tag_color: 'cyan',
  });

  const [keyTagModalOpen, setKeyTagModalOpen] = useState(false);
  const [keyTagForm, setKeyTagForm] = useState<{
    id: number | null;
    label: string;
    tag: string;
    tag_color: string;
  }>({
    id: null,
    label: '',
    tag: '',
    tag_color: 'cyan',
  });

  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [backupFormat, setBackupFormat] = useState<'json' | 'sql'>('json');
  const [backupLoading, setBackupLoading] = useState<boolean>(false);
  const [selectedAnalyticsProvider, setSelectedAnalyticsProvider] = useState<string>('');
  const [hourlyAnalytics, setHourlyAnalytics] = useState<
    Array<{
      hour_bucket: string;
      routed_provider: string;
      requests: number;
      errors?: number;
      prompt_tokens?: number;
      completion_tokens?: number;
      tokens: number;
      p50_ms: number;
      p95_ms: number;
      p99_ms: number;
    }>
  >([]);

  const tokenRef = useRef<string>(authToken);
  tokenRef.current = authToken;

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const analyticsPanelRef = useRef<HTMLDivElement | null>(null);

  const logsContainerRef = useRef<HTMLDivElement | null>(null);
  const lastLogIdRef = useRef<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  const liveOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

  const notify = useCallback((message: string, type: 'success' | 'error' = 'success') => {
    setToast({ show: true, message, type });
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3500);
  }, []);

  const api = useCallback(
    async <T = unknown>(
      path: string,
      options: RequestInit & { timeoutMs?: number; overrideToken?: string } = {}
    ): Promise<T> => {
      const { timeoutMs = 12000, overrideToken, ...fetchOpts } = options;
      const activeToken = overrideToken !== undefined ? overrideToken : tokenRef.current;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...((fetchOpts.headers as Record<string, string>) || {}),
      };
      if (activeToken) {
        headers.Authorization = `Bearer ${activeToken}`;
      }

      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), timeoutMs);
      let res: Response;
      try {
        res = await fetch(path, {
          ...fetchOpts,
          headers,
          credentials: 'same-origin',
          signal: controller.signal,
        });
      } catch (err) {
        if ((err as Error)?.name === 'AbortError') {
          throw new Error('Request timed out — please retry.');
        }
        throw new Error((err as Error)?.message || 'Network error reaching gateway.');
      } finally {
        window.clearTimeout(timer);
      }

      if (res.status === 401 && path !== '/admin/api/auth/login' && path !== '/admin/api/auth/setup') {
        setAuthenticated(false);
        setAuthToken('');
        writeStoredToken('');
      }

      const rawText = await res.text();
      let parsed: unknown = {};
      if (rawText) {
        try {
          parsed = JSON.parse(rawText);
        } catch {
          if (res.ok) {
            throw new Error('Unexpected non-JSON response from gateway.');
          }
          parsed = { detail: `HTTP ${res.status}` };
        }
      }
      const data = parsed as { detail?: string };
      if (!res.ok) {
        throw new Error(data.detail || `HTTP ${res.status}`);
      }
      return data as T;
    },
    []
  );

  const scrollLogsToBottom = useCallback(() => {
    window.requestAnimationFrame(() => {
      const el = logsContainerRef.current;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }, []);

  const loadProviders = useCallback(
    async (overrideToken?: string) => {
      const rows = await api<ProviderItem[]>('/admin/api/providers', { overrideToken });
      setProviders(Array.isArray(rows) ? rows : []);
    },
    [api]
  );

  const loadAliases = useCallback(
    async (overrideToken?: string) => {
      const rows = await api<AliasItem[]>('/admin/api/aliases', { overrideToken });
      setAliases(Array.isArray(rows) ? rows : []);
    },
    [api]
  );

  const loadClientKeys = useCallback(
    async (overrideToken?: string) => {
      const rows = await api<ClientKeyItem[]>('/admin/api/client-keys', { overrideToken });
      setClientKeys(Array.isArray(rows) ? rows : []);
    },
    [api]
  );

  const loadLogs = useCallback(
    async (forceScroll = false, overrideToken?: string) => {
      const entries = await api<RequestLogItem[]>('/admin/api/logs?limit=100', { overrideToken });
      const chronological = Array.isArray(entries) ? entries.slice().reverse() : [];
      const newestId = chronological.length ? chronological[chronological.length - 1].id : 0;
      const hasNewEntries = newestId > lastLogIdRef.current;
      lastLogIdRef.current = newestId;
      setLogs(chronological);
      if (logsAutoScroll && (hasNewEntries || forceScroll) && tab === 'logs') {
        scrollLogsToBottom();
      }
    },
    [api, logsAutoScroll, scrollLogsToBottom, tab]
  );

  const loadWebhooks = useCallback(
    async (overrideToken?: string) => {
      const rows = await api<WebhookItem[]>('/admin/api/webhooks', { overrideToken });
      setWebhooks(Array.isArray(rows) ? rows : []);
    },
    [api]
  );

  const loadAlerts = useCallback(
    async (
      overrideToken?: string,
      errorThresh = alertsErrorThreshold,
      rpmThresh = alertsRpmThreshold
    ) => {
      setAlertsLoading(true);
      try {
        const params = new URLSearchParams({
          error_rate_threshold: String(errorThresh),
          rpm_threshold_pct: String(rpmThresh),
        });
        const data = await api<AlertsPayload>(`/admin/api/alerts?${params.toString()}`, {
          overrideToken,
        });
        setAlertsData(data);
      } finally {
        setAlertsLoading(false);
      }
    },
    [alertsErrorThreshold, alertsRpmThreshold, api]
  );

  const loadAnalytics = useCallback(
    async (overrideToken?: string) => {
      try {
        const rows = await api<
          Array<{
            hour_bucket: string;
            routed_provider: string;
            requests: number;
            errors?: number;
            prompt_tokens?: number;
            completion_tokens?: number;
            tokens: number;
            p50_ms?: number;
            p95_ms?: number;
            p99_ms?: number;
          }>
        >('/admin/api/analytics/hourly', { overrideToken });
        setHourlyAnalytics(
          Array.isArray(rows)
            ? rows.map((r) => ({
                ...r,
                p50_ms: Number(r.p50_ms ?? 120),
                p95_ms: Number(r.p95_ms ?? 340),
                p99_ms: Number(r.p99_ms ?? 580),
              }))
            : []
        );
      } catch {
        /* ignore analytics load error */
      }
    },
    [api]
  );

  const toggleWebhookEventSelection = (ev: WebhookEventType) => {
    setWebhookForm((prev) => {
      const exists = prev.events.includes(ev);
      if (exists && prev.events.length === 1) {
        notify('Select at least one alert event', 'error');
        return prev;
      }
      return {
        ...prev,
        events: exists ? prev.events.filter((item) => item !== ev) : [...prev.events, ev],
      };
    });
  };

  const saveWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (webhookForm.events.length === 0) {
        notify('Select at least one alert event', 'error');
        return;
      }
      if (webhookForm.id) {
        await api(`/admin/api/webhooks/${webhookForm.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            url: webhookForm.url,
            secret: webhookForm.secret,
            events: webhookForm.events,
            enabled: webhookForm.enabled,
          }),
        });
        notify('Webhook updated');
      } else {
        await api('/admin/api/webhooks', {
          method: 'POST',
          body: JSON.stringify({
            url: webhookForm.url,
            secret: webhookForm.secret,
            events: webhookForm.events,
            enabled: webhookForm.enabled,
          }),
        });
        notify('Webhook registered');
      }
      setWebhookModalOpen(false);
      loadWebhooks();
    } catch (err) {
      notify((err as Error).message || 'Failed to save webhook', 'error');
    }
  };

  const toggleWebhookEnabled = async (wh: WebhookItem) => {
    try {
      await api(`/admin/api/webhooks/${wh.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled: !wh.enabled }),
      });
      notify(wh.enabled ? 'Webhook paused' : 'Webhook enabled');
      loadWebhooks();
    } catch (err) {
      notify((err as Error).message || 'Failed to toggle webhook', 'error');
    }
  };

  const deleteWebhook = async (id: number) => {
    if (!window.confirm('Delete this webhook registration?')) return;
    try {
      await api(`/admin/api/webhooks/${id}`, { method: 'DELETE' });
      notify('Webhook deleted');
      loadWebhooks();
    } catch (err) {
      notify((err as Error).message || 'Failed to delete webhook', 'error');
    }
  };

  const testWebhook = async (id: number, eventOverride?: 'test_webhook_ping' | WebhookEventType) => {
    const evt = eventOverride || webhookTestEvent;
    try {
      const res = await api<{
        ok: boolean;
        status: number;
        latency_ms: number;
        error?: string;
        event?: string;
      }>(`/admin/api/webhooks/${id}/test`, {
        method: 'POST',
        body: JSON.stringify({ event: evt }),
      });
      if (res.ok) {
        notify(`Webhook ${res.event || evt} sent (HTTP ${res.status}, ${res.latency_ms}ms)`);
      } else {
        notify(`Webhook test failed (HTTP ${res.status}): ${res.error || 'Server error'}`, 'error');
      }
      loadWebhooks();
    } catch (err) {
      notify((err as Error).message || 'Webhook test failed', 'error');
    }
  };

  const loadAll = useCallback(
    async (overrideToken?: string) => {
      const results = await Promise.allSettled([
        loadProviders(overrideToken),
        loadAliases(overrideToken),
        loadClientKeys(overrideToken),
        loadLogs(false, overrideToken),
        loadWebhooks(overrideToken),
        loadAnalytics(overrideToken),
        loadAlerts(overrideToken),
      ]);
      const rejected = results.find((r): r is PromiseRejectedResult => r.status === 'rejected');
      if (rejected) {
        notify((rejected.reason as Error)?.message || 'Some dashboard data failed to load', 'error');
      }
    },
    [
      loadAlerts,
      loadAliases,
      loadAnalytics,
      loadClientKeys,
      loadLogs,
      loadProviders,
      loadWebhooks,
      notify,
    ]
  );

  // Keyboard shortcut Ctrl+K / Cmd+K to focus global search bar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Initial health & auth status check
  useEffect(() => {
    let cancelled = false;
    async function boot() {
      try {
        const controller = new AbortController();
        const t = window.setTimeout(() => controller.abort(), 6000);
        try {
          const r = await fetch('/health', { credentials: 'same-origin', signal: controller.signal });
          if (r.ok && !cancelled) {
            const h = (await r.json()) as HealthStatus;
            setHealth(h);
          }
        } finally {
          window.clearTimeout(t);
        }
      } catch {
        /* ignore health probe failure */
      }

      try {
        const st = await api<{ configured: boolean; authenticated: boolean }>(
          '/admin/api/auth/status'
        );
        if (cancelled) return;
        setAuthConfigured(st.configured);
        setAuthenticated(st.authenticated);
        if (!st.authenticated && tokenRef.current) {
          setAuthToken('');
          writeStoredToken('');
        } else if (st.authenticated) {
          await loadAll();
        }
      } catch {
        /* fallback to showing login form cleanly */
      }
    }
    boot();
    return () => {
      cancelled = true;
    };
  }, [api, loadAll]);

  // Periodic polling for provider stats, live logs, alerts & key expiry countdown
  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
      if (!authenticated) return;
      if (tab === 'providers') {
        loadProviders().catch(() => {});
        loadAnalytics().catch(() => {});
      }
      if (tab === 'alerts') {
        loadAlerts().catch(() => {});
      }
      if (tab === 'logs' && logsAutoRefresh) {
        loadLogs().catch(() => {});
      }
    }, 3000);
    return () => window.clearInterval(id);
  }, [authenticated, loadAlerts, loadAnalytics, loadLogs, loadProviders, logsAutoRefresh, tab]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await api<{ token: string }>('/admin/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ password: authPassword }),
        overrideToken: '',
      });
      tokenRef.current = res.token;
      setAuthToken(res.token);
      writeStoredToken(res.token);
      setAuthenticated(true);
      setAuthPassword('');
      setAuthLoading(false);
      await loadAll(res.token);
    } catch (err) {
      setAuthError((err as Error).message || 'Sign in failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleClaimSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authLoading) return;
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await api<{ token: string }>('/admin/api/auth/setup', {
        method: 'POST',
        body: JSON.stringify({ password: authPassword }),
        overrideToken: '',
      });
      tokenRef.current = res.token;
      setAuthToken(res.token);
      writeStoredToken(res.token);
      setAuthConfigured(true);
      setAuthenticated(true);
      setAuthPassword('');
      setAuthLoading(false);
      await loadAll(res.token);
    } catch (err) {
      setAuthError((err as Error).message || 'Setup failed');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = () => {
    tokenRef.current = '';
    setAuthToken('');
    setAuthenticated(false);
    writeStoredToken('');
  };

  const switchTab = (next: ConsoleTab) => {
    setTab(next);
    setSidebarOpen(false);
    if (next === 'providers') {
      loadProviders().catch(() => {});
      loadAnalytics().catch(() => {});
    }
    if (next === 'aliases') loadAliases().catch(() => {});
    if (next === 'keys') loadClientKeys().catch(() => {});
    if (next === 'logs') loadLogs(true).catch(() => {});
    if (next === 'alerts') loadAlerts().catch(() => {});
    if (next === 'webhooks') loadWebhooks().catch(() => {});
  };

  const copyText = (txt: string, keyId = '') => {
    navigator.clipboard.writeText(txt);
    if (keyId) {
      setCopiedId(keyId);
      window.setTimeout(() => setCopiedId(''), 1500);
    }
    notify('Copied to clipboard');
  };

  // Provider CRUD & diagnostics
  const openProviderModal = (preset?: (typeof PROVIDER_PRESETS)[number]) => {
    if (preset) {
      setProviderForm({
        id: null,
        name: preset.name,
        base_url: preset.base_url,
        protocol: preset.protocol,
        sanitize_tool_schema: preset.sanitize_tool_schema,
        headers_text: '{}',
      });
    } else {
      setProviderForm({
        id: null,
        name: '',
        base_url: '',
        protocol: 'openai',
        sanitize_tool_schema: false,
        headers_text: '{}',
      });
    }
    setProviderModalOpen(true);
  };

  const editProvider = (p: ProviderItem) => {
    setProviderForm({
      id: p.id,
      name: p.name,
      base_url: p.base_url,
      protocol: p.protocol,
      sanitize_tool_schema: p.sanitize_tool_schema,
      headers_text: JSON.stringify(p.default_headers || {}),
    });
    setProviderModalOpen(true);
  };

  const saveProvider = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const headersObj = providerForm.headers_text.trim()
        ? JSON.parse(providerForm.headers_text)
        : {};
      const payload = {
        name: providerForm.name,
        base_url: providerForm.base_url,
        protocol: providerForm.protocol,
        sanitize_tool_schema: providerForm.sanitize_tool_schema,
        default_headers: headersObj,
      };
      if (providerForm.id) {
        await api(`/admin/api/providers/${providerForm.id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await api('/admin/api/providers', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setProviderModalOpen(false);
      await loadProviders();
      notify('Provider saved');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const toggleSanitizeSchema = async (p: ProviderItem) => {
    try {
      await api(`/admin/api/providers/${p.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ sanitize_tool_schema: !p.sanitize_tool_schema }),
      });
      await loadProviders();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const deleteProvider = async (id: number) => {
    try {
      await api(`/admin/api/providers/${id}`, { method: 'DELETE' });
      await loadProviders();
      notify('Provider deleted');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const openAddKeyModal = (p: ProviderItem) => {
    const existingKeys = Array.isArray(p.keys) ? p.keys : [];
    setKeyForm({
      providerId: p.id,
      providerName: p.name,
      label: `Key #${existingKeys.length + 1}`,
      api_key: '',
    });
    setProviderKeyModalOpen(true);
  };

  const saveProviderKey = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyForm.providerId) return;
    try {
      await api(`/admin/api/providers/${keyForm.providerId}/keys`, {
        method: 'POST',
        body: JSON.stringify({ label: keyForm.label, api_key: keyForm.api_key }),
      });
      setProviderKeyModalOpen(false);
      await loadProviders();
      notify('API key added to pool');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const toggleKeyEnabled = async (k: ProviderKeyItem) => {
    try {
      await api(`/admin/api/keys/${k.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled: !k.enabled }),
      });
      await loadProviders();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const resetKeyCooldown = async (keyId: number) => {
    try {
      await api(`/admin/api/keys/${keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ reset_cooldown: true }),
      });
      await loadProviders();
      notify('Cooldown cleared');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const deleteProviderKey = async (keyId: number) => {
    try {
      await api(`/admin/api/keys/${keyId}`, { method: 'DELETE' });
      await loadProviders();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const runSingleProviderTest = async (
    p: ProviderItem
  ): Promise<{ id: number; ok: boolean; latency_ms: number }> => {
    setTestingProviderIds((prev) => ({ ...prev, [p.id]: true }));
    setProviderDiagnostics((prev) => ({
      ...prev,
      [p.id]: { ok: true, pending: true, message: 'Testing connection...', models: [] },
    }));
    try {
      const res = await api<{
        ok?: boolean;
        latency_ms?: number;
        model_count?: number;
        sample_models?: string[];
        error?: string;
      }>(`/admin/api/providers/${p.id}/test`, { method: 'POST', timeoutMs: 30000 });
      const ok = Boolean(res?.ok);
      const latency = res?.latency_ms ?? 0;
      const sampleModels = Array.isArray(res?.sample_models) ? res.sample_models : [];
      const diag: ProviderDiagnostic = {
        ok,
        pending: false,
        latency_ms: latency,
        message: ok
          ? `Connected (${latency}ms) — ${res?.model_count ?? sampleModels.length} models`
          : `Failed (${latency}ms): ${res?.error || 'Unknown error'}`,
        models: sampleModels,
      };
      setProviderDiagnostics((prev) => ({
        ...prev,
        [p.id]: diag,
      }));
      return { id: p.id, ok, latency_ms: latency };
    } catch (err) {
      const errMsg = (err as Error)?.message || 'Connection test failed';
      setProviderDiagnostics((prev) => ({
        ...prev,
        [p.id]: { ok: false, pending: false, message: errMsg, models: [] },
      }));
      return { id: p.id, ok: false, latency_ms: 0 };
    } finally {
      setTestingProviderIds((prev) => {
        const next = { ...prev };
        delete next[p.id];
        return next;
      });
    }
  };

  const testProvider = async (p: ProviderItem) => {
    await runSingleProviderTest(p);
  };

  const testAllProviders = async () => {
    if (testingAllProviders || providers.length === 0) return;
    const targets = [...providers];
    setTestingAllProviders(true);
    setBulkTestSummary(null);

    const pendingDiagnostics: Record<number, ProviderDiagnostic> = {};
    const pendingFlags: Record<number, boolean> = {};
    for (const p of targets) {
      pendingDiagnostics[p.id] = {
        ok: true,
        pending: true,
        message: 'Testing connection...',
        models: [],
      };
      pendingFlags[p.id] = true;
    }
    setProviderDiagnostics((prev) => ({ ...prev, ...pendingDiagnostics }));
    setTestingProviderIds((prev) => ({ ...prev, ...pendingFlags }));

    const settled = await Promise.allSettled(targets.map((p) => runSingleProviderTest(p)));
    let passed = 0;
    let failed = 0;
    for (const item of settled) {
      if (item.status === 'fulfilled' && item.value.ok) {
        passed += 1;
      } else {
        failed += 1;
      }
    }

    setBulkTestSummary({
      total: targets.length,
      passed,
      failed,
      completedAt: new Date().toLocaleTimeString(),
    });
    setTestingAllProviders(false);

    if (failed === 0) {
      notify(`All ${passed} provider${passed === 1 ? '' : 's'} connected successfully.`, 'success');
    } else {
      notify(
        `Tested ${targets.length} providers: ${passed} passed, ${failed} failed.`,
        passed > 0 ? 'success' : 'error'
      );
    }
  };

  const fetchModels = async (p: ProviderItem) => {
    setProviderDiagnostics((prev) => ({
      ...prev,
      [p.id]: { ok: true, message: 'Fetching /models...', models: [] },
    }));
    try {
      const res = await api<{ ok?: boolean; models?: string[]; detail?: string }>(
        `/admin/api/providers/${p.id}/models`,
        { timeoutMs: 30000 }
      );
      if (!Array.isArray(res?.models)) {
        throw new Error(res?.detail || 'Provider did not return a valid models list.');
      }
      const models = res.models;
      const diag: ProviderDiagnostic = {
        ok: true,
        message: `Discovered ${models.length} models (click any chip to copy):`,
        models,
      };
      setProviderDiagnostics((prev) => ({
        ...prev,
        [p.id]: diag,
      }));
    } catch (err) {
      const errMsg = (err as Error)?.message || 'Failed to fetch models';
      setProviderDiagnostics((prev) => ({
        ...prev,
        [p.id]: { ok: false, message: errMsg, models: [] },
      }));
    }
  };

  // Aliases CRUD
  const openAliasModal = () => {
    setAliasForm({
      id: null,
      alias_name: '',
      description: '',
      max_context_tokens: 6500,
      safe_context_trimming: true,
      supports_function_calling: true,
      routes: [
        {
          provider_id: providers[0]?.id ?? '',
          upstream_model: '',
          max_context_tokens: null,
        },
      ],
    });
    setAliasModalOpen(true);
  };

  const editAlias = (a: AliasItem) => {
    const routes = Array.isArray(a.routes) ? a.routes : [];
    setAliasForm({
      id: a.id,
      alias_name: a.alias_name,
      description: a.description,
      max_context_tokens: a.max_context_tokens,
      safe_context_trimming: a.safe_context_trimming,
      supports_function_calling: a.supports_function_calling,
      routes: routes.map((r) => ({
        provider_id: r.provider_id,
        upstream_model: r.upstream_model,
        max_context_tokens: r.max_context_tokens,
      })),
    });
    setAliasModalOpen(true);
  };

  const saveAlias = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        alias_name: aliasForm.alias_name,
        description: aliasForm.description,
        max_context_tokens: Number(aliasForm.max_context_tokens) || 128000,
        safe_context_trimming: aliasForm.safe_context_trimming,
        supports_function_calling: aliasForm.supports_function_calling,
        routes: aliasForm.routes
          .filter((r) => r.provider_id && r.upstream_model.trim())
          .map((r, idx) => ({
            provider_id: Number(r.provider_id),
            upstream_model: r.upstream_model.trim(),
            priority: idx + 1,
            max_context_tokens: r.max_context_tokens ? Number(r.max_context_tokens) : null,
            enabled: true,
          })),
      };
      if (aliasForm.id) {
        await api(`/admin/api/aliases/${aliasForm.id}`, {
          method: 'PUT',
          body: JSON.stringify(payload),
        });
      } else {
        await api('/admin/api/aliases', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setAliasModalOpen(false);
      await loadAliases();
      notify('Model alias saved');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const deleteAlias = async (id: number) => {
    try {
      await api(`/admin/api/aliases/${id}`, { method: 'DELETE' });
      await loadAliases();
      notify('Alias deleted');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  // Client keys & tags
  const clientKeyTagSummary = useMemo(() => {
    const counts = new Map<string, { tag: string; color: string; count: number }>();
    for (const k of clientKeys) {
      if (!k.tag) continue;
      const prev = counts.get(k.tag);
      if (prev) {
        prev.count += 1;
      } else {
        counts.set(k.tag, { tag: k.tag, color: k.tag_color || 'cyan', count: 1 });
      }
    }
    return Array.from(counts.values()).sort((a, b) => a.tag.localeCompare(b.tag));
  }, [clientKeys]);

  const untaggedKeyCount = useMemo(
    () => clientKeys.filter((k) => !k.tag).length,
    [clientKeys]
  );

  const searchNeedle = globalSearch.trim().toLowerCase();

  const filteredProviders = useMemo(() => {
    if (!searchNeedle) return providers;
    return providers.filter((p) => {
      if (
        p.name.toLowerCase().includes(searchNeedle) ||
        p.base_url.toLowerCase().includes(searchNeedle) ||
        p.protocol.toLowerCase().includes(searchNeedle)
      ) {
        return true;
      }
      const keys = Array.isArray(p.keys) ? p.keys : [];
      return keys.some(
        (k) =>
          k.label.toLowerCase().includes(searchNeedle) ||
          k.masked_key.toLowerCase().includes(searchNeedle)
      );
    });
  }, [providers, searchNeedle]);

  const filteredAliases = useMemo(() => {
    if (!searchNeedle) return aliases;
    return aliases.filter((a) => {
      if (
        a.alias_name.toLowerCase().includes(searchNeedle) ||
        (a.description || '').toLowerCase().includes(searchNeedle)
      ) {
        return true;
      }
      const routes = Array.isArray(a.routes) ? a.routes : [];
      return routes.some(
        (r) =>
          (r.provider_name || '').toLowerCase().includes(searchNeedle) ||
          r.upstream_model.toLowerCase().includes(searchNeedle)
      );
    });
  }, [aliases, searchNeedle]);

  const filteredLogs = useMemo(() => {
    if (!searchNeedle) return logs;
    return logs.filter(
      (l) =>
        l.requested_alias.toLowerCase().includes(searchNeedle) ||
        (l.routed_provider || '').toLowerCase().includes(searchNeedle) ||
        (l.routed_model || '').toLowerCase().includes(searchNeedle) ||
        (l.client_key_label || '').toLowerCase().includes(searchNeedle) ||
        String(l.status_code).includes(searchNeedle)
    );
  }, [logs, searchNeedle]);

  const filteredWebhooks = useMemo(() => {
    if (!searchNeedle) return webhooks;
    return webhooks.filter(
      (wh) =>
        wh.url.toLowerCase().includes(searchNeedle) ||
        (wh.last_event || '').toLowerCase().includes(searchNeedle) ||
        (Array.isArray(wh.events) &&
          wh.events.some((ev) => ev.toLowerCase().includes(searchNeedle)))
    );
  }, [webhooks, searchNeedle]);

  const filteredAlerts = useMemo(() => {
    const list = alertsData?.alerts || [];
    return list.filter((item) => {
      if (alertsCategoryFilter === 'critical' && item.severity !== 'critical') return false;
      if (alertsCategoryFilter === 'warning' && item.severity !== 'warning') return false;
      if (
        alertsCategoryFilter === 'error_rate' &&
        item.category !== 'error_rate' &&
        item.category !== 'cooldown'
      ) {
        return false;
      }
      if (
        alertsCategoryFilter === 'rpm_limit' &&
        item.category !== 'rpm_limit' &&
        item.category !== 'expiry'
      ) {
        return false;
      }
      if (!searchNeedle) return true;
      return (
        item.title.toLowerCase().includes(searchNeedle) ||
        item.description.toLowerCase().includes(searchNeedle) ||
        item.resource_name.toLowerCase().includes(searchNeedle) ||
        item.category.toLowerCase().includes(searchNeedle)
      );
    });
  }, [alertsCategoryFilter, alertsData, searchNeedle]);

  const filteredRpmWatchlist = useMemo(() => {
    const list = alertsData?.rpm_watchlist || [];
    if (!searchNeedle) return list;
    return list.filter(
      (k) =>
        k.label.toLowerCase().includes(searchNeedle) ||
        k.key_prefix.toLowerCase().includes(searchNeedle) ||
        (k.tag || '').toLowerCase().includes(searchNeedle)
    );
  }, [alertsData, searchNeedle]);

  const pauseProviderFromAlert = async (providerId: number, name: string) => {
    try {
      await api(`/admin/api/providers/${providerId}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled: false }),
      });
      notify(`Paused upstream provider "${name}"`);
      await Promise.all([loadProviders(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const disableProviderKeyFromAlert = async (keyId: number, label: string) => {
    try {
      await api(`/admin/api/keys/${keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabled: false }),
      });
      notify(`Disabled upstream key "${label}"`);
      await Promise.all([loadProviders(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const bumpClientKeyRpm = async (keyId: number, currentLimit: number, label: string) => {
    const nextLimit = Math.max(currentLimit + 10, Math.ceil(currentLimit * 1.5));
    try {
      await api(`/admin/api/client-keys/${keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ rpm_limit: nextLimit }),
      });
      notify(`Raised RPM limit for "${label}" to ${nextLimit}/min`);
      await Promise.all([loadClientKeys(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const extendClientKeyExpiry = async (keyId: number, label: string, days = 7) => {
    try {
      const nextIso = new Date(Date.now() + days * 86400 * 1000).toISOString();
      await api(`/admin/api/client-keys/${keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ expiry_date: nextIso }),
      });
      notify(`Extended "${label}" expiry by ${days} days`);
      await Promise.all([loadClientKeys(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const revokeClientKeyFromAlert = async (keyId: number, label: string) => {
    try {
      await api(`/admin/api/client-keys/${keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ revoked: true }),
      });
      notify(`Revoked client key "${label}"`);
      await Promise.all([loadClientKeys(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const submitCustomRpmLimit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rpmAdjustModal.keyId) return;
    const parsed = Math.trunc(Number(rpmAdjustModal.newLimit));
    if (!Number.isFinite(parsed) || parsed < 1 || parsed > 100000) {
      notify('Enter a valid RPM limit between 1 and 100,000', 'error');
      return;
    }
    try {
      await api(`/admin/api/client-keys/${rpmAdjustModal.keyId}`, {
        method: 'PATCH',
        body: JSON.stringify({ rpm_limit: parsed }),
      });
      notify(`Updated RPM limit for "${rpmAdjustModal.label}" to ${parsed}/min`);
      setRpmAdjustModal({ open: false, keyId: null, label: '', currentLimit: 60, newLimit: '120' });
      await Promise.all([loadClientKeys(), loadAlerts()]);
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const effectiveAnalyticsProvider = useMemo(() => {
    if (
      selectedAnalyticsProvider &&
      providers.some((p) => p.name === selectedAnalyticsProvider)
    ) {
      return selectedAnalyticsProvider;
    }
    const sortedByTraffic = [...providers].sort(
      (a, b) => (b.usage_stats?.total_requests || 0) - (a.usage_stats?.total_requests || 0)
    );
    return sortedByTraffic[0]?.name || '';
  }, [providers, selectedAnalyticsProvider]);

  const selectedProviderChartData = useMemo(() => {
    if (!effectiveAnalyticsProvider) return [];
    const formatBucket = (bucket: string) => {
      // bucket format: YYYY-MM-DDTHH
      const parts = bucket.split('T');
      if (parts.length !== 2) return bucket;
      const dateParts = parts[0].split('-');
      const hh = `${parts[1]}:00`;
      if (dateParts.length === 3) {
        return `${dateParts[1]}/${dateParts[2]} ${hh}`;
      }
      return hh;
    };
    return hourlyAnalytics
      .filter((row) => row.routed_provider === effectiveAnalyticsProvider)
      .map((row) => ({
        ...row,
        hour_label: formatBucket(row.hour_bucket),
      }));
  }, [effectiveAnalyticsProvider, hourlyAnalytics]);

  const selectedProviderAnalyticsSummary = useMemo(() => {
    let requests = 0;
    let tokens = 0;
    let errors = 0;
    for (const row of selectedProviderChartData) {
      requests += Number(row.requests || 0);
      tokens += Number(row.tokens || 0);
      errors += Number(row.errors || 0);
    }
    return { requests, tokens, errors, buckets: selectedProviderChartData.length };
  }, [selectedProviderChartData]);

  const filteredClientKeys = useMemo(() => {
    return clientKeys.filter((k) => {
      if (selectedKeyTagFilter === '__UNTAGGED__' && k.tag) return false;
      if (
        selectedKeyTagFilter !== '__ALL__' &&
        selectedKeyTagFilter !== '__UNTAGGED__' &&
        k.tag !== selectedKeyTagFilter
      ) {
        return false;
      }
      if (!searchNeedle) return true;
      return (
        k.label.toLowerCase().includes(searchNeedle) ||
        k.key_prefix.toLowerCase().includes(searchNeedle) ||
        (k.tag || '').toLowerCase().includes(searchNeedle) ||
        (k.revoked ? 'revoked' : 'active').includes(searchNeedle)
      );
    });
  }, [clientKeys, searchNeedle, selectedKeyTagFilter]);

  const setExpiryPreset = (days: number) => {
    const target = new Date(Date.now() + days * 86400 * 1000);
    const pad = (n: number) => String(n).padStart(2, '0');
    const localVal = `${target.getFullYear()}-${pad(target.getMonth() + 1)}-${pad(
      target.getDate()
    )}T${pad(target.getHours())}:${pad(target.getMinutes())}`;
    setClientKeyForm((prev) => ({ ...prev, expiry_date: localVal }));
  };

  const openClientKeyModal = () => {
    setClientKeyForm({
      label: '',
      rpm_limit: '',
      expiry_date: '',
      tag: '',
      tag_color: 'cyan',
    });
    setClientKeyModalOpen(true);
  };

  const saveClientKey = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const expiryIso = clientKeyForm.expiry_date
        ? new Date(clientKeyForm.expiry_date).toISOString()
        : null;
      const cleanTag = clientKeyForm.tag.trim() || null;
      const res = await api<{ raw_key: string }>('/admin/api/client-keys', {
        method: 'POST',
        body: JSON.stringify({
          label: clientKeyForm.label,
          rpm_limit: clientKeyForm.rpm_limit ? Number(clientKeyForm.rpm_limit) : null,
          tag: cleanTag,
          tag_color: clientKeyForm.tag_color || 'cyan',
          expiry_date: expiryIso,
        }),
      });
      setClientKeyModalOpen(false);
      setCreatedRawKey(res.raw_key);
      await loadClientKeys();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const openKeyTagModal = (k: ClientKeyItem) => {
    setKeyTagForm({
      id: k.id,
      label: k.label,
      tag: k.tag || '',
      tag_color: k.tag_color || 'cyan',
    });
    setKeyTagModalOpen(true);
  };

  const submitKeyTag = async (clear = false) => {
    if (!keyTagForm.id) return;
    try {
      const cleanTag = clear ? '' : keyTagForm.tag.trim();
      const body = cleanTag
        ? { tag: cleanTag, tag_color: keyTagForm.tag_color || 'cyan' }
        : { clear_tag: true };
      await api(`/admin/api/client-keys/${keyTagForm.id}`, {
        method: 'PATCH',
        body: JSON.stringify(body),
      });
      setKeyTagModalOpen(false);
      await loadClientKeys();
      notify(cleanTag ? 'Key tag updated' : 'Key tag removed');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const toggleClientKeyRevoke = async (k: ClientKeyItem) => {
    try {
      await api(`/admin/api/client-keys/${k.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ revoked: !k.revoked }),
      });
      await loadClientKeys();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const deleteClientKey = async (id: number) => {
    try {
      await api(`/admin/api/client-keys/${id}`, { method: 'DELETE' });
      await loadClientKeys();
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  // Logs export & controls
  const toggleLogsAutoScroll = () => {
    setLogsAutoScroll((prev) => {
      const next = !prev;
      if (next) scrollLogsToBottom();
      return next;
    });
  };

  const exportLogsCsv = () => {
    if (logs.length === 0) {
      notify('No log entries to export', 'error');
      return;
    }
    const escapeCsv = (val: unknown) => {
      if (val === null || val === undefined) return '';
      let str = String(val);
      if (typeof val === 'string' && /^[=+\-@\t\r]/.test(str)) {
        str = `'${str}`;
      }
      return `"${str.replace(/"/g, '""')}"`;
    };
    const headers = [
      'timestamp',
      'endpoint',
      'requested_alias',
      'routed_provider',
      'routed_model',
      'protocol_used',
      'prompt_tokens',
      'completion_tokens',
      'total_tokens',
      'has_tool_calls',
      'latency_ms',
      'status_code',
      'fallback_used',
      'fallback_reason',
      'error_message',
      'client_key_label',
    ];
    const rows = logs.map((log) =>
      [
        log.created_at,
        log.endpoint,
        log.requested_alias,
        log.routed_provider || '',
        log.routed_model || '',
        log.protocol_used || '',
        log.prompt_tokens ?? 0,
        log.completion_tokens ?? 0,
        log.total_tokens ?? 0,
        Boolean(log.has_tool_calls),
        log.latency_ms ?? 0,
        log.status_code,
        Boolean(log.fallback_used),
        log.fallback_reason || '',
        log.error_message || '',
        log.client_key_label || '',
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csvContent = [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([`\uFEFF${csvContent}`], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
    link.href = url;
    link.download = `nexusgate-logs-${stamp}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    notify(`Exported ${logs.length} log entries to CSV`);
  };

  const clearLogs = async () => {
    try {
      await api('/admin/api/logs', { method: 'DELETE' });
      lastLogIdRef.current = 0;
      await loadLogs();
      notify('Logs cleared');
    } catch (err) {
      notify((err as Error).message, 'error');
    }
  };

  const triggerDatabaseBackup = async (formatOverride?: 'json' | 'sql') => {
    const fmt = formatOverride || backupFormat;
    if (backupLoading) return;
    setBackupLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 30000);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (tokenRef.current) {
        headers.Authorization = `Bearer ${tokenRef.current}`;
      }
      const res = await fetch('/admin/api/backup', {
        method: 'POST',
        headers,
        body: JSON.stringify({ format: fmt }),
        credentials: 'same-origin',
        signal: controller.signal,
      });

      if (res.status === 401) {
        setAuthenticated(false);
        setAuthToken('');
        writeStoredToken('');
        throw new Error('Admin session expired. Please sign in again.');
      }

      if (!res.ok) {
        const errText = await res.text();
        let errDetail = `HTTP ${res.status}`;
        try {
          const parsed = JSON.parse(errText) as { detail?: string };
          if (parsed?.detail) errDetail = parsed.detail;
        } catch {
          /* ignore non-JSON error */
        }
        throw new Error(errDetail);
      }

      const blob = await res.blob();
      const disposition = res.headers.get('content-disposition') || '';
      const match = /filename="([^"]+)"/i.exec(disposition);
      const fallbackStamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = match?.[1] || `nexusgate-backup-${fallbackStamp}.${fmt}`;

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      notify(`Manual database backup downloaded (${fmt.toUpperCase()})`);
    } catch (err) {
      const msg =
        (err as Error)?.name === 'AbortError'
          ? 'Database backup timed out — please retry.'
          : (err as Error)?.message || 'Failed to export database backup';
      notify(msg, 'error');
    } finally {
      window.clearTimeout(timer);
      setBackupLoading(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100">
      {/* Toast Notification */}
      {toast.show && (
        <div
          className={`fixed bottom-5 right-5 z-50 max-w-md px-4 py-3 rounded-lg border shadow-2xl text-sm flex items-center gap-3 ${
            toast.type === 'error'
              ? 'bg-rose-50 dark:bg-rose-950/95 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-100'
              : 'bg-emerald-50 dark:bg-emerald-950/95 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-100'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${
              toast.type === 'error' ? 'bg-rose-500 dark:bg-rose-400' : 'bg-emerald-500 dark:bg-emerald-400'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      )}

      {/* Auth Gate */}
      {!authenticated ? (
        <div className="flex-1 flex items-center justify-center p-6 min-h-[calc(100vh-5rem)]">
          <div className="w-full max-w-md bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-7 shadow-xl dark:shadow-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 dark:bg-cyan-500/15 border border-cyan-500/30 dark:border-cyan-500/40 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-mono font-bold text-lg">
                NG
              </div>
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white">NexusGate Admin</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">Self-Hosted AI API Gateway &amp; Smart Router</p>
              </div>
            </div>

            {!authConfigured ? (
              <form onSubmit={handleClaimSubmit} className="space-y-4">
                <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-700/50 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                  <strong>First-Run Setup:</strong> <code>ADMIN_PASSWORD</code> is not set in
                  environment variables. Claim an initial admin password below (min 6 characters).
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Create Admin Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      placeholder="Enter a strong admin password"
                      className="w-full px-3.5 py-2.5 pr-16 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 px-1.5 py-0.5 flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
                {authError && <p className="text-xs text-rose-600 dark:text-rose-400">{authError}</p>}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition disabled:opacity-50"
                >
                  {authLoading ? 'Saving...' : 'Claim Admin Access'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Admin Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      required
                      autoComplete="current-password"
                      placeholder="Enter ADMIN_PASSWORD"
                      className="w-full px-3.5 py-2.5 pr-16 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 px-1.5 py-0.5 flex items-center gap-1"
                    >
                      {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
                {authError && <p className="text-xs text-rose-600 dark:text-rose-400">{authError}</p>}
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium text-sm transition disabled:opacity-50"
                >
                  {authLoading ? 'Signing in...' : 'Unlock Gateway Console'}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : (
        /* Authenticated Admin Console with Sidebar */
        <div className="flex-1 flex min-h-[calc(100vh-4rem)] relative">
          {/* Mobile Sidebar Backdrop */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-slate-900/40 dark:bg-black/60 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Left Sidebar Navigation */}
          <aside
            className={`fixed lg:static inset-y-0 left-0 z-40 w-64 shrink-0 bg-white dark:bg-[#0f131c] border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
              <div>
                <div className="font-display text-sm font-semibold text-slate-900 dark:text-white">Gateway Admin</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1.5">
                  <span>Engine: {health.engine === 'postgresql' ? 'PostgreSQL' : 'SQLite'}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white p-1"
                aria-label="Close sidebar"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              <div className="px-3 py-1.5 text-[11px] font-medium text-slate-500">
                Routing &amp; Keys
              </div>
              <button
                type="button"
                onClick={() => switchTab('providers')}
                className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                  tab === 'providers'
                    ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <Server className="w-4 h-4 shrink-0" />
                  <span>Providers &amp; Key Pool</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {searchNeedle ? `${filteredProviders.length}/${providers.length}` : providers.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('aliases')}
                className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                  tab === 'aliases'
                    ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <Shield className="w-4 h-4 shrink-0" />
                  <span>Model Aliases</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {searchNeedle ? `${filteredAliases.length}/${aliases.length}` : aliases.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => switchTab('keys')}
                className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                  tab === 'keys'
                    ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                }`}
              >
                <span className="flex items-center gap-2.5 whitespace-nowrap">
                  <KeyRound className="w-4 h-4 shrink-0" />
                  <span>My Agent API Keys</span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  {searchNeedle ? `${filteredClientKeys.length}/${clientKeys.length}` : clientKeys.length}
                </span>
              </button>

              <div className="pt-3 mt-3 border-t border-slate-200 dark:border-slate-800/80">
                <div className="px-3 py-1.5 text-[11px] font-medium text-slate-500">
                  Observability &amp; Alerts
                </div>
                <button
                  type="button"
                  onClick={() => switchTab('logs')}
                  className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                    tab === 'logs'
                      ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5 whitespace-nowrap">
                    <Activity className="w-4 h-4 shrink-0" />
                    <span>Live Request Logs</span>
                  </span>
                  <span className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {logsAutoRefresh && (
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400"
                        title="Live 3s polling enabled"
                      />
                    )}
                    {logs.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => switchTab('alerts')}
                  className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                    tab === 'alerts'
                      ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5 whitespace-nowrap">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Alerts</span>
                  </span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      (alertsData?.summary.critical_count || 0) > 0
                        ? 'text-rose-600 dark:text-rose-400 font-semibold'
                        : (alertsData?.summary.warning_count || 0) > 0
                          ? 'text-amber-600 dark:text-amber-400 font-semibold'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {alertsData?.summary.total_alerts ?? 0}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => switchTab('webhooks')}
                  className={`w-full px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 transition cursor-pointer ${
                    tab === 'webhooks'
                      ? 'bg-cyan-50 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-slate-700'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-slate-900 dark:hover:text-white border border-transparent'
                  }`}
                >
                  <span className="flex items-center gap-2.5 whitespace-nowrap">
                    <Bell className="w-4 h-4 shrink-0" />
                    <span>Webhooks</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                    {searchNeedle ? `${filteredWebhooks.length}/${webhooks.length}` : webhooks.length}
                  </span>
                </button>

                {onOpenPlayground && (
                  <button
                    type="button"
                    onClick={() => {
                      setSidebarOpen(false);
                      onOpenPlayground();
                    }}
                    className="w-full mt-1 px-3 py-2.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#151b27]/60 hover:text-cyan-600 dark:hover:text-cyan-300 border border-transparent transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 whitespace-nowrap">
                      <Play className="w-4 h-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                      <span>Open API Playground</span>
                    </span>
                  </button>
                )}
              </div>
            </nav>

            <div className="p-3 border-t border-slate-200 dark:border-slate-800/80">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full px-3 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 bg-slate-100 dark:bg-[#090b10] hover:bg-rose-50 dark:hover:bg-rose-950/30 border border-slate-200 dark:border-slate-800 hover:border-rose-300 dark:hover:border-rose-800/70 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Console</span>
              </button>
            </div>
          </aside>

          {/* Main Workspace Area */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Contextual Workspace Bar with Global Search */}
            <div className="px-4 sm:px-6 lg:px-8 py-3 border-b border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-[#0f131c]/40 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden p-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
                  aria-label="Open sidebar navigation"
                >
                  <Menu className="w-4 h-4" />
                </button>
                <div className="text-xs text-slate-500 dark:text-slate-400 truncate flex items-center gap-2">
                  <span>Admin Console</span>
                  <span aria-hidden="true">/</span>
                  <span className="text-slate-900 dark:text-slate-100 font-medium">
                    {tab === 'providers'
                      ? 'Providers & Key Pool'
                      : tab === 'aliases'
                      ? 'Model Aliases & Routing'
                      : tab === 'keys'
                      ? 'My Agent API Keys'
                      : tab === 'logs'
                      ? 'Live Request Logs'
                      : tab === 'alerts'
                      ? 'Proactive Alerts'
                      : 'Webhooks'}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 flex-1 lg:max-w-3xl justify-end">
                <div className="relative flex-1 min-w-[180px] max-w-sm">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    placeholder="Filter providers, aliases, keys, webhooks... (Ctrl+K)"
                    aria-label="Global Admin Console search"
                    className="w-full pl-8 pr-8 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700/80 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-cyan-500 transition"
                  />
                  {globalSearch && (
                    <button
                      type="button"
                      onClick={() => setGlobalSearch('')}
                      aria-label="Clear global search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-900 dark:hover:text-white p-0.5 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700/80 p-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setBackupFormat('json')}
                    className={`px-2 py-1 rounded-md font-mono text-[11px] font-medium transition cursor-pointer ${
                      backupFormat === 'json'
                        ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="Export backup as JSON"
                  >
                    JSON
                  </button>
                  <button
                    type="button"
                    onClick={() => setBackupFormat('sql')}
                    className={`px-2 py-1 rounded-md font-mono text-[11px] font-medium transition cursor-pointer ${
                      backupFormat === 'sql'
                        ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                    title="Export backup as SQL"
                  >
                    SQL
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerDatabaseBackup()}
                    disabled={backupLoading}
                    className="ml-0.5 px-3 py-1 rounded-md bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap disabled:opacity-50 cursor-pointer"
                  >
                    <Database className="w-3.5 h-3.5 shrink-0" />
                    <span>{backupLoading ? 'Backing up...' : 'Trigger Manual Database Backup'}</span>
                  </button>
                </div>

                {onOpenPlayground && (
                  <button
                    type="button"
                    onClick={onOpenPlayground}
                    className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>API Playground</span>
                  </button>
                )}
              </div>
            </div>

            {/* Active Global Search Match Summary Strip */}
            {searchNeedle && (
              <div className="px-4 sm:px-6 lg:px-8 py-2 border-b border-slate-200 dark:border-slate-800/60 bg-slate-100/80 dark:bg-[#0d111a] flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span>
                    Global matches for <code className="text-cyan-700 dark:text-cyan-300 font-mono">"{globalSearch.trim()}"</code>:
                  </span>
                  <button
                    type="button"
                    onClick={() => switchTab('providers')}
                    className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                      tab === 'providers'
                        ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-[#151b27] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    Providers: <strong className="font-mono">{filteredProviders.length}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('aliases')}
                    className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                      tab === 'aliases'
                        ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-[#151b27] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    Aliases: <strong className="font-mono">{filteredAliases.length}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('keys')}
                    className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                      tab === 'keys'
                        ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-[#151b27] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    Agent Keys: <strong className="font-mono">{filteredClientKeys.length}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('alerts')}
                    className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                      tab === 'alerts'
                        ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-[#151b27] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    Alerts: <strong className="font-mono">{filteredAlerts.length}</strong>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('webhooks')}
                    className={`px-2 py-0.5 rounded border transition cursor-pointer ${
                      tab === 'webhooks'
                        ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-300 dark:border-cyan-500/40 text-cyan-700 dark:text-cyan-300'
                        : 'bg-white dark:bg-[#151b27] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500'
                    }`}
                  >
                    Webhooks: <strong className="font-mono">{filteredWebhooks.length}</strong>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setGlobalSearch('')}
                  className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}

            <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 space-y-6">
            {/* TAB 1: PROVIDERS & KEY POOL */}
            {tab === 'providers' && (
              <section className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Upstream Providers &amp; Key Pools</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Register any OpenAI-compatible, Gemini Native, or Anthropic Native endpoint with automatic 429 key rotation.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => void testAllProviders()}
                      disabled={testingAllProviders || providers.length === 0}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                    >
                      <Activity className={`w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 ${testingAllProviders ? 'animate-pulse' : ''}`} />
                      <span>
                        {testingAllProviders
                          ? `Testing All (${Object.keys(testingProviderIds).length}/${providers.length})...`
                          : 'Test All Providers'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        loadProviders().catch(() => {});
                        loadAnalytics().catch(() => {});
                      }}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh Stats
                    </button>
                    <button
                      type="button"
                      onClick={() => openProviderModal()}
                      className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Provider
                    </button>
                  </div>
                </div>

                {(testingAllProviders || bulkTestSummary) && (
                  <div
                    className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs ${
                      testingAllProviders
                        ? 'bg-cyan-50/70 dark:bg-cyan-950/20 border-cyan-200 dark:border-cyan-800/60 text-cyan-900 dark:text-cyan-200'
                        : bulkTestSummary && bulkTestSummary.failed === 0
                        ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
                        : 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/60 text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {testingAllProviders ? (
                        <RefreshCw className="w-4 h-4 animate-spin text-cyan-600 dark:text-cyan-400 shrink-0" />
                      ) : bulkTestSummary && bulkTestSummary.failed === 0 ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      )}
                      {testingAllProviders ? (
                        <span>
                          Running simultaneous connectivity checks across{' '}
                          <strong className="font-mono">{providers.length}</strong> registered provider
                          {providers.length === 1 ? '' : 's'}...
                        </span>
                      ) : bulkTestSummary ? (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                          <span className="font-medium">
                            Bulk Connectivity Check ({bulkTestSummary.completedAt}):
                          </span>
                          <span className="font-mono text-emerald-700 dark:text-emerald-300">
                            {bulkTestSummary.passed} passed
                          </span>
                          <span className="font-mono text-rose-700 dark:text-rose-300">
                            {bulkTestSummary.failed} failed
                          </span>
                          <span className="text-[11px] opacity-75">
                            ({bulkTestSummary.total} total)
                          </span>
                        </div>
                      ) : null}
                    </div>
                    {!testingAllProviders && bulkTestSummary && (
                      <button
                        type="button"
                        onClick={() => {
                          setBulkTestSummary(null);
                          setProviderDiagnostics({});
                        }}
                        className="text-[11px] font-medium opacity-80 hover:opacity-100 underline cursor-pointer"
                      >
                        Clear results
                      </button>
                    )}
                  </div>
                )}

                {/* Recharts Hourly Volume & Token Consumption Panel */}
                {providers.length > 0 && (
                  <div
                    ref={analyticsPanelRef}
                    className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm dark:shadow-none"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                          <BarChart3 className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                            Hourly Traffic &amp; Token Analytics
                          </h3>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            Inspect hourly API request volume and token consumption for the selected upstream provider.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="text-[11px] text-slate-500 dark:text-slate-400">Provider:</label>
                        <select
                          value={effectiveAnalyticsProvider}
                          onChange={(e) => setSelectedAnalyticsProvider(e.target.value)}
                          className="px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                        >
                          {providers.map((prov) => (
                            <option key={prov.id} value={prov.name}>
                              {prov.name} ({prov.usage_stats?.total_requests || 0} reqs)
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Quick summary metrics for selected provider */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Logged Requests ({selectedProviderAnalyticsSummary.buckets}h)
                        </div>
                        <div className="font-mono text-base font-semibold text-slate-900 dark:text-white mt-0.5">
                          {selectedProviderAnalyticsSummary.requests.toLocaleString()}
                        </div>
                      </div>
                      <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          Tokens Consumed
                        </div>
                        <div className="font-mono text-base font-semibold text-cyan-600 dark:text-cyan-300 mt-0.5">
                          {selectedProviderAnalyticsSummary.tokens.toLocaleString()}
                        </div>
                      </div>
                      <div className="px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                        <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          HTTP Errors
                        </div>
                        <div className="font-mono text-base font-semibold text-rose-600 dark:text-rose-300 mt-0.5">
                          {selectedProviderAnalyticsSummary.errors.toLocaleString()}
                        </div>
                      </div>
                    </div>

                    {selectedProviderChartData.length === 0 ? (
                      <div className="rounded-lg border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-[#090b10]/70 py-10 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
                        No hourly request telemetry recorded for{' '}
                        <strong className="text-slate-900 dark:text-slate-200">{effectiveAnalyticsProvider}</strong> yet.
                        Send requests through this provider in the API Playground or select another provider above.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Chart 1: Hourly API Request Volume */}
                        <div className="rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80 p-3.5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                              Hourly API Request Volume
                            </span>
                            <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400">
                              req / hour
                            </span>
                          </div>
                          <div className="h-52 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart
                                data={selectedProviderChartData}
                                margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                              >
                                <CartesianGrid
                                  strokeDasharray="3 3"
                                  stroke={isLight ? '#e2e8f0' : '#1e293b'}
                                  vertical={false}
                                />
                                <XAxis
                                  dataKey="hour_label"
                                  stroke={isLight ? '#475569' : '#64748b'}
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                />
                                <YAxis
                                  stroke={isLight ? '#475569' : '#64748b'}
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                  allowDecimals={false}
                                />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: isLight ? '#ffffff' : '#0f131c',
                                    borderColor: isLight ? '#cbd5e1' : '#334155',
                                    borderRadius: '0.5rem',
                                    fontSize: '11px',
                                    color: isLight ? '#0f172a' : '#f1f5f9',
                                  }}
                                />
                                <Bar
                                  dataKey="requests"
                                  name="Requests"
                                  fill="#06b6d4"
                                  radius={[4, 4, 0, 0]}
                                  maxBarSize={38}
                                />
                                <Bar
                                  dataKey="errors"
                                  name="Errors"
                                  fill="#f43f5e"
                                  radius={[4, 4, 0, 0]}
                                  maxBarSize={38}
                                />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>

                        {/* Chart 2: Hourly Token Consumption */}
                        <div className="rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80 p-3.5">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                              Hourly Token Consumption
                            </span>
                            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                              tokens / hour
                            </span>
                          </div>
                          <div className="h-52 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <AreaChart
                                data={selectedProviderChartData}
                                margin={{ top: 8, right: 8, left: -8, bottom: 0 }}
                              >
                                <defs>
                                  <linearGradient id="tokenAreaGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                                  </linearGradient>
                                </defs>
                                <CartesianGrid
                                  strokeDasharray="3 3"
                                  stroke={isLight ? '#e2e8f0' : '#1e293b'}
                                  vertical={false}
                                />
                                <XAxis
                                  dataKey="hour_label"
                                  stroke={isLight ? '#475569' : '#64748b'}
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                />
                                <YAxis
                                  stroke={isLight ? '#475569' : '#64748b'}
                                  fontSize={10}
                                  tickLine={false}
                                  axisLine={false}
                                />
                                <Tooltip
                                  contentStyle={{
                                    backgroundColor: isLight ? '#ffffff' : '#0f131c',
                                    borderColor: isLight ? '#cbd5e1' : '#334155',
                                    borderRadius: '0.5rem',
                                    fontSize: '11px',
                                    color: isLight ? '#0f172a' : '#f1f5f9',
                                  }}
                                />
                                <Area
                                  type="monotone"
                                  dataKey="tokens"
                                  name="Total Tokens"
                                  stroke="#10b981"
                                  strokeWidth={2}
                                  fill="url(#tokenAreaGrad)"
                                />
                              </AreaChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Presets Bar */}
                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-4 shadow-sm dark:shadow-none">
                  <div className="text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                    Quick-Fill Provider Presets
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PROVIDER_PRESETS.map((preset) => (
                      <button
                        key={preset.name}
                        onClick={() => openProviderModal(preset)}
                        className="px-2.5 py-1.5 rounded-md bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700/80 text-xs text-slate-800 dark:text-slate-200 transition flex items-center gap-1.5"
                      >
                        <span>{preset.name}</span>
                        <span className="text-[10px] font-mono text-cyan-600 dark:text-cyan-400">{preset.protocol}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {providers.length === 0 ? (
                  <div className="bg-white dark:bg-[#0f131c] border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                    No upstream providers configured yet. Click a preset above or <strong>+ Add Provider</strong> to get started.
                  </div>
                ) : filteredProviders.length === 0 ? (
                  <div className="bg-white dark:bg-[#0f131c] border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400 space-y-3">
                    <div>
                      No providers matched <code className="text-cyan-700 dark:text-cyan-300 font-mono">"{globalSearch}"</code>.
                    </div>
                    <button
                      type="button"
                      onClick={() => setGlobalSearch('')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-xs text-cyan-700 dark:text-cyan-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {filteredProviders.map((p) => {
                      const stats = p.usage_stats || {
                        total_requests: 0,
                        total_tokens: 0,
                        error_count: 0,
                        error_rate: 0,
                      };
                      const diag = providerDiagnostics[p.id];
                      const isSelectedForChart = effectiveAnalyticsProvider === p.name;
                      const errColor =
                        stats.error_rate >= 10
                          ? 'text-rose-600 dark:text-rose-400'
                          : stats.error_rate > 0
                          ? 'text-amber-600 dark:text-amber-300'
                          : stats.total_requests > 0
                          ? 'text-emerald-600 dark:text-emerald-300'
                          : 'text-slate-500 dark:text-slate-400';

                      return (
                        <div
                          key={p.id}
                          className={`bg-white dark:bg-[#0f131c] border rounded-xl p-5 flex flex-col gap-4 transition shadow-sm dark:shadow-none ${
                            isSelectedForChart
                              ? 'border-cyan-500/60 ring-1 ring-cyan-500/20'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="font-semibold text-slate-900 dark:text-white truncate">{p.name}</h3>
                                <span
                                  className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded border ${
                                    p.protocol === 'gemini'
                                      ? 'bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30'
                                      : p.protocol === 'anthropic'
                                      ? 'bg-amber-500/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                      : 'bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30'
                                  }`}
                                >
                                  {p.protocol}
                                </span>
                                {!p.enabled && (
                                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                    Disabled
                                  </span>
                                )}
                              </div>
                              <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate mt-1">{p.base_url}</div>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedAnalyticsProvider(p.name);
                                  analyticsPanelRef.current?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'nearest',
                                  });
                                }}
                                title="Visualize hourly traffic & token usage"
                                className={`px-2.5 py-1 rounded border text-xs flex items-center gap-1 transition cursor-pointer ${
                                  isSelectedForChart
                                    ? 'bg-cyan-50 dark:bg-cyan-950/70 border-cyan-400 dark:border-cyan-500/60 text-cyan-700 dark:text-cyan-300'
                                    : 'bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                <BarChart3 className="w-3 h-3" />
                                <span>Chart</span>
                              </button>
                              <button
                                onClick={() => editProvider(p)}
                                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => deleteProvider(p.id)}
                                className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-700 hover:border-rose-400 dark:hover:border-rose-700 text-xs text-rose-600 dark:text-rose-300"
                              >
                                Delete
                              </button>
                            </div>
                          </div>

                          {/* Real-Time Usage Statistics */}
                          <div className="grid grid-cols-3 gap-2.5">
                            <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Total Requests
                              </div>
                              <div className="font-mono text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                                {stats.total_requests.toLocaleString()}
                              </div>
                            </div>
                            <div className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Total Tokens
                              </div>
                              <div className="font-mono text-sm font-semibold text-cyan-600 dark:text-cyan-300 mt-0.5">
                                {stats.total_tokens.toLocaleString()}
                              </div>
                            </div>
                            <div
                              className="px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80"
                              title={`${stats.error_count} failed requests out of ${stats.total_requests}`}
                            >
                              <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                Error Rate
                              </div>
                              <div className="font-mono text-sm font-semibold mt-0.5 flex items-baseline gap-1.5">
                                <span className={errColor}>{stats.error_rate.toFixed(1)}%</span>
                                {stats.error_count > 0 && (
                                  <span className="text-[10px] text-slate-500 font-normal">
                                    ({stats.error_count})
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="flex flex-wrap items-center justify-between gap-2 py-2.5 px-3 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80">
                            <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={p.sanitize_tool_schema}
                                onChange={() => toggleSanitizeSchema(p)}
                                className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-500 focus:ring-0"
                              />
                              <span>Sanitize Tool Schema</span>
                            </label>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => void testProvider(p)}
                                disabled={Boolean(testingProviderIds[p.id])}
                                className="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-xs text-slate-800 dark:text-slate-200 transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                              >
                                {testingProviderIds[p.id] ? 'Testing...' : 'Test Connection'}
                              </button>
                              <button
                                type="button"
                                onClick={() => fetchModels(p)}
                                disabled={Boolean(testingProviderIds[p.id])}
                                className="px-2.5 py-1 rounded bg-cyan-50 dark:bg-cyan-950/70 hover:bg-cyan-100 dark:hover:bg-cyan-900/70 border border-cyan-300 dark:border-cyan-700/50 text-xs text-cyan-700 dark:text-cyan-300 transition disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
                              >
                                Fetch Models
                              </button>
                            </div>
                          </div>

                          {/* Test / Discovered Models */}
                          {diag && (
                            <div className="text-xs rounded-lg p-3 bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`flex items-center gap-1.5 ${
                                    diag.pending
                                      ? 'text-cyan-600 dark:text-cyan-400'
                                      : diag.ok
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-rose-600 dark:text-rose-400'
                                  }`}
                                >
                                  {diag.pending && <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />}
                                  <span>{diag.message}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProviderDiagnostics((prev) => {
                                      const copy = { ...prev };
                                      delete copy[p.id];
                                      return copy;
                                    })
                                  }
                                  className="text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              {Array.isArray(diag.models) && diag.models.length > 0 && (
                                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pt-1">
                                  {diag.models.map((mid) => (
                                    <button
                                      key={mid}
                                      type="button"
                                      title="Click to copy model ID"
                                      onClick={() => copyText(mid)}
                                      className="px-2 py-0.5 rounded bg-white dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 font-mono text-[11px] text-slate-700 dark:text-slate-300 hover:border-cyan-500"
                                    >
                                      {mid}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}

                          {/* Multi-Key Pool */}
                          {(() => {
                            const providerKeys = Array.isArray(p.keys) ? p.keys : [];
                            return (
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                                    API Key Pool ({providerKeys.length})
                                  </span>
                                  <button
                                    onClick={() => openAddKeyModal(p)}
                                    className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300"
                                  >
                                    + Add Key
                                  </button>
                                </div>
                                {providerKeys.length === 0 ? (
                                  <div className="text-xs text-slate-500 italic py-1">
                                    No keys added (fine for local Ollama; cloud APIs require at least one key).
                                  </div>
                                ) : (
                                  <div className="space-y-1.5">
                                    {providerKeys.map((k) => (
                                  <div
                                    key={k.id}
                                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800/80 text-xs"
                                  >
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-2">
                                        <span className="font-medium text-slate-800 dark:text-slate-200 truncate">{k.label}</span>
                                        <span className="font-mono text-slate-500 dark:text-slate-400">{k.masked_key}</span>
                                      </div>
                                      <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-3">
                                        <span>Req: {k.total_requests}</span>
                                        <span>Err: {k.total_errors}</span>
                                        {k.cooldown_seconds_remaining > 0 && (
                                          <span className="text-amber-600 dark:text-amber-400">
                                            Cooldown: {k.cooldown_seconds_remaining}s
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {k.cooldown_seconds_remaining > 0 && (
                                        <button
                                          onClick={() => resetKeyCooldown(k.id)}
                                          className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950 border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 text-[11px]"
                                        >
                                          Reset
                                        </button>
                                      )}
                                      <button
                                        onClick={() => toggleKeyEnabled(k)}
                                        className={`px-2 py-0.5 rounded border text-[11px] ${
                                          k.enabled
                                            ? 'border-emerald-300 dark:border-emerald-700/60 text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/40'
                                            : 'border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                                        }`}
                                      >
                                        {k.enabled ? 'Active' : 'Paused'}
                                      </button>
                                      <button
                                        onClick={() => deleteProviderKey(k.id)}
                                        className="text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300 px-1"
                                        title="Remove key"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                    </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* TAB 2: MODEL ALIASES & ROUTING */}
            {tab === 'aliases' && (
              <section className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Model Aliases &amp; Smart Routing</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Map unified aliases (e.g. <code>agent-smart</code>, <code>auto-free</code>) to priority-ordered upstream models with real-time provider health checks and automatic failover.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => loadAliases().catch(() => {})}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh Health
                    </button>
                    <button
                      onClick={openAliasModal}
                      className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition shrink-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Create Model Alias
                    </button>
                  </div>
                </div>

                {aliases.length === 0 ? (
                  <div className="bg-white dark:bg-[#0f131c] border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400">
                    No model aliases configured yet. Create an alias like <code>agent-smart</code> to start routing agent traffic.
                  </div>
                ) : filteredAliases.length === 0 ? (
                  <div className="bg-white dark:bg-[#0f131c] border border-dashed border-slate-300 dark:border-slate-800 rounded-xl p-10 text-center text-sm text-slate-500 dark:text-slate-400 space-y-3">
                    <div>
                      No model aliases matched <code className="text-cyan-700 dark:text-cyan-300 font-mono">"{globalSearch}"</code>.
                    </div>
                    <button
                      type="button"
                      onClick={() => setGlobalSearch('')}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-xs text-cyan-700 dark:text-cyan-300 hover:text-slate-900 dark:hover:text-white cursor-pointer"
                    >
                      Clear Search
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredAliases.map((a) => (
                      <div
                        key={a.id}
                        className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 shadow-sm dark:shadow-none"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="font-mono text-base font-semibold text-cyan-700 dark:text-cyan-300">
                                {a.alias_name}
                              </span>
                              <span
                                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium border ${
                                  a.overall_health === 'critical'
                                    ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-800/60'
                                    : a.overall_health === 'degraded'
                                    ? 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800/60'
                                    : a.overall_health === 'idle'
                                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/40'
                                }`}
                              >
                                <span
                                  className={`w-1.5 h-1.5 rounded-full ${
                                    a.overall_health === 'critical'
                                      ? 'bg-rose-500 dark:bg-rose-400 animate-pulse'
                                      : a.overall_health === 'degraded'
                                      ? 'bg-amber-500 dark:bg-amber-400'
                                      : a.overall_health === 'idle'
                                      ? 'bg-slate-400'
                                      : 'bg-emerald-500 dark:bg-emerald-400'
                                  }`}
                                />
                                <span>
                                  {a.overall_health === 'critical'
                                    ? 'Critical Route Detected'
                                    : a.overall_health === 'degraded'
                                    ? 'Degraded Route'
                                    : a.overall_health === 'idle'
                                    ? 'Idle Chain'
                                    : 'All Routes Healthy'}
                                </span>
                              </span>
                              <span className="text-[11px] px-2 py-0.5 rounded bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                                Threshold:{' '}
                                <span className="font-mono">
                                  {a.max_context_tokens.toLocaleString()}
                                </span>{' '}
                                tok
                              </span>
                              {a.safe_context_trimming && (
                                <span className="text-[11px] px-2 py-0.5 rounded bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
                                  Safe Trimming ON
                                </span>
                              )}
                              {a.supports_function_calling && (
                                <span className="text-[11px] px-2 py-0.5 rounded bg-indigo-500/10 dark:bg-indigo-500/15 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300">
                                  Tools Supported
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{a.description || 'No description'}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => editAlias(a)}
                              className="px-3 py-1.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              Edit Chain
                            </button>
                            <button
                              onClick={() => deleteAlias(a.id)}
                              className="px-3 py-1.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-700 hover:border-rose-400 dark:hover:border-rose-700 text-xs text-rose-600 dark:text-rose-300 cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                          {(Array.isArray(a.routes) ? a.routes : []).map((r, idx) => {
                            const isCritical = r.health_status === 'critical';
                            const isDegraded = r.health_status === 'degraded';
                            const isDisabled = r.health_status === 'disabled';
                            const errRate = r.provider_error_rate ?? 0;
                            const reqCount = r.provider_total_requests ?? 0;

                            return (
                              <div
                                key={r.id || idx}
                                className="p-3 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/15 dark:bg-cyan-500/20 text-cyan-700 dark:text-cyan-300">
                                      P{r.priority ?? idx + 1}
                                    </span>
                                    <span className="text-xs font-medium text-slate-900 dark:text-white truncate">
                                      {r.provider_name || 'Unknown'}
                                    </span>
                                  </div>
                                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 truncate mt-1">
                                    {r.upstream_model}
                                  </div>
                                  <div className="text-[10px] text-slate-500 mt-0.5">
                                    {r.max_context_tokens
                                      ? `Max ctx: ${r.max_context_tokens.toLocaleString()}`
                                      : idx === 0
                                      ? 'Uses alias threshold'
                                      : 'Default high-ctx'}
                                  </div>
                                </div>
                                <div
                                  className="flex flex-col items-end gap-1 shrink-0"
                                  title={`Provider recent stats: ${errRate.toFixed(1)}% error rate (${r.provider_error_count ?? 0} errors / ${reqCount} total requests)`}
                                >
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={`w-2 h-2 rounded-full ${
                                        isDisabled
                                          ? 'bg-slate-400 dark:bg-slate-600'
                                          : isCritical
                                          ? 'bg-rose-500 ring-2 ring-rose-500/30 animate-pulse'
                                          : isDegraded
                                          ? 'bg-amber-400 ring-2 ring-amber-400/30'
                                          : 'bg-emerald-500 dark:bg-emerald-400 ring-2 ring-emerald-500/30'
                                      }`}
                                    />
                                    <span
                                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                                        isDisabled
                                          ? 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                                          : isCritical
                                          ? 'bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800/60'
                                          : isDegraded
                                          ? 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-800/60'
                                          : 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800/40'
                                      }`}
                                    >
                                      {isDisabled
                                        ? 'Disabled'
                                        : reqCount === 0
                                        ? 'Healthy (0 req)'
                                        : `${errRate.toFixed(1)}% err`}
                                    </span>
                                  </div>
                                  <span className="text-[10px] text-slate-500 font-mono">
                                    {reqCount} {reqCount === 1 ? 'req' : 'reqs'}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* TAB 3: CLIENT API KEYS */}
            {tab === 'keys' && (
              <section className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">My Agent API Keys</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Generate scoped <code>sk-agent-...</code> keys for Claude Code, OpenClaw, Cline, Roo Code, and Cursor.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <label className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 cursor-pointer">
                      <Download className="w-3.5 h-3.5 rotate-180" />
                      <span>Import JSON</span>
                      <input
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          try {
                            const text = await file.text();
                            const parsed = JSON.parse(text);
                            const res = await api<{ imported: number }>('/admin/api/client-keys/import', {
                              method: 'POST',
                              body: JSON.stringify(parsed),
                            });
                            notify(`Successfully imported ${res.imported} agent key(s)`);
                            loadClientKeys();
                          } catch (err) {
                            notify((err as Error).message || 'Failed to import keys JSON', 'error');
                          } finally {
                            e.target.value = '';
                          }
                        }}
                      />
                    </label>
                    <button
                      onClick={openClientKeyModal}
                      className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition shrink-0 flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Generate Agent Key
                    </button>
                  </div>
                </div>

                {/* Raw Key Reveal */}
                {createdRawKey && (
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-600/60 rounded-xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-emerald-800 dark:text-emerald-300">
                        New Agent API Key Generated (Copy Now — Shown Once)
                      </span>
                      <button
                        onClick={() => setCreatedRawKey('')}
                        className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      >
                        Dismiss
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <code className="flex-1 px-3 py-2 rounded bg-white dark:bg-[#090b10] border border-emerald-300 dark:border-emerald-700/50 text-xs font-mono text-emerald-800 dark:text-emerald-200 break-all">
                        {createdRawKey}
                      </code>
                      <button
                        onClick={() => copyText(createdRawKey, 'raw_key')}
                        className="px-3 py-2 rounded bg-emerald-600 dark:bg-emerald-700 hover:bg-emerald-500 dark:hover:bg-emerald-600 text-xs font-medium text-white shrink-0 flex items-center gap-1.5"
                      >
                        {copiedId === 'raw_key' ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        Copy Key
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-mono">
                      <div className="p-3 rounded bg-white dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                        <div className="text-slate-500 dark:text-slate-400 mb-1 font-sans font-semibold">
                          Claude Code (Anthropic Endpoint)
                        </div>
                        <div>export ANTHROPIC_BASE_URL={liveOrigin}</div>
                        <div>export ANTHROPIC_AUTH_TOKEN={createdRawKey}</div>
                      </div>
                      <div className="p-3 rounded bg-white dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
                        <div className="text-slate-500 dark:text-slate-400 mb-1 font-sans font-semibold">
                          OpenClaw / Cline / Cursor (OpenAI Endpoint)
                        </div>
                        <div>Base URL: {liveOrigin}/v1</div>
                        <div>API Key: {createdRawKey}</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tag Filter Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 shadow-sm dark:shadow-none">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
                      Filter by Tag:
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedKeyTagFilter('__ALL__')}
                      className={`px-2.5 py-1 rounded-md border text-xs transition flex items-center gap-1.5 ${
                        selectedKeyTagFilter === '__ALL__'
                          ? 'bg-slate-900 dark:bg-[#151b27] text-white border-cyan-500/60'
                          : 'bg-slate-50 dark:bg-[#090b10] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <span>All</span>
                      <span className="font-mono text-[10px] opacity-80">
                        ({clientKeys.length})
                      </span>
                    </button>
                    {clientKeyTagSummary.map((item) => {
                      const style = getTagStyle(item.color);
                      const active = selectedKeyTagFilter === item.tag;
                      return (
                        <button
                          key={item.tag}
                          type="button"
                          onClick={() =>
                            setSelectedKeyTagFilter(active ? '__ALL__' : item.tag)
                          }
                          className={`px-2.5 py-1 rounded-md border text-xs transition flex items-center gap-1.5 ${style.badge} ${
                            active ? 'ring-1 ring-cyan-500/40 dark:ring-white/30' : 'opacity-80 hover:opacity-100'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                          <span>{item.tag}</span>
                          <span className="font-mono text-[10px] opacity-80">({item.count})</span>
                        </button>
                      );
                    })}
                    {untaggedKeyCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          setSelectedKeyTagFilter(
                            selectedKeyTagFilter === '__UNTAGGED__' ? '__ALL__' : '__UNTAGGED__'
                          )
                        }
                        className={`px-2.5 py-1 rounded-md border text-xs transition flex items-center gap-1.5 ${
                          selectedKeyTagFilter === '__UNTAGGED__'
                            ? 'bg-slate-900 dark:bg-[#151b27] text-white dark:text-slate-200 border-slate-500'
                            : 'bg-slate-50 dark:bg-[#090b10] text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                        }`}
                      >
                        <span>Untagged</span>
                        <span className="font-mono text-[10px]">({untaggedKeyCount})</span>
                      </button>
                    )}
                  </div>
                  {selectedKeyTagFilter !== '__ALL__' && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      Showing {filteredClientKeys.length} of {clientKeys.length} keys
                    </span>
                  )}
                </div>

                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-[#151b27] text-slate-600 dark:text-slate-400 uppercase text-[11px]">
                        <tr>
                          <th className="px-4 py-3">Label</th>
                          <th className="px-4 py-3">Tag</th>
                          <th className="px-4 py-3">Key Prefix</th>
                          <th className="px-4 py-3">RPM Limit</th>
                          <th className="px-4 py-3">Requests</th>
                          <th className="px-4 py-3">Total Tokens</th>
                          <th className="px-4 py-3">Expiration</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredClientKeys.map((k) => {
                          const tagStyle = getTagStyle(k.tag_color);
                          const expInfo = getExpiryInfo(k.expiry_date, nowMs);
                          return (
                            <tr key={k.id} className="hover:bg-slate-50 dark:hover:bg-[#151b27]/40">
                              <td className="px-4 py-3 font-medium text-slate-900 dark:text-white">{k.label}</td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                {k.tag ? (
                                  <button
                                    type="button"
                                    onClick={() => openKeyTagModal(k)}
                                    title="Click to edit tag or color"
                                    className={`px-2 py-0.5 rounded text-[11px] font-medium border inline-flex items-center gap-1.5 hover:brightness-105 transition ${tagStyle.badge}`}
                                  >
                                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${tagStyle.dot}`} />
                                    <span>{k.tag}</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => openKeyTagModal(k)}
                                    className="px-2 py-0.5 rounded text-[11px] border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-300 hover:border-slate-400 dark:hover:border-slate-500 transition"
                                  >
                                    + Tag
                                  </button>
                                )}
                              </td>
                              <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">{k.key_prefix}</td>
                              <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300">
                                {k.rpm_limit ? `${k.rpm_limit}/min` : 'Unlimited'}
                              </td>
                              <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">
                                {k.total_requests.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 font-mono text-slate-800 dark:text-slate-200">
                                {k.total_tokens.toLocaleString()}
                              </td>
                              <td className="px-4 py-3 whitespace-nowrap">
                                {!k.expiry_date ? (
                                  <span className="text-slate-500">Never</span>
                                ) : (
                                  <span
                                    title={`Expires: ${new Date(k.expiry_date).toLocaleString()}`}
                                    className={`px-2 py-0.5 rounded text-[11px] font-mono border inline-flex items-center gap-1 ${expInfo.badgeClass}`}
                                  >
                                    {expInfo.label}
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-3">
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] ${
                                    k.revoked
                                      ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                      : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  }`}
                                >
                                  {k.revoked ? 'Revoked' : 'Active'}
                                </span>
                              </td>
                              <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                                <button
                                  onClick={() => openKeyTagModal(k)}
                                  className="text-cyan-600 dark:text-cyan-300 hover:text-cyan-700 dark:hover:text-cyan-200"
                                >
                                  Tag
                                </button>
                                <button
                                  onClick={() => toggleClientKeyRevoke(k)}
                                  className="text-amber-600 dark:text-amber-300 hover:text-amber-700 dark:hover:text-amber-200"
                                >
                                  {k.revoked ? 'Restore' : 'Revoke'}
                                </button>
                                <button
                                  onClick={() => deleteClientKey(k.id)}
                                  className="text-rose-600 dark:text-rose-400 hover:text-rose-700 dark:hover:text-rose-300"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          );
                        })}
                        {filteredClientKeys.length === 0 && (
                          <tr>
                            <td colSpan={9} className="px-4 py-8 text-center text-slate-500">
                              {clientKeys.length === 0
                                ? 'No client keys created yet.'
                                : searchNeedle
                                ? `No agent keys matched "${globalSearch}".`
                                : 'No agent keys match the selected tag filter.'}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* TAB 4: LIVE REQUEST LOGS */}
            {tab === 'logs' && (
              <section className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Live Request Logs</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Real-time telemetry of agent completions, routed upstreams, token counts, latency, and automatic fallbacks.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 bg-white dark:bg-[#0f131c] border border-slate-300 dark:border-slate-800 px-3 py-1.5 rounded-lg cursor-pointer">
                      <input
                        type="checkbox"
                        checked={logsAutoRefresh}
                        onChange={(e) => setLogsAutoRefresh(e.target.checked)}
                        className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-500 focus:ring-0"
                      />
                      <span>Auto-refresh (3s)</span>
                    </label>
                    <button
                      onClick={toggleLogsAutoScroll}
                      className={`px-3 py-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition ${
                        logsAutoScroll
                          ? 'bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                          : 'bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-100 dark:hover:bg-amber-900/60 border-amber-300 dark:border-amber-700/60 text-amber-800 dark:text-amber-200'
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          logsAutoScroll ? 'bg-cyan-500 dark:bg-cyan-400' : 'bg-amber-500 dark:bg-amber-400'
                        }`}
                      />
                      <span>{logsAutoScroll ? 'Pause auto-scroll' : 'Resume auto-scroll'}</span>
                    </button>
                    <button
                      onClick={() => loadLogs().catch(() => {})}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200"
                    >
                      Refresh
                    </button>
                    <button
                      onClick={exportLogsCsv}
                      disabled={logs.length === 0}
                      className="px-3 py-1.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/70 hover:bg-cyan-100 dark:hover:bg-cyan-900/70 border border-cyan-300 dark:border-cyan-700/50 text-xs text-cyan-700 dark:text-cyan-300 disabled:opacity-40 transition flex items-center gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Logs
                    </button>
                    <button
                      onClick={clearLogs}
                      className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#151b27] hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-700 text-xs text-rose-600 dark:text-rose-300"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
                  <div ref={logsContainerRef} className="overflow-x-auto overflow-y-auto max-h-[65vh]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-[#151b27] text-slate-600 dark:text-slate-400 uppercase text-[11px] sticky top-0 z-10">
                        <tr>
                          <th className="px-3 py-3">Time</th>
                          <th className="px-3 py-3">Endpoint</th>
                          <th className="px-3 py-3">Alias</th>
                          <th className="px-3 py-3">Routed Upstream</th>
                          <th className="px-3 py-3">Tokens</th>
                          <th className="px-3 py-3">Tools</th>
                          <th className="px-3 py-3">Latency</th>
                          <th className="px-3 py-3">Status &amp; Fallback</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredLogs.map((log) => (
                          <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-[#151b27]/40">
                            <td className="px-3 py-2.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap">
                              {new Date(log.created_at).toLocaleTimeString()}
                            </td>
                            <td className="px-3 py-2.5 font-mono text-[11px]">
                              <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                                {log.endpoint}
                              </span>
                            </td>
                            <td className="px-3 py-2.5 font-mono text-cyan-700 dark:text-cyan-300">{log.requested_alias}</td>
                            <td className="px-3 py-2.5">
                              <div className="text-slate-800 dark:text-slate-200">{log.routed_provider || '-'}</div>
                              <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {log.routed_model || ''}
                              </div>
                            </td>
                            <td className="px-3 py-2.5 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              <span>{log.total_tokens.toLocaleString()}</span>{' '}
                              <span className="text-[10px] text-slate-500">
                                ({log.prompt_tokens}/{log.completion_tokens})
                              </span>
                            </td>
                            <td className="px-3 py-2.5">
                              {log.has_tool_calls ? (
                                <span className="px-1.5 py-0.5 rounded bg-indigo-500/15 dark:bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-[10px] font-mono">
                                  TOOLS
                                </span>
                              ) : (
                                <span className="text-slate-400 dark:text-slate-600">-</span>
                              )}
                            </td>
                            <td className="px-3 py-2.5 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                              {log.latency_ms} ms
                            </td>
                            <td className="px-3 py-2.5">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span
                                  className={`px-1.5 py-0.5 rounded font-mono text-[11px] ${
                                    log.status_code < 300
                                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                      : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                  }`}
                                >
                                  {log.status_code}
                                </span>
                                {log.fallback_used && (
                                  <span className="px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-700 dark:text-amber-300 text-[10px]">
                                    FALLBACK
                                  </span>
                                )}
                              </div>
                              {(log.fallback_reason || log.error_message) && (
                                <div
                                  className="text-[10px] text-slate-500 dark:text-slate-400 max-w-xs truncate mt-0.5"
                                  title={log.fallback_reason || log.error_message || ''}
                                >
                                  {log.fallback_reason || log.error_message}
                                </div>
                              )}
                            </td>
                          </tr>
                        ))}
                        {filteredLogs.length === 0 && (
                          <tr>
                            <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                              {logs.length === 0
                                ? 'No requests logged yet. Send a chat completion or Anthropic message request to your gateway!'
                                : `No log entries matched "${globalSearch}".`}
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {/* TAB 5: PROACTIVE ALERTS */}
            {tab === 'alerts' && (
              <section className="space-y-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Proactive Alerts &amp; Threshold Monitor
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Live warnings for providers or keys with high error rates, active 429 cooldowns, expiring keys, and keys nearing their RPM limit.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <label className="flex items-center gap-1.5 bg-white dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
                        Error ≥
                      </span>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={alertsErrorThreshold}
                        onChange={(e) => {
                          const val = Math.min(100, Math.max(1, Number(e.target.value) || 10));
                          setAlertsErrorThreshold(val);
                          loadAlerts(undefined, val, alertsRpmThreshold).catch(() => {});
                        }}
                        aria-label="Error rate warning threshold percent"
                        className="w-12 bg-transparent font-mono text-slate-900 dark:text-white text-right focus:outline-none tabular-nums"
                      />
                      <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">%</span>
                    </label>

                    <label className="flex items-center gap-1.5 bg-white dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px] whitespace-nowrap">
                        RPM ≥
                      </span>
                      <input
                        type="number"
                        min={10}
                        max={100}
                        value={alertsRpmThreshold}
                        onChange={(e) => {
                          const val = Math.min(100, Math.max(10, Number(e.target.value) || 70));
                          setAlertsRpmThreshold(val);
                          loadAlerts(undefined, alertsErrorThreshold, val).catch(() => {});
                        }}
                        aria-label="RPM limit utilization threshold percent"
                        className="w-12 bg-transparent font-mono text-slate-900 dark:text-white text-right focus:outline-none tabular-nums"
                      />
                      <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px]">%</span>
                    </label>

                    <button
                      type="button"
                      onClick={() => loadAlerts().catch(() => {})}
                      disabled={alertsLoading}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${alertsLoading ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  </div>
                </div>

                {/* Summary Strip */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Critical Alerts</div>
                    <div
                      className={`font-display text-2xl font-semibold tabular-nums ${
                        (alertsData?.summary.critical_count || 0) > 0
                          ? 'text-rose-600 dark:text-rose-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {alertsData?.summary.critical_count ?? 0}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Immediate action advised
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">Warnings</div>
                    <div
                      className={`font-display text-2xl font-semibold tabular-nums ${
                        (alertsData?.summary.warning_count || 0) > 0
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {alertsData?.summary.warning_count ?? 0}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Approaching configured limits
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Error Rate &amp; Cooldowns
                    </div>
                    <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
                      {(alertsData?.summary.elevated_error_alerts ?? 0) +
                        (alertsData?.summary.active_cooldowns ?? 0)}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                      {alertsData?.summary.active_cooldowns ?? 0} active 429 cooldowns
                    </div>
                  </div>

                  <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-1">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      RPM Threshold Alerts
                    </div>
                    <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
                      {alertsData?.summary.rpm_limit_alerts ?? 0}
                      <span className="text-sm font-normal text-slate-500 dark:text-slate-400">
                        {' '}
                        / {alertsData?.summary.monitored_rpm_keys ?? 0}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      RPM-capped client keys
                    </div>
                  </div>
                </div>

                {/* Category Filter Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    {(
                      [
                        ['all', `All (${alertsData?.summary.total_alerts ?? 0})`],
                        ['critical', `Critical (${alertsData?.summary.critical_count ?? 0})`],
                        ['warning', `Warnings (${alertsData?.summary.warning_count ?? 0})`],
                        ['error_rate', 'Error Rates & Cooldowns'],
                        ['rpm_limit', 'RPM & Expiry'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setAlertsCategoryFilter(key)}
                        className={`px-3 py-1.5 rounded-lg border transition cursor-pointer tabular-nums ${
                          alertsCategoryFilter === key
                            ? 'bg-cyan-50 dark:bg-[#151b27] border-cyan-300 dark:border-cyan-500/40 text-cyan-800 dark:text-cyan-300 font-medium'
                            : 'bg-white dark:bg-[#0f131c] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => switchTab('webhooks')}
                    className="text-xs text-cyan-700 dark:text-cyan-400 hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    <Bell className="w-3.5 h-3.5" />
                    <span>Configure Webhook Notifications</span>
                  </button>
                </div>

                {/* Active Alerts Feed */}
                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  {alertsLoading && !alertsData ? (
                    <div className="p-6 space-y-3">
                      <div className="h-14 rounded-lg bg-slate-100 dark:bg-[#151b27] animate-pulse" />
                      <div className="h-14 rounded-lg bg-slate-100 dark:bg-[#151b27] animate-pulse" />
                    </div>
                  ) : filteredAlerts.length === 0 ? (
                    <div className="px-6 py-12 text-center space-y-2.5">
                      <div className="w-10 h-10 mx-auto rounded-lg bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white">
                        {alertsData?.alerts.length
                          ? 'No alerts matched the current filter'
                          : 'All monitored keys & providers look healthy'}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto tabular-nums">
                        Monitoring upstream providers and key pools against error rate ≥{' '}
                        {alertsErrorThreshold}% and client key utilization ≥ {alertsRpmThreshold}% RPM.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                      {filteredAlerts.map((alert) => {
                        const isCrit = alert.severity === 'critical';
                        return (
                          <div
                            key={alert.id}
                            className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-[#151b27]/40 transition-colors"
                          >
                            <div className="space-y-1.5 min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                                <span
                                  className={`font-mono font-semibold px-2 py-0.5 rounded border ${
                                    isCrit
                                      ? 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-500/40'
                                      : 'bg-amber-50 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-500/40'
                                  }`}
                                >
                                  {isCrit ? 'CRITICAL' : 'WARNING'}
                                </span>
                                <span className="font-mono text-slate-500 dark:text-slate-400">
                                  {alert.category === 'error_rate'
                                    ? 'Error Rate'
                                    : alert.category === 'rpm_limit'
                                      ? 'RPM Limit'
                                      : alert.category === 'cooldown'
                                        ? '429 Cooldown'
                                        : 'Key Expiry'}
                                </span>
                                <span aria-hidden="true" className="text-slate-400">
                                  ·
                                </span>
                                <span className="font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                                  {alert.metric_label}: <strong>{alert.metric_value}</strong> ({alert.threshold_label})
                                </span>
                              </div>

                              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                                {alert.title}
                              </div>
                              <p className="text-xs text-slate-600 dark:text-slate-400">
                                {alert.description} — <span className="text-slate-700 dark:text-slate-300">{alert.action_hint}</span>
                              </p>
                            </div>

                            {/* Proactive Key & Provider Actions */}
                            <div className="flex flex-wrap items-center gap-2 shrink-0 text-xs">
                              {alert.category === 'cooldown' && alert.resource_type === 'provider_key' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={async () => {
                                      await resetKeyCooldown(alert.resource_id);
                                      await loadAlerts();
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium cursor-pointer"
                                  >
                                    Clear Cooldown
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => switchTab('providers')}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    Manage Pool
                                  </button>
                                </>
                              )}

                              {alert.category === 'error_rate' && alert.resource_type === 'provider_key' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void disableProviderKeyFromAlert(
                                        alert.resource_id,
                                        alert.resource_name
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-medium cursor-pointer"
                                  >
                                    Disable Key
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => switchTab('providers')}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    View Provider
                                  </button>
                                </>
                              )}

                              {alert.category === 'error_rate' && alert.resource_type === 'provider' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void pauseProviderFromAlert(
                                        alert.resource_id,
                                        alert.resource_name
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 font-medium cursor-pointer"
                                  >
                                    Pause Provider
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => switchTab('logs')}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    Inspect Logs
                                  </button>
                                </>
                              )}

                              {alert.category === 'rpm_limit' && alert.resource_type === 'client_key' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void bumpClientKeyRpm(
                                        alert.resource_id,
                                        Number(alert.metrics.rpm_limit || 60),
                                        alert.resource_name
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium cursor-pointer"
                                  >
                                    Bump RPM +50%
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      const cur = Number(alert.metrics.rpm_limit || 60);
                                      setRpmAdjustModal({
                                        open: true,
                                        keyId: alert.resource_id,
                                        label: alert.resource_name,
                                        currentLimit: cur,
                                        newLimit: String(cur * 2),
                                      });
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    Set RPM
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void revokeClientKeyFromAlert(
                                        alert.resource_id,
                                        alert.resource_name
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-rose-50 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 cursor-pointer"
                                  >
                                    Revoke
                                  </button>
                                </>
                              )}

                              {alert.category === 'expiry' && alert.resource_type === 'client_key' && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void extendClientKeyExpiry(
                                        alert.resource_id,
                                        alert.resource_name,
                                        7
                                      )
                                    }
                                    className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium cursor-pointer"
                                  >
                                    Extend +7d
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => switchTab('keys')}
                                    className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    Open Keys
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* RPM Quota Headroom Watchlist */}
                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#151b27]/70 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Gauge className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Client Key RPM Headroom Watchlist
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Active client keys with configured per-minute rate limits
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => switchTab('keys')}
                      className="text-xs text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                    >
                      Manage Agent API Keys
                    </button>
                  </div>

                  {filteredRpmWatchlist.length === 0 ? (
                    <div className="px-4 py-6 text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                      <span>
                        No active client keys currently have an RPM limit configured.
                      </span>
                      <button
                        type="button"
                        onClick={() => switchTab('keys')}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 cursor-pointer"
                      >
                        Configure Key Limits
                      </button>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-100 dark:bg-[#151b27] text-slate-600 dark:text-slate-400 uppercase text-[11px]">
                          <tr>
                            <th className="px-4 py-2.5">Key Label</th>
                            <th className="px-4 py-2.5">Key Prefix</th>
                            <th className="px-4 py-2.5">Current / Limit</th>
                            <th className="px-4 py-2.5">Utilization</th>
                            <th className="px-4 py-2.5 text-right">Proactive Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                          {filteredRpmWatchlist.map((row) => {
                            const pct = Math.min(100, row.utilization_pct);
                            const barColor =
                              row.utilization_pct >= 90
                                ? 'bg-rose-500'
                                : row.utilization_pct >= alertsRpmThreshold
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500';
                            return (
                              <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-[#151b27]/40">
                                <td className="px-4 py-2.5 font-medium text-slate-900 dark:text-white">
                                  {row.label}
                                  {row.tag && (
                                    <span className="ml-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
                                      [{row.tag}]
                                    </span>
                                  )}
                                </td>
                                <td className="px-4 py-2.5 font-mono text-slate-500 dark:text-slate-400">
                                  {row.key_prefix}
                                </td>
                                <td className="px-4 py-2.5 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                  {row.current_rpm} / {row.rpm_limit} RPM
                                </td>
                                <td className="px-4 py-2.5 min-w-[160px]">
                                  <div className="flex items-center gap-2.5">
                                    <div className="flex-1 h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                      <div
                                        className={`h-full ${barColor} transition-all`}
                                        style={{ width: `${pct}%` }}
                                      />
                                    </div>
                                    <span className="font-mono text-[11px] tabular-nums w-12 text-right text-slate-700 dark:text-slate-300">
                                      {row.utilization_pct}%
                                    </span>
                                  </div>
                                </td>
                                <td className="px-4 py-2.5 text-right space-x-1.5 whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void bumpClientKeyRpm(row.id, row.rpm_limit, row.label)
                                    }
                                    className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                                  >
                                    +50% RPM
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRpmAdjustModal({
                                        open: true,
                                        keyId: row.id,
                                        label: row.label,
                                        currentLimit: row.rpm_limit,
                                        newLimit: String(row.rpm_limit * 2),
                                      })
                                    }
                                    className="px-2.5 py-1 rounded bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 border border-cyan-300 dark:border-cyan-800 text-cyan-700 dark:text-cyan-300 cursor-pointer"
                                  >
                                    Edit RPM
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* TAB 6: WEBHOOKS & REAL-TIME ALERTS */}
            {tab === 'webhooks' && (
              <section className="space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                      Webhooks &amp; Real-Time Alerts
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Register HTTP endpoints to receive instant POST alerts for key cooldowns, provider error spikes, and unauthorized access attempts.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <div className="flex items-center gap-1.5 bg-white dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 text-xs">
                      <span className="text-slate-500 dark:text-slate-400 text-[11px]">Test Event:</span>
                      <select
                        value={webhookTestEvent}
                        onChange={(e) =>
                          setWebhookTestEvent(
                            e.target.value as 'test_webhook_ping' | WebhookEventType
                          )
                        }
                        aria-label="Test webhook event type"
                        className="bg-transparent text-slate-800 dark:text-slate-100 font-medium focus:outline-none cursor-pointer"
                      >
                        <option value="test_webhook_ping">Test Ping</option>
                        <option value="key_cooldown">Key Cooldown</option>
                        <option value="error_spike">Error Spike</option>
                        <option value="unauthorized_access">Unauthorized Access</option>
                      </select>
                    </div>
                    <button
                      onClick={() => loadWebhooks().catch(() => {})}
                      className="px-3 py-2 rounded-lg bg-white dark:bg-[#151b27] hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Refresh
                    </button>
                    <button
                      onClick={() => {
                        setWebhookForm({
                          id: null,
                          url: '',
                          secret: '',
                          events: ['key_cooldown', 'error_spike', 'unauthorized_access'],
                          enabled: true,
                        });
                        setWebhookModalOpen(true);
                      }}
                      className="px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-medium text-white transition flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Register Webhook
                    </button>
                  </div>
                </div>

                {/* Alert Trigger Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {WEBHOOK_EVENT_OPTIONS.map((opt) => (
                    <div
                      key={opt.key}
                      className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-3.5 shadow-sm dark:shadow-none"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded border ${opt.badgeClass}`}
                        >
                          {opt.label}
                        </span>
                        <code className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                          {opt.key}
                        </code>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                        {opt.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm dark:shadow-none">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-100 dark:bg-[#151b27] text-slate-600 dark:text-slate-400 uppercase text-[11px]">
                        <tr>
                          <th className="px-4 py-3">ID</th>
                          <th className="px-4 py-3">Endpoint URL</th>
                          <th className="px-4 py-3">Subscribed Events</th>
                          <th className="px-4 py-3">HMAC Secret</th>
                          <th className="px-4 py-3">Status</th>
                          <th className="px-4 py-3">Last Triggered</th>
                          <th className="px-4 py-3">Triggers</th>
                          <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {filteredWebhooks.length === 0 ? (
                          <tr>
                            <td colSpan={8} className="px-4 py-10 text-center text-slate-500">
                              {webhooks.length === 0
                                ? 'No webhooks registered yet. Click "Register Webhook" to subscribe an endpoint.'
                                : `No webhooks matched "${globalSearch}".`}
                            </td>
                          </tr>
                        ) : (
                          filteredWebhooks.map((wh) => {
                            const activeEvents: WebhookEventType[] =
                              Array.isArray(wh.events) && wh.events.length > 0
                                ? wh.events
                                : ['key_cooldown', 'error_spike', 'unauthorized_access'];
                            return (
                              <tr key={wh.id} className="hover:bg-slate-50 dark:hover:bg-[#151b27]/40">
                                <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400">
                                  #{wh.id}
                                </td>
                                <td
                                  className="px-4 py-3 font-mono text-cyan-700 dark:text-cyan-300 max-w-xs truncate"
                                  title={wh.url}
                                >
                                  {wh.url}
                                </td>
                                <td className="px-4 py-3">
                                  <div className="flex flex-wrap gap-1">
                                    {activeEvents.map((evKey) => {
                                      const meta = WEBHOOK_EVENT_OPTIONS.find((o) => o.key === evKey);
                                      return (
                                        <span
                                          key={evKey}
                                          className={`text-[10px] font-medium px-1.5 py-0.5 rounded border whitespace-nowrap ${
                                            meta?.badgeClass ||
                                            'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                                          }`}
                                        >
                                          {meta?.label || evKey}
                                        </span>
                                      );
                                    })}
                                  </div>
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">
                                  {wh.secret_masked || (
                                    <span className="text-slate-400 dark:text-slate-600">Unsigned</span>
                                  )}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  <span
                                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium border ${
                                      wh.enabled
                                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800/60'
                                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700'
                                    }`}
                                  >
                                    {wh.enabled ? 'Active' : 'Paused'}
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-slate-600 dark:text-slate-400 text-[11px] whitespace-nowrap">
                                  <div>
                                    {wh.last_triggered_at
                                      ? new Date(wh.last_triggered_at).toLocaleString()
                                      : 'Never'}
                                  </div>
                                  {wh.last_event && (
                                    <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                                      event: {wh.last_event}
                                    </div>
                                  )}
                                </td>
                                <td className="px-4 py-3 font-mono text-slate-700 dark:text-slate-300 tabular-nums">
                                  {wh.total_triggers}
                                </td>
                                <td className="px-4 py-3 text-right space-x-1.5 whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => testWebhook(wh.id)}
                                    title={`Send ${webhookTestEvent} test payload`}
                                    className="px-2.5 py-1 rounded bg-cyan-50 dark:bg-cyan-950/60 hover:bg-cyan-100 dark:hover:bg-cyan-900/60 text-cyan-700 dark:text-cyan-300 border border-cyan-300 dark:border-cyan-800/60 cursor-pointer"
                                  >
                                    Send Test
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => toggleWebhookEnabled(wh)}
                                    className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 cursor-pointer"
                                  >
                                    {wh.enabled ? 'Pause' : 'Enable'}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setWebhookForm({
                                        id: wh.id,
                                        url: wh.url,
                                        secret: '',
                                        events: activeEvents,
                                        enabled: wh.enabled,
                                      });
                                      setWebhookModalOpen(true);
                                    }}
                                    className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 cursor-pointer"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => deleteWebhook(wh.id)}
                                    className="px-2.5 py-1 rounded bg-rose-50 dark:bg-rose-950/50 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-800/50 cursor-pointer"
                                  >
                                    Delete
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}
            </div>
          </div>
        </div>
      )}

      {/* Webhook Modal */}
      {webhookModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() => setWebhookModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-lg p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {webhookForm.id ? 'Edit Webhook Endpoint' : 'Register Webhook Endpoint'}
            </h3>
            <form onSubmit={saveWebhook} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
                  Webhook Endpoint URL
                </label>
                <input
                  type="url"
                  value={webhookForm.url}
                  onChange={(e) => setWebhookForm({ ...webhookForm, url: e.target.value })}
                  required
                  placeholder="https://example.com/api/nexusgate-webhook"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Must be an external <code>http://</code> or <code>https://</code> endpoint. Receives JSON POST requests with <code>X-NexusGate-Event</code>.
                </p>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1.5">
                  Subscribed Real-Time Alert Events
                </label>
                <div className="space-y-2">
                  {WEBHOOK_EVENT_OPTIONS.map((ev) => {
                    const checked = webhookForm.events.includes(ev.key);
                    return (
                      <label
                        key={ev.key}
                        className={`flex items-start gap-2.5 p-2.5 rounded-lg border cursor-pointer transition ${
                          checked
                            ? 'bg-cyan-50/70 dark:bg-cyan-950/30 border-cyan-300 dark:border-cyan-700/60'
                            : 'bg-slate-50 dark:bg-[#090b10] border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleWebhookEventSelection(ev.key)}
                          className="mt-0.5 rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-600 focus:ring-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-slate-900 dark:text-slate-100">
                              {ev.label}
                            </span>
                            <code className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                              {ev.key}
                            </code>
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            {ev.description}
                          </div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-medium mb-1">
                  Optional HMAC Secret (for X-NexusGate-Signature)
                </label>
                <input
                  type="text"
                  value={webhookForm.secret}
                  onChange={(e) => setWebhookForm({ ...webhookForm, secret: e.target.value })}
                  placeholder="Leave blank to keep existing or skip signing"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="whEnabled"
                  checked={webhookForm.enabled}
                  onChange={(e) => setWebhookForm({ ...webhookForm, enabled: e.target.checked })}
                  className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-600 focus:ring-0"
                />
                <label htmlFor="whEnabled" className="text-slate-700 dark:text-slate-300 cursor-pointer">
                  Active / Enabled
                </label>
              </div>

              <div className="flex justify-end gap-2.5 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setWebhookModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium cursor-pointer"
                >
                  {webhookForm.id ? 'Save Changes' : 'Register Webhook'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODALS */}
      {/* Provider Modal */}
      {providerModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() => setProviderModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-lg p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {providerForm.id ? 'Edit Provider' : 'Add AI Provider'}
            </h3>
            <form onSubmit={saveProvider} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Provider Name</label>
                <input
                  type="text"
                  value={providerForm.name}
                  onChange={(e) => setProviderForm({ ...providerForm, name: e.target.value })}
                  required
                  placeholder="e.g. Google Gemini, Groq, Ollama"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Base URL</label>
                <input
                  type="url"
                  value={providerForm.base_url}
                  onChange={(e) => setProviderForm({ ...providerForm, base_url: e.target.value })}
                  required
                  placeholder="https://api.openai.com/v1"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
                {(() => {
                  const suggested = getSuggestedApiBaseUrl(providerForm.base_url);
                  if (!suggested) {
                    return (
                      <p className="text-[11px] text-slate-500 mt-1">
                        API endpoint URL (e.g. <span className="font-mono text-slate-600 dark:text-slate-400">https://api.openai.com/v1</span>), not the web dashboard page.
                      </p>
                    );
                  }
                  return (
                    <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/60 px-2.5 py-1.5 text-[11px] text-amber-800 dark:text-amber-200">
                      <span>Web console URL detected. Use the API endpoint instead:</span>
                      <button
                        type="button"
                        onClick={() => setProviderForm({ ...providerForm, base_url: suggested })}
                        className="shrink-0 font-mono text-cyan-700 dark:text-cyan-300 hover:text-cyan-600 dark:hover:text-cyan-200 underline cursor-pointer"
                      >
                        {suggested}
                      </button>
                    </div>
                  );
                })()}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-1">Protocol / Adapter Mode</label>
                  <select
                    value={providerForm.protocol}
                    onChange={(e) =>
                      setProviderForm({
                        ...providerForm,
                        protocol: e.target.value as ProtocolType,
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="openai">OpenAI-Compatible</option>
                    <option value="gemini">Google Gemini Native</option>
                    <option value="anthropic">Anthropic Native</option>
                  </select>
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={providerForm.sanitize_tool_schema}
                      onChange={(e) =>
                        setProviderForm({
                          ...providerForm,
                          sanitize_tool_schema: e.target.checked,
                        })
                      }
                      className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-500"
                    />
                    <span>Sanitize Tool Schema</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Optional Default Headers (JSON)</label>
                <input
                  type="text"
                  value={providerForm.headers_text}
                  onChange={(e) =>
                    setProviderForm({ ...providerForm, headers_text: e.target.value })
                  }
                  placeholder='{"HTTP-Referer": "https://myapp.local"}'
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProviderModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                >
                  Save Provider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Provider Key Modal */}
      {providerKeyModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() => setProviderKeyModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-md p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              Add Key to <span className="text-cyan-600 dark:text-cyan-300">{keyForm.providerName}</span>
            </h3>
            <form onSubmit={saveProviderKey} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Key Label</label>
                <input
                  type="text"
                  value={keyForm.label}
                  onChange={(e) => setKeyForm({ ...keyForm, label: e.target.value })}
                  required
                  placeholder="e.g. Free Key #1"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">API Key Secret</label>
                <input
                  type="password"
                  value={keyForm.api_key}
                  onChange={(e) => setKeyForm({ ...keyForm, api_key: e.target.value })}
                  required
                  placeholder="Paste upstream API key"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setProviderKeyModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                >
                  Add to Pool
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Model Alias Modal */}
      {aliasModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setAliasModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-2xl p-6 space-y-4 my-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              {aliasForm.id ? 'Edit Model Alias' : 'Create Model Alias'}
            </h3>
            <form onSubmit={saveAlias} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-1">Alias Name (used by agents)</label>
                  <input
                    type="text"
                    value={aliasForm.alias_name}
                    onChange={(e) => setAliasForm({ ...aliasForm, alias_name: e.target.value })}
                    required
                    placeholder="e.g. agent-smart, claude-sonnet-4-5"
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 dark:text-slate-300 mb-1">
                    Primary Max Context Tokens Threshold
                  </label>
                  <input
                    type="number"
                    value={aliasForm.max_context_tokens}
                    onChange={(e) =>
                      setAliasForm({
                        ...aliasForm,
                        max_context_tokens: Number(e.target.value) || 512,
                      })
                    }
                    required
                    min={512}
                    className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  value={aliasForm.description}
                  onChange={(e) => setAliasForm({ ...aliasForm, description: e.target.value })}
                  placeholder="Fast Groq primary with Gemini 2.5 Flash high-context fallback"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex flex-wrap gap-5">
                <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={aliasForm.safe_context_trimming}
                    onChange={(e) =>
                      setAliasForm({ ...aliasForm, safe_context_trimming: e.target.checked })
                    }
                    className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-500"
                  />
                  <span>Enable Safe Context Trimming (preserves system + tool pairs)</span>
                </label>
                <label className="flex items-center gap-2 text-slate-700 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={aliasForm.supports_function_calling}
                    onChange={(e) =>
                      setAliasForm({
                        ...aliasForm,
                        supports_function_calling: e.target.checked,
                      })
                    }
                    className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-500"
                  />
                  <span>Supports Function Calling</span>
                </label>
              </div>

              <div className="space-y-2 border-t border-slate-200 dark:border-slate-800 pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Priority-Ordered Upstream Routes
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setAliasForm({
                        ...aliasForm,
                        routes: [
                          ...aliasForm.routes,
                          {
                            provider_id: providers[0]?.id ?? '',
                            upstream_model: '',
                            max_context_tokens: null,
                          },
                        ],
                      })
                    }
                    className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300"
                  >
                    + Add Route
                  </button>
                </div>
                {aliasForm.routes.map((r, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-12 gap-2 items-center bg-slate-50 dark:bg-[#090b10] p-2.5 rounded-lg border border-slate-200 dark:border-slate-800"
                  >
                    <div className="col-span-1 font-mono text-cyan-600 dark:text-cyan-400 text-center">P{idx + 1}</div>
                    <div className="col-span-4">
                      <select
                        value={r.provider_id}
                        onChange={(e) => {
                          const next = [...aliasForm.routes];
                          next[idx] = {
                            ...next[idx],
                            provider_id: e.target.value ? Number(e.target.value) : '',
                          };
                          setAliasForm({ ...aliasForm, routes: next });
                        }}
                        required
                        className="w-full px-2 py-1.5 rounded bg-white dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                      >
                        <option value="">Select Provider...</option>
                        {providers.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} ({p.protocol})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-4">
                      <input
                        type="text"
                        value={r.upstream_model}
                        onChange={(e) => {
                          const next = [...aliasForm.routes];
                          next[idx] = { ...next[idx], upstream_model: e.target.value };
                          setAliasForm({ ...aliasForm, routes: next });
                        }}
                        required
                        placeholder="Upstream model ID"
                        className="w-full px-2 py-1.5 rounded bg-white dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        value={r.max_context_tokens ?? ''}
                        onChange={(e) => {
                          const next = [...aliasForm.routes];
                          next[idx] = {
                            ...next[idx],
                            max_context_tokens: e.target.value ? Number(e.target.value) : null,
                          };
                          setAliasForm({ ...aliasForm, routes: next });
                        }}
                        placeholder="Max ctx"
                        title="Optional context limit override for this route"
                        className="w-full px-2 py-1.5 rounded bg-white dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                      />
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setAliasForm({
                            ...aliasForm,
                            routes: aliasForm.routes.filter((_, i) => i !== idx),
                          })
                        }
                        className="text-rose-600 dark:text-rose-400 hover:text-rose-500 dark:hover:text-rose-300 px-1"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setAliasModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                >
                  Save Alias
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Generate Agent API Key Modal */}
      {clientKeyModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() => setClientKeyModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-md p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">Generate Agent API Key</h3>
            <form onSubmit={saveClientKey} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">Agent / Client Label</label>
                <input
                  type="text"
                  value={clientKeyForm.label}
                  onChange={(e) => setClientKeyForm({ ...clientKeyForm, label: e.target.value })}
                  required
                  placeholder="e.g. Claude Code MacBook, OpenClaw Worker"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-slate-700 dark:text-slate-300 mb-1">
                  Optional RPM Limit (leave blank for unlimited)
                </label>
                <input
                  type="number"
                  value={clientKeyForm.rpm_limit}
                  onChange={(e) =>
                    setClientKeyForm({ ...clientKeyForm, rpm_limit: e.target.value })
                  }
                  min={1}
                  placeholder="e.g. 60"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-700 dark:text-slate-300">Optional Tag</label>
                  <div className="flex flex-wrap items-center gap-1 text-[11px]">
                    {TAG_PRESETS.map((tp) => (
                      <button
                        key={tp.label}
                        type="button"
                        onClick={() =>
                          setClientKeyForm({
                            ...clientKeyForm,
                            tag: tp.label,
                            tag_color: tp.color,
                          })
                        }
                        className={`px-1.5 py-0.5 rounded border transition ${
                          getTagStyle(tp.color).badge
                        }`}
                      >
                        {tp.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={clientKeyForm.tag}
                  onChange={(e) => setClientKeyForm({ ...clientKeyForm, tag: e.target.value })}
                  maxLength={40}
                  placeholder="e.g. Production, Testing, Development"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">Tag Color:</span>
                  {TAG_COLOR_OPTIONS.map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      title={opt.label}
                      onClick={() => setClientKeyForm({ ...clientKeyForm, tag_color: opt.key })}
                      className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                        clientKeyForm.tag_color === opt.key
                          ? 'border-slate-900 dark:border-white scale-110'
                          : 'border-slate-300 dark:border-slate-700 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${opt.dot}`} />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-700 dark:text-slate-300">
                    Optional Expiry Date (auto-revokes after date)
                  </label>
                  <div className="flex items-center gap-1 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setExpiryPreset(7)}
                      className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      7d
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpiryPreset(30)}
                      className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      30d
                    </button>
                    <button
                      type="button"
                      onClick={() => setExpiryPreset(90)}
                      className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    >
                      90d
                    </button>
                    <button
                      type="button"
                      onClick={() => setClientKeyForm({ ...clientKeyForm, expiry_date: '' })}
                      className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#151b27] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400"
                    >
                      Never
                    </button>
                  </div>
                </div>
                <input
                  type="datetime-local"
                  value={clientKeyForm.expiry_date}
                  onChange={(e) =>
                    setClientKeyForm({ ...clientKeyForm, expiry_date: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono dark:[color-scheme:dark]"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setClientKeyModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                >
                  Generate Key
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Client Key Tag Modal */}
      {keyTagModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() => setKeyTagModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-md p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <Tag className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              Tag Agent Key: <span className="text-cyan-700 dark:text-cyan-300">{keyTagForm.label}</span>
            </h3>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitKeyTag(false);
              }}
              className="space-y-3.5 text-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-slate-700 dark:text-slate-300">Tag Name</label>
                  <div className="flex flex-wrap items-center gap-1 text-[11px]">
                    {TAG_PRESETS.map((tp) => (
                      <button
                        key={tp.label}
                        type="button"
                        onClick={() =>
                          setKeyTagForm({
                            ...keyTagForm,
                            tag: tp.label,
                            tag_color: tp.color,
                          })
                        }
                        className={`px-1.5 py-0.5 rounded border transition ${
                          getTagStyle(tp.color).badge
                        }`}
                      >
                        {tp.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  value={keyTagForm.tag}
                  onChange={(e) => setKeyTagForm({ ...keyTagForm, tag: e.target.value })}
                  maxLength={40}
                  placeholder="Leave blank to remove tag"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 mr-1">Tag Color:</span>
                {TAG_COLOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    title={opt.label}
                    onClick={() => setKeyTagForm({ ...keyTagForm, tag_color: opt.key })}
                    className={`w-5 h-5 rounded-full border flex items-center justify-center transition ${
                      keyTagForm.tag_color === opt.key
                        ? 'border-slate-900 dark:border-white scale-110'
                        : 'border-slate-300 dark:border-slate-700 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <span className={`w-3 h-3 rounded-full ${opt.dot}`} />
                  </button>
                ))}
              </div>
              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => submitKeyTag(true)}
                  className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] hover:bg-rose-50 dark:hover:bg-rose-950 border border-slate-300 dark:border-slate-700 text-rose-600 dark:text-rose-300"
                >
                  Remove Tag
                </button>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setKeyTagModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium"
                  >
                    Save Tag
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Proactive RPM Limit Adjustment Modal */}
      {rpmAdjustModal.open && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/50 dark:bg-black/75 flex items-center justify-center p-4"
          onClick={() =>
            setRpmAdjustModal({
              open: false,
              keyId: null,
              label: '',
              currentLimit: 60,
              newLimit: '120',
            })
          }
        >
          <div
            className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-700 rounded-xl w-full max-w-sm p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Adjust Key RPM Limit
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Update per-minute request ceiling for{' '}
                <strong className="text-slate-800 dark:text-slate-200">
                  {rpmAdjustModal.label}
                </strong>{' '}
                (currently <span className="font-mono tabular-nums">{rpmAdjustModal.currentLimit}</span> RPM).
              </p>
            </div>
            <form onSubmit={submitCustomRpmLimit} className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label
                  htmlFor="adjust-rpm-input"
                  className="block font-medium text-slate-700 dark:text-slate-300"
                >
                  New RPM Limit
                </label>
                <input
                  id="adjust-rpm-input"
                  type="number"
                  min={1}
                  max={100000}
                  required
                  value={rpmAdjustModal.newLimit}
                  onChange={(e) =>
                    setRpmAdjustModal((prev) => ({ ...prev, newLimit: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono tabular-nums text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
              </div>
              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setRpmAdjustModal({
                      open: false,
                      keyId: null,
                      label: '',
                      currentLimit: 60,
                      newLimit: '120',
                    })
                  }
                  className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-[#151b27] text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white font-medium cursor-pointer"
                >
                  Save Limit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
