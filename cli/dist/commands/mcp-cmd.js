import { usage } from '../errors.js';
import { dim, green, out, printJson } from '../output.js';
export const MCP_ENDPOINT = 'https://www.uihub.codes/api/mcp';
const KEY_PLACEHOLDER = 'YOUR_UI_HUB_API_KEY';
function isLiveKey(key) {
    return Boolean(key && key.startsWith('uh_live_'));
}
function redact(key) {
    if (!isLiveKey(key))
        return KEY_PLACEHOLDER;
    if (key.length > 16)
        return key.slice(0, 12) + '...' + key.slice(-4);
    return KEY_PLACEHOLDER;
}
function configBlocks(endpoint, key) {
    const auth = `Bearer ${key}`;
    return {
        endpoint,
        cursor: {
            mcpServers: {
                'ui-hub': { url: endpoint, headers: { Authorization: auth } },
            },
        },
        claudeDesktop: {
            mcpServers: {
                'ui-hub': { type: 'http', url: endpoint, headers: { Authorization: auth } },
            },
        },
        claudeCode: `claude mcp add ui-hub --transport http ${endpoint} --header "Authorization: ${auth}"`,
        codex: `[mcp_servers.ui-hub]
url = "${endpoint}"
http_headers = { "Authorization" = "${auth}" }`,
    };
}
export const mcp = {
    help: 'Set up UI HUB MCP for your AI editor (init) or show config',
    usage: 'ui-hub mcp init [--json] [--endpoint <url>] [--key <uh_live_...>]',
    async run(ctx, args) {
        const sub = (args.pos[0] ?? 'init').toLowerCase();
        if (sub !== 'init' && sub !== 'setup' && sub !== 'config') {
            usage(`Unknown mcp subcommand "${sub}". Use: ui-hub mcp init`);
        }
        const endpoint = ctx.endpoint || MCP_ENDPOINT;
        const sessionCredential = Boolean(ctx.apiKey && !isLiveKey(ctx.apiKey));
        const keyForBlocks = isLiveKey(ctx.apiKey) ? ctx.apiKey : KEY_PLACEHOLDER;
        let toolCount = null;
        let verified = false;
        if (ctx.apiKey) {
            try {
                const list = await ctx.client.listTools();
                toolCount = list.tools.length;
                verified = true;
            }
            catch {
                // Still print config; verification is best-effort.
            }
        }
        const blocks = configBlocks(endpoint, keyForBlocks);
        if (ctx.json) {
            printJson({ ok: true, verified, toolCount, key: redact(ctx.apiKey), ...blocks });
            return;
        }
        out(green('UI HUB MCP setup'));
        out(`Endpoint: ${endpoint}`);
        out(`API key:  ${redact(ctx.apiKey)}${verified ? ` (verified, ${toolCount} tools)` : ctx.apiKey ? ' (not verified)' : ' (set with: ui-hub login)'}`);
        out('');
        out('Cursor / Windsurf / Antigravity (.cursor/mcp.json):');
        out(JSON.stringify(blocks.cursor, null, 2));
        out('');
        out('Claude Desktop:');
        out(JSON.stringify(blocks.claudeDesktop, null, 2));
        out('');
        out('Claude Code:');
        out(blocks.claudeCode);
        out('');
        out('OpenAI Codex (~/.codex/config.toml):');
        out(blocks.codex);
        out('');
        if (sessionCredential) {
            out(dim('Browser session active: CLI commands use it automatically. Editor MCP configs use YOUR_UI_HUB_API_KEY.'));
            out(dim('Replace YOUR_UI_HUB_API_KEY with a uh_live_ key from https://www.uihub.codes/dashboard/mcp.'));
        }
        else {
            out(dim('Tip: run "ui-hub login" first to embed your real key. Dashboard: https://www.uihub.codes/dashboard/mcp'));
        }
    },
};
