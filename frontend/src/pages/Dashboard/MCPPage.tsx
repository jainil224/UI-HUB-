import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Bot, KeyRound, Copy, Check, Plus, X, Trash2, Ban, Shield, Zap, Server,
    RefreshCw, AlertTriangle, Link2, Fingerprint, LucideIcon,
    Crown, Activity, BarChart3, Database, Cpu, Search, Sparkles, Wifi, ShieldCheck, ArrowUpRight,
    ChevronDown, Code2, Terminal, Boxes
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MCP_BASE_URL } from '../../utils/mcpConfig';
import {
    getMcpOverview, createApiKey, revokeApiKey, deleteApiKey, getAdminMetrics,
    McpApiKey, McpStatus, McpUsage, McpAdminMetrics, MCP_AUTH_REQUIRED
} from '../../services/mcp';
import { CliSessionsCard } from '../../components/dashboard/CliSessionsCard';
import { GlassButton, LiquidGlassProvider } from '../../components/lightswind/liquid-glass-core';
import { AnimatedFlow } from '../../components/lightswind/animated-flow';

/* ── Helpers ── */
function formatDate(ts?: number | null): string {
    if (!ts) return '—';
    return new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

function maskKey(prefix: string): string {
    if (!prefix) return 'uh_live_••••••••';
    const dots = '•'.repeat(Math.max(10, 28 - prefix.length));
    return `${prefix}${dots}`;
}

function formatNum(n?: number | null): string {
    if (n === undefined || n === null || isNaN(n)) return '0';
    return n.toLocaleString('en-US');
}

function formatCountdown(ms: number): string {
    const totalSeconds = Math.ceil(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    if (hours > 0) return `${hours}h ${minutes}m`;
    return `${minutes}m`;
}

const MCP_SERVER_URL = MCP_BASE_URL;

type ToolDef = {
    id: string;
    label: string;
    hint: string;
    color: string;
    icon: LucideIcon;
    logo: string;
    logoClass?: string;
    isCliCommand?: boolean;
    build: (url: string, apiKey?: string) => string;
    autoPrompt: (url: string, apiKey: string) => string;
};

/* ── Exact, per-tool MCP config builders ── */

// Cursor: .cursor/mcp.json
const CURSOR_CONFIG = (url: string, apiKey?: string) => `{
  "mcpServers": {
    "ui-hub": {
      "url": "${url}",
      "headers": {
        "Authorization": "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"
      }
    }
  }
}`;

// Antigravity (Google Gemini): ~/.gemini/config/mcp_config.json
const ANTIGRAVITY_CONFIG = (url: string, apiKey?: string) => `{
  "mcpServers": {
    "ui-hub": {
      "url": "${url}",
      "headers": {
        "Authorization": "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"
      }
    }
  }
}`;

// VS Code / Copilot: .vscode/mcp.json
const VSCODE_CONFIG = (url: string, apiKey?: string) => `{
  "servers": {
    "ui-hub": {
      "type": "http",
      "url": "${url}",
      "headers": {
        "Authorization": "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"
      }
    }
  }
}`;

// Lovable: Settings → Integrations → MCP
const LOVABLE_CONFIG = (url: string, apiKey?: string) => `{
  "mcpServers": {
    "ui-hub": {
      "url": "${url}",
      "headers": {
        "Authorization": "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"
      }
    }
  }
}`;

// Claude Code: CLI command
const CLAUDE_CLI = (url: string, apiKey?: string) =>
    `claude mcp add ui-hub --transport http ${url} --header "Authorization: Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"`;

// OpenCode: opencode.json / opencode.jsonc (project root)
const OPENCODE_CONFIG = (url: string, apiKey?: string) => `{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "servers": {
      "ui-hub": {
        "type": "remote",
        "url": "${url}",
        "headers": {
          "Authorization": "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}"
        },
        "oauth": false
      }
    }
  }
}`;

// Codex: ~/.codex/config.toml
const CODEX_CONFIG = (url: string, apiKey?: string) =>
    `[mcp_servers.ui-hub]\nurl = "${url}"\nhttp_headers = { "Authorization" = "Bearer ${apiKey || 'YOUR_UI_HUB_API_KEY'}" }`;

const autoPrompt = (label: string, step: string, config: string, lang: 'json' | 'toml' | 'bash', after: string) =>
    `Connect UI HUB MCP in ${label} right now. No manual research needed - do the steps below.

${step}

\`\`\`${lang}
${config}
\`\`\`

Then:
- Preserve every other existing setting; only add or update the "ui-hub" MCP server.
- ${after}
- Confirm that UI HUB MCP is connected as \`ui-hub\` and its tools (including \`get_visual_options\` and \`resolve_uihub_selection\`) are available.`;
const ANTIGRAVITY_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'Antigravity',
        '1. Edit your Antigravity MCP config file `~/.gemini/config/mcp_config.json` (and also `~/.gemini/antigravity/mcp_config.json` or `.antigravity/mcp.json` if they already exist) and merge this exact `mcpServers` entry. Keep existing servers such as `21st` untouched:',
        ANTIGRAVITY_CONFIG(url, apiKey),
        'json',
        'Open Manage MCP Servers -> `ui-hub` -> Refresh/Restart (or restart Antigravity) so the MCP tools load.',
    );

const CLAUDE_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'Claude Code',
        '1. Run this exact command in the integrated terminal / Bash tool to register the HTTP MCP server at user scope (if `ui-hub` already exists, first run `claude mcp remove -s user ui-hub`):',
        CLAUDE_CLI(url, apiKey),
        'bash',
        'Verify with `claude mcp list` and `claude mcp get ui-hub`, then run `/mcp` (or restart Claude Code) to load the tools.',
    );

const CODEX_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'OpenAI Codex',
        '1. Edit `~/.codex/config.toml` and add or merge this exact `[mcp_servers.ui-hub]` section, leaving all other TOML sections intact:',
        CODEX_CONFIG(url, apiKey),
        'toml',
        'Restart Codex (or start a new Codex session) so it loads the new MCP server.',
    );

const CURSOR_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'Cursor',
        '1. Create or update `.cursor/mcp.json` in the project root (or `~/.cursor/mcp.json` globally) and merge this exact `mcpServers` entry:',
        CURSOR_CONFIG(url, apiKey),
        'json',
        'Reload the Cursor window so MCP servers refresh, then confirm `ui-hub` is enabled under MCP Servers.',
    );

const VSCODE_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'VS Code / Copilot',
        '1. Create or update `.vscode/mcp.json` in the project root and merge this exact `servers` entry:',
        VSCODE_CONFIG(url, apiKey),
        'json',
        'Reload the VS Code window (or run `MCP: Reset Caches`) so GitHub Copilot picks up `ui-hub`.',
    );

const LOVABLE_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'Lovable',
        '1. In Lovable, go to Settings -> Integrations -> MCP and add (or update) a custom MCP server named `ui-hub` using this exact config. If your Lovable project exposes an MCP config file, write this into it instead:',
        LOVABLE_CONFIG(url, apiKey),
        'json',
        'Reconnect the integration and confirm the UI HUB MCP tools are available in Lovable chat.',
    );

const OPENCODE_AUTO_PROMPT = (url: string, apiKey: string) =>
    autoPrompt(
        'OpenCode',
        '1. Create or update `opencode.json` in the project root (or `opencode.jsonc` if it already exists) and merge this exact `mcp.servers` entry:',
        OPENCODE_CONFIG(url, apiKey),
        'json',
        'Reload OpenCode and confirm `ui-hub` appears as a connected MCP server.',
    );
/* ── Tool-specific MCP configs (exact structures per tool) ── */
export const TOOLS: ToolDef[] = [
    {
        id: 'antigravity',
        label: 'Antigravity',
        hint: 'Place in ~/.gemini/config/mcp_config.json',
        color: '#3B82F6',
        icon: Sparkles,
        logo: '/logos/antigravity-color.svg',
        build: ANTIGRAVITY_CONFIG,
        autoPrompt: ANTIGRAVITY_AUTO_PROMPT,
    },
    {
        id: 'claude',
        label: 'Claude Code',
        hint: 'Run in your terminal',
        color: '#D97757',
        icon: Terminal,
        logo: '/logos/claude-color.svg',
        isCliCommand: true,
        build: CLAUDE_CLI,
        autoPrompt: CLAUDE_AUTO_PROMPT,
    },
    {
        id: 'codex',
        label: 'Codex',
        hint: 'Place in ~/.codex/config.toml',
        color: '#10B981',
        icon: Terminal,
        logo: '/logos/codex-color.svg',
        build: CODEX_CONFIG,
        autoPrompt: CODEX_AUTO_PROMPT,
    },
    {
        id: 'cursor',
        label: 'Cursor',
        hint: 'Place in .cursor/mcp.json',
        color: '#5B5BD6',
        icon: Boxes,
        logo: '/logos/cursor.svg',
        build: CURSOR_CONFIG,
        autoPrompt: CURSOR_AUTO_PROMPT,
    },
    {
        id: 'vscode',
        label: 'VS Code / Copilot',
        hint: 'Place in .vscode/mcp.json',
        color: '#0EA5E9',
        icon: Code2,
        logo: '/logos/copilot-color.svg',
        build: VSCODE_CONFIG,
        autoPrompt: VSCODE_AUTO_PROMPT,
    },
    {
        id: 'lovable',
        label: 'Lovable',
        hint: 'Settings → Integrations → MCP',
        color: '#FF6B6B',
        icon: Sparkles,
        logo: '/logos/lovable-color.svg',
        build: LOVABLE_CONFIG,
        autoPrompt: LOVABLE_AUTO_PROMPT,
    },
    {
        id: 'opencode',
        label: 'OpenCode',
        hint: 'Place in opencode.json (project root)',
        color: '#10B981',
        icon: Terminal,
        logo: '/logos/opencode.webp',
        build: OPENCODE_CONFIG,
        autoPrompt: OPENCODE_AUTO_PROMPT,
    },
];

const CopyButton: React.FC<{ text: string; label?: string; red?: boolean; warnsIfPlaceholder?: boolean; emerald?: boolean; liquidGlass?: boolean; title?: string }> = ({ text, label = 'Copy', red = false, warnsIfPlaceholder = false, emerald = false, liquidGlass = false, title }) => {
    const [copied, setCopied] = useState(false);
    const [warned, setWarned] = useState(false);
    const handleCopy = () => {
        navigator.clipboard.writeText(text).then(() => {
            setCopied(true);
            setWarned(warnsIfPlaceholder && text.includes('YOUR_UI_HUB_API_KEY'));
            setTimeout(() => setCopied(false), 2000);
        });
    };
    return (
        <div className="inline-flex flex-col gap-1.5">
            {liquidGlass ? (
                <LiquidGlassProvider>
                    <div className="relative inline-flex items-center justify-center rounded-full overflow-hidden border border-white/20 shadow-[0_6px_24px_rgba(16,185,129,0.22)]">
                        <AnimatedFlow
                            variant={copied ? 'emerald' : 'aurora'}
                            isDark
                            flowSpeed={1.35}
                            zoomScale={1.4}
                            distortionWarp={2.8}
                            colorContrast={1.45}
                            filmGrain={0.12}
                            vignetteStrength={0.15}
                            interactive={false}
                            className="!absolute !inset-0 !w-full !h-full !min-h-0 pointer-events-none"
                        />
                        <GlassButton
                            type="button"
                            onClick={handleCopy}
                            title={title}
                            material="clear"
                            appearance="dark"
                            adaptive={false}
                            specular
                            tint={copied ? 'rgb(52 211 153 / 0.34)' : 'rgb(255 255 255 / 0.14)'}
                            className="relative z-10 h-10 px-5 rounded-full text-[11px] font-black uppercase tracking-widest text-white"
                        >
                            {copied ? <Check size={14} className="text-emerald-200" /> : <Copy size={14} className="text-white" />}
                            <span>{copied ? 'Copied!' : label}</span>
                        </GlassButton>
                    </div>
                </LiquidGlassProvider>
            ) : (
                <button
                    onClick={handleCopy}
                    title={title}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-md border-2 text-[11px] font-black uppercase tracking-widest transition-colors cursor-pointer ${
                        emerald
                            ? copied ? 'bg-emerald-300 border-emerald-300 text-black' : 'bg-emerald-500 border-emerald-400 text-white hover:bg-emerald-400'
                            : red
                            ? 'bg-brand-red border-brand-red text-white hover:brightness-110'
                            : 'bg-black border-white text-white hover:bg-neutral-900'
                    }`}
                >
                    {copied ? <Check size={14} className={emerald ? 'text-black' : 'text-brand-green'} /> : <Copy size={14} />}
                    {copied ? 'Copied!' : label}
                </button>
            )}
            {warned && (
                <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded border border-brand-yellow/60 bg-brand-yellow/10 text-[10px] font-bold uppercase tracking-wider text-brand-yellow">
                    <AlertTriangle size={11} /> Replace YOUR_UI_HUB_API_KEY with your real key
                </span>
            )}
        </div>
    );
};

const ToolLogo: React.FC<{ tool: ToolDef; size?: number; className?: string }> = ({ tool, size = 16, className = '' }) => (
    <img
        src={tool.logo}
        alt={`${tool.label} logo`}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`shrink-0 object-contain ${tool.logoClass || ''} ${className}`}
    />
);

/* ── Multicolor JSON Syntax Highlighter ── */
type JsonToken = { text: string; color: string };

function tokenizeJson(json: string): JsonToken[] {
    const tokens: JsonToken[] = [];
    // Regex order: string values, keys, numbers, booleans/null, braces/brackets/colons/commas
    const re = /(\/\/[^\n]*|"(?:[^"\\]|\\.)*"|\btrue\b|\bfalse\b|\bnull\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}[\],:])/g;
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    // Track whether the last non-whitespace token was a colon so we know if next string is a value.
    let prevSignificant = '';

    while ((match = re.exec(json)) !== null) {
        if (match.index > lastIdx) {
            tokens.push({ text: json.slice(lastIdx, match.index), color: '#9ca3af' });
        }
        const tok = match[0];
        let color = '#9ca3af';
        if (tok.startsWith('//')) {
            color = '#6b7280'; // comment — grey
        } else if (tok.startsWith('"')) {
            // Determine key vs value by checking if prevSignificant was '{' or ',' or start
            const isKey = prevSignificant !== ':';
            color = isKey ? '#60a5fa' : '#4ade80'; // blue for keys, green for string values
        } else if (tok === 'true' || tok === 'false') {
            color = '#f472b6'; // pink
        } else if (tok === 'null') {
            color = '#a78bfa'; // purple
        } else if (/^-?[\d.]+/.test(tok)) {
            color = '#fb923c'; // orange
        } else if (tok === '{' || tok === '}' || tok === '[' || tok === ']') {
            color = '#fbbf24'; // yellow for braces
        } else if (tok === ':') {
            color = '#e5e7eb';
        } else if (tok === ',') {
            color = '#6b7280';
        }
        if (tok.trim()) prevSignificant = tok.trim();
        tokens.push({ text: tok, color });
        lastIdx = match.index + tok.length;
    }
    if (lastIdx < json.length) {
        tokens.push({ text: json.slice(lastIdx), color: '#9ca3af' });
    }
    return tokens;
}

const JsonHighlight: React.FC<{ code: string; isCli?: boolean }> = ({ code, isCli }) => {
    if (isCli) {
        // CLI command coloring: command in green, flags in cyan, values in yellow
        const parts = code.split(/(?=\s--)/g);
        return (
            <pre className="p-3.5 text-xs font-mono overflow-x-auto whitespace-pre bg-black">
                <span style={{ color: '#4ade80' }}>{parts[0]}</span>
                {parts.slice(1).map((part, i) => {
                    const spaceIdx = part.indexOf(' ', 1);
                    const flag = spaceIdx === -1 ? part : part.slice(0, spaceIdx);
                    const val = spaceIdx === -1 ? '' : part.slice(spaceIdx);
                    return (
                        <span key={i}>
                            <span style={{ color: '#60a5fa' }}>{flag}</span>
                            {val && (
                                <span style={{ color: '#fbbf24' }}>{val}</span>
                            )}
                        </span>
                    );
                })}
            </pre>
        );
    }
    const tokens = tokenizeJson(code);
    return (
        <pre className="p-3.5 text-xs font-mono overflow-x-auto whitespace-pre bg-black">
            {tokens.map((t, i) => (
                <span key={i} style={{ color: t.color }}>{t.text}</span>
            ))}
        </pre>
    );
};

/* ── Main Page ── */
const MCPPage: React.FC = () => {
    const { user, isPro, loading: authLoading } = useAuth();
    const [status, setStatus] = useState<McpStatus | null>(null);
    const [keys, setKeys] = useState<McpApiKey[]>([]);
    const [usage, setUsage] = useState<McpUsage | null>(null);
    const [adminMetrics, setAdminMetrics] = useState<McpAdminMetrics | null>(null);
    const [activeTool, setActiveTool] = useState<ToolDef>(TOOLS[0]);
    const [toolOpen, setToolOpen] = useState(false);
    const [modalToolOpen, setModalToolOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryAttempt, setRetryAttempt] = useState(0);
    const hasLoadedRef = React.useRef(false);

    const [showKey, setShowKey] = useState<string | null>(null);
    const [keyName, setKeyName] = useState('');
    const [creating, setCreating] = useState(false);
    const [revokingId, setRevokingId] = useState<string | null>(null);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
    const [authExpired, setAuthExpired] = useState(false);

    const load = useCallback(async (refresh = false) => {
        if (!hasLoadedRef.current) setLoading(true);
        setError(null);
        setAuthExpired(false);
        setRetryAttempt(0);
        const onAttempt = (attempt: number) => setRetryAttempt(attempt);
        try {
            const idToken = user ? await user.getIdToken() : undefined;
            const overview = await getMcpOverview(refresh, onAttempt, idToken);
            setStatus({
                endpoint: overview.endpoint,
                headerAuth: overview.headerAuth,
                tier: overview.tier,
                keys: overview.keys,
                rateLimit: overview.rateLimit,
                features: overview.features,
            });
            setKeys(overview.items);
            setUsage(overview.usage);

            if (overview.tier === 'ADMIN' || overview.tier === 'ELITE') {
                const metrics = await getAdminMetrics(refresh, onAttempt, idToken);
                if (metrics) setAdminMetrics(metrics);
            }
        } catch (e: any) {
            if (e?.message === MCP_AUTH_REQUIRED) {
                setAuthExpired(true);
            } else {
                setError(e?.message || 'Failed to load MCP data');
            }
        } finally {
            setLoading(false);
            setRetryAttempt(0);
            hasLoadedRef.current = true;
        }
    }, [user]);

    useEffect(() => {
        if (!authLoading && user) {
            void load();
        } else if (!authLoading && !user) {
            setLoading(false);
            hasLoadedRef.current = true;
        }
    }, [authLoading, user, load]);

    const handleCreate = async () => {
        if (!user) return;
        setCreating(true);
        setError(null);
        setAuthExpired(false);
        setRetryAttempt(0);
        try {
            const onAttempt = (attempt: number) => setRetryAttempt(attempt);
            const idToken = await user.getIdToken();
            const { key } = await createApiKey(keyName || 'MCP Key', onAttempt, idToken);
            setShowKey(key);
            setKeyName('');
            setRetryAttempt(0);
            // Refresh the key list in the background — never let a refresh
            // failure hide the just-created key banner.
            void load(true).catch(() => undefined);
        } catch (e: any) {
            if (e?.code === 'DAILY_KEY_LIMIT') {
                setError(`Daily limit reached: You can create only 1 API key per 24 hours. Next key available in ${formatCountdown(e.retryAfterMs || msUntilNextKey)}.`);
            } else if (e?.message === MCP_AUTH_REQUIRED) {
                setAuthExpired(true);
            } else {
                setError(e?.message || 'Failed to create key');
            }
        } finally {
            setCreating(false);
        }
    };

    const handleRevoke = async (id: string) => {
        if (revokingId) return;
        setRevokingId(id);
        setError(null);
        setAuthExpired(false);
        try {
            const idToken = await user!.getIdToken();
            await revokeApiKey(id, idToken);
            await load(true);
        } catch (e: any) {
            if (e?.message === MCP_AUTH_REQUIRED) {
                setAuthExpired(true);
            } else {
                setError(e?.message || 'Failed to revoke key');
            }
        } finally {
            setRevokingId(null);
        }
    };

    const handleDelete = async (id: string) => {
        if (deletingId) return;
        setDeletingId(id);
        setDeleteConfirmId(null);
        setError(null);
        setAuthExpired(false);
        try {
            const idToken = await user!.getIdToken();
            await deleteApiKey(id, idToken);
            // After deleting, keep showKey banner so user can still copy if open
            await load(true);
        } catch (e: any) {
            if (e?.message === MCP_AUTH_REQUIRED) {
                setAuthExpired(true);
            } else {
                setError(e?.message || 'Failed to delete key');
            }
        } finally {
            setDeletingId(null);
        }
    };

    /* ── Loading ── */
    if (loading && !status) {
        return (
            <div>
                <div className="flex items-start gap-3 border-2 border-brand-yellow bg-brand-yellow/10 rounded-lg p-4 mb-6">
                    <Wifi size={20} className="text-brand-yellow shrink-0 mt-0.5 animate-pulse" />
                    <div className="flex-1">
                        <p className="text-sm font-bold text-white">
                            Waking up MCP server…
                            {retryAttempt > 0 && (
                                <span className="text-brand-yellow ml-2">(attempt {Math.min(retryAttempt + 1, 3)}/3)</span>
                            )}
                        </p>
                        <p className="text-xs text-neutral-400 mt-1">
                            First load can take up to a minute while the on-demand backend boots. Retrying automatically — hang tight.
                        </p>
                    </div>
                </div>
                <div className="h-40 rounded-lg border-2 border-white bg-brand-surface skeleton-glass skeleton-pulse" />
                <div className="grid sm:grid-cols-2 gap-6 mt-8">
                    <div className="h-56 rounded-lg border-2 border-white bg-brand-surface skeleton-glass skeleton-pulse" />
                    <div className="h-56 rounded-lg border-2 border-white bg-brand-surface skeleton-glass skeleton-pulse" />
                </div>
            </div>
        );
    }

    /* ── Not authenticated ── */
    if (!user) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative w-full max-w-lg mx-auto border-2 border-white bg-brand-surface rounded-xl brutal-shadow-red p-8 sm:p-12 text-center"
            >
                <div className="w-16 h-16 mx-auto mb-6 rounded-lg border-2 border-white bg-black brutal-shadow-blue flex items-center justify-center">
                    <Bot size={28} className="text-brand-blue" />
                </div>
                <h1 className="text-4xl font-black uppercase tracking-tight text-white leading-none mb-4 font-heading">
                    SIGN IN <span className="text-brand-blue">REQUIRED</span>
                </h1>
                <p className="text-neutral-400 font-medium text-sm leading-relaxed mb-8">
                    Sign in to your UI HUB account to create MCP API keys and connect your AI coding assistant.
                </p>
            </motion.div>
        );
    }

    const tier = status?.tier || (isPro ? 'PRO' : 'FREE');
    const isAdminEmail = user?.email?.toLowerCase() === 'jainil11199@gmail.com';
    const isAdmin = tier === 'ADMIN' || tier === 'ELITE' || isAdminEmail;

    const featuredTools = status?.features
        ? Object.entries(status.features)
              .filter(([, enabled]) => !!enabled)
              .map(([name]) => name)
        : [];

    // ── Daily key creation limit (1 per 24 hours; admins bypass) ────────────────
    // Computed from created_at of ALL keys (including deleted/revoked) loaded at
    // startup. Deleting a key does NOT reset the clock — matches backend logic.
    const lastKeyCreatedAt = keys.reduce((max, k) => Math.max(max, k.created_at || 0), 0);
    const msSinceLastKey = lastKeyCreatedAt > 0 ? Date.now() - lastKeyCreatedAt : Infinity;
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;
    const canCreateKey = isAdmin || msSinceLastKey >= ONE_DAY_MS;
    const msUntilNextKey = canCreateKey ? 0 : ONE_DAY_MS - msSinceLastKey;

    // The plaintext key is only known right after creation (never stored), so the
    // Connection Guide can only embed the real key while the "Key Created" banner
    // is showing. Otherwise it falls back to the placeholder to replace.
    const embeddedKey = showKey && showKey !== '__form__' ? showKey : undefined;
    const guideConfigText = activeTool.build(status?.endpoint || `${MCP_SERVER_URL}/mcp`, embeddedKey);
    const guideNeedsReplacement = !embeddedKey;

    // Config + auto-setup prompt for the modal - always has real key embedded
    const modalConfigText = embeddedKey
        ? activeTool.build(status?.endpoint || `${MCP_SERVER_URL}/mcp`, embeddedKey)
        : '';
    const guideAutoPromptText = activeTool.autoPrompt(status?.endpoint || `${MCP_SERVER_URL}/mcp`, embeddedKey || 'YOUR_UI_HUB_API_KEY');
    const modalAutoPromptText = embeddedKey
        ? activeTool.autoPrompt(status?.endpoint || `${MCP_SERVER_URL}/mcp`, embeddedKey)
        : '';

    return (
        <div className="flex flex-col gap-8">
            {/* ── Refresh toolbar ── */}
            <div className="-mb-4 flex justify-end">
                <button
                    onClick={() => void load(true)}
                    disabled={loading}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md border-2 border-white bg-brand-surface text-[10px] font-black uppercase tracking-widest text-white hover:bg-neutral-900 transition-colors cursor-pointer disabled:opacity-40"
                >
                    <RefreshCw size={13} /> Refresh
                </button>
            </div>

            {/* ── Browser-approved CLI sessions ── */}
            <CliSessionsCard />

            {/* ── Session expired banner ── */}
            {authExpired && (
                <div className="flex items-start gap-3 border-2 border-brand-yellow bg-brand-yellow/10 rounded-lg p-4">
                    <AlertTriangle size={20} className="text-brand-yellow shrink-0 mt-0.5" />
                    <div className="flex-1">
                        <p className="text-sm font-bold text-white">Your session has expired.</p>
                        <p className="text-xs text-neutral-400 mt-1">
                            Sign in again to manage your MCP keys, then come back here.
                        </p>
                    </div>
                    <Link
                        to="/login"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-md border-2 border-brand-yellow bg-brand-yellow text-black text-[10px] font-black uppercase tracking-widest hover:brightness-110 transition-all cursor-pointer"
                    >
                        Sign in again
                    </Link>
                </div>
            )}

            {/* ── Error banner ── */}
            {error && (
                <div className="flex items-start gap-3 border-2 border-brand-red bg-brand-red/10 rounded-lg p-4">
                    <AlertTriangle size={20} className="text-brand-red shrink-0 mt-0.5" />
                    <div className="flex-1">
                        <p className="text-sm font-bold text-white">{error}</p>
                        <p className="text-xs text-neutral-400 mt-1">
                            Tried {MCP_SERVER_URL} after multiple retries. If it fails to stay up, enable a keep-alive (see KEEPALIVE.md). Local dev? Set <code className="font-mono bg-black px-1 rounded">VITE_MCP_API_URL=http://localhost:3001</code>.
                        </p>
                    </div>
                    <button onClick={() => void load(true)} className="text-neutral-400 hover:text-white transition-colors cursor-pointer"><RefreshCw size={16} /></button>
                </div>
            )}

            {/* ── API Keys section (Moved to Top) ── */}
            <section>
                <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-white">
                                <KeyRound size={16} />
                            </div>
                            <h2 className="text-2xl font-black uppercase tracking-tight text-white font-heading">API Keys</h2>
                        </div>
                        <p className="text-sm text-neutral-400">Create a key, copy it once, then use it in your AI tool setup. <span className="text-neutral-500">(1 new key per 24 hours)</span></p>
                    </div>
                    {!showKey && (
                        canCreateKey ? (
                            <button
                                onClick={() => setShowKey('__form__')}
                                disabled={creating}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black text-[12px] font-bold tracking-wide hover:bg-neutral-200 transition-colors cursor-pointer disabled:opacity-60"
                            >
                                <Plus size={15} /> Create API key
                            </button>
                        ) : (
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-[11px] text-neutral-400 border border-white/10 bg-white/[0.03] px-3 py-2 rounded-lg">
                                    Next key available in <span className="font-mono text-neutral-200">{formatCountdown(msUntilNextKey)}</span>
                                </span>
                                <button
                                    disabled
                                    title="Limit: 1 API key per 24 hours"
                                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] text-neutral-500 text-[12px] font-semibold border border-white/10 cursor-not-allowed"
                                >
                                    <Plus size={14} /> 1 key / 24h
                                </button>
                            </div>
                        )
                    )}
                </div>

                {/* Create form / new key display */}
                <AnimatePresence>
                    {showKey === '__form__' && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="border border-white/12 bg-[#141416] rounded-2xl p-5 sm:p-6 mb-6">
                                <div className="flex items-start justify-between gap-3 mb-4">
                                    <div>
                                        <h3 className="text-sm font-bold text-white">Create a new API key</h3>
                                        <p className="text-[12px] text-neutral-400 mt-1">Give it a name so you remember where it's used (Cursor, VS Code, Claude, etc.).</p>
                                    </div>
                                    <button onClick={() => setShowKey(null)} className="text-neutral-500 hover:text-white cursor-pointer p-1 rounded-md hover:bg-white/5" aria-label="Close">
                                        <X size={16} />
                                    </button>
                                </div>
                                {!canCreateKey && (
                                    <div className="mb-4 p-3 rounded-xl border border-amber-500/25 bg-amber-500/10 text-xs text-amber-200">
                                        Daily limit reached. You can create 1 API key every 24 hours. Next key available in <span className="font-semibold">{formatCountdown(msUntilNextKey)}</span>.
                                    </div>
                                )}
                                <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-2">Key name (optional)</label>
                                <div className="flex flex-col sm:flex-row gap-3">
                                    <input
                                        value={keyName}
                                        onChange={(e) => setKeyName(e.target.value)}
                                        placeholder="e.g. Cursor, VS Code, OpenCode"
                                        disabled={!canCreateKey}
                                        className="flex-1 px-4 py-3 bg-black/40 border border-white/15 rounded-xl text-sm text-white placeholder-neutral-500 outline-none focus:border-white/35 focus:ring-2 focus:ring-white/10 disabled:opacity-50"
                                    />
                                    <button
                                        onClick={() => handleCreate()}
                                        disabled={creating || !canCreateKey}
                                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white text-black text-[12px] font-bold tracking-wide cursor-pointer hover:bg-neutral-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        {creating ? 'Creating...' : 'Generate key'}
                                    </button>
                                    <button
                                        onClick={() => setShowKey(null)}
                                        className="inline-flex items-center justify-center px-4 py-3 rounded-xl border border-white/12 text-neutral-300 hover:text-white hover:bg-white/[0.04] text-[12px] font-semibold cursor-pointer transition-colors"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {showKey && showKey !== '__form__' && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="border border-white/15 bg-[#121214] rounded-2xl p-5 sm:p-6 mb-6 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
                        >
                            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 mb-5 border-b border-white/10">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400 shrink-0">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-bold tracking-tight text-white font-heading">API key created</h3>
                                        <p className="text-[12px] text-neutral-400 mt-0.5">Copy it now. For security, this full key is shown only once.</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setShowKey(null)}
                                    className="text-neutral-500 hover:text-white cursor-pointer p-1.5 rounded-lg hover:bg-white/5 transition-colors"
                                    aria-label="Dismiss"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <div className="mb-5">
                                <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-2">Your new API key</label>
                                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                                    <code className="flex-1 px-4 py-3 bg-black/60 border border-white/15 rounded-xl text-sm font-mono text-neutral-100 break-all select-all">
                                        {showKey}
                                    </code>
                                    <CopyButton emerald text={showKey} label="Copy Key" />
                                </div>
                                <p className="mt-2 text-[11px] text-neutral-500">Use this key in your MCP config. After you close this panel, only a masked prefix will be shown.</p>
                            </div>

                            {/* Connect UI HUB to your AI (in modal) */}
                            <div className="border border-white/10 bg-black/30 rounded-xl p-4 sm:p-5">
                                <div className="flex flex-wrap items-center justify-between gap-3 mb-3 pb-3 border-b border-neutral-800">
                                    <div className="flex items-center gap-2">
                                        <Bot size={16} className="text-emerald-400" />
                                        <span className="text-xs font-black uppercase tracking-wider text-white">
                                            Connect UI HUB to your AI
                                        </span>
                                    </div>

                                    {/* AI tool selector dropdown */}
                                    <div className="relative">
                                        <button
                                            onClick={() => setModalToolOpen((o) => !o)}
                                            className="inline-flex items-center gap-2.5 rounded-lg border border-white/20 bg-white/[0.04] text-white pl-1.5 pr-3 py-1.5 text-[11px] font-bold tracking-wide hover:bg-white/[0.08] transition-colors cursor-pointer"
                                        >
                                            <span className="w-7 h-7 rounded-md bg-white flex items-center justify-center p-1 ring-1 ring-black/10">
                                                <ToolLogo tool={activeTool} size={18} />
                                            </span>
                                            <span className="text-white">{activeTool.label}</span>
                                            <ChevronDown size={14} className={`text-neutral-400 transition-transform ${modalToolOpen ? 'rotate-180' : ''}`} />
                                        </button>

                                        {modalToolOpen && (
                                            <>
                                                <div className="fixed inset-0 z-40" onClick={() => setModalToolOpen(false)} />
                                                <div
                                                    className="absolute right-0 top-full mt-2 z-50 w-[min(22rem,calc(100vw-4rem))] max-h-[320px] overflow-y-auto overscroll-contain rounded-xl border border-white/20 bg-[#141416] shadow-[0_12px_40px_rgba(0,0,0,0.55)] [scrollbar-width:thin]"
                                                    style={{ WebkitOverflowScrolling: 'touch' }}
                                                    onWheel={(e) => e.stopPropagation()}
                                                    data-lenis-prevent
                                                    data-lenis-prevent-wheel
                                                    data-lenis-prevent-touch
                                                >
                                                    <div className="px-3 py-2 border-b border-white/10 bg-[#141416] sticky top-0 z-10 rounded-t-xl">
                                                        <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Select AI tool</p>
                                                    </div>
                                                    <div className="p-1.5">
                                                        {TOOLS.map((tool) => (
                                                            <button
                                                                key={tool.id}
                                                                onClick={() => { setActiveTool(tool); setModalToolOpen(false); }}
                                                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTool.id === tool.id ? 'bg-emerald-500/10 ring-1 ring-emerald-500/30' : 'hover:bg-white/5'}`}
                                                            >
                                                                <span className="w-9 h-9 shrink-0 rounded-lg bg-white flex items-center justify-center p-1.5 ring-1 ring-black/10">
                                                                    <ToolLogo tool={tool} size={22} />
                                                                </span>
                                                                <span className="min-w-0 flex-1">
                                                                    <span className="block text-[11px] font-bold tracking-wide text-white">{tool.label}</span>
                                                                    <span className="block text-[10px] text-neutral-400 leading-snug mt-0.5">{tool.hint}</span>
                                                                </span>
                                                                {activeTool.id === tool.id && <Check size={15} className="text-emerald-400 shrink-0" />}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                </div>

                                {/* Live config preview */}
                                <div className="border border-neutral-800 rounded-md overflow-hidden mb-3">
                                    <div className="px-3 py-1.5 bg-neutral-900/80 border-b border-neutral-800 flex items-center justify-between text-[10px] font-mono text-neutral-400">
                                        <span>{activeTool.label} format • key embedded</span>
                                        <span className="text-emerald-400 font-semibold">● Ready to paste</span>
                                    </div>
                                    <JsonHighlight code={modalConfigText} isCli={activeTool.isCliCommand} />
                                </div>

                                {/* Auto-setup prompt - available for every AI tool */}
                                <div className="mb-4 border border-emerald-500/40 bg-emerald-500/5 rounded-md p-4">
                                    <div className="flex items-start gap-2 mb-2">
                                        <Sparkles size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-xs font-black uppercase tracking-widest text-emerald-300">MCP Prompt for {activeTool.label}</p>
                                            <p className="text-[11px] text-neutral-300 mt-1">One click copies the exact setup prompt for {activeTool.label} - paste it into {activeTool.label} chat and it connects UI HUB MCP automatically.</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Two primary actions: Copy MCP + Copy MCP Prompt */}
                                <div className="flex flex-wrap items-center justify-end gap-2.5">
                                    <CopyButton text={modalConfigText} label="Copy MCP" title={`Copy ${activeTool.label} MCP config (key embedded)`} />
                                    <CopyButton liquidGlass text={modalAutoPromptText} label="Copy MCP Prompt" warnsIfPlaceholder={!embeddedKey} title={`Copy ${activeTool.label} auto-setup MCP prompt`} />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Key list */}
                {keys.length === 0 ? (
                    <div className="border border-white/10 bg-[#141416] rounded-2xl p-10 text-center">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400">
                            <KeyRound size={22} />
                        </div>
                        <p className="text-white font-semibold">No API keys yet</p>
                        <p className="text-sm text-neutral-400 mt-1 max-w-md mx-auto">Create your first key to connect UI HUB MCP to Cursor, Claude, OpenCode, and other tools.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        {keys.map((key) => {
                            const isActive = key.status === 'active';
                            return (
                                <div key={key.id} className={`border rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 transition-colors ${isActive ? 'border-white/12 bg-[#141416] hover:bg-[#171719]' : 'border-white/8 bg-[#111113] opacity-80'}`}>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                                            <span className="text-sm font-semibold text-white truncate">{key.name}</span>
                                            <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold ${isActive ? 'text-emerald-300 bg-emerald-500/10 border border-emerald-500/20' : 'text-neutral-400 bg-white/[0.04] border border-white/10'}`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-400' : 'bg-neutral-500'}`} />
                                                {isActive ? 'Active' : 'Revoked'}
                                            </span>
                                        </div>
                                        <p className="text-xs font-mono text-neutral-400 truncate">{maskKey(key.key_prefix)}</p>
                                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[11px] text-neutral-500">
                                            <span>Created {formatDate(key.created_at)}</span>
                                            <span className="text-neutral-700">•</span>
                                            <span>Last used {formatDate(key.last_used_at)}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 shrink-0">
                                        {isActive && (
                                            <button
                                                onClick={() => void handleRevoke(key.id)}
                                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/12 text-neutral-300 text-[11px] font-semibold hover:bg-white/[0.05] hover:text-white transition-colors cursor-pointer"
                                                title="Revoke key"
                                            >
                                                <Ban size={13} /> Revoke
                                            </button>
                                        )}
                                        <button
                                            onClick={() => void handleDelete(key.id)}
                                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-red-500/20 text-red-300/90 text-[11px] font-semibold hover:bg-red-500/10 hover:border-red-500/35 transition-colors cursor-pointer"
                                            title="Delete key"
                                        >
                                            <Trash2 size={13} /> Delete
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* ── Connection Guide ── */}
            <section>
                <div className="flex items-center justify-between gap-4 mb-4">
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-tight text-white font-heading">Connect UI HUB to your AI</h2>
                        <p className="text-xs text-neutral-400 mt-0.5">Select your AI coding tool to get the instant configuration</p>
                    </div>
                </div>

                <div className="border-2 border-white bg-brand-surface rounded-lg overflow-visible mb-6">
                    <div className="border-b-2 border-white bg-brand-bg px-5 py-3 flex flex-wrap items-center justify-between gap-3 rounded-t-[6px]">
                        <div className="relative">
                            <button
                                onClick={() => setToolOpen((o) => !o)}
                                className="inline-flex items-center gap-3 rounded-lg border border-white/20 bg-white/[0.04] text-white pl-2 pr-3.5 py-2 text-[11px] font-bold tracking-wide hover:bg-white/[0.08] transition-colors cursor-pointer"
                            >
                                <span className="w-8 h-8 rounded-md bg-white flex items-center justify-center p-1.5 ring-1 ring-black/10">
                                    <ToolLogo tool={activeTool} size={20} />
                                </span>
                                <span className="text-white">{activeTool.label}</span>
                                <ChevronDown size={14} className={`text-neutral-400 transition-transform ${toolOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {toolOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setToolOpen(false)} />
                                    <div
                                        className="absolute top-full left-0 mt-2 z-50 w-[min(22rem,calc(100vw-3rem))] max-h-[320px] overflow-y-auto overscroll-contain rounded-xl border border-white/20 bg-[#141416] shadow-[0_12px_40px_rgba(0,0,0,0.55)] [scrollbar-width:thin]"
                                        style={{ WebkitOverflowScrolling: 'touch' }}
                                        onWheel={(e) => e.stopPropagation()}
                                        data-lenis-prevent
                                        data-lenis-prevent-wheel
                                        data-lenis-prevent-touch
                                    >
                                        <div className="px-3 py-2 border-b border-white/10 bg-[#141416] sticky top-0 z-10 rounded-t-xl">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Select AI tool</p>
                                        </div>
                                        <div className="p-1.5">
                                            {TOOLS.map((tool) => (
                                                <button
                                                    key={tool.id}
                                                    onClick={() => { setActiveTool(tool); setToolOpen(false); }}
                                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${activeTool.id === tool.id ? 'bg-emerald-500/10 ring-1 ring-emerald-500/30' : 'hover:bg-white/5'}`}
                                                >
                                                    <span className="w-9 h-9 shrink-0 rounded-lg bg-white flex items-center justify-center p-1.5 ring-1 ring-black/10">
                                                        <ToolLogo tool={tool} size={22} />
                                                    </span>
                                                    <span className="min-w-0 flex-1">
                                                        <span className="block text-[11px] font-bold tracking-wide text-white">{tool.label}</span>
                                                        <span className="block text-[10px] text-neutral-400 leading-snug mt-0.5">{tool.hint}</span>
                                                    </span>
                                                    {activeTool.id === tool.id && <Check size={15} className="text-emerald-400 shrink-0" />}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>

                                                <div className="flex flex-wrap items-center gap-2.5">
                            <CopyButton red text={guideConfigText} label="Copy MCP" warnsIfPlaceholder={guideNeedsReplacement} title={`Copy ${activeTool.label} MCP config`} />
                            <CopyButton liquidGlass text={guideAutoPromptText} label="Copy MCP Prompt" warnsIfPlaceholder={guideNeedsReplacement} title={`Copy ${activeTool.label} auto-setup MCP prompt`} />
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: activeTool.color }} />
                        <div className="flex items-center gap-2 px-5 pt-4 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                            <ToolLogo tool={activeTool} size={14} />
                            <span style={{ color: activeTool.color }}>{activeTool.label}</span>
                            <span className="text-neutral-600">· {activeTool.hint}</span>
                        </div>
                    </div>
                    <div className="overflow-hidden rounded-b-[6px]">
                        <JsonHighlight code={guideConfigText} isCli={activeTool.isCliCommand} />
                    </div>
                </div>

                <div className="mb-4 border border-emerald-500/40 bg-emerald-500/5 rounded-md p-4">
                    <div className="flex items-start gap-2 mb-2">
                        <Sparkles size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                            <p className="text-xs font-black uppercase tracking-widest text-emerald-300">MCP Prompt for {activeTool.label}</p>
                            <p className="text-[11px] text-neutral-300 mt-1">One click copies the exact setup prompt for {activeTool.label} - paste it into {activeTool.label} chat to connect UI HUB MCP automatically.</p>
                            {!embeddedKey && <p className="mt-1 text-[10px] text-brand-yellow">Create/copy a key first so the prompt includes your real API key.</p>}
                        </div>
                    </div>
                </div>

                {guideNeedsReplacement ? (
                    <div className="flex items-start gap-2.5 border-2 border-brand-red/60 bg-brand-red/10 rounded-md px-4 py-3 text-[12px] font-medium text-neutral-300 mb-3">
                        <AlertTriangle size={15} className="text-brand-red shrink-0 mt-0.5" />
                        <span>
                            <strong className="text-white">This config contains a placeholder — it will NOT connect as-is.</strong>{' '}
                            Replace <code className="font-mono text-brand-yellow bg-neutral-900 px-1 rounded">YOUR_UI_HUB_API_KEY</code> with a key from the list above, or{' '}
                            <strong className="text-white">create a key</strong> and click <em>Copy MCP</em> for a ready-to-paste config with your real key already embedded.
                        </span>
                    </div>
                ) : (
                    <div className="flex items-start gap-2.5 border-2 border-brand-green/70 bg-brand-green/10 rounded-md px-4 py-3 text-[12px] font-medium text-neutral-300 mb-3">
                        <ShieldCheck size={15} className="text-brand-green shrink-0 mt-0.5" />
                        <span>
                            <strong className="text-white">Your key is embedded.</strong>{' '}
                            This config is ready to paste into {activeTool.label} — it already contains your real <code className="font-mono text-brand-green bg-neutral-900 px-1 rounded">uh_live_...</code> key.
                        </span>
                    </div>
                )}
            </section>

            {/* ── Admin Telemetry & Control Center (ADMIN ONLY) ── */}
            {isAdmin && (
                <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="border-2 border-brand-yellow bg-black rounded-lg p-6 sm:p-8 brutal-shadow-white relative overflow-hidden"
                >
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-neutral-800 pb-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-md border-2 border-brand-yellow bg-black flex items-center justify-center shadow-[2px_2px_0_0_#eab308]">
                                <Crown size={20} className="text-brand-yellow" />
                            </div>
                            <div>
                                <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white font-heading">
                                    ADMIN TELEMETRY & CONTROL
                                </h2>
                                <p className="text-xs text-neutral-400 font-medium">
                                    Live platform metrics, server health & AI tool telemetry
                                </p>
                            </div>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                to="/admin/mcp"
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-md border-2 border-brand-yellow bg-brand-yellow text-black text-[10px] font-black uppercase tracking-widest shadow-[2px_2px_0_0_#000] hover:brightness-110 transition-all cursor-pointer"
                            >
                                <ShieldCheck size={14} /> Admin Panel <ArrowUpRight size={13} />
                            </Link>
                            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-green/40 bg-brand-green/10 text-brand-green text-[10px] font-black uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-brand-green animate-pulse" /> Live Telemetry
                            </span>
                        </div>
                    </div>

                    {/* Admin KPI Stat Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
                        <div className="p-4 rounded-md border border-neutral-800 bg-neutral-900/60">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                                <Activity size={13} className="text-brand-blue" /> Total AI Requests
                            </div>
                            <div className="text-2xl sm:text-3xl font-black text-white font-heading">
                                {adminMetrics ? formatNum(adminMetrics.totalRequests) : '—'}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium">Recorded calls</span>
                        </div>

                        <div className="p-4 rounded-md border border-neutral-800 bg-neutral-900/60">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                                <KeyRound size={13} className="text-brand-green" /> Total Active Keys
                            </div>
                            <div className="text-2xl sm:text-3xl font-black text-brand-green font-heading">
                                {adminMetrics ? formatNum(adminMetrics.activeKeys) : '—'}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium">Across all users</span>
                        </div>

                        <div className="p-4 rounded-md border border-neutral-800 bg-neutral-900/60">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                                <Cpu size={13} className="text-purple-400" /> Server Memory / Load
                            </div>
                            <div className="text-2xl sm:text-3xl font-black text-purple-400 font-heading">
                                {adminMetrics?.server?.memoryUsage || '—'}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium">Node.js Heap Memory</span>
                        </div>

                        <div className="p-4 rounded-md border border-neutral-800 bg-neutral-900/60">
                            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">
                                <Shield size={13} className="text-brand-yellow" /> Rate Limit (free / pro)
                            </div>
                            <div className="text-2xl sm:text-3xl font-black text-brand-yellow font-heading">
                                {status?.rateLimit ? `${status.rateLimit.free} / ${status.rateLimit.pro}` : adminMetrics ? `${adminMetrics.failedRequests} failed` : '—'}
                            </div>
                            <span className="text-[10px] text-neutral-500 font-medium">requests per period</span>
                        </div>
                    </div>

                    {/* Infrastructure & Engine Specs */}
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-md border border-neutral-800 bg-black">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white mb-3">
                                <Database size={14} className="text-brand-blue" /> Infrastructure Health
                            </div>
                            <div className="space-y-2 text-xs">
                                <div className="flex justify-between text-neutral-400">
                                    <span>MCP Transport Protocol:</span>
                                    <span className="text-white font-mono font-medium">Streamable HTTP (JSON-RPC 2.0)</span>
                                </div>
                                <div className="flex justify-between text-neutral-400">
                                    <span>Database:</span>
                                    <span className={`font-mono font-medium ${adminMetrics?.dbConnected ? 'text-brand-green' : 'text-brand-red'}`}>
                                        MongoDB Atlas {adminMetrics ? (adminMetrics.dbConnected ? '(Online)' : '(Offline)') : '(unknown)'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-neutral-400">
                                    <span>Server Status:</span>
                                    <span className={`font-mono font-medium ${adminMetrics?.server?.status === 'healthy' ? 'text-brand-green' : 'text-brand-yellow'}`}>
                                        {adminMetrics?.server?.status || '—'}
                                    </span>
                                </div>
                                <div className="flex justify-between text-neutral-400">
                                    <span>Server Version:</span>
                                    <span className="text-neutral-300 font-mono">{adminMetrics?.server?.version || '—'}</span>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 rounded-md border border-neutral-800 bg-black">
                            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-white mb-3">
                                <Sparkles size={14} className="text-brand-yellow" /> Registered AI Tools ({featuredTools.length} Active)
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {featuredTools.map((tool) => (
                                    <span key={tool} className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded text-[10px] font-mono text-neutral-300">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.section>
            )}
        </div>
    );
};

/* ── Small components ── */
const StatusDot: React.FC<{ active: boolean }> = ({ active }) => (
    <span className={`w-2 h-2 rounded-full ${active ? 'bg-brand-green' : 'bg-neutral-600'}`} />
);

const StatusBadge: React.FC<{ ok: boolean; label: string }> = ({ ok, label }) => (
    <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-md border-2 text-[10px] font-black uppercase tracking-widest ${
        ok ? 'border-brand-green/60 text-brand-green bg-brand-green/5' : 'border-neutral-700 text-neutral-500'
    }`}>
        <span className={`w-2 h-2 rounded-full ${ok ? 'bg-brand-green' : 'bg-neutral-600'}`} />
        {label}
    </span>
);

const MetaCell: React.FC<{ icon: LucideIcon; label: string; value: string; mono?: boolean }> = ({ icon: Icon, label, value, mono }) => (
    <div className="bg-black/40 border border-neutral-800 rounded-md p-3">
        <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 mb-1">
            <Icon size={12} className="text-brand-blue" /> {label}
        </div>
        <div className={`text-sm font-medium text-white break-all ${mono ? 'font-mono text-[13px]' : ''}`}>{value}</div>
    </div>
);

export default MCPPage;
