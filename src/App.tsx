import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode,
  FolderTree,
  Menu,
  Moon,
  Rocket,
  ShieldCheck,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import AgentBuilder from './components/AgentBuilder';
import HomePage, { type AppView } from './components/HomePage';
import LiveConsole from './components/LiveConsole';
import Playground from './components/Playground';

import mainPy from '../main.py?raw';
import databasePy from '../database.py?raw';
import modelsPy from '../models.py?raw';
import routerEnginePy from '../router_engine.py?raw';
import schemaSanitizerPy from '../schema_sanitizer.py?raw';
import anthropicAdapterPy from '../anthropic_adapter.py?raw';
import indexHtml from '../templates/index.html?raw';
import requirementsTxt from '../requirements.txt?raw';
import dockerfileTxt from '../Dockerfile?raw';
import envExampleTxt from '../.env.example?raw';
import gitignoreTxt from '../.gitignore?raw';
import readmeMd from '../README.md?raw';

interface ProjectFile {
  path: string;
  label: string;
  role: string;
  content: string;
}

const PROJECT_FILES: ProjectFile[] = [
  {
    path: 'main.py',
    label: 'main.py',
    role: 'FastAPI server, auth, /v1/* gateway & Admin API',
    content: mainPy,
  },
  {
    path: 'router_engine.py',
    label: 'router_engine.py',
    role: 'Key rotation, 429 cooldown, token estimation & fallback',
    content: routerEnginePy,
  },
  {
    path: 'anthropic_adapter.py',
    label: 'anthropic_adapter.py',
    role: 'Bidirectional /v1/messages <-> OpenAI translator',
    content: anthropicAdapterPy,
  },
  {
    path: 'schema_sanitizer.py',
    label: 'schema_sanitizer.py',
    role: 'Tool call JSON Schema cleaner for Gemini & strict APIs',
    content: schemaSanitizerPy,
  },
  {
    path: 'models.py',
    label: 'models.py',
    role: 'SQLAlchemy ORM tables & Pydantic v2 schemas',
    content: modelsPy,
  },
  {
    path: 'database.py',
    label: 'database.py',
    role: 'Hybrid async SQLAlchemy (SQLite + PostgreSQL)',
    content: databasePy,
  },
  {
    path: 'templates/index.html',
    label: 'templates/index.html',
    role: 'Dark-mode Admin Dashboard (Tailwind CDN + Alpine.js)',
    content: indexHtml,
  },
  {
    path: 'requirements.txt',
    label: 'requirements.txt',
    role: 'Pinned Python runtime dependencies',
    content: requirementsTxt,
  },
  {
    path: 'Dockerfile',
    label: 'Dockerfile',
    role: 'Slim Cloud Run container (0.0.0.0:${PORT:-8080})',
    content: dockerfileTxt,
  },
  {
    path: '.env.example',
    label: '.env.example',
    role: 'Environment configuration template',
    content: envExampleTxt,
  },
  {
    path: '.gitignore',
    label: '.gitignore',
    role: 'Ignore rules for Python, SQLite & secrets',
    content: gitignoreTxt,
  },
  {
    path: 'README.md',
    label: 'README.md',
    role: 'Local, Docker, Cloud Run & agent setup guide',
    content: readmeMd,
  },
];

const DEFAULT_SAMPLE_SCHEMA = JSON.stringify(
  {
    $schema: 'http://json-schema.org/draft-07/schema#',
    type: 'object',
    additionalProperties: false,
    strict: true,
    $defs: {
      FileTarget: {
        type: 'object',
        additionalProperties: false,
        properties: {
          path: { type: 'string', description: 'Relative workspace file path' },
          line_limit: { anyOf: [{ type: 'integer' }, { type: 'null' }], default: 200 },
        },
        required: ['path'],
      },
    },
    properties: {
      target: { $ref: '#/$defs/FileTarget' },
      mode: { const: 'read_only' },
    },
    required: ['target', 'mode'],
  },
  null,
  2
);

function sanitizePreviewForGemini(input: unknown): unknown {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { type: 'string' };
  }
  const root = input as Record<string, unknown>;
  const defs: Record<string, unknown> = {
    ...((root.$defs as Record<string, unknown>) || {}),
    ...((root.definitions as Record<string, unknown>) || {}),
  };
  const stripKeys = new Set([
    '$schema',
    '$id',
    '$comment',
    '$defs',
    'definitions',
    'additionalProperties',
    'strict',
    'examples',
    'if',
    'then',
    'else',
    'not',
    'allOf',
    'exclusiveMinimum',
    'exclusiveMaximum',
  ]);

  const walk = (node: unknown, seen = new Set<string>()): Record<string, unknown> => {
    if (!node || typeof node !== 'object' || Array.isArray(node)) {
      return { type: 'string' };
    }
    let work: Record<string, unknown> = { ...(node as Record<string, unknown>) };

    if (typeof work.$ref === 'string') {
      const ref = work.$ref;
      delete work.$ref;
      if (!seen.has(ref) && ref.startsWith('#/')) {
        const parts = ref.slice(2).split('/');
        const target = parts.length >= 2 ? defs[parts[1]] : undefined;
        if (target && typeof target === 'object') {
          seen.add(ref);
          work = { ...(target as Record<string, unknown>), ...work };
        }
      }
    }

    let nullable = false;
    for (const unionKey of ['anyOf', 'oneOf']) {
      if (Array.isArray(work[unionKey])) {
        const branches = work[unionKey] as Record<string, unknown>[];
        delete work[unionKey];
        const nonNull = branches.filter((b) => b && b.type !== 'null');
        if (nonNull.length < branches.length) nullable = true;
        if (nonNull[0]) work = { ...nonNull[0], ...work };
      }
    }

    if ('const' in work) {
      const c = work.const;
      delete work.const;
      if (c !== null && c !== undefined) {
        work.enum = [String(c)];
        if (!work.type) work.type = typeof c === 'number' ? 'number' : typeof c === 'boolean' ? 'boolean' : 'string';
      }
    }

    if ('default' in work) {
      const def = work.default;
      delete work.default;
      if (def !== null && def !== undefined && typeof def !== 'object') {
        const desc = String(work.description || '').trim();
        work.description = `${desc} (default: ${def})`.trim();
      }
    }

    for (const k of stripKeys) delete work[k];

    if (!work.type) {
      work.type = work.properties ? 'object' : work.items ? 'array' : 'string';
    }

    if (work.type === 'object' && work.properties && typeof work.properties === 'object') {
      const nextProps: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(work.properties as Record<string, unknown>)) {
        nextProps[k] = walk(v, new Set(seen));
      }
      work.properties = nextProps;
    }
    if (work.type === 'array' && work.items) {
      work.items = walk(work.items, new Set(seen));
    }
    if (nullable) work.nullable = true;
    return work;
  };

  return walk(root);
}

const THEME_STORAGE_KEY = 'nexusgate_theme';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [activeView, setActiveView] = useState<AppView>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedPath, setSelectedPath] = useState<string>('main.py');
  const [copiedKey, setCopiedKey] = useState<string>('');
  const [schemaInput, setSchemaInput] = useState<string>(DEFAULT_SAMPLE_SCHEMA);
  const liveOrigin = typeof window !== 'undefined' ? window.location.origin : 'http://localhost:3000';

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.classList.toggle('light', !isDark);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* ignore storage errors */
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navigateTo = (view: AppView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const selectedFile = useMemo(
    () => PROJECT_FILES.find((f) => f.path === selectedPath) || PROJECT_FILES[0],
    [selectedPath]
  );

  const sanitizedPreview = useMemo(() => {
    try {
      const parsed = JSON.parse(schemaInput);
      return { ok: true, output: JSON.stringify(sanitizePreviewForGemini(parsed), null, 2) };
    } catch (err) {
      return { ok: false, output: `JSON Parse Error: ${(err as Error).message}` };
    }
  }, [schemaInput]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1800);
  };

  const downloadFile = (file: ProjectFile) => {
    const blob = new Blob([file.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.path.split('/').pop() || 'file.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#090b10] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-150">
      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="border-b border-slate-200 dark:border-slate-800/90 bg-white/95 dark:bg-[#0f131c]/95 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            NexusGate
          </button>

          {/* Zone 2: Clean single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'home'
                  ? 'border-cyan-600 dark:border-cyan-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => navigateTo('agents')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'agents'
                  ? 'border-cyan-600 dark:border-cyan-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Agent Builder
            </button>
            <button
              type="button"
              onClick={() => navigateTo('playground')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'playground'
                  ? 'border-cyan-600 dark:border-cyan-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Playground
            </button>
            <button
              type="button"
              onClick={() => navigateTo('dashboard')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'dashboard'
                  ? 'border-cyan-600 dark:border-cyan-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Sanitizer Lab
            </button>
            <button
              type="button"
              onClick={() => navigateTo('deploy')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'deploy' || activeView === 'files'
                  ? 'border-cyan-600 dark:border-cyan-400 text-slate-900 dark:text-white'
                  : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              Deploy Guide
            </button>
          </nav>

          {/* Zone 3: Theme Toggle + Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('console')}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'console'
                  ? 'bg-cyan-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-semibold'
                  : 'bg-cyan-600 hover:bg-cyan-500 text-white'
              }`}
            >
              Admin Console
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-[#151b27] border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f131c] px-4 py-3 flex flex-col gap-1">
            {(
              [
                ['home', 'Home'],
                ['agents', 'Agent Builder'],
                ['playground', 'Playground'],
                ['console', 'Admin Console'],
                ['dashboard', 'Sanitizer Lab'],
                ['files', 'Python Source'],
                ['deploy', 'Deploy Guide'],
              ] as Array<[AppView, string]>
            ).map(([viewKey, label]) => (
              <button
                key={viewKey}
                type="button"
                onClick={() => navigateTo(viewKey)}
                className={`text-left px-3 py-2.5 rounded-lg text-xs font-medium ${
                  activeView === viewKey
                    ? 'bg-slate-100 dark:bg-[#151b27] text-cyan-700 dark:text-cyan-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/70 dark:hover:bg-[#151b27]/60'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main
        className={
          activeView === 'console' ||
          activeView === 'home' ||
          activeView === 'playground' ||
          activeView === 'agents'
            ? 'flex-1 flex flex-col'
            : 'max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1'
        }
      >
        {/* HOME PAGE */}
        {activeView === 'home' && <HomePage liveOrigin={liveOrigin} onNavigate={navigateTo} />}

        {/* AI AGENT BUILDER */}
        {activeView === 'agents' && (
          <AgentBuilder liveOrigin={liveOrigin} onNavigate={navigateTo} />
        )}

        {/* API PLAYGROUND */}
        {activeView === 'playground' && (
          <Playground liveOrigin={liveOrigin} onNavigate={navigateTo} />
        )}

        {/* LIVE GATEWAY ADMIN CONSOLE (WITH SIDEBAR) */}
        {activeView === 'console' && (
          <LiveConsole onOpenPlayground={() => navigateTo('playground')} theme={theme} />
        )}

        {/* VIEW 1: PROJECT SOURCE FILES */}
        {activeView === 'files' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* File Tree */}
            <aside className="lg:col-span-4 xl:col-span-3 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-3 space-y-1.5 h-fit">
              <div className="px-2 py-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <FolderTree className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                Workspace Files
              </div>
              {PROJECT_FILES.map((file) => {
                const active = file.path === selectedFile.path;
                return (
                  <button
                    key={file.path}
                    onClick={() => setSelectedPath(file.path)}
                    className={`w-full text-left px-3 py-2 rounded-lg border transition flex flex-col gap-0.5 ${
                      active
                        ? 'bg-slate-100 dark:bg-[#151b27] border-cyan-500/40 text-slate-900 dark:text-white'
                        : 'bg-transparent border-transparent hover:bg-slate-100/70 dark:hover:bg-[#151b27]/60 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-mono text-xs">
                      <FileCode
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? 'text-cyan-600 dark:text-cyan-400' : 'text-slate-400 dark:text-slate-500'
                        }`}
                      />
                      <span className="truncate">{file.label}</span>
                    </div>
                    <span className="text-[11px] text-slate-500 pl-5 line-clamp-1">{file.role}</span>
                  </button>
                );
              })}
            </aside>

            {/* Code Viewer */}
            <section className="lg:col-span-8 xl:col-span-9 bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden flex flex-col">
              <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#151b27]/70 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-mono text-sm font-semibold text-cyan-700 dark:text-cyan-300">
                    {selectedFile.path}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">{selectedFile.role}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-500">
                    {selectedFile.content.split('\n').length} lines
                  </span>
                  <button
                    onClick={() => copyToClipboard(selectedFile.content, selectedFile.path)}
                    className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 dark:bg-[#090b10] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 flex items-center gap-1.5 transition"
                  >
                    {copiedKey === selectedFile.path ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy File
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => downloadFile(selectedFile)}
                    className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-xs font-medium text-white flex items-center gap-1.5 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </button>
                </div>
              </div>
              <pre className="p-4 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-auto max-h-[72vh] leading-relaxed bg-slate-50 dark:bg-[#090b10]">
                <code>{selectedFile.content}</code>
              </pre>
            </section>
          </div>
        )}

        {/* VIEW 2: ADMIN UI PREVIEW & SCHEMA SANITIZER LAB */}
        {activeView === 'dashboard' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                    Live Tool-Calling JSON Schema Sanitizer Tester
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Test how <code className="text-cyan-700 dark:text-cyan-300">schema_sanitizer.py</code> resolves <code>$defs</code>/<code>$ref</code>, collapses <code>anyOf</code> nullables, and strips unsupported keywords for Gemini.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <div className="text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Input Tool JSON Schema (Pydantic / Zod / MCP)
                  </div>
                  <textarea
                    value={schemaInput}
                    onChange={(e) => setSchemaInput(e.target.value)}
                    rows={14}
                    className="w-full p-3 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-300 dark:border-slate-700 font-mono text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <div className="text-xs font-medium text-emerald-700 dark:text-emerald-300 mb-1.5">
                    Sanitized Output (Gemini Native Compatible)
                  </div>
                  <pre
                    className={`p-3 rounded-lg border font-mono text-xs overflow-auto h-[290px] bg-slate-50 dark:bg-[#090b10] ${
                      sanitizedPreview.ok
                        ? 'border-emerald-300 dark:border-emerald-700/50 text-emerald-800 dark:text-emerald-200'
                        : 'border-rose-300 dark:border-rose-700 text-rose-700 dark:text-rose-300'
                    }`}
                  >
                    {sanitizedPreview.output}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: DEPLOYMENT & AGENT SETUP */}
        {activeView === 'deploy' && (
          <div className="space-y-5">
            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                Looking for the standalone Python FastAPI codebase, Dockerfile, and templates?
              </div>
              <button
                type="button"
                onClick={() => navigateTo('files')}
                className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-[#151b27] dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
              >
                <FileCode className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span>Browse Python Source Files</span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                1. Claude Code Setup (Live Endpoint)
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-emerald-700 dark:text-emerald-300 overflow-x-auto">
{`export ANTHROPIC_BASE_URL="${liveOrigin}"
export ANTHROPIC_AUTH_TOKEN="sk-agent-YOUR_KEY"
export ANTHROPIC_MODEL="agent-smart"
claude`}
              </pre>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="text-sm font-semibold text-slate-900 dark:text-white">
                2. OpenClaw / Cline / Roo Code / Cursor (Live Endpoint)
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-cyan-700 dark:text-cyan-300 overflow-x-auto">
{`Provider : OpenAI Compatible
Base URL : ${liveOrigin}/v1
API Key  : sk-agent-YOUR_KEY
Model ID : agent-smart`}
              </pre>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Terminal className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                3. Standalone Python FastAPI (Local PC)
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
{`python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --host 0.0.0.0 --port 8080 --reload`}
              </pre>
            </div>

            <div className="bg-white dark:bg-[#0f131c] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
                <Rocket className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
                4. Google Cloud Run Deploy (Python Container)
              </div>
              <pre className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#090b10] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200 overflow-x-auto">
{`gcloud run deploy nexusgate \\
  --source . \\
  --region us-central1 \\
  --allow-unauthenticated \\
  --set-env-vars "ADMIN_PASSWORD=change-me,DATABASE_URL=postgresql+asyncpg://USER:PASS@HOST/DB?sslmode=require"`}
              </pre>
            </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
