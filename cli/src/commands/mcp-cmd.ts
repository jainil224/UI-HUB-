import { boolFlag, strFlag } from '../args.js';
import type { Ctx } from '../ctx.js';
import type { ParsedArgs } from '../args.js';
import type { Command } from './index.js';
import { dim, green, out, printJson } from '../output.js';
import { usage } from '../errors.js';
import { McpClient } from '../mcp.js';
import { cliVersion } from '../version.js';
import { runBrowserDeviceFlow, startBrowserManualRequest } from '../auth/deviceFlow.js';
import { saveCredential } from '../auth/storage.js';
import { setupEditorMcpConfigs, parseManualMcpPayload, editorTargetName, toEditorTargetId, type EditorTargetId } from './mcpSetup.js';
import {
  editorById,
  promptAutomaticConfirmation,
  promptEditor,
  promptManualPaste,
  promptSetupMode,
  type EditorChoice,
  type McpPromptDeps,
  type McpSetupMode,
} from './mcpPrompts.js';

export const MCP_ENDPOINT = 'https://www.uihub.codes/api/mcp';
const DASHBOARD_URL = 'https://www.uihub.codes/dashboard/mcp';
const SETUP_URL = 'https://www.uihub.codes/api/cli/auth/setup';
const KEY_PLACEHOLDER = 'YOUR_UI_HUB_API_KEY';

function isLiveKey(key?: string): boolean {
  return typeof key === 'string' && key.startsWith('uh_live_');
}

function redact(key?: string): string {
  if (!key || !isLiveKey(key)) return KEY_PLACEHOLDER;
  if (key.length > 16) return key.slice(0, 12) + '...' + key.slice(-4);
  return KEY_PLACEHOLDER;
}

interface McpServerConfig {
  mcpServers: Record<string, { type?: 'http'; url: string; headers: { Authorization: string } }>;
}

interface ConfigBlocks {
  endpoint: string;
  cursor: McpServerConfig;
  claudeDesktop: McpServerConfig;
  claudeCode: string;
  codex: string;
}

function configBlocks(endpoint: string, key: string): ConfigBlocks {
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

function printStaticBlocks(endpoint: string, apiKey?: string): void {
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
  out(dim(`Prefer one-click setup: run "ui-hub mcp init" for Automatic or Manual mode (${SETUP_URL}).`));
}

async function verifyTools(endpoint: string, token: string, client?: McpClient): Promise<number | null> {
  try {
    const list = await (client ?? new McpClient(endpoint, token)).listTools();
    return list.tools.length;
  } catch {
    return null;
  }
}
function printStepper(result: {
  email?: string;
  tier?: string | null;
  toolCount: number | null;
  setup: ReturnType<typeof setupEditorMcpConfigs>;
  dryRun: boolean;
  verbose: boolean;
  endpoint: string;
  warning?: string | null;
}): void {
  const { email, tier, toolCount, setup, dryRun, verbose, endpoint, warning } = result;
  out('\u2699\uFE0F  Setting up UI HUB MCP Server configuration...');
  if (verbose) out(dim(`   Endpoint: ${endpoint}`));
  const accountLine = email ? ` \u2014 ${email}${tier ? ` \u00B7 ${tier}` : ''}` : '';
  out(green(`\u2705 Connected to UI HUB${accountLine}${toolCount !== null ? ` \u00B7 ${toolCount} tools verified` : ''}`));
  if (verbose && warning) out(dim(`   Note: ${warning}`));

  for (const item of setup.updated) {
    const label = item.name;
    if (dryRun) {
      out(`\u2705 [dry-run] Would configure UI HUB MCP in ${label}`);
    } else if (item.alreadyConfigured) {
      out(`\u2705 Already configured in ${label}`);
    } else {
      out(green(`\u2705 Configured UI HUB MCP in ${label}`));
    }
    if (verbose && item.path) out(dim(`   ${item.path}${item.backedUp ? ' (backup: .bak)' : ''}`));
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

function interactiveTTY(): boolean {
  return process.stdin.isTTY === true && process.stdout.isTTY === true;
}

interface Selection {
  mode: McpSetupMode;
  editor?: EditorChoice;
  confirmed: boolean;
}

async function resolveSelection(ctx: Ctx, flags: Record<string, string | boolean>): Promise<Selection> {
  const explicitMode: McpSetupMode | undefined =
    boolFlag(flags, 'auto') ? 'automatic'
      : boolFlag(flags, 'manual') ? 'manual'
      : boolFlag(flags, 'paste') || boolFlag(flags, 'no-browser') ? 'manual'
        : undefined;
  const flagEditor = editorById(strFlag(flags, 'editor'));
  const yes = boolFlag(flags, 'yes');

  if (explicitMode && flagEditor && yes) {
    return { mode: explicitMode, editor: flagEditor, confirmed: true };
  }
  if (!interactiveTTY() || ctx.json) {
    return { mode: explicitMode ?? 'automatic', editor: flagEditor, confirmed: true };
  }

  const promptDeps: McpPromptDeps = ctx.promptDeps ?? {};
  const mode = explicitMode ?? await promptSetupMode(promptDeps);
  const editor = flagEditor ?? await promptEditor(promptDeps);
  if (mode === 'manual') return { mode, editor, confirmed: true };
  const confirmed = yes || await promptAutomaticConfirmation(editor, promptDeps);
  return { mode, editor, confirmed };
}
export const mcp: Command = {
  help: 'Connect UI HUB MCP to your AI editor (Automatic or Manual) or show config',
  usage: 'ui-hub mcp init [--auto|--manual] [--editor <id>] [--yes] [--all] [--dry-run] [--print] [--key <uh_live_...>] [--json]',
  async run(ctx: Ctx, args: ParsedArgs) {
    const sub = (args.pos[0] ?? 'init').toLowerCase();
    const flags = args.flags;
    const endpoint = ctx.endpoint || MCP_ENDPOINT;
    const printStatic = boolFlag(flags, 'print') || sub === 'config';
    const dryRun = boolFlag(flags, 'dry-run');
    const all = boolFlag(flags, 'all');
    const verbose = boolFlag(flags, 'verbose');
    const pasteOnly = boolFlag(flags, 'paste') || boolFlag(flags, 'no-browser');
    const explicitKey = strFlag(flags, 'key') ?? strFlag(flags, 'api-key');

    if (sub === 'apply') {
      const payload = parseManualMcpPayload(args.pos[1] ?? '');
      const selectedEditor = toEditorTargetId(editorById(strFlag(flags, 'editor'))?.id ?? payload.editor);
      const toolCount = await verifyTools(payload.endpoint, payload.token);
      if (toolCount === null) {
        throw new Error('Could not verify the pasted UI HUB credential. Generate a fresh MCP setup at ' + SETUP_URL + '.');
      }
      if (!dryRun) saveCredential(payload.token);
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
      let toolCount: number | null = null;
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

    const selection = await resolveSelection(ctx, flags);
    if (!selection.confirmed) {
      throw new Error('Setup cancelled. No editor configuration was changed.');
    }
    const editor: EditorTargetId | undefined = toEditorTargetId(selection.editor?.id);
    let token: string = explicitKey?.trim() || ctx.apiKey || '';
    let connectedEndpoint = endpoint;
    let flowResult: Awaited<ReturnType<typeof runBrowserDeviceFlow>> | null = null;
    let manualRequest: Awaited<ReturnType<typeof startBrowserManualRequest>> | null = null;
    let manualPayload: ReturnType<typeof parseManualMcpPayload> | null = null;

    const flowOptions = {
      endpoint,
      authBase: ctx.authBase ?? strFlag(flags, 'auth-url'),
      cliVersion: cliVersion(),
      pasteOnly,
      connectMode: selection.mode === 'automatic',
      editor: selection.editor?.id,
      mode: selection.mode,
      signal: ctx.signal,
    };

    if (selection.mode === 'manual') {
      // Manual mode always hands off to the website's AI-specific setup page,
      // even when a browser session is already stored locally.
      manualRequest = await startBrowserManualRequest(flowOptions);
      const pasted = await promptManualPaste(ctx.promptDeps ?? {});
      manualPayload = parseManualMcpPayload(pasted);
      if (manualPayload.userCode && manualPayload.userCode !== manualRequest.userCode) {
        throw new Error('That MCP setup was generated for a different terminal code. Generate a fresh one in the browser and paste it here.');
      }
      const payloadTarget = toEditorTargetId(manualPayload.editor);
      if (payloadTarget && editor && payloadTarget !== editor) {
        throw new Error(`That MCP setup is for ${editorTargetName(payloadTarget)}, but you selected ${selection.editor?.displayName ?? editorTargetName(editor)}.`);
      }
      token = manualPayload.token;
      connectedEndpoint = manualPayload.endpoint;
    } else if (!token || (!isLiveKey(token) && !token.startsWith('uh_cli_'))) {
      flowResult = ctx.deviceFlowImpl
        ? await ctx.deviceFlowImpl(flowOptions)
        : await runBrowserDeviceFlow(flowOptions);
      token = flowResult.token;
      connectedEndpoint = flowResult.mcpEndpoint || endpoint;
    }

    const targetEditor = toEditorTargetId(manualPayload?.editor) ?? editor;
    const toolCount = await verifyTools(connectedEndpoint, token);
    const setup = setupEditorMcpConfigs({ endpoint: connectedEndpoint, token, editor: targetEditor, all, dryRun });
    const authType = token.startsWith('uh_cli_') ? 'cli_session' : 'api_key';

    if (ctx.json) {
      printJson({
        ok: true,
        connected: true,
        verified: toolCount !== null,
        toolCount,
        mode: selection.mode,
        editor: selection.editor?.id ?? null,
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