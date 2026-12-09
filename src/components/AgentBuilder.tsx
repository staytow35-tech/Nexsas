import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  Bot,
  Calendar,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Database,
  Eraser,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  FolderOpen,
  Globe,
  HardDrive,
  Lock,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Play,
  Plug,
  Plus,
  RefreshCw,
  Save,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  Wrench,
  X,
  Zap,
} from 'lucide-react';
import type { AppView } from './HomePage';
import {
  getWorkspaceAccessToken,
  googleSignIn,
  initWorkspaceAuth,
  workspaceLogout,
  type WorkspaceUserInfo,
} from '../lib/workspaceAuth';
import { MARKETPLACE_PLUGINS } from '../data/marketplacePlugins';
import { MARKETPLACE_CONNECTORS } from '../data/marketplaceConnectors';

const TOKEN_STORAGE_KEY = 'nexusgate_admin_token';

interface AgentToolSchema {
  type: 'function';
  function: {
    name: string;
    description?: string;
    parameters?: Record<string, unknown>;
  };
}

export interface AgentSkillItem {
  id: string;
  name: string;
  description: string;
  instructions: string;
  enabled: boolean;
}

export type ConnectorType = 'rest_api' | 'webhook' | 'mcp_http' | 'database_bridge';

export interface AgentConnectorItem {
  id: string;
  name: string;
  connector_type: ConnectorType;
  method: 'GET' | 'POST';
  endpoint_url: string;
  tool_name: string;
  description: string;
  auth_header_name: string;
  has_auth?: boolean;
  auth_header_masked?: string;
  auth_header_value?: string;
  clear_auth?: boolean;
  params_schema: Record<string, unknown>;
  enabled: boolean;
}

interface AgentToolTrace {
  tool_name: string;
  source: 'builtin' | 'connector';
  ok: boolean;
  status_code?: number;
  latency_ms: number;
  summary: string;
}

export interface AiAgentItem {
  id: number;
  slug: string;
  name: string;
  description: string;
  role: string;
  model_alias: string;
  system_prompt: string;
  temperature: number;
  max_tokens: number;
  tools: AgentToolSchema[];
  skills: AgentSkillItem[];
  connectors: AgentConnectorItem[];
  starter_prompts: string[];
  enabled: boolean;
  total_runs: number;
  total_tokens: number;
  last_run_at: string | null;
  created_at: string;
  updated_at: string;
}

interface AgentDraft {
  name: string;
  slug: string;
  description: string;
  role: string;
  model_alias: string;
  system_prompt: string;
  temperature: number;
  max_tokens: number;
  toolsJson: string;
  skills: AgentSkillItem[];
  connectors: AgentConnectorItem[];
  starter_prompts: string[];
  enabled: boolean;
}

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  tool_calls?: Array<Record<string, unknown>>;
  tool_traces?: AgentToolTrace[];
  meta?: {
    provider?: string;
    upstream_model?: string;
    protocol?: string;
    latency_ms?: number;
    total_tokens?: number;
    fallback_used?: boolean;
  };
}

interface AgentBuilderProps {
  liveOrigin: string;
  onNavigate: (view: AppView) => void;
}

type WorkspaceSection = 'plugins' | 'prompt' | 'runner';
type PluginFilterTab = 'all' | 'connectors' | 'skills' | 'tools';
type ModalKind = null | 'skill' | 'connector' | 'tool' | 'upload';

interface DirectoryEntry {
  key: string;
  kind: 'connector' | 'skill' | 'tool';
  name: string;
  vendor: string;
  description: string;
  brandId: string;
  instantAttach?: boolean;
  connectorTemplate?: Omit<AgentConnectorItem, 'id'>;
  skillTemplate?: AgentSkillItem;
  toolTemplate?: AgentToolSchema;
}

const DIRECTORY_CATALOG: DirectoryEntry[] = [
  {
    key: 'google-drive',
    kind: 'connector',
    name: 'Google Drive',
    vendor: 'By Google',
    description: 'Search, read, and upload files instantly via REST or MCP bridge',
    brandId: 'google-drive',
    connectorTemplate: {
      name: 'Google Drive',
      connector_type: 'mcp_http',
      method: 'GET',
      endpoint_url: 'https://www.googleapis.com/drive/v3/files',
      tool_name: 'google_drive_files',
      description: 'Search, read, and list files from Google Drive.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          q: { type: 'string', description: 'Drive file search query' },
          pageSize: { type: 'number', description: 'Max files to return' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'gmail',
    kind: 'connector',
    name: 'Gmail',
    vendor: 'By Google',
    description: 'Draft replies, summarize threads, & search your inbox',
    brandId: 'gmail',
    connectorTemplate: {
      name: 'Gmail',
      connector_type: 'mcp_http',
      method: 'GET',
      endpoint_url: 'https://gmail.googleapis.com/gmail/v1/users/me/messages',
      tool_name: 'gmail_inbox_search',
      description: 'Search messages, summarize threads, and prepare drafts in Gmail.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          q: { type: 'string', description: 'Gmail search query (e.g. from:team is:unread)' },
          maxResults: { type: 'number', description: 'Maximum thread count' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'google-calendar',
    kind: 'connector',
    name: 'Google Calendar',
    vendor: 'By Google',
    description: 'Manage your schedule and coordinate meetings effortlessly',
    brandId: 'google-calendar',
    connectorTemplate: {
      name: 'Google Calendar',
      connector_type: 'mcp_http',
      method: 'GET',
      endpoint_url: 'https://www.googleapis.com/calendar/v3/calendars/primary/events',
      tool_name: 'google_calendar_events',
      description: 'List upcoming events or coordinate meeting slots in Google Calendar.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          timeMin: { type: 'string', description: 'ISO start timestamp' },
          q: { type: 'string', description: 'Event keyword search' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'microsoft-365',
    kind: 'connector',
    name: 'Microsoft 365',
    vendor: 'By Microsoft',
    description: 'Connect your Outlook mail, calendar, and files to agent',
    brandId: 'microsoft-365',
    connectorTemplate: {
      name: 'Microsoft 365',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://graph.microsoft.com/v1.0/me/messages',
      tool_name: 'microsoft_graph_query',
      description: 'Query Outlook messages, calendar schedules, and OneDrive files via Microsoft Graph.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          $search: { type: 'string', description: 'Microsoft Graph search term' },
          $top: { type: 'number', description: 'Max records' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'google-sheets',
    kind: 'connector',
    name: 'Google Sheets',
    vendor: 'By Google',
    description: 'Read, analyze, and update your spreadsheets',
    brandId: 'google-sheets',
    connectorTemplate: {
      name: 'Google Sheets',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://sheets.googleapis.com/v4/spreadsheets',
      tool_name: 'google_sheets_read',
      description: 'Read cell ranges and tabular data from Google Sheets.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          spreadsheetId: { type: 'string', description: 'Target Google Sheet ID' },
          range: { type: 'string', description: 'A1 range, e.g. Sheet1!A1:D20' },
        },
        required: ['spreadsheetId'],
      },
      enabled: true,
    },
  },
  {
    key: 'canva',
    kind: 'connector',
    name: 'Canva',
    vendor: 'By Canva',
    description: 'Search, create, autofill, and export Canva designs',
    brandId: 'canva',
    connectorTemplate: {
      name: 'Canva',
      connector_type: 'mcp_http',
      method: 'GET',
      endpoint_url: 'https://api.canva.com/rest/v1/designs',
      tool_name: 'canva_designs_api',
      description: 'Search and inspect Canva design assets and templates.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Design search keyword' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'slack',
    kind: 'connector',
    name: 'Slack',
    vendor: 'By Slack',
    description: 'Send messages, create alerts, and post updates to channels',
    brandId: 'slack',
    connectorTemplate: {
      name: 'Slack',
      connector_type: 'webhook',
      method: 'POST',
      endpoint_url: 'https://slack.com/api/chat.postMessage',
      tool_name: 'slack_post_message',
      description: 'Post a structured message to a Slack channel or incoming webhook.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          channel: { type: 'string', description: 'Slack channel ID or name' },
          text: { type: 'string', description: 'Message content to send' },
        },
        required: ['text'],
      },
      enabled: true,
    },
  },
  {
    key: 'google-docs',
    kind: 'connector',
    name: 'Google Docs',
    vendor: 'By Google',
    description: 'Edit, comment on, and summarize your documents',
    brandId: 'google-docs',
    connectorTemplate: {
      name: 'Google Docs',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://docs.googleapis.com/v1/documents',
      tool_name: 'google_docs_read',
      description: 'Fetch structured content from a Google Doc for review or summary.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          documentId: { type: 'string', description: 'Google Doc ID' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'atlassian',
    kind: 'connector',
    name: 'Atlassian',
    vendor: 'By Atlassian',
    description: 'Search, read and update Jira, Confluence, Bitbucket & tickets',
    brandId: 'atlassian',
    connectorTemplate: {
      name: 'Atlassian',
      connector_type: 'mcp_http',
      method: 'POST',
      endpoint_url: 'https://api.atlassian.com/ex/jira/rest/api/3/search',
      tool_name: 'atlassian_jira_search',
      description: 'Search Jira issues and Confluence pages with JQL.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          jql: { type: 'string', description: 'Jira Query Language filter' },
          maxResults: { type: 'number', description: 'Limit results' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'figma',
    kind: 'connector',
    name: 'Figma',
    vendor: 'By Figma',
    description: 'Generate diagrams and better UI code from Figma context',
    brandId: 'figma',
    connectorTemplate: {
      name: 'Figma',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://api.figma.com/v1/files',
      tool_name: 'figma_file_inspect',
      description: 'Inspect design nodes, styles, and frames from Figma REST API.',
      auth_header_name: 'X-Figma-Token',
      params_schema: {
        type: 'object',
        properties: {
          file_key: { type: 'string', description: 'Figma file key' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'notion',
    kind: 'connector',
    name: 'Notion',
    vendor: 'By Notion',
    description: 'Search workspace pages, databases, and engineering specs',
    brandId: 'notion',
    connectorTemplate: {
      name: 'Notion',
      connector_type: 'rest_api',
      method: 'POST',
      endpoint_url: 'https://api.notion.com/v1/search',
      tool_name: 'notion_workspace_search',
      description: 'Search pages and databases in your Notion workspace.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Page or database title query' },
        },
      },
      enabled: true,
    },
  },
  {
    key: 'google-bigquery',
    kind: 'connector',
    name: 'Google Cloud BigQuery',
    vendor: 'By Google',
    description: 'Query warehouse tables and analyze metrics via SQL bridge',
    brandId: 'bigquery',
    connectorTemplate: {
      name: 'Google Cloud BigQuery',
      connector_type: 'database_bridge',
      method: 'POST',
      endpoint_url: 'https://bigquery.googleapis.com/bigquery/v2/projects/PROJECT_ID/queries',
      tool_name: 'bigquery_sql_query',
      description: 'Run read-only analytical SQL queries against BigQuery datasets.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Standard SQL SELECT statement' },
        },
        required: ['query'],
      },
      enabled: true,
    },
  },
  {
    key: 'open-meteo',
    kind: 'connector',
    name: 'Open-Meteo Weather',
    vendor: 'Public Live API',
    description: 'Fetch live global forecast & current weather without any API key',
    brandId: 'weather',
    instantAttach: true,
    connectorTemplate: {
      name: 'Open-Meteo Weather',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://api.open-meteo.com/v1/forecast',
      tool_name: 'fetch_weather_forecast',
      description: 'Fetch live current weather and temperature by latitude and longitude.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {
          latitude: { type: 'number', description: 'Latitude, e.g. 23.8103 for Dhaka' },
          longitude: { type: 'number', description: 'Longitude, e.g. 90.4125 for Dhaka' },
          current_weather: { type: 'boolean', description: 'Set true for current conditions' },
        },
        required: ['latitude', 'longitude'],
      },
      enabled: true,
    },
  },
  {
    key: 'github-repo',
    kind: 'connector',
    name: 'GitHub Public API',
    vendor: 'By GitHub',
    description: 'Retrieve live repository stats, stars, and open issues over REST',
    brandId: 'github',
    instantAttach: true,
    connectorTemplate: {
      name: 'GitHub Public Repo',
      connector_type: 'rest_api',
      method: 'GET',
      endpoint_url: 'https://api.github.com/repos/vercel/next.js',
      tool_name: 'get_github_repo_info',
      description: 'Retrieve live GitHub repository stars, forks, and open issue counts.',
      auth_header_name: 'Authorization',
      params_schema: {
        type: 'object',
        properties: {},
      },
      enabled: true,
    },
  },
  {
    key: 'skill-code-audit',
    kind: 'skill',
    name: 'Code Security Audit',
    vendor: 'Skill · NexusGate',
    description: 'Inspect API handlers & code for auth gaps and validation bugs',
    brandId: 'skill-security',
    instantAttach: true,
    skillTemplate: {
      id: 'code-security-audit',
      name: 'Code Security Audit',
      description: 'Check code and API endpoints for auth gaps, injection flaws, and unsafe handling.',
      instructions:
        'Review any submitted code or API handlers for authentication gaps, input validation issues, secret leaks, and unhandled edge cases. Order findings by severity with concise fixes.',
      enabled: true,
    },
  },
  {
    key: 'skill-bengali-bilingual',
    kind: 'skill',
    name: 'Bilingual Bengali & English',
    vendor: 'Skill · NexusGate',
    description: 'Respond fluently in natural Bengali or English automatically',
    brandId: 'skill-lang',
    instantAttach: true,
    skillTemplate: {
      id: 'bilingual-bengali-english',
      name: 'Bilingual Bengali & English',
      description: 'Reply fluently in natural Bengali or English matching the user prompt.',
      instructions:
        'Respond in natural, clear Bengali whenever the user writes in Bengali (preserving exact API keys, endpoints, and technical terms in English), and crisp English otherwise.',
      enabled: true,
    },
  },
  {
    key: 'skill-strict-json',
    kind: 'skill',
    name: 'Strict JSON Output',
    vendor: 'Skill · NexusGate',
    description: 'Return clean, schema-consistent JSON responses with zero clutter',
    brandId: 'skill-json',
    instantAttach: true,
    skillTemplate: {
      id: 'strict-json-output',
      name: 'Strict JSON Output',
      description: 'Return clean, schema-consistent JSON responses without markdown clutter.',
      instructions:
        'When structured output is requested, respond strictly with valid JSON matching the requested fields and avoid conversational filler outside the JSON object.',
      enabled: true,
    },
  },
  {
    key: 'skill-ops-diagnostics',
    kind: 'skill',
    name: 'Gateway Ops Diagnostics',
    vendor: 'Skill · NexusGate',
    description: 'Troubleshoot provider pools & errors using Cause, Impact, Action',
    brandId: 'skill-ops',
    instantAttach: true,
    skillTemplate: {
      id: 'gateway-ops-diagnostics',
      name: 'Gateway Ops Diagnostics',
      description: 'Prioritize live tool checks and actionable root-cause steps for API gateway health.',
      instructions:
        'When troubleshooting model routing, provider quotas, or endpoint errors, call gateway_health_check first when available and organize findings into Cause, Impact, and Next Action.',
      enabled: true,
    },
  },
  {
    key: 'tool-gateway-health',
    kind: 'tool',
    name: 'Gateway Health Check',
    vendor: 'Tool · Built-in Live',
    description: 'Live check of NexusGate database, providers, and active model aliases',
    brandId: 'tool-health',
    instantAttach: true,
    toolTemplate: {
      type: 'function',
      function: {
        name: 'gateway_health_check',
        description:
          'Check live NexusGate database engine status, active upstream providers, and active model aliases.',
        parameters: { type: 'object', properties: {} },
      },
    },
  },
  {
    key: 'tool-utc-time',
    kind: 'tool',
    name: 'Current UTC Time',
    vendor: 'Tool · Built-in Live',
    description: 'Exact current UTC ISO timestamp and Unix millisecond epoch',
    brandId: 'tool-time',
    instantAttach: true,
    toolTemplate: {
      type: 'function',
      function: {
        name: 'current_utc_time',
        description: 'Return the exact current UTC ISO timestamp and Unix millisecond epoch.',
        parameters: { type: 'object', properties: {} },
      },
    },
  },
  ...MARKETPLACE_PLUGINS,
  ...MARKETPLACE_CONNECTORS,
];

const BLUEPRINTS: Array<{ label: string; draft: Omit<AgentDraft, 'model_alias'> }> = [
  {
    label: 'Code Reviewer',
    draft: {
      name: 'Code Security Reviewer',
      slug: 'code-security-reviewer',
      role: 'AppSec Engineer',
      description: 'Reviews diffs and API handlers for auth gaps, input validation bugs, and edge cases.',
      system_prompt:
        'You are a pragmatic AppSec and backend engineer. Inspect submitted code or architecture notes, highlight concrete risks ordered by severity, and provide minimal drop-in fixes.',
      temperature: 0.2,
      max_tokens: 2048,
      toolsJson: '[]',
      skills: [DIRECTORY_CATALOG[14].skillTemplate!],
      connectors: [],
      starter_prompts: [
        'Audit this Express route handler for missing validation or auth checks.',
        'What are the key failure modes in an SSE streaming proxy?',
      ],
      enabled: true,
    },
  },
  {
    label: 'Bengali Concierge',
    draft: {
      name: 'Bangla Tech Concierge',
      slug: 'bangla-tech-concierge',
      role: 'Customer Engineer',
      description: 'Bilingual Bengali & English assistant with live gateway health checks.',
      system_prompt:
        'You are a friendly bilingual technical support engineer supporting NexusGate developers and platform operators.',
      temperature: 0.6,
      max_tokens: 1536,
      toolsJson: JSON.stringify([DIRECTORY_CATALOG[18].toolTemplate!], null, 2),
      skills: [DIRECTORY_CATALOG[15].skillTemplate!, DIRECTORY_CATALOG[17].skillTemplate!],
      connectors: [],
      starter_prompts: [
        'NexusGate গেটওয়ের বর্তমান হেলথ চেক করে বাংলায় রিপোর্ট দাও।',
        'How do I connect Claude Code to my custom NexusGate agent?',
      ],
      enabled: true,
    },
  },
  {
    label: 'Connected Ops Agent',
    draft: {
      name: 'Connected Weather & Ops Agent',
      slug: 'connected-ops-agent',
      role: 'Operations Agent',
      description: 'Pre-loaded with Gateway Health, UTC Time, and live Open-Meteo Weather connector.',
      system_prompt:
        'You are an operations automation agent with live tools and external REST connectors. Call the appropriate live tool before answering factual time, gateway, or weather queries.',
      temperature: 0.3,
      max_tokens: 1536,
      toolsJson: JSON.stringify(
        [DIRECTORY_CATALOG[18].toolTemplate!, DIRECTORY_CATALOG[19].toolTemplate!],
        null,
        2
      ),
      skills: [DIRECTORY_CATALOG[17].skillTemplate!],
      connectors: [
        {
          id: 'open-meteo-weather',
          ...DIRECTORY_CATALOG[12].connectorTemplate!,
        },
      ],
      starter_prompts: [
        'Check NexusGate live health and tell me the current UTC time.',
        'Fetch live current weather in Dhaka (latitude 23.8103, longitude 90.4125).',
      ],
      enabled: true,
    },
  },
];

function slugifyName(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function toToolIdentifier(input: string, fallback = 'custom_connector'): string {
  const cleaned = input
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  return cleaned || fallback;
}

function emptyDraft(defaultAlias = 'agent-smart'): AgentDraft {
  return {
    name: '',
    slug: '',
    description: '',
    role: 'Assistant',
    model_alias: defaultAlias,
    system_prompt:
      'You are a specialized AI agent running on NexusGate AI API Gateway. Provide accurate, concise, and actionable answers.',
    temperature: 0.7,
    max_tokens: 2048,
    toolsJson: '[]',
    skills: [],
    connectors: [],
    starter_prompts: [],
    enabled: true,
  };
}

function isGoogleWorkspaceUrl(url: string): boolean {
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname === 'bigquery.googleapis.com') return false;
    return (
      parsed.hostname === 'www.googleapis.com' ||
      parsed.hostname === 'gmail.googleapis.com' ||
      parsed.hostname === 'sheets.googleapis.com' ||
      parsed.hostname === 'docs.googleapis.com' ||
      parsed.hostname === 'calendar.googleapis.com' ||
      parsed.hostname === 'drive.googleapis.com' ||
      parsed.hostname === 'slides.googleapis.com' ||
      parsed.hostname === 'forms.googleapis.com'
    );
  } catch {
    return false;
  }
}

type DirectSetupKind =
  | 'google_workspace'
  | 'slack'
  | 'notion'
  | 'figma'
  | 'atlassian'
  | 'microsoft_365'
  | 'canva'
  | 'bigquery'
  | 'github'
  | 'open_meteo'
  | 'custom';

function getDirectSetupKind(url: string, idOrName = ''): DirectSetupKind {
  const lowerUrl = url.trim().toLowerCase();
  const lowerId = idOrName.trim().toLowerCase();
  if (isGoogleWorkspaceUrl(url)) return 'google_workspace';
  if (lowerUrl.includes('slack.com') || lowerId === 'slack') return 'slack';
  if (lowerUrl.includes('api.notion.com') || lowerId === 'notion') return 'notion';
  if (lowerUrl.includes('api.figma.com') || lowerId === 'figma') return 'figma';
  if (lowerUrl.includes('atlassian.com') || lowerUrl.includes('atlassian.net') || lowerId === 'atlassian') {
    return 'atlassian';
  }
  if (lowerUrl.includes('graph.microsoft.com') || lowerId === 'microsoft-365') return 'microsoft_365';
  if (lowerUrl.includes('api.canva.com') || lowerId === 'canva') return 'canva';
  if (lowerUrl.includes('bigquery.googleapis.com') || lowerId === 'google-bigquery') return 'bigquery';
  if (lowerUrl.includes('api.github.com') || lowerId === 'github-repo') return 'github';
  if (lowerUrl.includes('api.open-meteo.com') || lowerId === 'open-meteo') return 'open_meteo';
  return 'custom';
}

function extractFigmaFileKey(input: string): string {
  const trimmed = input.trim();
  const match = trimmed.match(/figma\.com\/(?:file|design|board)\/([a-zA-Z0-9]+)/);
  return match ? match[1] : trimmed;
}

function defaultSampleArgsForUrl(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes('/drive/v3/files')) return JSON.stringify({ pageSize: 10 }, null, 2);
  if (lower.includes('/gmail/v1/users/me/messages')) return JSON.stringify({ maxResults: 5 }, null, 2);
  if (lower.includes('/calendar/v3/calendars/primary/events')) return JSON.stringify({ maxResults: 5 }, null, 2);
  if (lower.includes('api.notion.com/v1/search')) return JSON.stringify({ query: '' }, null, 2);
  if (lower.includes('atlassian')) return JSON.stringify({ jql: 'ORDER BY created DESC', maxResults: 5 }, null, 2);
  if (lower.includes('bigquery.googleapis.com')) return JSON.stringify({ query: 'SELECT 1 AS ok' }, null, 2);
  if (lower.includes('api.open-meteo.com')) {
    return JSON.stringify({ latitude: 23.8103, longitude: 90.4125, current_weather: true }, null, 2);
  }
  return '{}';
}

function normalizeConnectorMethod(url: string, method: 'GET' | 'POST'): 'GET' | 'POST' {
  try {
    const parsed = new URL(url.trim());
    if (
      isGoogleWorkspaceUrl(url) &&
      method === 'POST' &&
      (parsed.pathname === '/drive/v3/files' ||
        parsed.pathname === '/gmail/v1/users/me/messages' ||
        parsed.pathname === '/calendar/v3/calendars/primary/events' ||
        parsed.pathname.startsWith('/v4/spreadsheets') ||
        parsed.pathname.startsWith('/v1/documents'))
    ) {
      return 'GET';
    }
  } catch {
    /* ignore */
  }
  return method;
}

interface ParsedPluginImport {
  skills: AgentSkillItem[];
  connectors: AgentConnectorItem[];
  tools: AgentToolSchema[];
  warnings: string[];
  error: string | null;
}

function parseUploadedPluginText(rawText: string, filename = ''): ParsedPluginImport {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { skills: [], connectors: [], tools: [], warnings: [], error: null };
  }

  const skills: AgentSkillItem[] = [];
  const connectors: AgentConnectorItem[] = [];
  const tools: AgentToolSchema[] = [];
  const warnings: string[] = [];

  const addSkillObj = (raw: Record<string, unknown>, idx: number) => {
    const name = String(raw.name || raw.title || `Uploaded Skill ${idx + 1}`).trim();
    const instructions = String(raw.instructions || raw.prompt || raw.system_prompt || raw.content || '').trim();
    const description = String(raw.description || 'Imported skill directive').trim();
    if (!name || !instructions) return;
    skills.push({
      id: String(raw.id || slugifyName(name) || `skill-${Date.now()}-${idx}`),
      name: name.slice(0, 80),
      description: description.slice(0, 200),
      instructions: instructions.slice(0, 6000),
      enabled: raw.enabled === undefined ? true : Boolean(raw.enabled),
    });
  };

  const addConnectorObj = (raw: Record<string, unknown>, idx: number) => {
    const endpointUrl = String(raw.endpoint_url || raw.url || '').trim();
    if (!/^https?:\/\//i.test(endpointUrl)) return;
    const name = String(raw.name || raw.title || `Imported Connector ${idx + 1}`).trim();
    const methodRaw = String(raw.method || 'GET').toUpperCase() === 'POST' ? 'POST' : 'GET';
    const id = String(raw.id || slugifyName(name) || `conn-${Date.now()}-${idx}`);
    const toolName = toToolIdentifier(String(raw.tool_name || name || id), `connector_${idx + 1}`);
    const paramsSchema =
      raw.params_schema && typeof raw.params_schema === 'object' && !Array.isArray(raw.params_schema)
        ? (raw.params_schema as Record<string, unknown>)
        : { type: 'object', properties: {} };

    let authHeaderName = String(raw.auth_header_name || 'Authorization').trim() || 'Authorization';
    let authHeaderValue = typeof raw.auth_header_value === 'string' ? raw.auth_header_value.trim() : '';
    if (!authHeaderValue && raw.headers && typeof raw.headers === 'object' && !Array.isArray(raw.headers)) {
      const hdrs = raw.headers as Record<string, unknown>;
      for (const [k, v] of Object.entries(hdrs)) {
        if (typeof v === 'string' && v.trim() && /auth|key|token/i.test(k)) {
          authHeaderName = k;
          authHeaderValue = v.trim();
          break;
        }
      }
    }

    connectors.push({
      id,
      name: name.slice(0, 80),
      connector_type:
        raw.connector_type === 'webhook' ||
        raw.connector_type === 'mcp_http' ||
        raw.connector_type === 'database_bridge'
          ? raw.connector_type
          : 'rest_api',
      method: normalizeConnectorMethod(endpointUrl, methodRaw),
      endpoint_url: endpointUrl,
      tool_name: toolName,
      description: String(raw.description || `Call ${name} endpoint`).slice(0, 240),
      auth_header_name: authHeaderName,
      auth_header_value: authHeaderValue || undefined,
      has_auth: Boolean(authHeaderValue),
      auth_header_masked: authHeaderValue ? 'Provided' : '',
      params_schema: paramsSchema,
      enabled: raw.enabled === undefined ? true : Boolean(raw.enabled),
    });
  };

  const addToolObj = (raw: Record<string, unknown>) => {
    const fnObj =
      raw.type === 'function' && raw.function && typeof raw.function === 'object'
        ? (raw.function as Record<string, unknown>)
        : raw;
    const fnName = toToolIdentifier(String(fnObj.name || ''), '');
    if (!fnName) return;
    const params =
      fnObj.parameters && typeof fnObj.parameters === 'object' && !Array.isArray(fnObj.parameters)
        ? (fnObj.parameters as Record<string, unknown>)
        : { type: 'object', properties: {} };
    tools.push({
      type: 'function',
      function: {
        name: fnName,
        description: String(fnObj.description || `Execute ${fnName}`),
        parameters: params,
      },
    });
  };

  const isMarkdownFile = /\.(md|markdown|txt)$/i.test(filename);
  const looksLikeJson = !isMarkdownFile && (trimmed.startsWith('{') || trimmed.startsWith('['));

  if (looksLikeJson || (trimmed.startsWith('{') || trimmed.startsWith('['))) {
    try {
      const parsed: unknown = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        parsed.forEach((entry, idx) => {
          if (!entry || typeof entry !== 'object') return;
          const obj = entry as Record<string, unknown>;
          if (obj.endpoint_url || obj.url) addConnectorObj(obj, idx);
          else if (obj.type === 'function' && obj.function) addToolObj(obj);
          else if (obj.instructions || obj.prompt || obj.system_prompt) addSkillObj(obj, idx);
          else if (obj.parameters && obj.name) addToolObj(obj);
        });
      } else if (parsed && typeof parsed === 'object') {
        const obj = parsed as Record<string, unknown>;

        // 1. NexusGate bundle / agent export format
        if (Array.isArray(obj.skills)) {
          obj.skills.forEach((s, i) => {
            if (s && typeof s === 'object') addSkillObj(s as Record<string, unknown>, i);
          });
        }
        if (Array.isArray(obj.connectors)) {
          obj.connectors.forEach((c, i) => {
            if (c && typeof c === 'object') addConnectorObj(c as Record<string, unknown>, i);
          });
        }
        if (Array.isArray(obj.tools)) {
          obj.tools.forEach((t) => {
            if (t && typeof t === 'object') addToolObj(t as Record<string, unknown>);
          });
        }

        // 2. Claude Desktop / Cursor MCP config: { mcpServers: { name: { url, headers } } }
        if (obj.mcpServers && typeof obj.mcpServers === 'object' && !Array.isArray(obj.mcpServers)) {
          let mcpIdx = 0;
          for (const [serverKey, serverCfg] of Object.entries(obj.mcpServers as Record<string, unknown>)) {
            if (!serverCfg || typeof serverCfg !== 'object') continue;
            const cfg = serverCfg as Record<string, unknown>;
            const serverUrl = String(cfg.url || cfg.serverUrl || cfg.endpoint || '').trim();
            if (/^https?:\/\//i.test(serverUrl)) {
              addConnectorObj(
                {
                  id: slugifyName(serverKey) || `mcp-${mcpIdx}`,
                  name: serverKey,
                  connector_type: 'mcp_http',
                  method: 'POST',
                  endpoint_url: serverUrl,
                  tool_name: toToolIdentifier(`mcp_${serverKey}`),
                  description: `MCP HTTP server (${serverKey})`,
                  headers: cfg.headers,
                },
                mcpIdx++
              );
            } else if (cfg.command) {
              warnings.push(
                `Skipped local stdio MCP "${serverKey}" (${String(cfg.command)}): Gateway connectors require an HTTPS/HTTP URL.`
              );
            }
          }
        }

        // 3. OpenAPI 3.x / Swagger 2.0 specification
        if ((obj.openapi || obj.swagger) && obj.paths && typeof obj.paths === 'object') {
          const servers = Array.isArray(obj.servers) ? (obj.servers as Array<Record<string, unknown>>) : [];
          let baseUrl = String(servers[0]?.url || '').replace(/\/+$/, '');
          if (!baseUrl && typeof obj.host === 'string') {
            const scheme = Array.isArray(obj.schemes) && obj.schemes[0] ? String(obj.schemes[0]) : 'https';
            baseUrl = `${scheme}://${obj.host}${typeof obj.basePath === 'string' ? obj.basePath : ''}`.replace(/\/+$/, '');
          }
          if (!/^https?:\/\//i.test(baseUrl)) {
            warnings.push('OpenAPI spec has no absolute https:// server URL in "servers[0].url".');
          } else {
            let opIdx = 0;
            for (const [pathKey, pathItem] of Object.entries(obj.paths as Record<string, unknown>)) {
              if (!pathItem || typeof pathItem !== 'object') continue;
              for (const methodKey of ['get', 'post'] as const) {
                const op = (pathItem as Record<string, unknown>)[methodKey];
                if (!op || typeof op !== 'object') continue;
                const opObj = op as Record<string, unknown>;
                const props: Record<string, unknown> = {};
                if (Array.isArray(opObj.parameters)) {
                  for (const param of opObj.parameters as Array<Record<string, unknown>>) {
                    if (param?.name) {
                      props[String(param.name)] = {
                        type: 'string',
                        description: String(param.description || ''),
                      };
                    }
                  }
                }
                const title = String(opObj.operationId || opObj.summary || `${methodKey.toUpperCase()} ${pathKey}`);
                addConnectorObj(
                  {
                    id: slugifyName(`${methodKey}-${pathKey}`) || `openapi-${opIdx}`,
                    name: title.slice(0, 60),
                    connector_type: 'rest_api',
                    method: methodKey.toUpperCase(),
                    endpoint_url: `${baseUrl}${pathKey.startsWith('/') ? pathKey : `/${pathKey}`}`,
                    tool_name: toToolIdentifier(String(opObj.operationId || `${methodKey}_${pathKey}`)),
                    description: String(opObj.summary || opObj.description || `OpenAPI ${methodKey.toUpperCase()} ${pathKey}`),
                    params_schema: { type: 'object', properties: props },
                  },
                  opIdx++
                );
                if (opIdx >= 12) break;
              }
              if (opIdx >= 12) break;
            }
          }
        }

        // 4. Single plugin object (skill / connector / tool)
        if (skills.length === 0 && connectors.length === 0 && tools.length === 0 && warnings.length === 0) {
          if (obj.endpoint_url || obj.url) addConnectorObj(obj, 0);
          else if (obj.type === 'function' && obj.function) addToolObj(obj);
          else if (obj.instructions || obj.prompt || obj.system_prompt) addSkillObj(obj, 0);
          else if (obj.parameters && obj.name) addToolObj(obj);
        }
      }

      if (skills.length === 0 && connectors.length === 0 && tools.length === 0 && warnings.length === 0) {
        return {
          skills,
          connectors,
          tools,
          warnings,
          error: 'No recognized NexusGate plugins, MCP URLs, OpenAPI operations, or OpenAI tools found in JSON.',
        };
      }
      return { skills, connectors, tools, warnings, error: null };
    } catch (err) {
      if (!isMarkdownFile) {
        return {
          skills: [],
          connectors: [],
          tools: [],
          warnings: [],
          error: `Invalid JSON: ${(err as Error).message}`,
        };
      }
    }
  }

  // 5. Fallback / Markdown Skill file (.md / SKILL.md / .txt)
  let body = trimmed;
  let mdName = filename.replace(/\.(md|markdown|txt)$/i, '').replace(/[_-]+/g, ' ').trim();
  let mdDesc = 'Imported Markdown skill instructions';

  const fmMatch = trimmed.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (fmMatch) {
    const fm = fmMatch[1];
    body = fmMatch[2].trim();
    const nameLine = fm.match(/^name:\s*(.+)$/im);
    const descLine = fm.match(/^description:\s*(.+)$/im);
    if (nameLine) mdName = nameLine[1].replace(/^['"]|['"]$/g, '').trim();
    if (descLine) mdDesc = descLine[1].replace(/^['"]|['"]$/g, '').trim();
  } else {
    const headingMatch = body.match(/^#\s+(.+)$/m);
    if (headingMatch) {
      mdName = headingMatch[1].trim();
    }
  }

  if (!mdName || /^skill$/i.test(mdName)) {
    mdName = 'Imported Markdown Skill';
  }
  if (!body) {
    return {
      skills: [],
      connectors: [],
      tools: [],
      warnings: [],
      error: 'Uploaded Markdown file has no instructions.',
    };
  }

  skills.push({
    id: slugifyName(mdName) || `skill-${Date.now()}`,
    name: mdName.slice(0, 80),
    description: mdDesc.slice(0, 200),
    instructions: body.slice(0, 6000),
    enabled: true,
  });
  return { skills, connectors, tools, warnings, error: null };
}

function agentToDraft(agent: AiAgentItem): AgentDraft {
  const connectors = Array.isArray(agent.connectors)
    ? agent.connectors.map((c) => ({
        ...c,
        method: normalizeConnectorMethod(c.endpoint_url, c.method),
      }))
    : [];
  return {
    name: agent.name,
    slug: agent.slug,
    description: agent.description || '',
    role: agent.role || 'Assistant',
    model_alias: agent.model_alias || 'agent-smart',
    system_prompt: agent.system_prompt || '',
    temperature: Number(agent.temperature ?? 0.7),
    max_tokens: Number(agent.max_tokens ?? 2048),
    toolsJson: JSON.stringify(agent.tools || [], null, 2),
    skills: Array.isArray(agent.skills) ? agent.skills : [],
    connectors,
    starter_prompts: Array.isArray(agent.starter_prompts) ? agent.starter_prompts : [],
    enabled: Boolean(agent.enabled),
  };
}

function emptyConnectorForm() {
  return {
    id: '',
    name: '',
    connector_type: 'rest_api' as ConnectorType,
    method: 'POST' as 'GET' | 'POST',
    endpoint_url: '',
    tool_name: '',
    description: '',
    auth_header_name: 'Authorization',
    auth_header_value: '',
    has_auth: false,
    auth_header_masked: '',
    clear_auth: false,
    paramsSchemaJson: JSON.stringify(
      {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Primary query or payload input' },
        },
      },
      null,
      2
    ),
    sampleArgsJson: '{}',
    enabled: true,
  };
}

function inferBrandFromName(name: string, kind: 'connector' | 'skill' | 'tool'): string {
  const n = name.toLowerCase();
  if (n.includes('drive')) return 'google-drive';
  if (n.includes('gmail')) return 'gmail';
  if (n.includes('calendar')) return 'google-calendar';
  if (n.includes('microsoft') || n.includes('outlook')) return 'microsoft-365';
  if (n.includes('sheet')) return 'google-sheets';
  if (n.includes('canva')) return 'canva';
  if (n.includes('slack')) return 'slack';
  if (n.includes('doc')) return 'google-docs';
  if (n.includes('atlassian') || n.includes('jira')) return 'atlassian';
  if (n.includes('figma')) return 'figma';
  if (n.includes('notion')) return 'notion';
  if (n.includes('bigquery')) return 'bigquery';
  if (n.includes('weather') || n.includes('meteo')) return 'weather';
  if (n.includes('github')) return 'github';
  if (n.includes('health')) return 'tool-health';
  if (n.includes('time') || n.includes('utc')) return 'tool-time';
  if (kind === 'skill') return 'skill-default';
  if (kind === 'tool') return 'tool-default';
  return 'connector-default';
}

function PluginBrandIcon({ brandId, name }: { brandId: string; name?: string }) {
  const mono = (name || '')
    .trim()
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('')
    .slice(0, 2);

  switch (brandId) {
    case 'google-drive':
      return (
        <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 flex items-center justify-center shrink-0">
          <HardDrive className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        </div>
      );
    case 'gmail':
      return (
        <div className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/60 flex items-center justify-center shrink-0">
          <Mail className="w-4 h-4 text-rose-600 dark:text-rose-400" />
        </div>
      );
    case 'google-calendar':
      return (
        <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 flex items-center justify-center shrink-0">
          <Calendar className="w-4 h-4 text-blue-600 dark:text-blue-400" />
        </div>
      );
    case 'microsoft-365':
      return (
        <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-center shrink-0">
          <span className="grid grid-cols-2 gap-0.5 w-3.5 h-3.5">
            <span className="bg-rose-500 rounded-[1px]" />
            <span className="bg-emerald-500 rounded-[1px]" />
            <span className="bg-sky-500 rounded-[1px]" />
            <span className="bg-amber-400 rounded-[1px]" />
          </span>
        </div>
      );
    case 'google-sheets':
      return (
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
          <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>
      );
    case 'canva':
      return (
        <div className="w-9 h-9 rounded-lg bg-cyan-600 text-white flex items-center justify-center shrink-0 font-display text-sm font-bold">
          C
        </div>
      );
    case 'slack':
      return (
        <div className="w-9 h-9 rounded-lg bg-fuchsia-50 dark:bg-fuchsia-950/30 border border-fuchsia-200/80 dark:border-fuchsia-800/60 flex items-center justify-center shrink-0 font-mono text-sm font-bold text-fuchsia-700 dark:text-fuchsia-300">
          #
        </div>
      );
    case 'google-docs':
      return (
        <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 flex items-center justify-center shrink-0">
          <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
        </div>
      );
    case 'atlassian':
      return (
        <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 font-display text-xs font-bold">
          A
        </div>
      );
    case 'figma':
      return (
        <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200/80 dark:border-violet-800/60 flex items-center justify-center shrink-0 font-display text-sm font-bold text-violet-700 dark:text-violet-300">
          F
        </div>
      );
    case 'notion':
      return (
        <div className="w-9 h-9 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center shrink-0 font-serif text-sm font-bold">
          N
        </div>
      );
    case 'vercel':
      return (
        <div className="w-9 h-9 rounded-lg bg-slate-950 dark:bg-white text-white dark:text-slate-950 flex items-center justify-center shrink-0 text-xs font-bold">
          ▲
        </div>
      );
    case 'stripe':
      return (
        <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 font-display text-sm font-bold">
          S
        </div>
      );
    case 'supabase':
      return (
        <div className="w-9 h-9 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 font-display text-xs font-bold">
          SB
        </div>
      );
    case 'cloudflare':
      return (
        <div className="w-9 h-9 rounded-lg bg-orange-500 text-white flex items-center justify-center shrink-0 font-display text-xs font-bold">
          CF
        </div>
      );
    case 'sentry':
      return (
        <div className="w-9 h-9 rounded-lg bg-purple-700 text-white flex items-center justify-center shrink-0 font-display text-xs font-bold">
          SN
        </div>
      );
    case 'posthog':
      return (
        <div className="w-9 h-9 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0 font-display text-xs font-bold">
          PH
        </div>
      );
    case 'airtable':
    case 'mongodb':
    case 'neon':
    case 'databricks':
    case 'bigquery':
      return (
        <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/60 flex items-center justify-center shrink-0">
          <Database className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
        </div>
      );
    case 'discord':
    case 'telegram':
    case 'instagram':
    case 'twilio':
      return (
        <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 flex items-center justify-center shrink-0">
          <MessageSquare className="w-4 h-4 text-sky-600 dark:text-sky-400" />
        </div>
      );
    case 'weather':
    case 'tavily':
    case 'firecrawl':
      return (
        <div className="w-9 h-9 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-800/60 flex items-center justify-center shrink-0">
          <Globe className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
        </div>
      );
    case 'github':
    case 'railway':
    case 'render':
    case 'expo':
    case 'aws':
    case 'shopify':
    case 'nvidia':
    case 'grafana':
    case 'unity':
      return (
        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
          <Code2 className="w-4 h-4 text-slate-800 dark:text-slate-200" />
        </div>
      );
    case 'adobe':
    case 'runway':
    case 'lovable':
    case 'wix':
    case 'skill-design':
      return (
        <div className="w-9 h-9 rounded-lg bg-violet-50 dark:bg-violet-950/30 border border-violet-200/80 dark:border-violet-800/60 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-400" />
        </div>
      );
    case 'dropbox':
    case 'obsidian':
    case 'skill-writing':
      return (
        <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-800/60 flex items-center justify-center shrink-0">
          <FileText className="w-4 h-4 text-sky-600 dark:text-sky-400" />
        </div>
      );
    case 'zapier':
    case 'huggingface':
    case 'hubspot':
    case 'resend':
    case 'monday':
    case 'skill-marketing':
      return (
        <div className="w-9 h-9 rounded-lg bg-orange-50 dark:bg-orange-950/30 border border-orange-200/80 dark:border-orange-800/60 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-orange-600 dark:text-orange-400" />
        </div>
      );
    case 'skill-finance':
      return (
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
          <FileSpreadsheet className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>
      );
    case 'skill-legal':
    case 'skill-security':
      return (
        <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
        </div>
      );
    case 'skill-video':
      return (
        <div className="w-9 h-9 rounded-lg bg-rose-50 dark:bg-rose-950/30 border border-rose-200/80 dark:border-rose-800/60 flex items-center justify-center shrink-0">
          <Play className="w-4 h-4 text-rose-600 dark:text-rose-400" />
        </div>
      );
    case 'skill-lang':
    case 'skill-json':
    case 'skill-ops':
    case 'skill-default':
      return mono ? (
        <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 flex items-center justify-center shrink-0 font-display text-xs font-bold text-amber-700 dark:text-amber-300">
          {mono}
        </div>
      ) : (
        <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 flex items-center justify-center shrink-0">
          <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400" />
        </div>
      );
    case 'tool-health':
    case 'tool-time':
    case 'tool-default':
      return (
        <div className="w-9 h-9 rounded-lg bg-cyan-50 dark:bg-cyan-950/30 border border-cyan-200/80 dark:border-cyan-800/60 flex items-center justify-center shrink-0">
          <Wrench className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
        </div>
      );
    default:
      return (
        <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
          <Plug className="w-4 h-4 text-slate-700 dark:text-slate-300" />
        </div>
      );
  }
}

function GoogleSignInButton({
  onClick,
  loading,
  label = 'Sign in with Google',
}: {
  onClick: () => void;
  loading?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-md bg-white hover:bg-slate-50 dark:bg-[#131314] dark:hover:bg-[#1f2023] text-[#1f1f1f] dark:text-[#e3e3e3] border border-[#747775] dark:border-[#8e918f] text-xs font-medium transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
    >
      <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
        />
      </svg>
      <span>{loading ? 'Signing in...' : label}</span>
    </button>
  );
}

export default function AgentBuilder({ liveOrigin, onNavigate }: AgentBuilderProps) {
  const [adminToken, setAdminToken] = useState<string>(() => {
    try {
      return sessionStorage.getItem(TOKEN_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });
  const [authChecked, setAuthChecked] = useState(false);
  const [authConfigured, setAuthConfigured] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [agents, setAgents] = useState<AiAgentItem[]>([]);
  const [aliases, setAliases] = useState<string[]>(['agent-smart']);
  const [loading, setLoading] = useState(false);
  const [agentSearch, setAgentSearch] = useState('');
  const [showAllAgents, setShowAllAgents] = useState(false);

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [draft, setDraft] = useState<AgentDraft>(() => emptyDraft('agent-smart'));
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('plugins');

  // Plugins directory UI state (matching screenshot)
  const [pluginSearch, setPluginSearch] = useState('');
  const [pluginFilter, setPluginFilter] = useState<PluginFilterTab>('all');
  const [showInstalledOnly, setShowInstalledOnly] = useState(false);
  const [showAllInstalled, setShowAllInstalled] = useState(false);
  const [showAllMostUsed, setShowAllMostUsed] = useState(false);
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [openRowMenuKey, setOpenRowMenuKey] = useState<string | null>(null);
  const [uploadFileName, setUploadFileName] = useState('');
  const [uploadRawText, setUploadRawText] = useState('');
  const [uploadDragOver, setUploadDragOver] = useState(false);

  // Save / Status state
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Add / Configure Modals
  const [activeModal, setActiveModal] = useState<ModalKind>(null);
  const [modalFeedback, setModalFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  // Skill Modal fields
  const [customSkillName, setCustomSkillName] = useState('');
  const [customSkillDesc, setCustomSkillDesc] = useState('');
  const [customSkillInstructions, setCustomSkillInstructions] = useState('');

  // Connector Modal fields
  const [connectorForm, setConnectorForm] = useState(() => emptyConnectorForm());
  const [editingConnectorId, setEditingConnectorId] = useState<string | null>(null);
  const [testingConnector, setTestingConnector] = useState(false);
  const [showAdvancedConnector, setShowAdvancedConnector] = useState(true);
  const [directResourceId, setDirectResourceId] = useState('');
  const [directAtlassianSite, setDirectAtlassianSite] = useState('');
  const [directAtlassianEmail, setDirectAtlassianEmail] = useState('');
  const [directAtlassianApiKey, setDirectAtlassianApiKey] = useState('');
  const [directBigQueryProject, setDirectBigQueryProject] = useState('');
  const [directGithubRepo, setDirectGithubRepo] = useState('vercel/next.js');
  const [connectorTestResult, setConnectorTestResult] = useState<{
    ok: boolean;
    status_code: number | null;
    latency_ms: number;
    summary: string;
    output: string;
  } | null>(null);

  // Tool Modal fields
  const [quickToolName, setQuickToolName] = useState('');
  const [quickToolDesc, setQuickToolDesc] = useState('');
  const [quickToolParams, setQuickToolParams] = useState(
    JSON.stringify(
      {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Input parameter for tool call' },
        },
        required: ['query'],
      },
      null,
      2
    )
  );

  // Starter Prompts + Test Runner + API state
  const [newStarterPrompt, setNewStarterPrompt] = useState('');
  const [runnerTab, setRunnerTab] = useState<'chat' | 'api'>('chat');
  const [chatHistory, setChatHistory] = useState<ChatTurn[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [runningChat, setRunningChat] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  // 1P Google Workspace Auth state (access token kept in memory only)
  const [googleUser, setGoogleUser] = useState<WorkspaceUserInfo | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(() => getWorkspaceAccessToken());
  const [googleAuthLoading, setGoogleAuthLoading] = useState(false);

  useEffect(() => {
    const unsubscribe = initWorkspaceAuth(
      (user, token) => {
        setGoogleUser(user);
        setGoogleToken(token);
      },
      (user) => {
        setGoogleUser(user);
        setGoogleToken(null);
      }
    );
    return unsubscribe;
  }, []);

  const handleGoogleSignIn = async (): Promise<string | null> => {
    setGoogleAuthLoading(true);
    try {
      const { user, accessToken } = await googleSignIn();
      setGoogleUser(user);
      setGoogleToken(accessToken);
      setModalFeedback((prev) => (prev?.type === 'err' ? null : prev));
      setStatusMessage({
        type: 'ok',
        text: `Connected Google Workspace as ${user.email || user.displayName || 'Google user'}.`,
      });
      return accessToken;
    } catch (err) {
      const msg = (err as Error).message || 'Google sign-in failed or was cancelled.';
      setModalFeedback({ type: 'err', text: msg });
      setStatusMessage({ type: 'err', text: msg });
      return null;
    } finally {
      setGoogleAuthLoading(false);
    }
  };

  const handleGoogleSignOut = async () => {
    setGoogleAuthLoading(true);
    try {
      await workspaceLogout();
      setGoogleUser(null);
      setGoogleToken(null);
      setStatusMessage({ type: 'ok', text: 'Signed out from Google Workspace.' });
    } catch (err) {
      setStatusMessage({ type: 'err', text: (err as Error).message });
    } finally {
      setGoogleAuthLoading(false);
    }
  };

  const saveToken = (token: string) => {
    setAdminToken(token);
    try {
      if (token) sessionStorage.setItem(TOKEN_STORAGE_KEY, token);
      else sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } catch {
      /* ignore */
    }
  };

  const apiFetch = useCallback(
    async <T,>(path: string, init: RequestInit = {}): Promise<T> => {
      const headers = new Headers(init.headers);
      if (!headers.has('Content-Type') && init.body) {
        headers.set('Content-Type', 'application/json');
      }
      if (adminToken) {
        headers.set('Authorization', `Bearer ${adminToken}`);
      }
      const res = await fetch(path, { ...init, headers });
      if (res.status === 401 && !path.startsWith('/admin/api/auth/')) {
        saveToken('');
        setAuthenticated(false);
      }
      const text = await res.text();
      let json: Record<string, unknown> = {};
      if (text) {
        try {
          json = JSON.parse(text) as Record<string, unknown>;
        } catch {
          json = { detail: text };
        }
      }
      if (!res.ok) {
        throw new Error(String(json.detail || `Request failed (${res.status})`));
      }
      return json as T;
    },
    [adminToken]
  );

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    try {
      const [agentList, aliasResp] = await Promise.all([
        apiFetch<AiAgentItem[]>('/admin/api/agents'),
        fetch('/v1/models').then((r) => (r.ok ? r.json() : { data: [] })),
      ]);
      const modelIds = Array.isArray(aliasResp?.data)
        ? (aliasResp.data as Array<{ id: string }>).map((m) => m.id).filter(Boolean)
        : [];
      const uniqueAliases = Array.from(new Set(['agent-smart', ...modelIds]));
      setAliases(uniqueAliases);
      setAgents(agentList);

      if (agentList.length > 0) {
        setSelectedId((prev) => {
          const match = prev ? agentList.find((a) => a.id === prev) : undefined;
          const chosen = match || agentList[0];
          setDraft(agentToDraft(chosen));
          setSlugTouched(true);
          return chosen.id;
        });
      }
    } catch (err) {
      setStatusMessage({ type: 'err', text: (err as Error).message });
    } finally {
      setLoading(false);
    }
  }, [apiFetch]);

  const checkAuth = useCallback(async () => {
    try {
      const status = await apiFetch<{ configured: boolean; authenticated: boolean }>(
        '/admin/api/auth/status'
      );
      setAuthConfigured(status.configured);
      setAuthenticated(status.authenticated);
      setAuthChecked(true);
      if (status.authenticated) {
        await loadInitialData();
      }
    } catch {
      setAuthChecked(true);
    }
  }, [apiFetch, loadInitialData]);

  useEffect(() => {
    void checkAuth();
  }, [checkAuth]);

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const endpoint = authConfigured ? '/admin/api/auth/login' : '/admin/api/auth/setup';
      const data = await apiFetch<{ token: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify({ password: loginPassword }),
      });
      saveToken(data.token);
      setLoginPassword('');
      setAuthenticated(true);
      setAuthConfigured(true);
      await loadInitialData();
    } catch (err) {
      setAuthError((err as Error).message);
    } finally {
      setAuthLoading(false);
    }
  };

  const selectedAgent = useMemo(
    () => agents.find((a) => a.id === selectedId) || null,
    [agents, selectedId]
  );

  const filteredSidebarAgents = useMemo(() => {
    const q = agentSearch.trim().toLowerCase();
    const list = q
      ? agents.filter(
          (a) =>
            a.name.toLowerCase().includes(q) ||
            a.slug.toLowerCase().includes(q) ||
            a.model_alias.toLowerCase().includes(q)
        )
      : agents;
    return showAllAgents ? list : list.slice(0, 6);
  }, [agents, agentSearch, showAllAgents]);

  const parsedToolsCheck = useMemo(() => {
    const trimmed = draft.toolsJson.trim();
    if (!trimmed) return { ok: true, items: [] as AgentToolSchema[], count: 0, error: '' };
    try {
      const parsed = JSON.parse(trimmed);
      if (!Array.isArray(parsed)) {
        return {
          ok: false,
          items: [] as AgentToolSchema[],
          count: 0,
          error: 'Tools must be a JSON array [...]',
        };
      }
      return {
        ok: true,
        items: parsed as AgentToolSchema[],
        count: parsed.length,
        error: '',
      };
    } catch (err) {
      return {
        ok: false,
        items: [] as AgentToolSchema[],
        count: 0,
        error: (err as Error).message,
      };
    }
  }, [draft.toolsJson]);

  const serializeConnectorsForApi = (items: AgentConnectorItem[]) =>
    items.map((c) => {
      const payload: Record<string, unknown> = {
        id: c.id,
        name: c.name,
        connector_type: c.connector_type,
        method: c.method,
        endpoint_url: c.endpoint_url,
        tool_name: c.tool_name,
        description: c.description,
        auth_header_name: c.auth_header_name || 'Authorization',
        params_schema: c.params_schema || { type: 'object', properties: {} },
        enabled: c.enabled,
      };
      if (c.clear_auth) {
        payload.clear_auth = true;
      } else if (c.auth_header_value && c.auth_header_value.trim()) {
        payload.auth_header_value = c.auth_header_value.trim();
      }
      return payload;
    });

  // Helper: persist plugins immediately when editing an existing saved agent
  const persistPluginPatch = async (patch: {
    skills?: AgentSkillItem[];
    connectors?: AgentConnectorItem[];
    tools?: AgentToolSchema[];
  }): Promise<AiAgentItem | null> => {
    if (selectedId === null) return null;
    const body: Record<string, unknown> = {};
    if (patch.skills !== undefined) body.skills = patch.skills;
    if (patch.connectors !== undefined) body.connectors = serializeConnectorsForApi(patch.connectors);
    if (patch.tools !== undefined) body.tools = patch.tools;

    const updated = await apiFetch<AiAgentItem>(`/admin/api/agents/${selectedId}`, {
      method: 'PATCH',
      body: JSON.stringify(body),
    });
    setAgents((prev) => prev.map((a) => (a.id === updated.id ? updated : a)));
    return updated;
  };

  const selectAgent = (agent: AiAgentItem) => {
    setSelectedId(agent.id);
    setDraft(agentToDraft(agent));
    setSlugTouched(true);
    setChatHistory([]);
    setStatusMessage(null);
    setOpenRowMenuKey(null);
    setAddMenuOpen(false);
  };

  const startNewAgent = () => {
    setSelectedId(null);
    setSlugTouched(false);
    setDraft(emptyDraft(aliases[0] || 'agent-smart'));
    setActiveSection('prompt');
    setChatHistory([]);
    setStatusMessage({
      type: 'ok',
      text: 'Configure your new agent identity below, then attach Plugins or click Create Agent.',
    });
  };

  const applyBlueprint = (bp: (typeof BLUEPRINTS)[number]) => {
    setSelectedId(null);
    setSlugTouched(false);
    setDraft({
      ...bp.draft,
      model_alias: aliases[0] || 'agent-smart',
    });
    setChatHistory([]);
    setStatusMessage({
      type: 'ok',
      text: `Loaded "${bp.label}" blueprint. Click Create Agent to save it.`,
    });
  };

  const saveAgentInternal = async (): Promise<AiAgentItem | null> => {
    if (!parsedToolsCheck.ok) {
      setStatusMessage({ type: 'err', text: `Invalid Tools JSON: ${parsedToolsCheck.error}` });
      return null;
    }
    if (!draft.name.trim()) {
      setActiveSection('prompt');
      setStatusMessage({ type: 'err', text: 'Enter an Agent Name before saving.' });
      return null;
    }
    setSaving(true);
    setStatusMessage(null);
    try {
      const payload = {
        name: draft.name.trim(),
        slug: draft.slug.trim() || slugifyName(draft.name),
        description: draft.description.trim(),
        role: draft.role.trim() || 'Assistant',
        model_alias: draft.model_alias,
        system_prompt: draft.system_prompt,
        temperature: draft.temperature,
        max_tokens: draft.max_tokens,
        tools: parsedToolsCheck.items,
        skills: draft.skills,
        connectors: serializeConnectorsForApi(draft.connectors),
        starter_prompts: draft.starter_prompts,
        enabled: draft.enabled,
      };

      const saved =
        selectedId !== null
          ? await apiFetch<AiAgentItem>(`/admin/api/agents/${selectedId}`, {
              method: 'PATCH',
              body: JSON.stringify(payload),
            })
          : await apiFetch<AiAgentItem>('/admin/api/agents', {
              method: 'POST',
              body: JSON.stringify(payload),
            });

      setAgents((prev) => {
        const exists = prev.some((a) => a.id === saved.id);
        return exists
          ? prev.map((a) => (a.id === saved.id ? saved : a))
          : [saved, ...prev];
      });
      setSelectedId(saved.id);
      setDraft(agentToDraft(saved));
      setSlugTouched(true);
      setStatusMessage({ type: 'ok', text: `Saved "${saved.name}" (/${saved.slug}).` });
      return saved;
    } catch (err) {
      setStatusMessage({ type: 'err', text: (err as Error).message });
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAgent = async () => {
    if (selectedId === null) {
      startNewAgent();
      return;
    }
    setDeleting(true);
    setStatusMessage(null);
    try {
      await apiFetch(`/admin/api/agents/${selectedId}`, { method: 'DELETE' });
      const remaining = agents.filter((a) => a.id !== selectedId);
      setAgents(remaining);
      if (remaining.length > 0) {
        selectAgent(remaining[0]);
      } else {
        startNewAgent();
      }
      setStatusMessage({ type: 'ok', text: 'Agent deleted.' });
    } catch (err) {
      setStatusMessage({ type: 'err', text: (err as Error).message });
    } finally {
      setDeleting(false);
    }
  };

  // --- Installed Plugins Unified List ("Your plugins") ---
  type InstalledPluginRow =
    | {
        rowKey: string;
        kind: 'connector';
        name: string;
        subtitle: string;
        brandId: string;
        enabled: boolean;
        item: AgentConnectorItem;
      }
    | {
        rowKey: string;
        kind: 'skill';
        name: string;
        subtitle: string;
        brandId: string;
        enabled: boolean;
        item: AgentSkillItem;
      }
    | {
        rowKey: string;
        kind: 'tool';
        name: string;
        subtitle: string;
        brandId: string;
        enabled: boolean;
        item: AgentToolSchema;
      };

  const installedPlugins = useMemo<InstalledPluginRow[]>(() => {
    const q = pluginSearch.trim().toLowerCase();
    const rows: InstalledPluginRow[] = [];

    for (const c of draft.connectors) {
      rows.push({
        rowKey: `conn:${c.id}`,
        kind: 'connector',
        name: c.name,
        subtitle: `Connector · ${c.method} · ${c.tool_name}`,
        brandId: inferBrandFromName(c.name, 'connector'),
        enabled: c.enabled,
        item: c,
      });
    }
    for (const s of draft.skills) {
      rows.push({
        rowKey: `skill:${s.id}`,
        kind: 'skill',
        name: s.name,
        subtitle: `Skill · ${s.description || 'Prompt directive'}`,
        brandId: inferBrandFromName(s.name, 'skill'),
        enabled: s.enabled,
        item: s,
      });
    }
    if (parsedToolsCheck.ok) {
      for (const t of parsedToolsCheck.items) {
        const fnName = t?.function?.name || 'unnamed_tool';
        rows.push({
          rowKey: `tool:${fnName}`,
          kind: 'tool',
          name: fnName,
          subtitle: `Tool · ${t?.function?.description || 'OpenAI function schema'}`,
          brandId: inferBrandFromName(fnName, 'tool'),
          enabled: true,
          item: t,
        });
      }
    }

    return rows.filter((row) => {
      if (pluginFilter === 'connectors' && row.kind !== 'connector') return false;
      if (pluginFilter === 'skills' && row.kind !== 'skill') return false;
      if (pluginFilter === 'tools' && row.kind !== 'tool') return false;
      if (!q) return true;
      return (
        row.name.toLowerCase().includes(q) || row.subtitle.toLowerCase().includes(q)
      );
    });
  }, [draft.connectors, draft.skills, parsedToolsCheck, pluginFilter, pluginSearch]);

  const visibleInstalledPlugins = showAllInstalled
    ? installedPlugins
    : installedPlugins.slice(0, 4);

  const filteredDirectoryMatches = useMemo(() => {
    const q = pluginSearch.trim().toLowerCase();
    return DIRECTORY_CATALOG.filter((entry) => {
      if (pluginFilter === 'connectors' && entry.kind !== 'connector') return false;
      if (pluginFilter === 'skills' && entry.kind !== 'skill') return false;
      if (pluginFilter === 'tools' && entry.kind !== 'tool') return false;
      if (q) {
        const hit =
          entry.name.toLowerCase().includes(q) ||
          entry.description.toLowerCase().includes(q) ||
          entry.vendor.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [pluginFilter, pluginSearch]);

  const filteredDirectory = useMemo(() => {
    if (showAllMostUsed || pluginSearch.trim() !== '' || pluginFilter !== 'all') {
      return filteredDirectoryMatches;
    }
    return filteredDirectoryMatches.slice(0, 10);
  }, [filteredDirectoryMatches, pluginFilter, pluginSearch, showAllMostUsed]);

  const isDirectoryEntryInstalled = (entry: DirectoryEntry): boolean => {
    if (entry.kind === 'skill' && entry.skillTemplate) {
      return draft.skills.some((s) => s.id === entry.skillTemplate!.id);
    }
    if (entry.kind === 'tool' && entry.toolTemplate) {
      return (
        parsedToolsCheck.ok &&
        parsedToolsCheck.items.some((t) => t?.function?.name === entry.toolTemplate!.function.name)
      );
    }
    if (entry.kind === 'connector' && entry.connectorTemplate) {
      return draft.connectors.some(
        (c) =>
          c.tool_name === entry.connectorTemplate!.tool_name ||
          c.name.toLowerCase() === entry.name.toLowerCase()
      );
    }
    return false;
  };

  // --- Directory Click & Toggle Actions ---
  const handleDirectoryClick = async (entry: DirectoryEntry) => {
    if (entry.kind === 'skill' && entry.skillTemplate) {
      const exists = draft.skills.some((s) => s.id === entry.skillTemplate!.id);
      const nextSkills = exists
        ? draft.skills.filter((s) => s.id !== entry.skillTemplate!.id)
        : [...draft.skills, { ...entry.skillTemplate, enabled: true }];
      setDraft((prev) => ({ ...prev, skills: nextSkills }));
      if (selectedId !== null) {
        try {
          await persistPluginPatch({ skills: nextSkills });
          setStatusMessage({
            type: 'ok',
            text: exists
              ? `Removed skill "${entry.name}".`
              : `Installed skill "${entry.name}".`,
          });
        } catch (err) {
          setStatusMessage({ type: 'err', text: (err as Error).message });
        }
      }
      return;
    }

    if (entry.kind === 'tool' && entry.toolTemplate) {
      const fnName = entry.toolTemplate.function.name;
      const current = parsedToolsCheck.ok ? parsedToolsCheck.items : [];
      const exists = current.some((t) => t?.function?.name === fnName);
      const nextTools = exists
        ? current.filter((t) => t?.function?.name !== fnName)
        : [...current, entry.toolTemplate];
      setDraft((prev) => ({ ...prev, toolsJson: JSON.stringify(nextTools, null, 2) }));
      if (selectedId !== null) {
        try {
          await persistPluginPatch({ tools: nextTools });
          setStatusMessage({
            type: 'ok',
            text: exists
              ? `Removed tool "${entry.name}".`
              : `Installed live tool "${entry.name}".`,
          });
        } catch (err) {
          setStatusMessage({ type: 'err', text: (err as Error).message });
        }
      }
      return;
    }

    if (entry.kind === 'connector' && entry.connectorTemplate) {
      if (entry.instantAttach && !isDirectoryEntryInstalled(entry)) {
        const newConn: AgentConnectorItem = {
          id: entry.key,
          ...entry.connectorTemplate,
        };
        const nextConnectors = [...draft.connectors, newConn];
        setDraft((prev) => ({ ...prev, connectors: nextConnectors }));
        if (selectedId !== null) {
          try {
            await persistPluginPatch({ connectors: nextConnectors });
            setStatusMessage({
              type: 'ok',
              text: `Connected "${entry.name}".`,
            });
          } catch (err) {
            setStatusMessage({ type: 'err', text: (err as Error).message });
          }
        }
        return;
      }

      // Open pre-filled Connect & Configure Modal so user can set Endpoint URL / Token & Test Live
      const existingConn = draft.connectors.find(
        (c) =>
          c.tool_name === entry.connectorTemplate!.tool_name ||
          c.name.toLowerCase() === entry.name.toLowerCase()
      );
      if (existingConn) {
        openEditConnectorModal(existingConn);
      } else {
        setEditingConnectorId(null);
        setModalFeedback(null);
        setConnectorTestResult(null);
        const sampleJson = defaultSampleArgsForUrl(entry.connectorTemplate.endpoint_url);
        setConnectorForm({
          id: entry.key,
          name: entry.connectorTemplate.name,
          connector_type: entry.connectorTemplate.connector_type,
          method: entry.connectorTemplate.method,
          endpoint_url: entry.connectorTemplate.endpoint_url,
          tool_name: entry.connectorTemplate.tool_name,
          description: entry.connectorTemplate.description,
          auth_header_name: entry.connectorTemplate.auth_header_name || 'Authorization',
          auth_header_value: '',
          has_auth: false,
          auth_header_masked: '',
          clear_auth: false,
          paramsSchemaJson: JSON.stringify(entry.connectorTemplate.params_schema, null, 2),
          sampleArgsJson: sampleJson,
          enabled: true,
        });
        setShowAdvancedConnector(false);
        setDirectResourceId('');
        setDirectAtlassianSite('');
        setDirectAtlassianEmail('');
        setDirectAtlassianApiKey('');
        setDirectBigQueryProject('');
        setDirectGithubRepo('vercel/next.js');
        setActiveModal('connector');
      }
    }
  };

  // --- Modal Openers & Submitters ---
  const openAddToolModal = () => {
    setAddMenuOpen(false);
    setModalFeedback(null);
    setQuickToolName('');
    setQuickToolDesc('');
    setActiveModal('tool');
  };

  const openUploadPluginModal = () => {
    setAddMenuOpen(false);
    setModalFeedback(null);
    setUploadFileName('');
    setUploadRawText('');
    setUploadDragOver(false);
    setActiveModal('upload');
  };

  const parsedUploadImport = useMemo(
    () => parseUploadedPluginText(uploadRawText, uploadFileName),
    [uploadRawText, uploadFileName]
  );

  const handleUploadFileSelected = async (file: File | null | undefined) => {
    if (!file) return;
    if (file.size > 1024 * 1024) {
      setModalFeedback({ type: 'err', text: 'Plugin file must be smaller than 1 MB.' });
      return;
    }
    try {
      const content = await file.text();
      setUploadFileName(file.name);
      setUploadRawText(content);
      setModalFeedback(null);
    } catch {
      setModalFeedback({ type: 'err', text: 'Failed to read the selected file.' });
    }
  };

  const handleSubmitUploadModal = async () => {
    if (!uploadRawText.trim()) {
      setModalFeedback({
        type: 'err',
        text: 'Select a plugin file (.json / .md) or paste plugin configuration text first.',
      });
      return;
    }
    if (parsedUploadImport.error) {
      setModalFeedback({ type: 'err', text: parsedUploadImport.error });
      return;
    }
    const { skills: inSkills, connectors: inConnectors, tools: inTools } = parsedUploadImport;
    if (inSkills.length === 0 && inConnectors.length === 0 && inTools.length === 0) {
      setModalFeedback({ type: 'err', text: 'No importable skills, connectors, or tools found.' });
      return;
    }

    const nextSkills = [...draft.skills];
    for (const s of inSkills) {
      if (nextSkills.length >= 24) break;
      const existingIdx = nextSkills.findIndex((item) => item.id === s.id);
      if (existingIdx >= 0) nextSkills[existingIdx] = s;
      else nextSkills.push(s);
    }

    const nextConnectors = [...draft.connectors];
    for (const c of inConnectors) {
      if (nextConnectors.length >= 16) break;
      const existingIdx = nextConnectors.findIndex(
        (item) => item.id === c.id || item.tool_name === c.tool_name
      );
      if (existingIdx >= 0) nextConnectors[existingIdx] = c;
      else nextConnectors.push(c);
    }

    const currentTools = parsedToolsCheck.ok ? [...parsedToolsCheck.items] : [];
    for (const t of inTools) {
      if (currentTools.length >= 32) break;
      const fnName = t.function?.name;
      const existingIdx = currentTools.findIndex((item) => item?.function?.name === fnName);
      if (existingIdx >= 0) currentTools[existingIdx] = t;
      else currentTools.push(t);
    }

    setDraft((prev) => ({
      ...prev,
      skills: nextSkills,
      connectors: nextConnectors,
      toolsJson: JSON.stringify(currentTools, null, 2),
    }));

    const summaryParts: string[] = [];
    if (inSkills.length > 0) summaryParts.push(`${inSkills.length} skill(s)`);
    if (inConnectors.length > 0) summaryParts.push(`${inConnectors.length} connector(s)`);
    if (inTools.length > 0) summaryParts.push(`${inTools.length} tool(s)`);
    const summaryText = summaryParts.join(', ');

    if (selectedId !== null) {
      try {
        const updated = await persistPluginPatch({
          skills: nextSkills,
          connectors: nextConnectors,
          tools: currentTools,
        });
        if (updated) {
          setDraft((prev) => ({
            ...prev,
            skills: updated.skills,
            connectors: updated.connectors,
            toolsJson: JSON.stringify(updated.tools || [], null, 2),
          }));
        }
        setStatusMessage({
          type: 'ok',
          text: `Uploaded & installed ${summaryText}${uploadFileName ? ` from ${uploadFileName}` : ''}.`,
        });
      } catch (err) {
        setModalFeedback({ type: 'err', text: (err as Error).message });
        return;
      }
    } else {
      setStatusMessage({
        type: 'ok',
        text: `Imported ${summaryText} into draft. Click Create Agent to save.`,
      });
    }
    setActiveModal(null);
  };

  const exportInstalledRowJson = (row: InstalledPluginRow) => {
    setOpenRowMenuKey(null);
    let payload: Record<string, unknown> = {};
    if (row.kind === 'skill') {
      payload = { skills: [row.item] };
    } else if (row.kind === 'connector') {
      const { auth_header_value: _secret, ...safeConn } = row.item;
      payload = { connectors: [safeConn] };
    } else {
      payload = { tools: [row.item] };
    }
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slugifyName(row.name) || 'plugin'}.nexusgate.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const openAddSkillModal = () => {
    setAddMenuOpen(false);
    setModalFeedback(null);
    setCustomSkillName('');
    setCustomSkillDesc('');
    setCustomSkillInstructions('');
    setActiveModal('skill');
  };

  const openAddConnectorModal = () => {
    setAddMenuOpen(false);
    setEditingConnectorId(null);
    setModalFeedback(null);
    setConnectorTestResult(null);
    setConnectorForm(emptyConnectorForm());
    setShowAdvancedConnector(true);
    setDirectResourceId('');
    setDirectAtlassianSite('');
    setDirectAtlassianEmail('');
    setDirectAtlassianApiKey('');
    setDirectBigQueryProject('');
    setDirectGithubRepo('vercel/next.js');
    setActiveModal('connector');
  };

  const openEditConnectorModal = (conn: AgentConnectorItem) => {
    setOpenRowMenuKey(null);
    setEditingConnectorId(conn.id);
    setModalFeedback(null);
    setConnectorTestResult(null);
    const normalizedMethod = normalizeConnectorMethod(conn.endpoint_url, conn.method);
    const kind = getDirectSetupKind(conn.endpoint_url, conn.id || conn.name);
    setShowAdvancedConnector(kind === 'custom');
    setDirectResourceId('');
    setDirectAtlassianEmail('');
    setDirectAtlassianApiKey('');
    const siteMatch = conn.endpoint_url.match(/^https:\/\/([^/]+\.atlassian\.net)/i);
    setDirectAtlassianSite(siteMatch ? siteMatch[1] : '');
    const bqMatch = conn.endpoint_url.match(/\/projects\/([^/]+)\/queries/i);
    setDirectBigQueryProject(bqMatch && bqMatch[1] !== 'PROJECT_ID' ? bqMatch[1] : '');
    const ghMatch = conn.endpoint_url.match(/api\.github\.com\/repos\/([^/]+\/[^/?]+)/i);
    setDirectGithubRepo(ghMatch ? ghMatch[1] : 'vercel/next.js');
    setConnectorForm({
      id: conn.id,
      name: conn.name,
      connector_type: conn.connector_type,
      method: normalizedMethod,
      endpoint_url: conn.endpoint_url,
      tool_name: conn.tool_name,
      description: conn.description,
      auth_header_name: conn.auth_header_name || 'Authorization',
      auth_header_value: conn.auth_header_value || '',
      has_auth: Boolean(conn.has_auth || conn.auth_header_value),
      auth_header_masked: conn.auth_header_masked || '',
      clear_auth: Boolean(conn.clear_auth),
      paramsSchemaJson: JSON.stringify(conn.params_schema || { type: 'object', properties: {} }, null, 2),
      sampleArgsJson: defaultSampleArgsForUrl(conn.endpoint_url),
      enabled: conn.enabled,
    });
    setActiveModal('connector');
  };

  const handleSubmitSkillModal = async () => {
    const name = customSkillName.trim();
    if (!name) {
      setModalFeedback({ type: 'err', text: 'Please enter a Skill Name.' });
      return;
    }
    const desc = customSkillDesc.trim();
    const instructions =
      customSkillInstructions.trim() ||
      desc ||
      `Apply specialized expertise in ${name} when responding.`;
    const idBase = slugifyName(name) || `skill-${Date.now()}`;
    const uniqueId = draft.skills.some((s) => s.id === idBase)
      ? `${idBase}-${Date.now().toString().slice(-4)}`
      : idBase;

    const newSkill: AgentSkillItem = {
      id: uniqueId,
      name,
      description: desc || 'Custom prompt directive',
      instructions,
      enabled: true,
    };
    const nextSkills = [...draft.skills, newSkill];
    setDraft((prev) => ({ ...prev, skills: nextSkills }));

    if (selectedId !== null) {
      try {
        await persistPluginPatch({ skills: nextSkills });
        setStatusMessage({ type: 'ok', text: `Skill "${name}" added and saved.` });
      } catch (err) {
        setStatusMessage({
          type: 'err',
          text: `Added to draft, but failed to persist: ${(err as Error).message}`,
        });
      }
    } else {
      setStatusMessage({
        type: 'ok',
        text: `Added skill "${name}". Save agent in Prompt & Routing when ready.`,
      });
    }
    setActiveModal(null);
  };

  const handleSubmitConnectorModal = async () => {
    const name = connectorForm.name.trim();
    const endpointUrl = connectorForm.endpoint_url.trim();
    if (!name || !endpointUrl) {
      setModalFeedback({ type: 'err', text: 'Connector Name and Endpoint URL are required.' });
      return;
    }
    let parsedSchema: Record<string, unknown> = { type: 'object', properties: {} };
    if (connectorForm.paramsSchemaJson.trim()) {
      try {
        const s = JSON.parse(connectorForm.paramsSchemaJson);
        if (s && typeof s === 'object' && !Array.isArray(s)) {
          parsedSchema = s as Record<string, unknown>;
        } else {
          throw new Error('Parameters schema must be a JSON object');
        }
      } catch (err) {
        setModalFeedback({ type: 'err', text: `Invalid Schema JSON: ${(err as Error).message}` });
        return;
      }
    }

    const id =
      editingConnectorId ||
      connectorForm.id ||
      slugifyName(name) ||
      `conn-${Date.now().toString().slice(-5)}`;
    const toolName = toToolIdentifier(
      connectorForm.tool_name || `connector_${id}`,
      `connector_${id.replace(/-/g, '_')}`
    );

    const nextItem: AgentConnectorItem = {
      id,
      name,
      connector_type: connectorForm.connector_type,
      method: connectorForm.method,
      endpoint_url: endpointUrl,
      tool_name: toolName,
      description: connectorForm.description.trim() || `Call external connector ${name}`,
      auth_header_name: connectorForm.auth_header_name.trim() || 'Authorization',
      has_auth: Boolean(
        !connectorForm.clear_auth &&
          (connectorForm.auth_header_value.trim() || connectorForm.has_auth)
      ),
      auth_header_masked: connectorForm.clear_auth
        ? ''
        : connectorForm.auth_header_value.trim()
          ? 'Saved'
          : connectorForm.auth_header_masked,
      auth_header_value: connectorForm.auth_header_value.trim() || undefined,
      clear_auth: connectorForm.clear_auth,
      params_schema: parsedSchema,
      enabled: connectorForm.enabled,
    };

    const exists = draft.connectors.some((c) => c.id === id);
    if (!exists && draft.connectors.length >= 16) {
      setModalFeedback({ type: 'err', text: 'Maximum 16 connectors allowed per agent.' });
      return;
    }
    const nextConnectors = exists
      ? draft.connectors.map((c) => (c.id === id ? nextItem : c))
      : [...draft.connectors, nextItem];

    setDraft((prev) => ({ ...prev, connectors: nextConnectors }));

    if (selectedId !== null) {
      try {
        const updated = await persistPluginPatch({ connectors: nextConnectors });
        if (updated) {
          setDraft((prev) => ({ ...prev, connectors: updated.connectors }));
        }
        setStatusMessage({ type: 'ok', text: `Connector "${name}" connected and saved.` });
      } catch (err) {
        setModalFeedback({ type: 'err', text: (err as Error).message });
        return;
      }
    } else {
      setStatusMessage({ type: 'ok', text: `Attached connector "${name}" to draft.` });
    }
    setActiveModal(null);
  };

  const handleSubmitToolModal = async () => {
    const fnName = toToolIdentifier(quickToolName, '');
    if (!fnName) {
      setModalFeedback({
        type: 'err',
        text: 'Function Name is required (letters, numbers, underscores, hyphens).',
      });
      return;
    }
    let parsedParams: Record<string, unknown> = { type: 'object', properties: {} };
    if (quickToolParams.trim()) {
      try {
        const p = JSON.parse(quickToolParams);
        if (p && typeof p === 'object' && !Array.isArray(p)) {
          parsedParams = p as Record<string, unknown>;
        } else {
          throw new Error('Parameters must be a JSON object');
        }
      } catch (err) {
        setModalFeedback({ type: 'err', text: `Invalid Parameters JSON: ${(err as Error).message}` });
        return;
      }
    }
    const newTool: AgentToolSchema = {
      type: 'function',
      function: {
        name: fnName,
        description: quickToolDesc.trim() || `Execute ${fnName}`,
        parameters: parsedParams,
      },
    };
    const current = parsedToolsCheck.ok ? parsedToolsCheck.items : [];
    if (current.some((t) => t?.function?.name === fnName)) {
      setModalFeedback({ type: 'err', text: `Tool "${fnName}" already exists.` });
      return;
    }
    const nextTools = [...current, newTool];
    setDraft((prev) => ({ ...prev, toolsJson: JSON.stringify(nextTools, null, 2) }));
    if (selectedId !== null) {
      try {
        await persistPluginPatch({ tools: nextTools });
        setStatusMessage({ type: 'ok', text: `Tool "${fnName}" added and saved.` });
      } catch (err) {
        setStatusMessage({ type: 'err', text: (err as Error).message });
      }
    } else {
      setStatusMessage({ type: 'ok', text: `Added tool "${fnName}" to draft.` });
    }
    setActiveModal(null);
  };

  const testConnectorLive = async (overrideItem?: AgentConnectorItem) => {
    setTestingConnector(true);
    setConnectorTestResult(null);
    setModalFeedback(null);
    try {
      const targetEndpoint = overrideItem ? overrideItem.endpoint_url : connectorForm.endpoint_url.trim();
      const targetMethod = normalizeConnectorMethod(
        targetEndpoint,
        overrideItem ? overrideItem.method : connectorForm.method
      );
      const hasStaticAuth = overrideItem
        ? Boolean((overrideItem.has_auth || overrideItem.auth_header_value) && !overrideItem.clear_auth)
        : Boolean(
            (connectorForm.auth_header_value.trim() || connectorForm.has_auth) &&
              !connectorForm.clear_auth
          );

      let activeGoogleToken = getWorkspaceAccessToken() || googleToken;
      if (isGoogleWorkspaceUrl(targetEndpoint) && !hasStaticAuth && !activeGoogleToken) {
        activeGoogleToken = await handleGoogleSignIn();
        if (!activeGoogleToken) {
          return;
        }
      }

      let sampleArgs: Record<string, unknown> = {};
      if (overrideItem) {
        try {
          sampleArgs = JSON.parse(defaultSampleArgsForUrl(targetEndpoint)) as Record<string, unknown>;
        } catch {
          sampleArgs = {};
        }
      } else if (connectorForm.sampleArgsJson.trim()) {
        try {
          const parsed = JSON.parse(connectorForm.sampleArgsJson);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            sampleArgs = parsed as Record<string, unknown>;
          }
        } catch (err) {
          throw new Error(`Sample Args JSON invalid: ${(err as Error).message}`);
        }
      }

      const payload: Record<string, unknown> = overrideItem
        ? {
            agent_id: selectedId ?? undefined,
            id: overrideItem.id,
            name: overrideItem.name,
            connector_type: overrideItem.connector_type,
            method: targetMethod,
            endpoint_url: targetEndpoint,
            tool_name: overrideItem.tool_name,
            description: overrideItem.description,
            auth_header_name: overrideItem.auth_header_name || 'Authorization',
            auth_header_value: overrideItem.auth_header_value || undefined,
            clear_auth: overrideItem.clear_auth || false,
            params_schema: overrideItem.params_schema,
            sample_args: sampleArgs,
          }
        : {
            agent_id: selectedId ?? undefined,
            id: editingConnectorId || connectorForm.id || slugifyName(connectorForm.name) || 'test-conn',
            name: connectorForm.name.trim() || 'Test Connector',
            connector_type: connectorForm.connector_type,
            method: targetMethod,
            endpoint_url: targetEndpoint,
            tool_name: toToolIdentifier(connectorForm.tool_name || connectorForm.name || 'test_connector'),
            description: connectorForm.description.trim() || 'Live connector test',
            auth_header_name: connectorForm.auth_header_name.trim() || 'Authorization',
            auth_header_value: connectorForm.auth_header_value.trim() || undefined,
            clear_auth: connectorForm.clear_auth,
            sample_args: sampleArgs,
          };

      const reqHeaders: Record<string, string> = {};
      if (activeGoogleToken) {
        reqHeaders['X-Google-Access-Token'] = activeGoogleToken;
      }

      const result = await apiFetch<{
        ok: boolean;
        status_code: number | null;
        latency_ms: number;
        summary: string;
        output: string;
      }>('/admin/api/agents/test-connector', {
        method: 'POST',
        headers: reqHeaders,
        body: JSON.stringify(payload),
      });
      setConnectorTestResult(result);
      if (overrideItem) {
        setStatusMessage({
          type: result.ok ? 'ok' : 'err',
          text: `${overrideItem.name}: ${result.summary}`,
        });
      }
    } catch (err) {
      if (overrideItem) {
        setStatusMessage({ type: 'err', text: (err as Error).message });
      } else {
        setModalFeedback({ type: 'err', text: (err as Error).message });
      }
    } finally {
      setTestingConnector(false);
    }
  };

  const toggleInstalledRowEnabled = async (row: InstalledPluginRow) => {
    if (row.kind === 'skill') {
      const nextSkills = draft.skills.map((s) =>
        s.id === row.item.id ? { ...s, enabled: !s.enabled } : s
      );
      setDraft((prev) => ({ ...prev, skills: nextSkills }));
      if (selectedId !== null) {
        try {
          await persistPluginPatch({ skills: nextSkills });
        } catch (err) {
          setStatusMessage({ type: 'err', text: (err as Error).message });
        }
      }
    } else if (row.kind === 'connector') {
      const nextConnectors = draft.connectors.map((c) =>
        c.id === row.item.id ? { ...c, enabled: !c.enabled } : c
      );
      setDraft((prev) => ({ ...prev, connectors: nextConnectors }));
      if (selectedId !== null) {
        try {
          await persistPluginPatch({ connectors: nextConnectors });
        } catch (err) {
          setStatusMessage({ type: 'err', text: (err as Error).message });
        }
      }
    }
  };

  const removeInstalledRow = async (row: InstalledPluginRow) => {
    setOpenRowMenuKey(null);
    if (row.kind === 'skill') {
      const nextSkills = draft.skills.filter((s) => s.id !== row.item.id);
      setDraft((prev) => ({ ...prev, skills: nextSkills }));
      if (selectedId !== null) {
        await persistPluginPatch({ skills: nextSkills }).catch((err: Error) =>
          setStatusMessage({ type: 'err', text: err.message })
        );
      }
    } else if (row.kind === 'connector') {
      const nextConnectors = draft.connectors.filter((c) => c.id !== row.item.id);
      setDraft((prev) => ({ ...prev, connectors: nextConnectors }));
      if (selectedId !== null) {
        await persistPluginPatch({ connectors: nextConnectors }).catch((err: Error) =>
          setStatusMessage({ type: 'err', text: err.message })
        );
      }
    } else if (row.kind === 'tool') {
      const fnName = row.item.function.name;
      const nextTools = (parsedToolsCheck.ok ? parsedToolsCheck.items : []).filter(
        (t) => t?.function?.name !== fnName
      );
      setDraft((prev) => ({ ...prev, toolsJson: JSON.stringify(nextTools, null, 2) }));
      if (selectedId !== null) {
        await persistPluginPatch({ tools: nextTools }).catch((err: Error) =>
          setStatusMessage({ type: 'err', text: err.message })
        );
      }
    }
  };

  // --- Chat Test Runner ---
  const runAgentChat = async (promptText?: string) => {
    const userText = (promptText ?? chatInput).trim();
    if (!userText || runningChat) return;
    if (!parsedToolsCheck.ok) {
      setStatusMessage({ type: 'err', text: `Fix Tools JSON before running: ${parsedToolsCheck.error}` });
      return;
    }

    let targetId = selectedId;
    if (targetId === null) {
      if (!draft.name.trim()) {
        setActiveSection('prompt');
        setStatusMessage({ type: 'err', text: 'Enter an Agent Name before testing.' });
        return;
      }
      const created = await saveAgentInternal();
      if (!created) return;
      targetId = created.id;
    }

    const userTurn: ChatTurn = {
      id: `${Date.now()}-u`,
      role: 'user',
      content: userText,
    };
    const nextThread = [...chatHistory, userTurn];
    setChatHistory(nextThread);
    if (!promptText) setChatInput('');
    setRunningChat(true);
    setStatusMessage(null);

    try {
      const activeGoogleToken = getWorkspaceAccessToken() || googleToken;
      const runHeaders: Record<string, string> = {};
      if (activeGoogleToken) {
        runHeaders['X-Google-Access-Token'] = activeGoogleToken;
      }

      const res = await apiFetch<{
        reply: string;
        tool_calls?: Array<Record<string, unknown>>;
        tool_traces?: AgentToolTrace[];
        provider?: string;
        upstream_model?: string;
        protocol?: string;
        latency_ms?: number;
        fallback_used?: boolean;
        usage?: { total_tokens?: number };
        agent?: AiAgentItem;
      }>(`/admin/api/agents/${targetId}/run`, {
        method: 'POST',
        headers: runHeaders,
        body: JSON.stringify({
          messages: nextThread.map((t) => ({ role: t.role, content: t.content })),
          overrides: {
            model_alias: draft.model_alias,
            system_prompt: draft.system_prompt,
            temperature: draft.temperature,
            max_tokens: draft.max_tokens,
            tools: parsedToolsCheck.items,
            skills: draft.skills,
            connectors: serializeConnectorsForApi(draft.connectors),
          },
        }),
      });

      const assistantTurn: ChatTurn = {
        id: `${Date.now()}-a`,
        role: 'assistant',
        content: res.reply || (res.tool_calls?.length ? '(Tool call requested by agent)' : '(Empty response)'),
        tool_calls: res.tool_calls,
        tool_traces: res.tool_traces,
        meta: {
          provider: res.provider,
          upstream_model: res.upstream_model,
          protocol: res.protocol,
          latency_ms: res.latency_ms,
          total_tokens: res.usage?.total_tokens,
          fallback_used: res.fallback_used,
        },
      };
      setChatHistory((prev) => [...prev, assistantTurn]);
      if (res.agent) {
        setAgents((prev) => prev.map((a) => (a.id === res.agent!.id ? res.agent! : a)));
      }
    } catch (err) {
      setStatusMessage({ type: 'err', text: (err as Error).message });
    } finally {
      setRunningChat(false);
    }
  };

  const addStarterPrompt = () => {
    const trimmed = newStarterPrompt.trim();
    if (!trimmed) return;
    if (draft.starter_prompts.length >= 8) {
      setStatusMessage({ type: 'err', text: 'Maximum 8 starter prompts per agent.' });
      return;
    }
    setDraft((prev) => ({
      ...prev,
      starter_prompts: [...prev.starter_prompts, trimmed],
    }));
    setNewStarterPrompt('');
  };

  const copyText = (value: string, key: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(''), 1600);
  };

  const activeSlug = draft.slug.trim() || slugifyName(draft.name) || 'my-agent';
  const agentEndpoint = `${liveOrigin}/v1/agents/${activeSlug}/chat/completions`;
  const curlExample = `curl -sS -X POST "${agentEndpoint}" \\
  -H "Authorization: Bearer sk-agent-YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "messages": [
      {"role": "user", "content": "Hello! Run your installed plugins and report back."}
    ],
    "stream": false
  }'`;

  const jsExample = `const res = await fetch("${agentEndpoint}", {
  method: "POST",
  headers: {
    "Authorization": "Bearer sk-agent-YOUR_KEY",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    messages: [{ role: "user", content: "Summarize recent updates using connected tools." }]
  })
});
const data = await res.json();
console.log(data.choices[0].message.content);`;

  if (!authChecked) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-[#090b10] p-8">
        <div className="text-xs text-slate-500 dark:text-slate-400">Loading Agent Studio...</div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="flex-1 flex items-center justify-center bg-slate-50 dark:bg-[#090b10] p-6">
        <div className="w-full max-w-md bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-slate-900 dark:bg-slate-100 flex items-center justify-center">
              <Lock className="w-5 h-5 text-white dark:text-slate-900" />
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                NexusGate Agent Studio
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {authConfigured
                  ? 'Sign in with your Admin password to manage Agents & Plugins.'
                  : 'Set an Admin password (min 6 chars) to unlock Agent Studio.'}
              </p>
            </div>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="agent-admin-password"
                className="block text-xs font-medium text-slate-700 dark:text-slate-300"
              >
                {authConfigured ? 'Admin Password' : 'Set Admin Password'}
              </label>
              <input
                id="agent-admin-password"
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                minLength={authConfigured ? 1 : 6}
                placeholder="Enter admin password"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
              />
            </div>

            {authError && (
              <div className="p-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/30 text-xs text-rose-700 dark:text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 dark:text-slate-900 text-white text-xs font-medium transition-colors cursor-pointer"
            >
              {authLoading
                ? 'Authenticating...'
                : authConfigured
                  ? 'Unlock Studio'
                  : 'Set Password & Unlock'}
            </button>
          </form>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Shared session with Admin Console</span>
            <button
              type="button"
              onClick={() => onNavigate('console')}
              className="text-slate-900 dark:text-cyan-400 hover:underline cursor-pointer"
            >
              Open Admin Console
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col lg:flex-row bg-white dark:bg-[#090b10] text-slate-900 dark:text-slate-100 min-h-[calc(100vh-64px)]">
      {/* LEFT SIDEBAR RAIL (Matching the Clean Desktop Workspace Layout) */}
      <aside className="w-full lg:w-[260px] shrink-0 bg-[#f9f9fb] dark:bg-[#0c0f16] border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between">
        <div className="p-3 space-y-3">
          {/* Top Compact Mode Icons (Chat vs Plugins/Builder) */}
          <div className="flex items-center justify-between px-1">
            <div className="inline-flex items-center gap-1 p-0.5 rounded-lg bg-slate-200/70 dark:bg-[#151b27]">
              <button
                type="button"
                onClick={() => setActiveSection('runner')}
                title="Live Chat & API"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  activeSection === 'runner'
                    ? 'bg-white dark:bg-[#0f131c] text-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('plugins')}
                title="Plugins & Skills"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  activeSection === 'plugins'
                    ? 'bg-white dark:bg-[#0f131c] text-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <FolderOpen className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveSection('prompt')}
                title="Prompt & Model Routing"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  activeSection === 'prompt'
                    ? 'bg-white dark:bg-[#0f131c] text-slate-900 dark:text-white'
                    : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                <Settings2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => void loadInitialData()}
              disabled={loading}
              title="Refresh Agents"
              className="p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            </button>
          </div>

          {/* Primary Navigation Items */}
          <nav className="space-y-0.5">
            <button
              type="button"
              onClick={startNewAgent}
              className="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200/60 dark:hover:bg-[#151b27] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              <span>New agent</span>
            </button>

            <div className="relative pt-0.5 pb-1">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={agentSearch}
                onChange={(e) => setAgentSearch(e.target.value)}
                placeholder="Search agents"
                className="w-full pl-8 pr-2.5 py-1.5 rounded-lg bg-transparent hover:bg-slate-200/40 focus:bg-white dark:focus:bg-[#090b10] border border-transparent focus:border-slate-300 dark:focus:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setActiveSection('plugins')}
              className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                activeSection === 'plugins'
                  ? 'bg-slate-200/80 dark:bg-[#1a2232] text-slate-900 dark:text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-[#151b27]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Plug className="w-4 h-4" />
                <span>Plugins</span>
              </span>
              <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                {installedPlugins.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('prompt')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                activeSection === 'prompt'
                  ? 'bg-slate-200/80 dark:bg-[#1a2232] text-slate-900 dark:text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-[#151b27]'
              }`}
            >
              <Settings2 className="w-4 h-4" />
              <span>Prompt &amp; Routing</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveSection('runner')}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                activeSection === 'runner'
                  ? 'bg-slate-200/80 dark:bg-[#1a2232] text-slate-900 dark:text-white font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/50 dark:hover:bg-[#151b27]'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>Live Chat &amp; API</span>
            </button>
          </nav>

          {/* Saved Agents List (Matches "Chats" section in sidebar) */}
          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
            <div className="px-2.5 flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
              <span>Agents ({agents.length})</span>
              {agents.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllAgents((prev) => !prev)}
                  className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
                >
                  {showAllAgents ? 'Show less' : 'View all'}
                </button>
              )}
            </div>

            {filteredSidebarAgents.length === 0 ? (
              <div className="px-2.5 py-2 text-xs text-slate-400 dark:text-slate-500">
                No saved agents yet
              </div>
            ) : (
              <div className="space-y-0.5 max-h-[220px] overflow-y-auto">
                {filteredSidebarAgents.map((agent) => {
                  const active = agent.id === selectedId;
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => selectAgent(agent)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs truncate transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-200/70 dark:bg-[#1a2232] text-slate-900 dark:text-white font-medium'
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/40 dark:hover:bg-[#151b27]'
                      }`}
                    >
                      {agent.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Starter Blueprints */}
          <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 space-y-1">
            <div className="px-2.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Blueprints</span>
            </div>
            {BLUEPRINTS.map((bp) => (
              <button
                key={bp.label}
                type="button"
                onClick={() => applyBlueprint(bp)}
                className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-200/40 dark:hover:bg-[#151b27] truncate cursor-pointer"
              >
                {bp.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Selected Agent Card (Matching bottom-left profile footer) */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-full bg-amber-600 text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {(draft.name.trim()[0] || 'N').toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-medium text-slate-900 dark:text-white truncate">
                {draft.name.trim() || 'Unsaved Agent'}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate">
                {draft.model_alias}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => void saveAgentInternal()}
            disabled={saving}
            title="Save Agent"
            className="px-2.5 py-1 rounded-md bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-[11px] font-medium shrink-0 cursor-pointer"
          >
            {saving ? '...' : 'Save'}
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 min-w-0 overflow-y-auto">
        {statusMessage && (
          <div className="max-w-[880px] mx-auto px-6 pt-4">
            <div
              className={`px-3.5 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 ${
                statusMessage.type === 'ok'
                  ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                  : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              }`}
            >
              <span>{statusMessage.text}</span>
              <button
                type="button"
                onClick={() => setStatusMessage(null)}
                className="text-current opacity-70 hover:opacity-100 cursor-pointer shrink-0"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {/* VIEW 1: PLUGINS DIRECTORY (Matches Uploaded Screenshot Design) */}
        {activeSection === 'plugins' && (
          <div className="max-w-[880px] mx-auto px-6 py-8 space-y-7">
            {/* Heading Row */}
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                  Plugins
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Active agent:{' '}
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {draft.name.trim() || 'New Custom Agent'}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="font-mono">/{activeSlug}</span>
                </p>
              </div>

              <div className="flex items-center gap-2">
                {draft.connectors.some((c) => isGoogleWorkspaceUrl(c.endpoint_url)) &&
                  (googleToken ? (
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-200">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate max-w-[160px]">
                        {googleUser?.email || 'Google Connected'}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleGoogleSignOut()}
                        disabled={googleAuthLoading}
                        className="underline hover:opacity-80 cursor-pointer ml-1"
                      >
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <GoogleSignInButton
                      onClick={() => void handleGoogleSignIn()}
                      loading={googleAuthLoading}
                    />
                  ))}
                <button
                  type="button"
                  onClick={() => setActiveSection('runner')}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-[#151b27] text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Test in Chat
                </button>
                <button
                  type="button"
                  onClick={() => void saveAgentInternal()}
                  disabled={saving}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {saving ? 'Saving...' : selectedId !== null ? 'Save Agent' : 'Create Agent'}
                </button>
              </div>
            </div>

            {/* Search + Segmented Filter Tabs + Filter Button + Add ▾ Dropdown */}
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="relative flex-1 min-w-[210px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={pluginSearch}
                  onChange={(e) => setPluginSearch(e.target.value)}
                  placeholder="Search"
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 dark:focus:border-slate-600"
                />
              </div>

              <div className="flex items-center gap-0.5 p-1 rounded-lg bg-slate-100 dark:bg-[#0f131c] border border-slate-200/80 dark:border-slate-800">
                {(
                  [
                    { id: 'all', label: 'All' },
                    { id: 'connectors', label: 'Connectors' },
                    { id: 'skills', label: 'Skills' },
                    { id: 'tools', label: 'Tools' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPluginFilter(tab.id)}
                    className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      pluginFilter === tab.id
                        ? 'bg-white dark:bg-[#1a2232] text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setShowInstalledOnly((prev) => !prev)}
                title={showInstalledOnly ? 'Show Most used directory' : 'Show only Your plugins'}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  showInstalledOnly
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                    : 'bg-white dark:bg-[#0f131c] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-[#151b27]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAddMenuOpen((prev) => !prev)}
                  className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Add</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {addMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-60 rounded-xl bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 shadow-lg py-1.5 z-30">
                    <button
                      type="button"
                      onClick={openAddSkillModal}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#151b27] flex items-start gap-2.5 cursor-pointer"
                    >
                      <Zap className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Add Custom Skill
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Attach prompt instructions &amp; rules
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={openAddConnectorModal}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#151b27] flex items-start gap-2.5 cursor-pointer"
                    >
                      <Plug className="w-4 h-4 text-cyan-600 dark:text-cyan-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Add Custom Connector
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          REST API, Webhook, or MCP HTTP
                        </div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={openAddToolModal}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#151b27] flex items-start gap-2.5 cursor-pointer"
                    >
                      <Wrench className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Add Function Tool
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          OpenAI JSON schema definition
                        </div>
                      </div>
                    </button>

                    <div className="my-1 border-t border-slate-200 dark:border-slate-800" />

                    <button
                      type="button"
                      onClick={openUploadPluginModal}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#151b27] flex items-start gap-2.5 cursor-pointer"
                    >
                      <Upload className="w-4 h-4 text-violet-600 dark:text-violet-400 mt-0.5 shrink-0" />
                      <div>
                        <div className="text-xs font-semibold text-slate-900 dark:text-white">
                          Upload Plugin
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          Import .json, .md, OpenAPI, or MCP
                        </div>
                      </div>
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={openUploadPluginModal}
                title="Upload plugin (.json, .md, OpenAPI, or MCP)"
                className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f131c] hover:bg-slate-50 dark:hover:bg-[#151b27] text-xs font-medium text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload</span>
              </button>
            </div>

            {/* SECTION 1: Your plugins */}
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  Your plugins ({installedPlugins.length})
                </h2>
                {installedPlugins.length > 4 && (
                  <button
                    type="button"
                    onClick={() => setShowAllInstalled((prev) => !prev)}
                    className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer"
                  >
                    <span>{showAllInstalled ? 'Show less' : 'Show all'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {installedPlugins.length === 0 ? (
                <div className="py-6 border-t border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    No plugins installed on this agent yet. Pick from Most used below or click Add.
                  </span>
                  <button
                    type="button"
                    onClick={openAddSkillModal}
                    className="text-xs font-medium text-slate-900 dark:text-cyan-400 hover:underline cursor-pointer"
                  >
                    + Add first skill
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
                  {visibleInstalledPlugins.map((row) => (
                    <div
                      key={row.rowKey}
                      className="py-3 flex items-center justify-between gap-4 relative"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <PluginBrandIcon brandId={row.brandId} />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-sm font-medium text-slate-900 dark:text-white truncate">
                              {row.name}
                            </span>
                            <BadgeCheck className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                            {!row.enabled && (
                              <span className="text-[11px] text-slate-400 dark:text-slate-500">
                                · Paused
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {row.subtitle}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {row.kind === 'connector' && (
                          <button
                            type="button"
                            onClick={() => void testConnectorLive(row.item)}
                            disabled={testingConnector}
                            className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-[#151b27] text-[11px] text-slate-700 dark:text-slate-300 cursor-pointer"
                          >
                            Test
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() =>
                            setOpenRowMenuKey((prev) =>
                              prev === row.rowKey ? null : row.rowKey
                            )
                          }
                          aria-label={`Actions for ${row.name}`}
                          className="p-1.5 rounded-md text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#151b27] cursor-pointer"
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </button>

                        {openRowMenuKey === row.rowKey && (
                          <div className="absolute right-0 top-12 w-44 rounded-lg bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 shadow-lg py-1 z-20 text-xs">
                            {row.kind === 'connector' && (
                              <button
                                type="button"
                                onClick={() => openEditConnectorModal(row.item)}
                                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-[#151b27] text-slate-700 dark:text-slate-200 cursor-pointer"
                              >
                                Setup / Configure
                              </button>
                            )}
                            {row.kind !== 'tool' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setOpenRowMenuKey(null);
                                  void toggleInstalledRowEnabled(row);
                                }}
                                className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-[#151b27] text-slate-700 dark:text-slate-200 cursor-pointer"
                              >
                                {row.enabled ? 'Pause plugin' : 'Enable plugin'}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => exportInstalledRowJson(row)}
                              className="w-full text-left px-3 py-1.5 hover:bg-slate-50 dark:hover:bg-[#151b27] text-slate-700 dark:text-slate-200 cursor-pointer"
                            >
                              Export plugin JSON
                            </button>
                            <button
                              type="button"
                              onClick={() => void removeInstalledRow(row)}
                              className="w-full text-left px-3 py-1.5 hover:bg-rose-50 dark:hover:bg-rose-950/30 text-rose-600 dark:text-rose-400 cursor-pointer"
                            >
                              Remove
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* SECTION 2: Most used (Clean 2-Column Directory Grid matching screenshot) */}
            {!showInstalledOnly && (
              <section className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {pluginFilter === 'skills'
                      ? `Skills directory (${filteredDirectoryMatches.length})`
                      : pluginFilter === 'connectors'
                        ? `Connectors directory (${filteredDirectoryMatches.length})`
                        : pluginFilter === 'tools'
                          ? `Tools directory (${filteredDirectoryMatches.length})`
                          : 'Most used'}
                  </h2>
                  {pluginFilter === 'all' && pluginSearch.trim() === '' && filteredDirectoryMatches.length > 10 && (
                    <button
                      type="button"
                      onClick={() => setShowAllMostUsed((prev) => !prev)}
                      className="text-xs text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 cursor-pointer tabular-nums"
                    >
                      <span>
                        {showAllMostUsed
                          ? 'Show less'
                          : `Show all (${filteredDirectoryMatches.length})`}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {filteredDirectory.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
                    No matching plugins found. Click <strong className="font-semibold">Add</strong>{' '}
                    above to create a custom Skill, Connector, or Tool.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
                    {filteredDirectory.map((entry) => {
                      const installed = isDirectoryEntryInstalled(entry);
                      return (
                        <button
                          key={entry.key}
                          type="button"
                          onClick={() => void handleDirectoryClick(entry)}
                          className="text-left py-3.5 border-b border-slate-200/70 dark:border-slate-800/80 hover:bg-slate-50/70 dark:hover:bg-[#0f131c]/70 px-1.5 -mx-1.5 rounded-lg transition-colors flex items-start gap-3.5 cursor-pointer group"
                        >
                          <PluginBrandIcon brandId={entry.brandId} name={entry.name} />
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-sm font-medium text-slate-900 dark:text-white truncate">
                                  {entry.name}
                                </span>
                                <BadgeCheck className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                              </div>
                              <span
                                className={`text-[11px] font-medium shrink-0 ${
                                  installed
                                    ? 'text-emerald-700 dark:text-emerald-400'
                                    : 'text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white'
                                }`}
                              >
                                {installed
                                  ? 'Installed'
                                  : entry.instantAttach
                                    ? 'Attach'
                                    : 'Connect'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                              {entry.description}
                            </p>
                            <div className="text-[11px] text-slate-500 dark:text-slate-500 pt-0.5">
                              {entry.kind === 'connector'
                                ? `Connector · ${entry.vendor}`
                                : entry.vendor}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* VIEW 2: PROMPT & MODEL ROUTING */}
        {activeSection === 'prompt' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void saveAgentInternal();
            }}
            className="max-w-[780px] mx-auto px-6 py-8 space-y-6"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  Prompt &amp; Model Routing
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Configure agent identity, endpoint slug, target NexusGate model alias, and base instructions.
                </p>
              </div>
              {selectedId !== null && (
                <button
                  type="button"
                  onClick={() => void handleDeleteAgent()}
                  disabled={deleting}
                  className="px-3 py-1.5 rounded-lg border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{deleting ? 'Deleting...' : 'Delete Agent'}</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Agent Name
                </label>
                <input
                  type="text"
                  required
                  value={draft.name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDraft((prev) => ({
                      ...prev,
                      name: val,
                      slug: !slugTouched && selectedId === null ? slugifyName(val) : prev.slug,
                    }));
                  }}
                  placeholder="e.g. Nexus Workspace Assistant"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Endpoint Slug
                </label>
                <input
                  type="text"
                  required
                  value={draft.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setDraft((prev) => ({ ...prev, slug: e.target.value }));
                  }}
                  placeholder="e.g. nexus-assistant"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Role Label
                </label>
                <input
                  type="text"
                  value={draft.role}
                  onChange={(e) => setDraft((prev) => ({ ...prev, role: e.target.value }))}
                  placeholder="Assistant"
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Target Model Alias
                </label>
                <select
                  value={draft.model_alias}
                  onChange={(e) => setDraft((prev) => ({ ...prev, model_alias: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                >
                  {Array.from(new Set([draft.model_alias, ...aliases].filter(Boolean))).map(
                    (alias) => (
                      <option key={alias} value={alias}>
                        {alias}
                      </option>
                    )
                  )}
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Description
              </label>
              <input
                type="text"
                value={draft.description}
                onChange={(e) => setDraft((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Concise summary of this agent's purpose"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                System Instructions
              </label>
              <textarea
                rows={6}
                value={draft.system_prompt}
                onChange={(e) => setDraft((prev) => ({ ...prev, system_prompt: e.target.value }))}
                className="w-full p-3 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-slate-100 leading-relaxed focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-slate-700 dark:text-slate-300">Temperature</span>
                  <span className="font-mono tabular-nums">{draft.temperature.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={0.05}
                  value={draft.temperature}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, temperature: Number(e.target.value) }))
                  }
                  className="w-full accent-slate-900 dark:accent-cyan-500 cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                  Max Tokens
                </label>
                <input
                  type="number"
                  min={64}
                  max={128000}
                  step={64}
                  value={draft.max_tokens}
                  onChange={(e) =>
                    setDraft((prev) => ({ ...prev, max_tokens: Number(e.target.value) || 2048 }))
                  }
                  className="w-full px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 font-mono text-xs tabular-nums"
                />
              </div>

              <label className="flex items-center justify-end gap-2 pt-4 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.enabled}
                  onChange={(e) => setDraft((prev) => ({ ...prev, enabled: e.target.checked }))}
                  className="w-4 h-4 accent-slate-900 dark:accent-cyan-500"
                />
                <span>Endpoint Enabled</span>
              </label>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                Starter Prompts ({draft.starter_prompts.length}/8)
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStarterPrompt}
                  onChange={(e) => setNewStarterPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addStarterPrompt();
                    }
                  }}
                  placeholder="Add starter prompt..."
                  className="flex-1 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-300 dark:border-slate-700 text-xs"
                />
                <button
                  type="button"
                  onClick={addStarterPrompt}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
                >
                  Add
                </button>
              </div>
              {draft.starter_prompts.length > 0 && (
                <div className="space-y-1.5">
                  {draft.starter_prompts.map((p, i) => (
                    <div
                      key={`${i}-${p.slice(0, 12)}`}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 text-xs"
                    >
                      <span className="truncate">{p}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            starter_prompts: prev.starter_prompts.filter((_, idx) => idx !== i),
                          }))
                        }
                        className="text-rose-600 dark:text-rose-400 hover:underline shrink-0 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActiveSection('plugins')}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                Manage Plugins ({installedPlugins.length})
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-4 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{saving ? 'Saving...' : selectedId !== null ? 'Save Changes' : 'Create Agent'}</span>
              </button>
            </div>
          </form>
        )}

        {/* VIEW 3: LIVE CHAT TEST RUNNER & API ENDPOINT */}
        {activeSection === 'runner' && (
          <div className="max-w-[880px] mx-auto px-6 py-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                  {draft.name.trim() || 'Live Agent Runner'}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                  {draft.model_alias} · {draft.skills.filter((s) => s.enabled).length} skills ·{' '}
                  {parsedToolsCheck.count} tools ·{' '}
                  {draft.connectors.filter((c) => c.enabled).length} connectors
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {draft.connectors.some((c) => c.enabled && isGoogleWorkspaceUrl(c.endpoint_url)) &&
                  (googleToken ? (
                    <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-200">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate max-w-[140px]">
                        {googleUser?.email || 'Google Connected'}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleGoogleSignOut()}
                        disabled={googleAuthLoading}
                        className="underline hover:opacity-80 cursor-pointer ml-1"
                      >
                        Sign out
                      </button>
                    </div>
                  ) : (
                    <GoogleSignInButton
                      onClick={() => void handleGoogleSignIn()}
                      loading={googleAuthLoading}
                    />
                  ))}

                <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => setRunnerTab('chat')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                      runnerTab === 'chat'
                        ? 'bg-white dark:bg-[#1a2232] text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Live Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => setRunnerTab('api')}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                      runnerTab === 'api'
                        ? 'bg-white dark:bg-[#1a2232] text-slate-900 dark:text-white border border-slate-200/80 dark:border-slate-700'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    API &amp; cURL
                  </button>
                </div>
              </div>
            </div>

            {runnerTab === 'chat' ? (
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#0f131c] flex flex-col min-h-[500px]">
                <div className="flex-1 p-5 space-y-3 overflow-y-auto max-h-[460px]">
                  {chatHistory.length === 0 ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-10 h-10 mx-auto rounded-xl bg-slate-100 dark:bg-[#151b27] flex items-center justify-center">
                        <Bot className="w-5 h-5 text-slate-700 dark:text-slate-300" />
                      </div>
                      <div className="space-y-1 max-w-md mx-auto">
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          Test {draft.name.trim() || 'your AI Agent'} with live plugins
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Enabled Skills, Tools, and external Connectors run automatically server-side.
                        </p>
                      </div>
                      {draft.starter_prompts.length > 0 && (
                        <div className="max-w-lg mx-auto grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-left">
                          {draft.starter_prompts.map((prompt, idx) => (
                            <button
                              key={`${idx}-${prompt.slice(0, 10)}`}
                              type="button"
                              onClick={() => void runAgentChat(prompt)}
                              disabled={runningChat}
                              className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-[#151b27] text-xs text-slate-700 dark:text-slate-300 cursor-pointer"
                            >
                              {prompt}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    chatHistory.map((turn) => (
                      <div
                        key={turn.id}
                        className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                          turn.role === 'user'
                            ? 'bg-slate-50 dark:bg-[#151b27] border-slate-200 dark:border-slate-700 ml-8'
                            : 'bg-white dark:bg-[#090b10] border-slate-200 dark:border-slate-800 mr-4'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          <span className="uppercase font-semibold">
                            {turn.role === 'user' ? 'You' : draft.name.trim() || 'Agent'}
                          </span>
                          {turn.meta && (
                            <span className="tabular-nums">
                              {turn.meta.provider} · {turn.meta.latency_ms ?? 0}ms ·{' '}
                              {turn.meta.total_tokens ?? 0} tok
                            </span>
                          )}
                        </div>
                        <div className="whitespace-pre-wrap text-slate-800 dark:text-slate-200 leading-relaxed">
                          {turn.content}
                        </div>

                        {turn.tool_traces && turn.tool_traces.length > 0 && (
                          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
                            {turn.tool_traces.map((trace, tIdx) => (
                              <div
                                key={`${trace.tool_name}-${tIdx}`}
                                className="px-2.5 py-1.5 rounded-md bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 text-[11px] font-mono tabular-nums"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span
                                    className={
                                      trace.ok
                                        ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                        : 'text-rose-600 dark:text-rose-400 font-semibold'
                                    }
                                  >
                                    {trace.source === 'connector' ? 'Connector' : 'Built-in'} ·{' '}
                                    {trace.tool_name}
                                  </span>
                                  <span className="text-slate-500">
                                    {trace.status_code ? `HTTP ${trace.status_code} · ` : ''}
                                    {trace.latency_ms}ms
                                  </span>
                                </div>
                                <div className="text-slate-600 dark:text-slate-400 truncate">
                                  {trace.summary}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>

                <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 flex items-end gap-2">
                  {chatHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setChatHistory([])}
                      title="Clear conversation"
                      className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer shrink-0"
                    >
                      <Eraser className="w-4 h-4" />
                    </button>
                  )}
                  <textarea
                    rows={2}
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        void runAgentChat();
                      }
                    }}
                    placeholder="Message agent... (Enter to run)"
                    className="flex-1 p-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-700 text-xs focus:outline-none focus:border-slate-400 resize-none"
                  />
                  <button
                    type="button"
                    onClick={() => void runAgentChat()}
                    disabled={runningChat || !chatInput.trim()}
                    className="px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 disabled:opacity-50 text-white dark:text-slate-900 text-xs font-medium flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{runningChat ? 'Running...' : 'Run'}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-semibold">Dedicated Endpoint</div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800">
                    <code className="text-[11px] font-mono text-slate-800 dark:text-cyan-300 truncate flex-1">
                      POST {agentEndpoint}
                    </code>
                    <button
                      type="button"
                      onClick={() => copyText(agentEndpoint, 'endpoint')}
                      className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 text-[11px] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedKey === 'endpoint' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedKey === 'endpoint' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>cURL Request</span>
                    <button
                      type="button"
                      onClick={() => copyText(curlExample, 'curl')}
                      className="text-[11px] font-medium hover:underline cursor-pointer"
                    >
                      {copiedKey === 'curl' ? 'Copied' : 'Copy cURL'}
                    </button>
                  </div>
                  <pre className="p-3 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 font-mono text-[11px] overflow-x-auto leading-relaxed">
                    {curlExample}
                  </pre>
                </div>

                <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>JavaScript Fetch</span>
                    <button
                      type="button"
                      onClick={() => copyText(jsExample, 'js')}
                      className="text-[11px] font-medium hover:underline cursor-pointer"
                    >
                      {copiedKey === 'js' ? 'Copied' : 'Copy JS'}
                    </button>
                  </div>
                  <pre className="p-3 rounded-lg bg-slate-50 dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 font-mono text-[11px] overflow-x-auto leading-relaxed">
                    {jsExample}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* MODAL DIALOGS FOR ADD SKILL / CONNECT EXTERNAL API / ADD TOOL */}
      {activeModal !== null && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 dark:bg-black/70 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModal(null);
          }}
        >
          <div className="w-full max-w-lg rounded-xl bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                {activeModal === 'skill'
                  ? 'Add Custom Skill'
                  : activeModal === 'connector'
                    ? editingConnectorId
                      ? `Configure ${connectorForm.name}`
                      : connectorForm.name
                        ? `Connect ${connectorForm.name}`
                        : 'Add External Connector'
                    : activeModal === 'upload'
                      ? 'Upload Plugin'
                      : 'Add Function Tool'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-3.5 max-h-[75vh] overflow-y-auto">
              {/* SKILL MODAL */}
              {activeModal === 'skill' && (
                <>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Skill Name
                    </label>
                    <input
                      type="text"
                      value={customSkillName}
                      onChange={(e) => {
                        setCustomSkillName(e.target.value);
                        if (modalFeedback) setModalFeedback(null);
                      }}
                      placeholder="e.g. Bengali Support Writer"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Short Description (Optional)
                    </label>
                    <input
                      type="text"
                      value={customSkillDesc}
                      onChange={(e) => setCustomSkillDesc(e.target.value)}
                      placeholder="What does this skill specialize in?"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Prompt Instructions (Optional — auto-fills from name/description)
                    </label>
                    <textarea
                      rows={4}
                      value={customSkillInstructions}
                      onChange={(e) => setCustomSkillInstructions(e.target.value)}
                      placeholder="System directive injected automatically whenever this skill is enabled..."
                      className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs focus:outline-none focus:border-slate-900 dark:focus:border-cyan-500"
                    />
                  </div>
                </>
              )}

              {/* CONNECTOR MODAL */}
              {activeModal === 'connector' && (() => {
                const setupKind = getDirectSetupKind(
                  connectorForm.endpoint_url,
                  connectorForm.id || connectorForm.name
                );

                const applyAtlassianBasicAuth = (site: string, email: string, token: string) => {
                  const cleanSite = site
                    .trim()
                    .replace(/^https?:\/\//i, '')
                    .replace(/\/+$/, '');
                  setConnectorForm((prev) => {
                    const nextUrl = cleanSite
                      ? `https://${cleanSite}/rest/api/3/search/jql`
                      : prev.endpoint_url;
                    const nextAuth =
                      email.trim() && token.trim()
                        ? `Basic ${btoa(`${email.trim()}:${token.trim()}`)}`
                        : prev.auth_header_value;
                    return {
                      ...prev,
                      endpoint_url: nextUrl,
                      auth_header_name: 'Authorization',
                      auth_header_value: nextAuth,
                      clear_auth: false,
                    };
                  });
                };

                return (
                  <>
                    {/* DIRECT SETUP CARDS BY PROVIDER */}
                    {setupKind === 'google_workspace' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-0.5 min-w-0">
                            <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-1.5">
                              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span>Direct Google Account Connect</span>
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">
                              {googleToken
                                ? `Signed in as ${googleUser?.email || 'Google user'} (Drive, Gmail, Calendar, Sheets & Docs ready)`
                                : `Sign in once with Google to connect ${connectorForm.name || 'Workspace'} automatically.`}
                            </p>
                          </div>
                          {googleToken ? (
                            <button
                              type="button"
                              onClick={() => void handleGoogleSignOut()}
                              disabled={googleAuthLoading}
                              className="px-2.5 py-1.5 rounded-md border border-slate-300 dark:border-slate-700 hover:bg-white dark:hover:bg-[#151b27] text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
                            >
                              Sign out
                            </button>
                          ) : (
                            <GoogleSignInButton
                              onClick={() => void handleGoogleSignIn()}
                              loading={googleAuthLoading}
                            />
                          )}
                        </div>

                        {(connectorForm.endpoint_url.includes('sheets.googleapis.com') ||
                          connectorForm.endpoint_url.includes('docs.googleapis.com')) && (
                          <div className="space-y-1 pt-2 border-t border-slate-200/80 dark:border-slate-800">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              {connectorForm.endpoint_url.includes('sheets.googleapis.com')
                                ? 'Test Spreadsheet ID (Optional — leave blank to list your Google Sheets)'
                                : 'Test Document ID (Optional — leave blank to list your Google Docs)'}
                            </label>
                            <input
                              type="text"
                              value={directResourceId}
                              onChange={(e) => {
                                const val = e.target.value;
                                setDirectResourceId(val);
                                const isSheets = connectorForm.endpoint_url.includes('sheets.googleapis.com');
                                const clean = val.trim();
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  sampleArgsJson: clean
                                    ? JSON.stringify(
                                        isSheets ? { spreadsheetId: clean } : { documentId: clean },
                                        null,
                                        2
                                      )
                                    : '{}',
                                }));
                              }}
                              placeholder={
                                connectorForm.endpoint_url.includes('sheets.googleapis.com')
                                  ? 'Paste Spreadsheet ID or leave empty to list'
                                  : 'Paste Google Doc ID or leave empty to list'
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            />
                          </div>
                        )}
                      </div>
                    )}

                    {setupKind === 'slack' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Slack Setup
                          </div>
                          <a
                            href="https://api.slack.com/apps"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Open Slack Apps</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Paste either a Slack Bot Token (<span className="font-mono">xoxb-...</span>) or an Incoming Webhook URL (<span className="font-mono">https://hooks.slack.com/...</span>).
                        </p>
                        <input
                          type="text"
                          value={
                            connectorForm.endpoint_url.includes('hooks.slack.com')
                              ? connectorForm.endpoint_url
                              : connectorForm.auth_header_value
                          }
                          onChange={(e) => {
                            const val = e.target.value.trim();
                            if (val.startsWith('https://hooks.slack.com/')) {
                              setConnectorForm((prev) => ({
                                ...prev,
                                connector_type: 'webhook',
                                method: 'POST',
                                endpoint_url: val,
                                auth_header_value: '',
                                clear_auth: true,
                                sampleArgsJson: JSON.stringify(
                                  { text: 'Hello from NexusGate Agent!' },
                                  null,
                                  2
                                ),
                              }));
                            } else {
                              setConnectorForm((prev) => ({
                                ...prev,
                                endpoint_url: 'https://slack.com/api/chat.postMessage',
                                method: 'POST',
                                auth_header_name: 'Authorization',
                                auth_header_value: val,
                                clear_auth: false,
                                sampleArgsJson: '{}',
                              }));
                            }
                          }}
                          placeholder="xoxb-... OR https://hooks.slack.com/services/..."
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                        />
                      </div>
                    )}

                    {setupKind === 'notion' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Notion Setup
                          </div>
                          <a
                            href="https://www.notion.so/profile/integrations"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Create Integration Token</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Paste your Notion Internal Integration Secret (<span className="font-mono">ntn_...</span> or <span className="font-mono">secret_...</span>) and share desired pages with it.
                        </p>
                        <input
                          type="password"
                          value={connectorForm.auth_header_value}
                          onChange={(e) =>
                            setConnectorForm((prev) => ({
                              ...prev,
                              auth_header_name: 'Authorization',
                              auth_header_value: e.target.value,
                              clear_auth: false,
                              sampleArgsJson: JSON.stringify({ query: '' }, null, 2),
                            }))
                          }
                          placeholder={
                            connectorForm.has_auth && !connectorForm.clear_auth
                              ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                              : 'ntn_... or secret_...'
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                        />
                      </div>
                    )}

                    {setupKind === 'figma' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Figma Setup
                          </div>
                          <a
                            href="https://www.figma.com/settings"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Get Personal Access Token</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="space-y-2">
                          <input
                            type="password"
                            value={connectorForm.auth_header_value}
                            onChange={(e) =>
                              setConnectorForm((prev) => ({
                                ...prev,
                                auth_header_name: 'X-Figma-Token',
                                auth_header_value: e.target.value,
                                clear_auth: false,
                              }))
                            }
                            placeholder={
                              connectorForm.has_auth && !connectorForm.clear_auth
                                ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                                : 'Figma Personal Access Token (figd_...)'
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                          <input
                            type="text"
                            value={directResourceId}
                            onChange={(e) => {
                              const raw = e.target.value;
                              setDirectResourceId(raw);
                              const fileKey = extractFigmaFileKey(raw);
                              setConnectorForm((prev) => ({
                                ...prev,
                                sampleArgsJson: fileKey
                                  ? JSON.stringify({ file_key: fileKey }, null, 2)
                                  : '{}',
                              }));
                            }}
                            placeholder="Optional: Paste Figma File URL or Key (leave blank to verify token)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {setupKind === 'atlassian' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Jira / Atlassian Cloud Setup
                          </div>
                          <a
                            href="https://id.atlassian.com/manage-profile/security/api-tokens"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Create API Token</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          <input
                            type="text"
                            value={directAtlassianSite}
                            onChange={(e) => {
                              setDirectAtlassianSite(e.target.value);
                              applyAtlassianBasicAuth(
                                e.target.value,
                                directAtlassianEmail,
                                directAtlassianApiKey
                              );
                            }}
                            placeholder="your-team.atlassian.net"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input
                              type="email"
                              value={directAtlassianEmail}
                              onChange={(e) => {
                                setDirectAtlassianEmail(e.target.value);
                                applyAtlassianBasicAuth(
                                  directAtlassianSite,
                                  e.target.value,
                                  directAtlassianApiKey
                                );
                              }}
                              placeholder="Atlassian Account Email"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs"
                            />
                            <input
                              type="password"
                              value={directAtlassianApiKey}
                              onChange={(e) => {
                                setDirectAtlassianApiKey(e.target.value);
                                applyAtlassianBasicAuth(
                                  directAtlassianSite,
                                  directAtlassianEmail,
                                  e.target.value
                                );
                              }}
                              placeholder="Atlassian API Token"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {setupKind === 'microsoft_365' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Microsoft 365 Setup
                          </div>
                          <a
                            href="https://developer.microsoft.com/en-us/graph/graph-explorer"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Get Graph Token</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          {[
                            { label: 'Outlook Mail', url: 'https://graph.microsoft.com/v1.0/me/messages' },
                            { label: 'Calendar', url: 'https://graph.microsoft.com/v1.0/me/events' },
                            { label: 'OneDrive', url: 'https://graph.microsoft.com/v1.0/me/drive/root/children' },
                          ].map((opt) => (
                            <button
                              key={opt.url}
                              type="button"
                              onClick={() =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  method: 'GET',
                                  endpoint_url: opt.url,
                                }))
                              }
                              className={`px-2 py-1.5 rounded-md border text-[11px] font-medium cursor-pointer ${
                                connectorForm.endpoint_url === opt.url
                                  ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900 dark:border-white'
                                  : 'bg-white dark:bg-[#090b10] border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </div>
                        <input
                          type="password"
                          value={connectorForm.auth_header_value}
                          onChange={(e) =>
                            setConnectorForm((prev) => ({
                              ...prev,
                              auth_header_name: 'Authorization',
                              auth_header_value: e.target.value,
                              clear_auth: false,
                            }))
                          }
                          placeholder={
                            connectorForm.has_auth && !connectorForm.clear_auth
                              ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                              : 'Paste Microsoft Graph Access Token (eyJ...)'
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                        />
                      </div>
                    )}

                    {setupKind === 'canva' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct Canva Connect Setup
                          </div>
                          <a
                            href="https://www.canva.com/developers/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Canva Developer Portal</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <input
                          type="password"
                          value={connectorForm.auth_header_value}
                          onChange={(e) =>
                            setConnectorForm((prev) => ({
                              ...prev,
                              auth_header_name: 'Authorization',
                              auth_header_value: e.target.value,
                              clear_auth: false,
                            }))
                          }
                          placeholder={
                            connectorForm.has_auth && !connectorForm.clear_auth
                              ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                              : 'Paste Canva Connect Bearer Access Token'
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                        />
                      </div>
                    )}

                    {setupKind === 'bigquery' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct BigQuery Setup
                          </div>
                          <a
                            href="https://console.cloud.google.com/bigquery"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Open Cloud Console</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={directBigQueryProject}
                            onChange={(e) => {
                              const proj = e.target.value.trim();
                              setDirectBigQueryProject(e.target.value);
                              setConnectorForm((prev) => ({
                                ...prev,
                                method: 'POST',
                                endpoint_url: `https://bigquery.googleapis.com/bigquery/v2/projects/${proj || 'PROJECT_ID'}/queries`,
                                sampleArgsJson: JSON.stringify({ query: 'SELECT 1 AS ok' }, null, 2),
                              }));
                            }}
                            placeholder="GCP Project ID (e.g. my-prod-project)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                          <input
                            type="password"
                            value={connectorForm.auth_header_value}
                            onChange={(e) =>
                              setConnectorForm((prev) => ({
                                ...prev,
                                auth_header_name: 'Authorization',
                                auth_header_value: e.target.value,
                                clear_auth: false,
                              }))
                            }
                            placeholder={
                              connectorForm.has_auth && !connectorForm.clear_auth
                                ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                                : 'Cloud Access Token (gcloud auth print-access-token)'
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {setupKind === 'github' && (
                      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="text-xs font-semibold text-slate-900 dark:text-white">
                            Direct GitHub Setup
                          </div>
                          <a
                            href="https://github.com/settings/tokens"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] text-cyan-700 dark:text-cyan-400 hover:underline"
                          >
                            <span>Personal Access Token</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={directGithubRepo}
                            onChange={(e) => {
                              const repo = e.target.value.trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\/+$/, '');
                              setDirectGithubRepo(e.target.value);
                              if (repo) {
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  method: 'GET',
                                  endpoint_url: `https://api.github.com/repos/${repo}`,
                                }));
                              }
                            }}
                            placeholder="owner/repo (e.g. vercel/next.js)"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                          <input
                            type="password"
                            value={connectorForm.auth_header_value}
                            onChange={(e) =>
                              setConnectorForm((prev) => ({
                                ...prev,
                                auth_header_name: 'Authorization',
                                auth_header_value: e.target.value,
                                clear_auth: false,
                              }))
                            }
                            placeholder="Optional Token (ghp_...) for private repos"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                        </div>
                      </div>
                    )}

                    {setupKind === 'open_meteo' && (
                      <div className="p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900 space-y-2">
                        <div className="text-xs font-semibold text-emerald-900 dark:text-emerald-200">
                          Ready Immediately — No API Key Required
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            { label: 'Dhaka', latitude: 23.8103, longitude: 90.4125 },
                            { label: 'London', latitude: 51.5072, longitude: -0.1276 },
                            { label: 'New York', latitude: 40.7128, longitude: -74.006 },
                            { label: 'Tokyo', latitude: 35.6762, longitude: 139.6503 },
                          ].map((city) => (
                            <button
                              key={city.label}
                              type="button"
                              onClick={() =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  sampleArgsJson: JSON.stringify(
                                    { latitude: city.latitude, longitude: city.longitude, current_weather: true },
                                    null,
                                    2
                                  ),
                                }))
                              }
                              className="px-2.5 py-1 rounded-md bg-white dark:bg-[#090b10] border border-emerald-200 dark:border-emerald-800 text-[11px] font-medium text-emerald-800 dark:text-emerald-200 cursor-pointer"
                            >
                              Preset: {city.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* TOGGLE FOR ADVANCED TECHNICAL SETTINGS WHEN USING DIRECT SETUP */}
                    {setupKind !== 'custom' && (
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] text-slate-500 dark:text-slate-400 font-mono truncate max-w-[300px]">
                          {connectorForm.method} {connectorForm.endpoint_url}
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowAdvancedConnector((prev) => !prev)}
                          className="text-[11px] font-medium text-slate-700 dark:text-cyan-400 hover:underline cursor-pointer shrink-0"
                        >
                          {showAdvancedConnector ? 'Hide advanced settings' : 'Advanced settings'}
                        </button>
                      </div>
                    )}

                    {(showAdvancedConnector || setupKind === 'custom') && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              Connector Name
                            </label>
                            <input
                              type="text"
                              value={connectorForm.name}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  name: e.target.value,
                                  tool_name:
                                    !editingConnectorId && !prev.tool_name
                                      ? toToolIdentifier(e.target.value, '')
                                      : prev.tool_name,
                                }))
                              }
                              placeholder="e.g. Slack"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              Tool Identifier
                            </label>
                            <input
                              type="text"
                              value={connectorForm.tool_name}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({ ...prev, tool_name: e.target.value }))
                              }
                              placeholder="slack_post_message"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              Protocol
                            </label>
                            <select
                              value={connectorForm.connector_type}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  connector_type: e.target.value as ConnectorType,
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs"
                            >
                              <option value="rest_api">REST API</option>
                              <option value="webhook">Webhook</option>
                              <option value="mcp_http">MCP HTTP Bridge</option>
                              <option value="database_bridge">Database API</option>
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              HTTP Method
                            </label>
                            <select
                              value={connectorForm.method}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  method: e.target.value === 'GET' ? 'GET' : 'POST',
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            >
                              <option value="GET">GET</option>
                              <option value="POST">POST</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            Endpoint URL (HTTPS)
                          </label>
                          <input
                            type="url"
                            value={connectorForm.endpoint_url}
                            onChange={(e) => {
                              const nextUrl = e.target.value;
                              setConnectorForm((prev) => ({
                                ...prev,
                                endpoint_url: nextUrl,
                                method: normalizeConnectorMethod(nextUrl, prev.method),
                              }));
                            }}
                            placeholder="https://api.example.com/v1/..."
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                              Auth Header Name
                            </label>
                            <input
                              type="text"
                              value={connectorForm.auth_header_name}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  auth_header_name: e.target.value,
                                }))
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                                Bearer / API Key (Optional)
                              </label>
                              {connectorForm.has_auth && !connectorForm.clear_auth && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConnectorForm((prev) => ({
                                      ...prev,
                                      clear_auth: true,
                                      auth_header_value: '',
                                      has_auth: false,
                                    }))
                                  }
                                  className="text-[11px] text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                                >
                                  Clear secret
                                </button>
                              )}
                            </div>
                            <input
                              type="password"
                              value={connectorForm.auth_header_value}
                              onChange={(e) =>
                                setConnectorForm((prev) => ({
                                  ...prev,
                                  auth_header_value: e.target.value,
                                  clear_auth: false,
                                }))
                              }
                              placeholder={
                                connectorForm.has_auth && !connectorForm.clear_auth
                                  ? `Saved (${connectorForm.auth_header_masked || 'masked'})`
                                  : 'Bearer token...'
                              }
                              className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                            Parameters JSON Schema
                          </label>
                          <textarea
                            rows={3}
                            value={connectorForm.paramsSchemaJson}
                            onChange={(e) =>
                              setConnectorForm((prev) => ({ ...prev, paramsSchemaJson: e.target.value }))
                            }
                            className="w-full p-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-[11px]"
                          />
                        </div>
                      </>
                    )}

                    {connectorTestResult && (
                      <div
                        className={`p-3 rounded-lg border text-xs space-y-1 ${
                          connectorTestResult.ok
                            ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900'
                            : 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900'
                        }`}
                      >
                        <div className="flex justify-between font-mono text-[11px] tabular-nums">
                          <span
                            className={
                              connectorTestResult.ok
                                ? 'text-emerald-700 dark:text-emerald-300 font-semibold'
                                : 'text-rose-700 dark:text-rose-300 font-semibold'
                            }
                          >
                            {connectorTestResult.ok ? 'PASS' : 'FAILED'} · HTTP{' '}
                            {connectorTestResult.status_code ?? 'ERR'}
                          </span>
                          <span>{connectorTestResult.latency_ms}ms</span>
                        </div>
                        <pre className="p-2 rounded bg-white dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 font-mono text-[11px] max-h-28 overflow-auto">
                          {connectorTestResult.output}
                        </pre>
                      </div>
                    )}
                  </>
                );
              })()}

              {/* TOOL MODAL */}
              {activeModal === 'tool' && (
                <>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Function Name
                    </label>
                    <input
                      type="text"
                      value={quickToolName}
                      onChange={(e) => {
                        setQuickToolName(e.target.value);
                        if (modalFeedback) setModalFeedback(null);
                      }}
                      placeholder="e.g. lookup_order_status"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      Description
                    </label>
                    <input
                      type="text"
                      value={quickToolDesc}
                      onChange={(e) => setQuickToolDesc(e.target.value)}
                      placeholder="Explain when the agent should call this function"
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                      JSON Schema Parameters
                    </label>
                    <textarea
                      rows={5}
                      value={quickToolParams}
                      onChange={(e) => setQuickToolParams(e.target.value)}
                      className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-[11px]"
                    />
                  </div>
                </>
              )}

              {/* UPLOAD PLUGIN MODAL */}
              {activeModal === 'upload' && (
                <>
                  <label
                    onDragOver={(e) => {
                      e.preventDefault();
                      setUploadDragOver(true);
                    }}
                    onDragLeave={() => setUploadDragOver(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setUploadDragOver(false);
                      void handleUploadFileSelected(e.dataTransfer.files?.[0]);
                    }}
                    className={`block border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
                      uploadDragOver
                        ? 'border-cyan-500 bg-cyan-50/50 dark:bg-cyan-950/20'
                        : 'border-slate-300 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-600 bg-slate-50/70 dark:bg-[#090b10]'
                    }`}
                  >
                    <input
                      type="file"
                      accept=".json,.md,.markdown,.txt,application/json,text/markdown,text/plain"
                      className="hidden"
                      onChange={(e) => void handleUploadFileSelected(e.target.files?.[0])}
                    />
                    <Upload className="w-6 h-6 mx-auto text-slate-500 dark:text-slate-400 mb-2" />
                    <div className="text-xs font-semibold text-slate-900 dark:text-white">
                      {uploadFileName ? uploadFileName : 'Click to upload or drag & drop plugin file'}
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      Supports NexusGate Plugin JSON, MCP server config (<span className="font-mono">mcpServers</span>), OpenAPI JSON, or <span className="font-mono">SKILL.md</span>
                    </p>
                  </label>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
                        Or paste Plugin JSON / Markdown directly
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setUploadFileName('sample-plugin.json');
                          setUploadRawText(
                            JSON.stringify(
                              {
                                skills: [
                                  {
                                    name: 'Executive Brief Writer',
                                    description: 'Summarize long answers into 3 crisp bullet takeaways',
                                    instructions:
                                      'Always begin complex answers with a 3-bullet executive summary before details.',
                                  },
                                ],
                                connectors: [
                                  {
                                    name: 'IP Geolocation Lookup',
                                    connector_type: 'rest_api',
                                    method: 'GET',
                                    endpoint_url: 'https://ipapi.co/json/',
                                    tool_name: 'lookup_public_ip_geo',
                                    description: 'Look up public IP city, region, and ISP info.',
                                  },
                                ],
                              },
                              null,
                              2
                            )
                          );
                          setModalFeedback(null);
                        }}
                        className="text-[11px] font-medium text-cyan-700 dark:text-cyan-400 hover:underline cursor-pointer"
                      >
                        Load sample plugin
                      </button>
                    </div>
                    <textarea
                      rows={6}
                      value={uploadRawText}
                      onChange={(e) => {
                        setUploadRawText(e.target.value);
                        if (modalFeedback) setModalFeedback(null);
                      }}
                      placeholder='{"mcpServers": {...}} OR {"skills": [...], "connectors": [...]} OR # My Skill Instructions...'
                      className="w-full p-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-[11px]"
                    />
                  </div>

                  {uploadRawText.trim() && (
                    <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0c0f16] border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                      {parsedUploadImport.error ? (
                        <div className="text-rose-600 dark:text-rose-400">
                          {parsedUploadImport.error}
                        </div>
                      ) : (
                        <>
                          <div className="font-semibold text-slate-900 dark:text-white tabular-nums">
                            Ready to install: {parsedUploadImport.skills.length} skill(s) ·{' '}
                            {parsedUploadImport.connectors.length} connector(s) ·{' '}
                            {parsedUploadImport.tools.length} tool(s)
                          </div>
                          <ul className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                            {parsedUploadImport.skills.map((s) => (
                              <li key={s.id} className="truncate">
                                · Skill: <span className="font-medium">{s.name}</span>
                              </li>
                            ))}
                            {parsedUploadImport.connectors.map((c) => (
                              <li key={c.id} className="truncate">
                                · Connector: <span className="font-medium">{c.name}</span> ({c.method}{' '}
                                {c.endpoint_url})
                              </li>
                            ))}
                            {parsedUploadImport.tools.map((t) => (
                              <li key={t.function.name} className="truncate">
                                · Tool: <span className="font-mono">{t.function.name}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                      {parsedUploadImport.warnings.length > 0 && (
                        <div className="text-[11px] text-amber-700 dark:text-amber-300 space-y-0.5 pt-1 border-t border-slate-200 dark:border-slate-800">
                          {parsedUploadImport.warnings.map((w, idx) => (
                            <div key={idx}>{w}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {modalFeedback && (
                <div
                  className={`px-3 py-2 rounded-lg border text-xs ${
                    modalFeedback.type === 'ok'
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {modalFeedback.text}
                </div>
              )}
            </div>

            <div className="px-5 py-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2 bg-slate-50/70 dark:bg-[#0c0f16]">
              {activeModal === 'connector' && (
                <button
                  type="button"
                  onClick={() => void testConnectorLive()}
                  disabled={testingConnector || !connectorForm.endpoint_url.trim()}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium flex items-center gap-1.5 mr-auto cursor-pointer disabled:opacity-50"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>{testingConnector ? 'Testing...' : 'Test Connection'}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={() => {
                  if (activeModal === 'skill') void handleSubmitSkillModal();
                  else if (activeModal === 'connector') void handleSubmitConnectorModal();
                  else if (activeModal === 'upload') void handleSubmitUploadModal();
                  else void handleSubmitToolModal();
                }}
                className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-medium cursor-pointer"
              >
                {activeModal === 'skill'
                  ? 'Add Skill'
                  : activeModal === 'connector'
                    ? editingConnectorId
                      ? 'Save Connector'
                      : 'Connect'
                    : activeModal === 'upload'
                      ? 'Install Plugin'
                      : 'Add Tool'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
