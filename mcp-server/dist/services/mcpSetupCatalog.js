import { MANUAL_EDITORS, normalizeManualEditor } from './manualMcpConfig.js';
import { normalizeUserCode } from './cliAuthService.js';
export function normalizeSetupEditor(id) {
    if (!id)
        return null;
    return normalizeManualEditor(id);
}
export function parseSetupQuery(query) {
    const rawCode = typeof query.user_code === 'string' ? query.user_code : null;
    const rawMode = typeof query.mode === 'string' ? query.mode.toLowerCase() : null;
    const rawEditor = typeof query.editor === 'string' ? query.editor.toLowerCase() : null;
    return {
        userCode: rawCode ? normalizeUserCode(rawCode) : null,
        mode: rawMode === 'automatic' || rawMode === 'manual' ? rawMode : null,
        editor: normalizeSetupEditor(rawEditor),
    };
}
function jsonPlaceholder(type) {
    return JSON.stringify({
        mcpServers: {
            'ui-hub': {
                ...(type === 'http' ? { type: 'http' } : {}),
                url: 'https://www.uihub.codes/api/mcp',
                headers: { Authorization: 'Bearer YOUR_UI_HUB_API_KEY' },
            },
        },
    }, null, 2);
}
/** Exact "Works in" AI agents shown on the UI HUB website, in display order. */
export const SETUP_EDITORS = [
    {
        id: 'antigravity',
        color: '#3D5CFF',
        label: 'Antigravity',
        configHint: '.antigravity/mcp.json',
        restartHint: 'Antigravity',
        format: 'mcp-json',
        description: 'Writes the UI HUB server into your Antigravity mcp.json.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'claude',
        color: '#E07A57',
        label: 'Claude',
        configHint: 'claude_desktop_config.json',
        restartHint: 'Claude Desktop',
        format: 'mcp-json',
        description: 'Adds the HTTP UI HUB server to Claude configuration.',
        placeholderConfig: jsonPlaceholder('http'),
    },
    {
        id: 'cursor',
        color: '#F5F2EE',
        label: 'Cursor',
        configHint: '.cursor/mcp.json',
        restartHint: 'Cursor',
        format: 'mcp-json',
        description: 'Writes the UI HUB server into your project or global Cursor mcp.json.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'codex',
        color: '#34D399',
        label: 'Codex',
        configHint: '~/.codex/config.toml',
        restartHint: 'OpenAI Codex',
        format: 'codex-toml',
        description: 'Adds [mcp_servers.ui-hub] to your Codex config.toml.',
        placeholderConfig: '[mcp_servers.ui-hub]\nurl = "https://www.uihub.codes/api/mcp"\nhttp_headers = { "Authorization" = "Bearer YOUR_UI_HUB_API_KEY" }',
    },
    {
        id: 'lovable',
        color: '#FF3B30',
        label: 'Lovable',
        configHint: 'Settings → Integrations → MCP',
        restartHint: 'Lovable',
        format: 'mcp-json',
        description: 'Generates the standard HTTP MCP JSON to paste in Lovable Integrations.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'advance',
        color: '#FFC700',
        label: 'Advance',
        configHint: '.cursor/mcp.json',
        restartHint: 'Advance',
        format: 'mcp-json',
        description: 'Generates a standard HTTP MCP config for Advance.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
];
export function setupEditorById(id) {
    const normalized = normalizeSetupEditor(id);
    if (!normalized)
        return undefined;
    return SETUP_EDITORS.find((editor) => editor.id === normalized);
}
export function isAcceptedManualEditor(id) {
    return MANUAL_EDITORS.includes(id);
}
//# sourceMappingURL=mcpSetupCatalog.js.map