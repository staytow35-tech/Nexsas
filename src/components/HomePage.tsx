import { useState } from 'react';
import { ArrowRight, Bot, Check, Copy, Cpu, Play, ShieldCheck, Terminal } from 'lucide-react';
import heroGatewayImg from '../assets/images/hero_gateway_mesh_1796440728057.jpg';

export type AppView = 'home' | 'agents' | 'playground' | 'console' | 'dashboard' | 'files' | 'deploy';

interface HomePageProps {
  liveOrigin: string;
  onNavigate: (view: AppView) => void;
}

export default function HomePage({ liveOrigin, onNavigate }: HomePageProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string>('');

  const copySnippet = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    window.setTimeout(() => setCopiedKey(''), 1600);
  };

  const claudeSnippet = `export ANTHROPIC_BASE_URL="${liveOrigin}"
export ANTHROPIC_AUTH_TOKEN="sk-agent-YOUR_KEY"
export ANTHROPIC_MODEL="agent-smart"
claude`;

  const openaiSnippet = `Base URL : ${liveOrigin}/v1
API Key  : sk-agent-YOUR_KEY
Model ID : agent-smart`;

  return (
    <div className="flex-1 bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100 transition-colors duration-150">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* SECTION 1: HERO SPLIT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 tracking-wide">
                <span>Self-Hosted AI API Gateway</span>
                <span aria-hidden="true">·</span>
                <span>OpenAI &amp; Anthropic Compatible</span>
                <span aria-hidden="true">·</span>
                <span>Python FastAPI + Cloud Run</span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-2xl"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', textWrap: 'balance' }}
              >
                One resilient router for every AI model and coding agent.
              </h1>

              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                Connect Gemini, Groq, OpenRouter, Cerebras, Anthropic, and local Ollama behind a
                single unified API. Rotate free-tier keys automatically on rate limits, sanitize strict
                tool schemas, and stream seamlessly into Claude Code, Cursor, Cline, and OpenClaw.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('console')}
                className="px-6 py-3 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Admin Console</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('agents')}
                className="px-5 py-3 rounded-lg bg-white hover:bg-slate-100 dark:bg-[#0f131c] dark:hover:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bot className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                <span>Build AI Agent</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('playground')}
                className="px-4 py-3 rounded-lg text-slate-700 hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300 text-sm font-medium transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Play className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>API Playground</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f131c] relative">
              {!imgFailed ? (
                <img
                  src={heroGatewayImg}
                  alt="Modular obsidian AI inference routing hardware with precision optical waveguides"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-cover min-h-[260px] lg:min-h-[360px]"
                />
              ) : (
                <div className="w-full h-full min-h-[260px] lg:min-h-[360px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-slate-100 via-white to-slate-200 dark:from-[#0f131c] dark:via-[#131926] dark:to-[#090b10] text-center space-y-3">
                  <Cpu className="w-10 h-10 text-cyan-600 dark:text-cyan-400" />
                  <div className="font-display text-lg font-medium text-slate-900 dark:text-white">
                    NexusGate Routing Core
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xs">
                    Multi-protocol inference proxy with round-robin key pools and automatic context fallback.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* SECTION 2: 4-COLUMN GATEWAY SPECS STRIP */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800/90 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800/90">
          <div className="py-6 sm:pr-6 space-y-1.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Protocol Translation</div>
            <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              OpenAI &amp; Anthropic
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Native <code className="text-slate-800 dark:text-slate-200">/v1/chat/completions</code>,{' '}
              <code className="text-slate-800 dark:text-slate-200">/v1/messages</code>, and{' '}
              <code className="text-slate-800 dark:text-slate-200">/v1/models</code> SSE streams.
            </p>
          </div>

          <div className="py-6 sm:px-6 space-y-1.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Rate-Limit Resilience</div>
            <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              Multi-Key Pool
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Round-robin rotation across provider keys with automatic HTTP 429 cooldown timers.
            </p>
          </div>

          <div className="py-6 sm:px-6 space-y-1.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Agent Tool Calling</div>
            <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              JSON Schema Cleaner
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Resolves <code className="text-slate-800 dark:text-slate-200">$defs</code> and{' '}
              <code className="text-slate-800 dark:text-slate-200">anyOf</code> nullables before reaching Gemini.
            </p>
          </div>

          <div className="py-6 sm:pl-6 space-y-1.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Hybrid Persistence</div>
            <div className="font-display text-2xl font-semibold text-slate-900 dark:text-white tabular-nums">
              SQLite &amp; Postgres
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Runs locally with zero external setup or scales to PostgreSQL on Cloud Run.
            </p>
          </div>
        </section>

        {/* SECTION 3: ASYMMETRIC CAPABILITIES BENTO */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Built for production coding agents
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-2xl">
                Every subsystem is wired live in this workspace and exported as clean, standalone FastAPI modules.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('files')}
              className="text-xs font-medium text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inspect 12 Python Source Files</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
                  01. Dynamic Provider Registry &amp; Alias Routing
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Context-threshold routing with zero dropped streams
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                  Register any upstream endpoint via the Admin Sidebar, attach multiple free or paid
                  keys per provider, and map unified aliases like{' '}
                  <code className="text-cyan-700 dark:text-cyan-300">agent-smart</code> to priority-ordered fallback chains.
                  Requests exceeding a primary model&apos;s token budget automatically spill over to high-context models like Gemini 2.5 Flash.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>Auto-fetch /models</span>
                  <span aria-hidden="true">·</span>
                  <span>Real-time provider error telemetry</span>
                  <span aria-hidden="true">·</span>
                  <span>Safe tool-pair trimming</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('console')}
                  className="text-xs font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Configure Providers</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-amber-700 dark:text-amber-300">
                  02. Interactive Schema Sanitizer
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Eliminate HTTP 400 tool errors
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Automatically strips <code className="text-slate-800 dark:text-slate-200">$schema</code>,{' '}
                  <code className="text-slate-800 dark:text-slate-200">additionalProperties</code>, and{' '}
                  <code className="text-slate-800 dark:text-slate-200">strict</code> while flattening{' '}
                  <code className="text-slate-800 dark:text-slate-200">$ref</code> definitions for strict Gemini APIs.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">Pydantic / Zod / MCP</span>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="text-xs font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>Open Sanitizer Lab</span>
                </button>
              </div>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  03. Live API Playground
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Test OpenAI &amp; Anthropic calls live
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Verify alias routing, streaming SSE deltas, tool-call responses, latency, and
                  generated cURL snippets directly inside the browser before wiring your IDE.
                </p>
              </div>
              <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">Streaming + Raw JSON</span>
                <button
                  type="button"
                  onClick={() => onNavigate('playground')}
                  className="text-xs font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Open Playground</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-indigo-700 dark:text-indigo-300">
                  04. Scoped Agent Keys, Tags &amp; Live Audit Telemetry
                </div>
                <h3 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
                  Full visibility across Claude Code, OpenClaw, Cline, and Cursor
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[65ch]">
                  Issue scoped <code className="text-cyan-700 dark:text-cyan-300">sk-agent-...</code> keys with optional
                  RPM limits, color-coded environment tags, and automatic expiry countdowns. Watch
                  every request stream into Live Logs and export full audit trails to CSV in one click.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-slate-800/80">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>Auto-revoking expiry</span>
                  <span aria-hidden="true">·</span>
                  <span>Tag filter bar</span>
                  <span aria-hidden="true">·</span>
                  <span>CSV log export</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('deploy')}
                  className="text-xs font-medium text-slate-900 dark:text-white hover:text-cyan-700 dark:hover:text-cyan-300 flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Terminal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>Cloud Run &amp; Agent Setup</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: QUICK CONNECT SNIPPETS */}
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Connect your agent in 30 seconds
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Generate an <code className="text-slate-800 dark:text-slate-300">sk-agent-...</code> key in the Admin Console, then point your client to this live endpoint.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Claude Code (Anthropic Messages API)
                </div>
                <button
                  type="button"
                  onClick={() => copySnippet(claudeSnippet, 'claude')}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'claude' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-emerald-700 dark:text-emerald-300 overflow-x-auto leading-relaxed">
                {claudeSnippet}
              </pre>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  OpenClaw · Cline · Roo Code · Cursor
                </div>
                <button
                  type="button"
                  onClick={() => copySnippet(openaiSnippet, 'openai')}
                  className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedKey === 'openai' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-cyan-700 dark:text-cyan-300 overflow-x-auto leading-relaxed">
                {openaiSnippet}
              </pre>
            </div>
          </div>
        </section>

        {/* QUIET FOOTER */}
        <footer className="pt-8 border-t border-slate-200 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-display font-medium text-slate-700 dark:text-slate-300">NexusGate</span>
            <span aria-hidden="true">·</span>
            <span>Self-Hosted AI API Gateway &amp; Smart Router</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('agents')}
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              Agent Builder
            </button>
            <button
              type="button"
              onClick={() => onNavigate('playground')}
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              Playground
            </button>
            <button
              type="button"
              onClick={() => onNavigate('console')}
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              Admin Console
            </button>
            <button
              type="button"
              onClick={() => onNavigate('files')}
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              Python Source
            </button>
            <button
              type="button"
              onClick={() => onNavigate('deploy')}
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors cursor-pointer"
            >
              Cloud Run Guide
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}
