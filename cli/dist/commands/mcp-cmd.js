import { boolFlag, strFlag } from '../args.js';
import { dim, green, out, printJson } from '../output.js';
import { usage } from '../errors.js';
import { McpClient } from '../mcp.js';
import { cliVersion } from '../version.js';
import { runBrowserDeviceFlow } from '../auth/deviceFlow.js';
import { setupEditorMcpConfigs } from './mcpSetup.js';
export const MCP_ENDPOINT = 'https://www.uihub.codes/api/mcp';
const KEY_PLACEHOLDER = 'YOUR_UI_HUB_API_KEY';
function isLiveKey(key) {
    return typeof key === 'string' && key.startsWith('uh_live_');
}
function redact(key) {
    if (!key || !isLiveKey(key))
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
function printStaticBlocks(endpoint, apiKey) {
    const keyForBlocks = apiKey && isLiveKey(apiKey) ? apiKey : KEY_PLACEHOLDER;
    const blocks = configBlocks(endpoint, keyForBlocks);
    out(green('UI HUB MCP setup'));
    out(`Endpoint: ${endpoint}`);
    out(`API key:  ${redact(apiKey)}${apiKey ? ' (not verified)' : ' (set with: ui-hub login)'}`);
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
    if (apiKey && !isLiveKey(apiKey)) {
        out(dim('Browser session active: CLI commands use it automatically. Static configs use YOUR_UI_HUB_API_KEY.'));
        out(dim('Replace YOUR_UI_HUB_API_KEY with a uh_live_ key from https://www.uihub.codes/dashboard/mcp, or run "ui-hub mcp init" to connect automatically.'));
    }
    else {
        out(dim('Tip: run "ui-hub mcp init" to connect your browser and configure your editors automatically.'));
    }
}
export const mcp = {
    help: 'Connect UI HUB MCP to your AI editor in one click (init) or show config',
    usage: 'ui-hub mcp init [--no-browser|--paste] [--dry-run] [--all] [--print] [--key <uh_live_...>] [--json]',
    async run(ctx, args) {
        const sub = (args.pos[0] ?? 'init').toLowerCase();
        if (sub !== 'init' && sub !== 'setup' && sub !== 'config') {
            usage(`Unknown mcp subcommand "${sub}". Use: ui-hub mcp init`);
        }
        const flags = args.flags;
        const endpoint = ctx.endpoint || MCP_ENDPOINT;
        const printStatic = boolFlag(flags, 'print');
        const dryRun = boolFlag(flags, 'dry-run');
        const all = boolFlag(flags, 'all');
        const pasteOnly = boolFlag(flags, 'paste') || boolFlag(flags, 'manual') || boolFlag(flags, 'no-browser');
        const explicitKey = strFlag(flags, 'key') ?? strFlag(flags, 'api-key');
        // Legacy static snippet mode: never writes files, never embeds uh_cli_ session tokens.
        if (printStatic || sub === 'config') {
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
            if (ctx.json) {
                const keyForBlocks = ctx.apiKey && isLiveKey(ctx.apiKey) ? ctx.apiKey : KEY_PLACEHOLDER;
                printJson({ ok: true, verified, toolCount, key: redact(ctx.apiKey), ...configBlocks(endpoint, keyForBlocks) });
                return;
            }
            printStaticBlocks(endpoint, ctx.apiKey);
            return;
        }
        let token = explicitKey?.trim() || ctx.apiKey || '';
        let connectedEndpoint = endpoint;
        let flowResult = null;
        if (!token || (!isLiveKey(token) && !token.startsWith('uh_cli_'))) {
            const flowOptions = {
                endpoint,
                authBase: ctx.authBase ?? strFlag(flags, 'auth-url'),
                cliVersion: cliVersion(),
                pasteOnly,
                connectMode: true,
                signal: ctx.signal,
            };
            flowResult = ctx.deviceFlowImpl
                ? await ctx.deviceFlowImpl(flowOptions)
                : await runBrowserDeviceFlow(flowOptions);
            token = flowResult.token;
            connectedEndpoint = flowResult.mcpEndpoint || endpoint;
        }
        let toolCount = null;
        let verified = false;
        try {
            const client = new McpClient(connectedEndpoint, token);
            const list = await client.listTools();
            toolCount = list.tools.length;
            verified = true;
        }
        catch {
            // Verification is best-effort; configuration should still be written.
        }
        const setup = setupEditorMcpConfigs({ endpoint: connectedEndpoint, token, all, dryRun });
        const authType = token.startsWith('uh_cli_') ? 'cli_session' : 'api_key';
        if (ctx.json) {
            printJson({
                ok: true,
                connected: true,
                verified,
                toolCount,
                authType,
                credentialLabel: authType === 'cli_session' ? 'browser session' : redact(token),
                endpoint: connectedEndpoint,
                dryRun,
                account: flowResult?.user ? { email: flowResult.user.email, name: flowResult.user.name } : null,
                tier: flowResult?.tier ?? null,
                storageBackend: flowResult?.storageBackend ?? null,
                warning: flowResult?.warning ?? null,
                updated: setup.updated,
                skipped: setup.skipped,
            });
            return;
        }
        out(green(dryRun ? 'UI HUB MCP direct connect (dry run)' : 'UI HUB MCP connected.'));
        if (flowResult?.user) {
            const label = flowResult.user.name ? `${flowResult.user.name} <${flowResult.user.email}>` : flowResult.user.email;
            out(`Account:  ${label}`);
        }
        if (flowResult?.tier)
            out(`Plan:     ${flowResult.tier}`);
        out(`Endpoint: ${connectedEndpoint}`);
        out(`Auth:     ${authType === 'cli_session' ? 'browser session (30 days, revocable)' : redact(token)}`);
        if (verified && toolCount !== null)
            out(`Tools:    ${toolCount} verified`);
        out('');
        out(dryRun ? 'AI editor configs that would be updated:' : 'AI editor configs updated:');
        for (const item of setup.updated) {
            out(`  ${dryRun ? '[dry-run]' : '+'} ${item.name}${item.path ? ` - ${item.path}` : ''}${item.backedUp ? ' (backup: .bak)' : ''}`);
        }
        for (const item of setup.skipped) {
            out(dim(`  ! ${item.name}: ${item.reason}`));
        }
        out('');
        out(dim('Your credential is stored with 0600 permissions; existing configs get a one-time .bak backup.'));
        out(dim('Manage or revoke access at https://www.uihub.codes/dashboard/mcp'));
    },
};
