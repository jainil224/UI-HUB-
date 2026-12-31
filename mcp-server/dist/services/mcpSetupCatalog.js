import { MANUAL_EDITORS } from './manualMcpConfig.js';
import { normalizeUserCode } from './cliAuthService.js';
export function parseSetupQuery(query) {
    const rawCode = typeof query.user_code === 'string' ? query.user_code : null;
    const rawMode = typeof query.mode === 'string' ? query.mode.toLowerCase() : null;
    const rawEditor = typeof query.editor === 'string' ? query.editor.toLowerCase() : null;
    return {
        userCode: rawCode ? normalizeUserCode(rawCode) : null,
        mode: rawMode === 'automatic' || rawMode === 'manual' ? rawMode : null,
        editor: MANUAL_EDITORS.find((id) => id === rawEditor) ?? null,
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
export const SETUP_EDITORS = [
    {
        id: 'cursor',
        label: 'Cursor',
        configHint: '.cursor/mcp.json',
        restartHint: 'Cursor',
        format: 'mcp-json',
        description: 'Writes the UI HUB server into your project or global Cursor mcp.json.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'windsurf',
        label: 'Windsurf',
        configHint: '.windsurf/mcp.json',
        restartHint: 'Windsurf',
        format: 'mcp-json',
        description: 'Writes the UI HUB server into your Windsurf mcp.json.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'antigravity',
        label: 'Antigravity',
        configHint: '.antigravity/mcp.json',
        restartHint: 'Antigravity',
        format: 'mcp-json',
        description: 'Writes the UI HUB server into your Antigravity mcp.json.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
    {
        id: 'claude-desktop',
        label: 'Claude Desktop',
        configHint: 'claude_desktop_config.json',
        restartHint: 'Claude Desktop',
        format: 'mcp-json',
        description: 'Adds the HTTP UI HUB server to Claude Desktop configuration.',
        placeholderConfig: jsonPlaceholder('http'),
    },
    {
        id: 'claude-code',
        label: 'Claude Code',
        configHint: 'claude mcp add',
        restartHint: 'Claude Code',
        format: 'claude-code',
        description: 'Registers UI HUB via the Claude Code CLI MCP command.',
        placeholderConfig: 'claude mcp add ui-hub --transport http https://www.uihub.codes/api/mcp --header "Authorization: Bearer YOUR_UI_HUB_API_KEY"',
    },
    {
        id: 'codex',
        label: 'OpenAI Codex',
        configHint: '~/.codex/config.toml',
        restartHint: 'OpenAI Codex',
        format: 'codex-toml',
        description: 'Adds [mcp_servers.ui-hub] to your Codex config.toml.',
        placeholderConfig: '[mcp_servers.ui-hub]\nurl = "https://www.uihub.codes/api/mcp"\nhttp_headers = { "Authorization" = "Bearer YOUR_UI_HUB_API_KEY" }',
    },
    {
        id: 'other',
        label: 'Other MCP client',
        configHint: '.cursor/mcp.json',
        restartHint: 'your MCP client',
        format: 'mcp-json',
        description: 'Generates a standard HTTP MCP config any client can use.',
        placeholderConfig: jsonPlaceholder('plain'),
    },
];
export function setupEditorById(id) {
    if (!id)
        return undefined;
    return SETUP_EDITORS.find((editor) => editor.id === id);
}
//# sourceMappingURL=mcpSetupCatalog.js.map