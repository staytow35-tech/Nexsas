import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  MessageSquare,
  Play,
  RefreshCw,
  Square,
  Trash2,
  Wrench,
} from 'lucide-react';
import type { AppView } from './HomePage';

type GatewayProtocol = 'openai' | 'anthropic';
type InspectorTab = 'chat' | 'raw' | 'curl';

interface ChatTurn {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  toolCalls?: Array<{ name: string; argumentsText: string }>;
  error?: boolean;
}

interface AvailableModel {
  id: string;
  context_length?: number;
  supports_function_calling?: boolean;
}

interface PlaygroundMetrics {
  status: number | null;
  latencyMs: number | null;
  promptTokens: number | null;
  completionTokens: number | null;
  totalTokens: number | null;
  mode: string;
}

interface PlaygroundProps {
  liveOrigin: string;
  onNavigate: (view: AppView) => void;
}

const STORAGE_CLIENT_KEY = 'nexusgate_playground_client_key';

const SAMPLE_OPENAI_TOOL = {
  type: 'function',
  function: {
    name: 'get_current_weather',
    description: 'Get the current weather conditions for a city.',
    parameters: {
      $schema: 'http://json-schema.org/draft-07/schema#',
      type: 'object',
      additionalProperties: false,
      strict: true,
      properties: {
        location: { type: 'string', description: 'City and country, e.g. Dhaka, BD' },
        unit: { type: 'string', enum: ['celsius', 'fahrenheit'], default: 'celsius' },
      },
      required: ['location'],
    },
  },
};

const SAMPLE_ANTHROPIC_TOOL = {
  name: 'get_current_weather',
  description: 'Get the current weather conditions for a city.',
  input_schema: {
    $schema: 'http://json-schema.org/draft-07/schema#',
    type: 'object',
    additionalProperties: false,
    properties: {
      location: { type: 'string', description: 'City and country, e.g. Dhaka, BD' },
      unit: { type: 'string', enum: ['celsius', 'fahrenheit'], default: 'celsius' },
    },
    required: ['location'],
  },
};

const DEFAULT_TEST_KEY = 'sk-agent-playground-test-key-12345';

function extractReadableError(raw: unknown): string {
  if (!raw) return 'Unknown error';
  let cur = String(raw).trim();
  for (let i = 0; i < 3; i++) {
    if ((cur.startsWith('{') && cur.endsWith('}')) || (cur.startsWith('[') && cur.endsWith(']'))) {
      try {
        const obj = JSON.parse(cur) as Record<string, unknown>;
        if (typeof obj === 'string') {
          cur = (obj as string).trim();
          continue;
        }
        if (obj && typeof obj === 'object') {
          const innerErr = obj.error as Record<string, unknown> | string | undefined;
          if (typeof innerErr === 'string' && innerErr) {
            cur = innerErr.trim();
            continue;
          }
          if (innerErr && typeof innerErr === 'object' && typeof innerErr.message === 'string') {
            cur = innerErr.message.trim();
            continue;
          }
          if (typeof obj.message === 'string' && obj.message) {
            cur = obj.message.trim();
            continue;
          }
          if (typeof obj.detail === 'string' && obj.detail) {
            cur = obj.detail.trim();
            continue;
          }
        }
      } catch {
        break;
      }
    }
    break;
  }
  return cur;
}

function readPlaygroundKey(): string {
  try {
    return sessionStorage.getItem(STORAGE_CLIENT_KEY) || DEFAULT_TEST_KEY;
  } catch {
    return DEFAULT_TEST_KEY;
  }
}

function savePlaygroundKey(val: string) {
  try {
    if (val) {
      sessionStorage.setItem(STORAGE_CLIENT_KEY, val);
    } else {
      sessionStorage.removeItem(STORAGE_CLIENT_KEY);
    }
  } catch {
    /* ignore storage errors */
  }
}

export default function Playground({ liveOrigin, onNavigate }: PlaygroundProps) {
  const [protocol, setProtocol] = useState<GatewayProtocol>('openai');
  const [apiKey, setApiKey] = useState<string>(() => readPlaygroundKey());
  const [showKey, setShowKey] = useState<boolean>(false);
  const [modelAlias, setModelAlias] = useState<string>('agent-smart');
  const [availableModels, setAvailableModels] = useState<AvailableModel[]>([]);
  const [loadingModels, setLoadingModels] = useState<boolean>(false);
  const [modelsError, setModelsError] = useState<string>('');

  const [systemPrompt, setSystemPrompt] = useState<string>(
    'You are a concise, helpful engineering assistant.'
  );
  const [temperature, setTemperature] = useState<number>(0.7);
  const [maxTokens, setMaxTokens] = useState<number>(1024);
  const [streamMode, setStreamMode] = useState<boolean>(true);
  const [includeSampleTool, setIncludeSampleTool] = useState<boolean>(false);

  const [promptInput, setPromptInput] = useState<string>('');
  const [turns, setTurns] = useState<ChatTurn[]>([]);
  const [running, setRunning] = useState<boolean>(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('chat');
  const [rawOutput, setRawOutput] = useState<string>('');
  const [metrics, setMetrics] = useState<PlaygroundMetrics>({
    status: null,
    latencyMs: null,
    promptTokens: null,
    completionTokens: null,
    totalTokens: null,
    mode: '-',
  });
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);
  const [systemPromptApplied, setSystemPromptApplied] = useState<boolean>(true);
  const [systemPromptFeedback, setSystemPromptFeedback] = useState<string>('');
  const [generatingKey, setGeneratingKey] = useState<boolean>(false);

  const abortRef = useRef<AbortController | null>(null);

  const handleApiKeyChange = (val: string) => {
    setApiKey(val);
    savePlaygroundKey(val);
  };

  const applySystemPrompt = () => {
    setSystemPromptApplied(true);
    setSystemPromptFeedback('System prompt active!');
    window.setTimeout(() => setSystemPromptFeedback(''), 2500);
  };

  const applyAndResetThread = () => {
    setSystemPromptApplied(true);
    setTurns([]);
    setRawOutput('');
    setSystemPromptFeedback('Applied & started new thread!');
    window.setTimeout(() => setSystemPromptFeedback(''), 2500);
  };

  const quickCreatePlaygroundKey = async () => {
    const adminToken = sessionStorage.getItem('nexusgate_admin_token') || '';
    if (!adminToken) {
      handleApiKeyChange(DEFAULT_TEST_KEY);
      return;
    }
    setGeneratingKey(true);
    try {
      const res = await fetch('/admin/api/client-keys', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          label: 'Playground Test Key',
          tag: 'Testing',
          tag_color: 'amber',
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { raw_key?: string };
        if (data.raw_key) {
          handleApiKeyChange(data.raw_key);
        } else {
          handleApiKeyChange(DEFAULT_TEST_KEY);
        }
      } else {
        handleApiKeyChange(DEFAULT_TEST_KEY);
      }
    } catch {
      handleApiKeyChange(DEFAULT_TEST_KEY);
    } finally {
      setGeneratingKey(false);
    }
  };

  const fetchModels = async () => {
    setLoadingModels(true);
    setModelsError('');
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 10000);
      try {
        const headers: Record<string, string> = {};
        const trimmed = apiKey.trim();
        if (trimmed) {
          headers.Authorization = `Bearer ${trimmed}`;
        }
        const res = await fetch('/v1/models', {
          headers,
          signal: controller.signal,
        });
        const data = (await res.json().catch(() => ({}))) as {
          data?: AvailableModel[];
          detail?: string;
        };
        if (!res.ok) {
          throw new Error(data.detail || `HTTP ${res.status}`);
        }
        const list = Array.isArray(data.data) ? data.data : [];
        setAvailableModels(list);
        if (list.length > 0 && !list.some((m) => m.id === modelAlias)) {
          setModelAlias(list[0].id);
        }
      } finally {
        window.clearTimeout(timer);
      }
    } catch (err) {
      setModelsError((err as Error).message || 'Could not load model aliases');
    } finally {
      setLoadingModels(false);
    }
  };

  useEffect(() => {
    fetchModels();
  }, []);

  const stopRequest = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setRunning(false);
  };

  const buildPayload = (nextTurns: ChatTurn[]) => {
    const messages = nextTurns.map((t) => ({
      role: t.role,
      content: t.content,
    }));

    if (protocol === 'openai') {
      const openaiMessages = systemPrompt.trim()
        ? [{ role: 'system', content: systemPrompt.trim() }, ...messages]
        : messages;
      const body: Record<string, unknown> = {
        model: modelAlias.trim() || 'agent-smart',
        messages: openaiMessages,
        temperature,
        max_tokens: maxTokens,
        stream: streamMode,
      };
      if (includeSampleTool) {
        body.tools = [SAMPLE_OPENAI_TOOL];
      }
      return body;
    }

    const body: Record<string, unknown> = {
      model: modelAlias.trim() || 'agent-smart',
      max_tokens: maxTokens,
      temperature,
      stream: streamMode,
      messages,
    };
    if (systemPrompt.trim()) {
      body.system = systemPrompt.trim();
    }
    if (includeSampleTool) {
      body.tools = [SAMPLE_ANTHROPIC_TOOL];
    }
    return body;
  };

  const curlSnippet = useMemo(() => {
    const endpoint = protocol === 'openai' ? '/v1/chat/completions' : '/v1/messages';
    const sampleUserMsg = promptInput.trim() || 'Hello from NexusGate Playground!';
    const payload = buildPayload([
      ...turns.filter((t) => !t.error),
      { id: 'preview', role: 'user', content: sampleUserMsg },
    ]);
    const authHeader =
      protocol === 'openai'
        ? '-H "Authorization: Bearer sk-agent-YOUR_KEY"'
        : '-H "x-api-key: sk-agent-YOUR_KEY" \\\n  -H "anthropic-version: 2023-06-01"';
    return `curl -X POST "${liveOrigin}${endpoint}" \\\n  -H "Content-Type: application/json" \\\n  ${authHeader} \\\n  -d '${JSON.stringify(payload, null, 2)}'`;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [protocol, modelAlias, systemPrompt, temperature, maxTokens, streamMode, includeSampleTool, promptInput, turns, liveOrigin]);

  const sendPrompt = async (overridePrompt?: string) => {
    const text = (overridePrompt !== undefined ? overridePrompt : promptInput).trim();
    if (!text || running) return;

    const trimmedKey = apiKey.trim();
    if (!trimmedKey) {
      setTurns((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: 'assistant',
          content:
            'Missing Client API Key. Enter an sk-agent-... key on the left panel or create one in the Admin Console.',
          error: true,
        },
      ]);
      return;
    }

    const userTurn: ChatTurn = {
      id: `${Date.now()}-u`,
      role: 'user',
      content: text,
    };
    const assistantId = `${Date.now()}-a`;
    const historyForPayload = [...turns.filter((t) => !t.error), userTurn];

    setTurns([
      ...turns,
      userTurn,
      { id: assistantId, role: 'assistant', content: '' },
    ]);
    if (overridePrompt === undefined) {
      setPromptInput('');
    }
    setRunning(true);
    setRawOutput('');

    const started = performance.now();
    const controller = new AbortController();
    abortRef.current = controller;

    const endpoint = protocol === 'openai' ? '/v1/chat/completions' : '/v1/messages';
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (protocol === 'openai') {
      headers.Authorization = `Bearer ${trimmedKey}`;
    } else {
      headers['x-api-key'] = trimmedKey;
      headers['anthropic-version'] = '2023-06-01';
    }

    const body = buildPayload(historyForPayload);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errText = await res.text();
        let errMessage = `HTTP ${res.status}`;
        try {
          const parsed = JSON.parse(errText) as {
            detail?: string;
            error?: { message?: string } | string;
          };
          const cand =
            (typeof parsed.error === 'object' ? parsed.error?.message : parsed.error) ||
            parsed.detail ||
            errText;
          errMessage = extractReadableError(cand) || `HTTP ${res.status}`;
        } catch {
          if (errText) errMessage = extractReadableError(errText);
        }
        setRawOutput(errText || errMessage);
        setMetrics({
          status: res.status,
          latencyMs: Math.round(performance.now() - started),
          promptTokens: null,
          completionTokens: null,
          totalTokens: null,
          mode: streamMode ? 'SSE' : 'JSON',
        });
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId ? { ...t, content: errMessage, error: true } : t
          )
        );
        return;
      }

      if (!streamMode || !res.body) {
        const jsonData = (await res.json()) as Record<string, unknown>;
        setRawOutput(JSON.stringify(jsonData, null, 2));

        let replyText = '';
        const extractedTools: Array<{ name: string; argumentsText: string }> = [];
        let pTok: number | null = null;
        let cTok: number | null = null;
        let tTok: number | null = null;

        if (protocol === 'openai') {
          const choices = Array.isArray(jsonData.choices)
            ? (jsonData.choices as Array<{
                message?: {
                  content?: string | null;
                  tool_calls?: Array<{
                    function?: { name?: string; arguments?: string };
                  }>;
                };
              }>)
            : [];
          const msg = choices[0]?.message;
          replyText = msg?.content || '';
          if (Array.isArray(msg?.tool_calls)) {
            for (const tc of msg.tool_calls) {
              extractedTools.push({
                name: tc.function?.name || 'tool',
                argumentsText: tc.function?.arguments || '{}',
              });
            }
          }
          const usage = jsonData.usage as {
            prompt_tokens?: number;
            completion_tokens?: number;
            total_tokens?: number;
          };
          pTok = usage?.prompt_tokens ?? null;
          cTok = usage?.completion_tokens ?? null;
          tTok = usage?.total_tokens ?? null;
        } else {
          const blocks = Array.isArray(jsonData.content)
            ? (jsonData.content as Array<{
                type?: string;
                text?: string;
                name?: string;
                input?: unknown;
              }>)
            : [];
          for (const b of blocks) {
            if (b.type === 'text' && b.text) {
              replyText += b.text;
            } else if (b.type === 'tool_use') {
              extractedTools.push({
                name: b.name || 'tool_use',
                argumentsText: JSON.stringify(b.input ?? {}, null, 2),
              });
            }
          }
          const usage = jsonData.usage as {
            input_tokens?: number;
            output_tokens?: number;
          };
          pTok = usage?.input_tokens ?? null;
          cTok = usage?.output_tokens ?? null;
          tTok = pTok !== null && cTok !== null ? pTok + cTok : null;
        }

        setMetrics({
          status: res.status,
          latencyMs: Math.round(performance.now() - started),
          promptTokens: pTok,
          completionTokens: cTok,
          totalTokens: tTok,
          mode: 'JSON',
        });
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId
              ? {
                  ...t,
                  content:
                    replyText ||
                    (extractedTools.length > 0
                      ? 'Model invoked tool call(s) below.'
                      : '(Empty response)'),
                  toolCalls: extractedTools.length > 0 ? extractedTools : undefined,
                }
              : t
          )
        );
        return;
      }

      // Streaming SSE handling
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let assembledText = '';
      let rawLog = '';
      let pTok: number | null = null;
      let cTok: number | null = null;
      const toolMap = new Map<number, { name: string; argumentsText: string }>();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunkText = decoder.decode(value, { stream: true });
        rawLog += chunkText;
        buffer += chunkText;

        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith('data:')) continue;
          const payloadStr = line.slice(5).trim();
          if (!payloadStr || payloadStr === '[DONE]') continue;

          try {
            const evt = JSON.parse(payloadStr) as Record<string, unknown>;
            if (protocol === 'openai') {
              const choices = Array.isArray(evt.choices)
                ? (evt.choices as Array<{
                    delta?: {
                      content?: string;
                      tool_calls?: Array<{
                        index?: number;
                        function?: { name?: string; arguments?: string };
                      }>;
                    };
                  }>)
                : [];
              const delta = choices[0]?.delta;
              if (typeof delta?.content === 'string') {
                assembledText += delta.content;
              }
              if (Array.isArray(delta?.tool_calls)) {
                for (const tc of delta.tool_calls) {
                  const idx = tc.index ?? 0;
                  const existing = toolMap.get(idx) || { name: '', argumentsText: '' };
                  if (tc.function?.name) existing.name = tc.function.name;
                  if (tc.function?.arguments) existing.argumentsText += tc.function.arguments;
                  toolMap.set(idx, existing);
                }
              }
              const usage = evt.usage as {
                prompt_tokens?: number;
                completion_tokens?: number;
              };
              if (usage?.prompt_tokens) pTok = usage.prompt_tokens;
              if (usage?.completion_tokens) cTok = usage.completion_tokens;
            } else {
              const evtType = String(evt.type || '');
              if (evtType === 'content_block_start') {
                const cb = evt.content_block as { type?: string; name?: string } | undefined;
                if (cb?.type === 'tool_use') {
                  const idx = Number(evt.index ?? 0);
                  toolMap.set(idx, { name: cb.name || 'tool_use', argumentsText: '' });
                }
              } else if (evtType === 'content_block_delta') {
                const d = evt.delta as {
                  type?: string;
                  text?: string;
                  partial_json?: string;
                };
                if (d?.type === 'text_delta' && d.text) {
                  assembledText += d.text;
                } else if (d?.type === 'input_json_delta' && d.partial_json) {
                  const idx = Number(evt.index ?? 0);
                  const existing = toolMap.get(idx) || { name: 'tool_use', argumentsText: '' };
                  existing.argumentsText += d.partial_json;
                  toolMap.set(idx, existing);
                }
              } else if (evtType === 'message_start') {
                const m = evt.message as { usage?: { input_tokens?: number } } | undefined;
                if (m?.usage?.input_tokens) pTok = m.usage.input_tokens;
              } else if (evtType === 'message_delta') {
                const u = evt.usage as {
                  input_tokens?: number;
                  output_tokens?: number;
                } | undefined;
                if (u?.input_tokens) pTok = u.input_tokens;
                if (u?.output_tokens) cTok = u.output_tokens;
              }
            }
          } catch {
            /* ignore partial JSON fragments */
          }
        }

        const currentTools = Array.from(toolMap.values());
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId
              ? {
                  ...t,
                  content: assembledText,
                  toolCalls: currentTools.length > 0 ? currentTools : undefined,
                }
              : t
          )
        );
      }

      setRawOutput(rawLog.trim() || '(Stream completed)');
      const finalTools = Array.from(toolMap.values());
      setTurns((prev) =>
        prev.map((t) =>
          t.id === assistantId
            ? {
                ...t,
                content:
                  assembledText ||
                  (finalTools.length > 0
                    ? 'Model invoked tool call(s) below.'
                    : '(Empty stream)'),
                toolCalls: finalTools.length > 0 ? finalTools : undefined,
              }
            : t
        )
      );
      setMetrics({
        status: res.status,
        latencyMs: Math.round(performance.now() - started),
        promptTokens: pTok,
        completionTokens: cTok,
        totalTokens: pTok !== null && cTok !== null ? pTok + cTok : null,
        mode: 'SSE',
      });
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') {
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId
              ? { ...t, content: t.content || '(Request aborted)' }
              : t
          )
        );
      } else {
        const msg = (err as Error)?.message || 'Request failed';
        setTurns((prev) =>
          prev.map((t) =>
            t.id === assistantId ? { ...t, content: msg, error: true } : t
          )
        );
      }
    } finally {
      abortRef.current = null;
      setRunning(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Top Context Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              API Playground
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Test live requests against your gateway&apos;s OpenAI and Anthropic adapters with optional SSE streaming and tool schemas.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('console')}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
              <span>Manage Keys &amp; Aliases</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT CONFIGURATION RAIL */}
          <aside className="lg:col-span-4 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            {/* Protocol Segmented Switch */}
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-slate-700 dark:text-slate-300">
                Endpoint Protocol
              </label>
              <div className="grid grid-cols-2 gap-1 p-1 rounded-lg bg-slate-100 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setProtocol('openai')}
                  className={`py-2 px-2.5 rounded-md text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                    protocol === 'openai'
                      ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-slate-300 dark:border-slate-700 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  OpenAI /v1/chat
                </button>
                <button
                  type="button"
                  onClick={() => setProtocol('anthropic')}
                  className={`py-2 px-2.5 rounded-md text-xs font-medium transition whitespace-nowrap cursor-pointer ${
                    protocol === 'anthropic'
                      ? 'bg-white dark:bg-[#151b27] text-amber-700 dark:text-amber-300 border border-slate-300 dark:border-slate-700 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  Claude /v1/messages
                </button>
              </div>
            </div>

            {/* Client API Key */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Agent API Key
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={quickCreatePlaygroundKey}
                    disabled={generatingKey}
                    className="text-[11px] text-amber-700 dark:text-amber-300 hover:text-amber-600 dark:hover:text-amber-200 flex items-center gap-1 cursor-pointer"
                  >
                    <KeyRound className="w-3 h-3" />
                    <span>{generatingKey ? 'Generating...' : 'Auto-fill Key'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('console')}
                    className="text-[11px] text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 cursor-pointer"
                  >
                    Get key in Console
                  </button>
                </div>
              </div>
              <div className="relative">
                <input
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => handleApiKeyChange(e.target.value)}
                  placeholder="sk-agent-..."
                  className="w-full px-3 py-2 pr-14 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1 cursor-pointer"
                >
                  {showKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            {/* Model Alias */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                  Model Alias
                </label>
                <button
                  type="button"
                  onClick={fetchModels}
                  disabled={loadingModels}
                  className="text-[11px] text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 flex items-center gap-1 disabled:opacity-50 cursor-pointer"
                >
                  <RefreshCw className={`w-3 h-3 ${loadingModels ? 'animate-spin' : ''}`} />
                  <span>Load /v1/models</span>
                </button>
              </div>
              <input
                type="text"
                value={modelAlias}
                onChange={(e) => setModelAlias(e.target.value)}
                placeholder="agent-smart"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500"
              />
              {modelsError && <p className="text-[11px] text-rose-600 dark:text-rose-400">{modelsError}</p>}
              {availableModels.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {availableModels.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setModelAlias(m.id)}
                      className={`px-2 py-1 rounded text-[11px] font-mono border transition cursor-pointer ${
                        modelAlias === m.id
                          ? 'bg-cyan-50 dark:bg-cyan-500/15 border-cyan-400 dark:border-cyan-500/50 text-cyan-800 dark:text-cyan-300'
                          : 'bg-slate-50 dark:bg-[#090b10] border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      {m.id}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* System Prompt */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    System Prompt
                  </label>
                  {systemPromptApplied ? (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800/60 px-1.5 py-0.5 rounded">
                      <Check className="w-3 h-3" />
                      <span>Active / সাবমিট হয়েছে</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-300 dark:border-amber-800/60 px-1.5 py-0.5 rounded">
                      <span>Unsaved edit</span>
                    </span>
                  )}
                </div>
                {systemPromptFeedback && (
                  <span className="text-[11px] text-cyan-700 dark:text-cyan-300 font-medium">
                    {systemPromptFeedback}
                  </span>
                )}
              </div>
              <textarea
                rows={3}
                value={systemPrompt}
                onChange={(e) => {
                  setSystemPrompt(e.target.value);
                  setSystemPromptApplied(false);
                }}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    applySystemPrompt();
                  }
                }}
                placeholder="Optional system instructions"
                className="w-full px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-cyan-500"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={applySystemPrompt}
                    className="px-2.5 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply / Submit Prompt</span>
                  </button>
                  <button
                    type="button"
                    onClick={applyAndResetThread}
                    title="Apply system prompt and reset conversation for a clean start"
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition cursor-pointer"
                  >
                    <span>Apply &amp; New Thread</span>
                  </button>
                </div>
                <div className="flex items-center gap-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => {
                      setSystemPrompt('You are a concise, helpful engineering assistant.');
                      setSystemPromptApplied(true);
                      applySystemPrompt();
                    }}
                    className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-[#090b10] dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 cursor-pointer"
                  >
                    Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSystemPrompt('');
                      setSystemPromptApplied(true);
                      applySystemPrompt();
                    }}
                    className="px-2 py-1 rounded bg-slate-100 hover:bg-rose-50 dark:bg-[#090b10] dark:hover:bg-rose-950/40 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-rose-700 dark:hover:text-rose-300 cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            </div>

            {/* Parameters */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs text-slate-700 dark:text-slate-300 tabular-nums">
                  Temperature ({temperature.toFixed(1)})
                </label>
                <input
                  type="range"
                  min={0}
                  max={2}
                  step={0.1}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-cyan-600 dark:accent-cyan-500"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs text-slate-700 dark:text-slate-300">Max Tokens</label>
                <input
                  type="number"
                  min={64}
                  max={32768}
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value) || 1024)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white tabular-nums"
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-200 dark:border-slate-800">
              <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={streamMode}
                  onChange={(e) => setStreamMode(e.target.checked)}
                  className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-600 dark:text-cyan-500"
                />
                <span>Stream SSE Deltas (stream: true)</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeSampleTool}
                  onChange={(e) => setIncludeSampleTool(e.target.checked)}
                  className="rounded bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-600 text-cyan-600 dark:text-cyan-500"
                />
                <span>Attach sample weather tool schema</span>
              </label>
            </div>
          </aside>

          {/* RIGHT CONVERSATION & INSPECTOR PANEL */}
          <section className="lg:col-span-8 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col min-h-[600px]">
            {/* Inspector Top Bar */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#090b10] p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setInspectorTab('chat')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    inspectorTab === 'chat'
                      ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-slate-300 dark:border-slate-700 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Response Thread</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInspectorTab('raw')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    inspectorTab === 'raw'
                      ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-slate-300 dark:border-slate-700 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Raw Payload</span>
                </button>
                <button
                  type="button"
                  onClick={() => setInspectorTab('curl')}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap cursor-pointer ${
                    inspectorTab === 'curl'
                      ? 'bg-white dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300 border border-slate-300 dark:border-slate-700 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  cURL
                </button>
              </div>

              {/* Real Telemetry Summary */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                {metrics.status !== null && (
                  <span
                    className={
                      metrics.status < 300
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }
                  >
                    HTTP {metrics.status}
                  </span>
                )}
                {metrics.latencyMs !== null && <span>{metrics.latencyMs} ms</span>}
                {metrics.totalTokens !== null && <span>{metrics.totalTokens} tok</span>}
                {turns.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setTurns([]);
                      setRawOutput('');
                      setMetrics({
                        status: null,
                        latencyMs: null,
                        promptTokens: null,
                        completionTokens: null,
                        totalTokens: null,
                        mode: '-',
                      });
                    }}
                    className="text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-300 flex items-center gap-1 font-sans cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 p-4 overflow-y-auto max-h-[460px] space-y-4">
              {inspectorTab === 'chat' && (
                <>
                  {systemPrompt.trim() && (
                    <div className="rounded-lg p-3 bg-slate-50 dark:bg-[#151b27]/80 border border-cyan-200 dark:border-cyan-800/40 text-xs flex items-start justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-700/50">
                            Active System Prompt
                          </span>
                          <span className="text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1 font-medium">
                            <Check className="w-3 h-3" />
                            <span>Included in request payload</span>
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 font-mono text-[11px] whitespace-pre-wrap">
                          {systemPrompt}
                        </p>
                      </div>
                    </div>
                  )}

                  {turns.length === 0 ? (
                    <div className="h-full min-h-[280px] flex flex-col items-center justify-center text-center space-y-4 py-8">
                      <div className="space-y-1.5">
                        <div className="text-sm font-medium text-slate-900 dark:text-white">
                          Ready to test {protocol === 'openai' ? '/v1/chat/completions' : '/v1/messages'}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-400 max-w-md">
                          Enter a prompt below or click a quick test prompt to verify routing, token accounting, and SSE streaming.
                        </p>
                      </div>
                      <div className="flex flex-wrap justify-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            sendPrompt('Reply with a 2-sentence confirmation that the gateway routed this prompt.')
                          }
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 cursor-pointer"
                        >
                          Quick connectivity ping
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIncludeSampleTool(true);
                            setPromptInput('What is the weather in Dhaka right now? Use the weather tool.');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 cursor-pointer"
                        >
                          Prepare tool-call prompt
                        </button>
                      </div>
                    </div>
                  ) : (
                    turns.map((turn) => (
                      <div
                        key={turn.id}
                        className={`rounded-lg p-3.5 border text-sm leading-relaxed ${
                          turn.role === 'user'
                            ? 'bg-slate-100 dark:bg-[#151b27] border-slate-300 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 ml-8'
                            : turn.error
                            ? 'bg-rose-50 dark:bg-rose-950/35 border-rose-300 dark:border-rose-800/70 text-rose-800 dark:text-rose-200 mr-8'
                            : 'bg-slate-50 dark:bg-[#090b10] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 mr-8'
                        }`}
                      >
                        <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                          {turn.role === 'user'
                            ? 'User'
                            : turn.error
                            ? 'Gateway Error'
                            : `Assistant · ${modelAlias}`}
                        </div>
                        <div className="whitespace-pre-wrap break-words">
                          {turn.content || (running ? 'Streaming...' : '')}
                        </div>
                        {turn.error && turn.content.includes('Invalid or revoked client API key') && (
                          <div className="mt-3 pt-2.5 border-t border-rose-200 dark:border-rose-800/40 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={quickCreatePlaygroundKey}
                              disabled={generatingKey}
                              className="px-2.5 py-1 rounded bg-amber-100 hover:bg-amber-200 dark:bg-amber-500/20 dark:hover:bg-amber-500/30 text-amber-800 dark:text-amber-200 border border-amber-300 dark:border-amber-500/40 text-xs font-medium flex items-center gap-1.5 cursor-pointer"
                            >
                              <KeyRound className="w-3 h-3" />
                              <span>{generatingKey ? 'Generating...' : 'Auto-fill Active Key'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => onNavigate('console')}
                              className="text-xs text-cyan-700 dark:text-cyan-300 hover:underline cursor-pointer"
                            >
                              Open Admin Console
                            </button>
                          </div>
                        )}
                        {turn.toolCalls && turn.toolCalls.length > 0 && (
                          <div className="mt-3 space-y-2 pt-2.5 border-t border-slate-200 dark:border-slate-800">
                            {turn.toolCalls.map((tc, idx) => (
                              <div
                                key={idx}
                                className="p-2.5 rounded bg-white dark:bg-[#0f131c] border border-indigo-200 dark:border-indigo-500/30 text-xs font-mono"
                              >
                                <div className="text-indigo-700 dark:text-indigo-300 flex items-center gap-1.5 mb-1">
                                  <Wrench className="w-3.5 h-3.5" />
                                  <span>{tc.name}</span>
                                </div>
                                <pre className="text-slate-700 dark:text-slate-300 overflow-x-auto whitespace-pre-wrap">
                                  {tc.argumentsText}
                                </pre>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </>
              )}

              {inspectorTab === 'raw' && (
                <pre className="p-4 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-300 overflow-auto max-h-[410px] whitespace-pre-wrap">
                  {rawOutput || 'Send a request to inspect the raw JSON or SSE response frames.'}
                </pre>
              )}

              {inspectorTab === 'curl' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-600 dark:text-slate-400">
                      Equivalent cURL command for your current Playground settings
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(curlSnippet);
                        setCopiedCurl(true);
                        window.setTimeout(() => setCopiedCurl(false), 1500);
                      }}
                      className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedCurl ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedCurl ? 'Copied' : 'Copy cURL'}</span>
                    </button>
                  </div>
                  <pre className="p-4 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-cyan-700 dark:text-cyan-300 overflow-auto max-h-[380px]">
                    {curlSnippet}
                  </pre>
                </div>
              )}
            </div>

            {/* Prompt Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt();
              }}
              className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row gap-3 items-stretch sm:items-end"
            >
              <textarea
                rows={2}
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    sendPrompt();
                  }
                }}
                placeholder="Write a message to send through NexusGate (Ctrl/Cmd + Enter to send)..."
                className="flex-1 px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 resize-none"
              />
              {running ? (
                <button
                  type="button"
                  onClick={stopRequest}
                  className="px-5 py-2.5 rounded-lg bg-rose-700 hover:bg-rose-600 text-white text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Square className="w-3.5 h-3.5" />
                  <span>Stop</span>
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!promptInput.trim()}
                  className="px-5 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white text-xs font-medium flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>Send Request</span>
                </button>
              )}
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
