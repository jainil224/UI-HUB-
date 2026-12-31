import { boolFlag, strFlag } from '../args.js';
import { dim, green, out, printJson } from '../output.js';
import { usage } from '../errors.js';
import { McpClient } from '../mcp.js';
import { cliVersion } from '../version.js';
import { runBrowserDeviceFlow } from '../auth/deviceFlow.js';
import { saveCredential } from '../auth/storage.js';
import { setupEditorMcpConfigs, parseManualMcpPayload, editorTargetName } from './mcpSetup.js';
import { editorById } from './mcpPrompts.js';
export const MCP_ENDPOINT = 'https://www.uihub.codes/api/mcp';
const DASHBOARD_URL = 'https://www.uihub.codes/dashboard/mcp';
const SETUP_URL = 'https://www.uihub.codes/api/cli/auth/setup';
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
    out('Manual MCP setup snippets (for custom clients or CI):');
    out(`Endpoint: ${endpoint}`);
    out(`API key:  ${redact(apiKey)}${apiKey ? ' (not verified)' : ` (create one at ${DASHBOARD_URL})`}`);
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
async function verifyTools(endpoint, token, client) {
    try {
        const list = await (client ?? new McpClient(endpoint, token)).listTools();
        return list.tools.length;
    }
    catch {
        return null;
    }
}
function printStepper(result) {
    const { email, tier, toolCount, setup, dryRun, verbose, endpoint, warning } = result;
    out('\u2699\uFE0F  Setting up UI HUB MCP Server configuration...');
    if (verbose)
        out(dim(`   Endpoint: ${endpoint}`));
    const accountLine = email ? ` \u2014 ${email}${tier ? ` \u00B7 ${tier}` : ''}` : '';
    out(green(`\u2705 Connected to UI HUB${accountLine}${toolCount !== null ? ` \u00B7 ${toolCount} tools verified` : ''}`));
    if (verbose && warning)
        out(dim(`   Note: ${warning}`));
    for (const item of setup.updated) {
        const label = item.name;
        if (dryRun) {
            out(`\u2705 [dry-run] Would configure UI HUB MCP in ${label}`);
        }
        else if (item.alreadyConfigured) {
            out(`\u2705 Already configured in ${label}`);
        }
        else {
            out(green(`\u2705 Configured UI HUB MCP in ${label}`));
        }
        if (verbose && item.path)
            out(dim(`   ${item.path}${item.backedUp ? ' (backup: .bak)' : ''}`));
    }
    for (const item of setup.skipped) {
        out(`\u26A0\uFE0F  Skipped ${item.name}: ${item.reason}`);
    }
    if (setup.updated.length === 0 && setup.skipped.length > 0) {
        out(dim('Run with --all to configure every detected editor.'));
    }
    out('');
    out('\u{1F389} MCP Server configured successfully!');
    const first = setup.updated.find((i) => i.id !== 'claude-code') ?? setup.updated[0];
    const editorName = first ? editorTargetName(first.id) : 'your AI editor';
    out(`Please restart ${editorName} to activate the connection.`);
    out(`Manage or revoke access: ${DASHBOARD_URL}`);
}
export const mcp = {
    help: 'Connect UI HUB MCP to your AI editor in one click (init) or show config',
    usage: 'ui-hub mcp init [--no-browser|--paste] [--dry-run] [--all] [--print] [--key <uh_live_...>] [--json]',
    async run(ctx, args) {
        const sub = (args.pos[0] ?? 'init').toLowerCase();
        const flags = args.flags;
        const endpoint = ctx.endpoint || MCP_ENDPOINT;
        const printStatic = boolFlag(flags, 'print') || sub === 'config';
        const dryRun = boolFlag(flags, 'dry-run');
        const all = boolFlag(flags, 'all');
        const verbose = boolFlag(flags, 'verbose');
        const pasteOnly = boolFlag(flags, 'paste') || boolFlag(flags, 'manual') || boolFlag(flags, 'no-browser');
        const explicitKey = strFlag(flags, 'key') ?? strFlag(flags, 'api-key');
        if (sub === 'apply') {
            const payload = parseManualMcpPayload(args.pos[1] ?? '');
            const selectedEditor = editorById(strFlag(flags, 'editor'))?.id ?? payload.editor;
            const toolCount = await verifyTools(payload.endpoint, payload.token);
            if (toolCount === null) {
                throw new Error('Could not verify the pasted UI HUB credential. Generate a fresh MCP setup at ' + SETUP_URL + '.');
            }
            if (!dryRun)
                saveCredential(payload.token);
            const setup = setupEditorMcpConfigs({
                endpoint: payload.endpoint,
                token: payload.token,
                editor: selectedEditor,
                all,
                dryRun,
            });
            if (ctx.json) {
                printJson({ ok: true, connected: true, verified: true, toolCount, authType: 'cli_session', endpoint: payload.endpoint, dryRun, updated: setup.updated, skipped: setup.skipped });
                return;
            }
            printStepper({ toolCount, setup, dryRun, verbose, endpoint: payload.endpoint });
            return;
        }
        if (sub !== 'init' && sub !== 'setup' && sub !== 'config') {
            usage(`Unknown mcp subcommand "${sub}". Use: ui-hub mcp init`);
        }
        // Legacy static snippet mode: never writes files, never embeds uh_cli_ session tokens.
        if (printStatic) {
            let toolCount = null;
            let verified = false;
            if (ctx.apiKey) {
                toolCount = await verifyTools(endpoint, ctx.apiKey, ctx.client);
                verified = toolCount !== null;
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
        const toolCount = await verifyTools(connectedEndpoint, token);
        const setup = setupEditorMcpConfigs({ endpoint: connectedEndpoint, token, all, dryRun });
        const authType = token.startsWith('uh_cli_') ? 'cli_session' : 'api_key';
        if (ctx.json) {
            printJson({
                ok: true,
                connected: true,
                verified: toolCount !== null,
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
        printStepper({
            email: flowResult?.user?.email,
            tier: flowResult?.tier,
            toolCount,
            setup,
            dryRun,
            verbose,
            endpoint: connectedEndpoint,
            warning: flowResult?.warning,
        });
    },
};
