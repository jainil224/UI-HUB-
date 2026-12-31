import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { CliError, EXIT } from '../errors.js';
import { isSecureOrLocalUrl } from '../auth/resolve.js';

export type EditorTargetId =
  | 'cursor'
  | 'windsurf'
  | 'antigravity'
  | 'claude-desktop'
  | 'claude-code'
  | 'codex'
  | 'other';

type TargetKind = 'cursor-json' | 'windsurf-json' | 'antigravity-json' | 'desktop-json' | 'codex-toml' | 'claude-code';

interface DetectedTarget {
  id: EditorTargetId;
  name: string;
  kind: TargetKind;
  path?: string;
}

export interface McpSetupTargetResult {
  id: EditorTargetId;
  name: string;
  path?: string;
  backedUp: boolean;
  wouldWrite: boolean;
  alreadyConfigured: boolean;
}

export interface McpSetupSkipped {
  id: EditorTargetId;
  name: string;
  reason: string;
}

export interface McpSetupResult {
  endpoint: string;
  updated: McpSetupTargetResult[];
  skipped: McpSetupSkipped[];
}

export interface McpSetupOptions {
  endpoint: string;
  token: string;
  editor?: EditorTargetId;
  homeDir?: string;
  platform?: NodeJS.Platform;
  env?: NodeJS.ProcessEnv;
  all?: boolean;
  dryRun?: boolean;
  exists?: (path: string) => boolean;
  commandAvailable?: (command: string) => boolean;
}

/** Structured, validated result of a manual paste. Never carries an executable command. */
export interface ManualMcpPayload {
  token: string;
  endpoint: string;
  editor?: EditorTargetId;
  userCode?: string;
  requestId?: string;
  sessionId?: string;
  format: 'ui-hub-apply' | 'mcp-json' | 'claude-code' | 'codex-toml';
}

class SkipTargetError extends Error {}

const TOKEN_RE = /^uh_(cli|live)_[A-Za-z0-9._-]+$/;

function escapeTomlString(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function claudeDesktopConfigPath(platform: NodeJS.Platform, env: NodeJS.ProcessEnv, homeDir: string): string {
  if (platform === 'win32') {
    const appData = env.APPDATA?.trim();
    if (appData) return join(appData, 'Claude', 'claude_desktop_config.json');
    return join(homeDir, 'AppData', 'Roaming', 'Claude', 'claude_desktop_config.json');
  }
  if (platform === 'darwin') {
    return join(homeDir, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json');
  }
  return join(homeDir, '.config', 'Claude', 'claude_desktop_config.json');
}

function editorConfigPath(editor: EditorTargetId, homeDir: string, platform: NodeJS.Platform, env: NodeJS.ProcessEnv): string {
  switch (editor) {
    case 'windsurf':
      return join(homeDir, '.windsurf', 'mcp.json');
    case 'antigravity':
      return join(homeDir, '.antigravity', 'mcp.json');
    case 'claude-desktop':
      return claudeDesktopConfigPath(platform, env, homeDir);
    case 'codex':
      return join(homeDir, '.codex', 'config.toml');
    case 'claude-code':
      return '';
    default:
      return join(homeDir, '.cursor', 'mcp.json');
  }
}

export function editorTargetName(editor: EditorTargetId): string {
  switch (editor) {
    case 'cursor': return 'Cursor (mcp.json)';
    case 'windsurf': return 'Windsurf (mcp.json)';
    case 'antigravity': return 'Antigravity (mcp.json)';
    case 'claude-desktop': return 'Claude Desktop (claude_desktop_config.json)';
    case 'claude-code': return 'Claude Code';
    case 'codex': return 'OpenAI Codex (config.toml)';
    case 'other': return 'Generic MCP client (mcp.json)';
  }
}

const WEBSITE_AGENT_TARGETS: Record<string, EditorTargetId> = {
  antigravity: 'antigravity',
  claude: 'claude-desktop',
  cursor: 'cursor',
  codex: 'codex',
  lovable: 'other',
  advance: 'other',
  'claude-desktop': 'claude-desktop',
  'claude-code': 'claude-code',
  windsurf: 'windsurf',
  other: 'other',
};

/** Maps a website agent ID (or legacy target ID) to the local config writer target. */
export function toEditorTargetId(id?: string): EditorTargetId | undefined {
  if (!id) return undefined;
  return WEBSITE_AGENT_TARGETS[id.trim().toLowerCase()];
}

function defaultCommandAvailable(command: string): boolean {
  const res = spawnSync(command, ['--version'], {
    stdio: 'ignore',
    timeout: 5000,
    windowsHide: true,
  });
  return res.error === undefined && res.status === 0;
}

function detectTargets(options: Required<Pick<McpSetupOptions, 'homeDir' | 'platform' | 'env' | 'all' | 'exists' | 'commandAvailable'>> & { editor?: EditorTargetId }): DetectedTarget[] {
  const cursorPath = editorConfigPath('cursor', options.homeDir, options.platform, options.env);
  const windsurfPath = editorConfigPath('windsurf', options.homeDir, options.platform, options.env);
  const antigravityPath = editorConfigPath('antigravity', options.homeDir, options.platform, options.env);
  const desktopPath = editorConfigPath('claude-desktop', options.homeDir, options.platform, options.env);
  const codexPath = editorConfigPath('codex', options.homeDir, options.platform, options.env);

  const isPresent = (filePath: string) => options.exists(filePath) || options.exists(dirname(filePath));
  const targets: DetectedTarget[] = [];

  if (options.editor) {
    if (options.editor === 'claude-code') {
      targets.push({ id: 'claude-code', name: editorTargetName('claude-code'), kind: 'claude-code' });
    } else {
      const path = editorConfigPath(options.editor, options.homeDir, options.platform, options.env);
      const kind: TargetKind =
        options.editor === 'windsurf' ? 'windsurf-json'
          : options.editor === 'antigravity' ? 'antigravity-json'
            : options.editor === 'claude-desktop' ? 'desktop-json'
              : options.editor === 'codex' ? 'codex-toml'
                : 'cursor-json';
      targets.push({ id: options.editor, name: editorTargetName(options.editor), kind, path });
    }
    return targets;
  }

  if (options.all || isPresent(cursorPath)) {
    targets.push({ id: 'cursor', name: editorTargetName('cursor'), kind: 'cursor-json', path: cursorPath });
  }
  if (options.all || isPresent(windsurfPath)) {
    targets.push({ id: 'windsurf', name: editorTargetName('windsurf'), kind: 'windsurf-json', path: windsurfPath });
  }
  if (options.all || isPresent(antigravityPath)) {
    targets.push({ id: 'antigravity', name: editorTargetName('antigravity'), kind: 'antigravity-json', path: antigravityPath });
  }
  if (options.all || isPresent(desktopPath)) {
    targets.push({ id: 'claude-desktop', name: editorTargetName('claude-desktop'), kind: 'desktop-json', path: desktopPath });
  }
  if (options.all || isPresent(codexPath)) {
    targets.push({ id: 'codex', name: editorTargetName('codex'), kind: 'codex-toml', path: codexPath });
  }
  if (options.env.UI_HUB_SKIP_CLAUDE_CODE !== '1' && options.commandAvailable('claude')) {
    targets.push({ id: 'claude-code', name: editorTargetName('claude-code'), kind: 'claude-code' });
  }

  // No editor directory detected: still give the user a valid config they can point any MCP client at.
  if (targets.length === 0) {
    targets.push({ id: 'cursor', name: editorTargetName('cursor'), kind: 'cursor-json', path: cursorPath });
  }
  return targets;
}

function backupAndWrite(filePath: string, contents: string, dryRun: boolean, exists: (path: string) => boolean): { backedUp: boolean; alreadyConfigured: boolean } {
  if (exists(filePath)) {
    try {
      if (readFileSync(filePath, 'utf8') === contents) {
        return { backedUp: false, alreadyConfigured: true };
      }
    } catch {
      // fall through to normal write; read errors are handled by merge helpers
    }
  }
  const backupPath = `${filePath}.bak`;
  const backedUp = exists(filePath) && !exists(backupPath);
  if (dryRun) return { backedUp, alreadyConfigured: false };
  mkdirSync(dirname(filePath), { recursive: true, mode: 0o700 });
  if (backedUp) copyFileSync(filePath, backupPath);
  writeFileSync(filePath, contents, { encoding: 'utf8', mode: 0o600 });
  try {
    chmodSync(filePath, 0o600);
  } catch {
    // best effort on filesystems without POSIX permissions (e.g. Windows FAT)
  }
  return { backedUp, alreadyConfigured: false };
}

function mergeJsonConfig(
  filePath: string,
  serverEntry: Record<string, unknown>,
  exists: (path: string) => boolean,
  dryRun: boolean,
): { backedUp: boolean; alreadyConfigured: boolean } {
  let parsed: Record<string, unknown> = {};
  if (exists(filePath)) {
    let raw: string;
    try {
      raw = readFileSync(filePath, 'utf8');
    } catch (err) {
      throw new SkipTargetError(`could not read ${filePath}: ${err instanceof Error ? err.message : String(err)}`);
    }
    try {
      const decoded: unknown = JSON.parse(raw);
      if (!decoded || typeof decoded !== 'object' || Array.isArray(decoded)) {
        throw new Error('expected a JSON object');
      }
      parsed = decoded as Record<string, unknown>;
    } catch (err) {
      throw new SkipTargetError(`existing ${filePath} is not a valid JSON object (left untouched): ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  const mcpServers = parsed.mcpServers;
  if (mcpServers !== undefined && (!mcpServers || typeof mcpServers !== 'object' || Array.isArray(mcpServers))) {
    throw new SkipTargetError(`existing ${filePath} has a non-object "mcpServers" field (left untouched)`);
  }
  const servers = (mcpServers ?? {}) as Record<string, unknown>;
  servers['ui-hub'] = serverEntry;
  parsed.mcpServers = servers;
  return backupAndWrite(filePath, JSON.stringify(parsed, null, 2) + '\n', dryRun, exists);
}

function mergeCodexToml(filePath: string, block: string, exists: (path: string) => boolean, dryRun: boolean): { backedUp: boolean; alreadyConfigured: boolean } {
  let original = '';
  if (exists(filePath)) {
    try {
      original = readFileSync(filePath, 'utf8');
    } catch (err) {
      throw new SkipTargetError(`could not read ${filePath}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  const lines = original.replace(/\r\n/g, '\n').split('\n');
  const filtered: string[] = [];
  let skipping = false;
  for (const line of lines) {
    if (line.trim() === '[mcp_servers.ui-hub]') {
      skipping = true;
      continue;
    }
    if (skipping) {
      if (/^\[[^\]]+\]/.test(line.trim())) {
        skipping = false;
      } else {
        continue;
      }
    }
    filtered.push(line);
  }
  const base = filtered.join('\n').replace(/\n+$/, '');
  const next = base ? `${base}\n\n${block}\n` : `${block}\n`;
  return backupAndWrite(filePath, next, dryRun, exists);
}

function runClaudeCodeAdd(endpoint: string, token: string): boolean {
  const res = spawnSync(
    'claude',
    ['mcp', 'add', 'ui-hub', '--transport', 'http', endpoint, '--header', `Authorization: Bearer ${token}`],
    { stdio: 'ignore', timeout: 15000, windowsHide: true },
  );
  return res.error === undefined && res.status === 0;
}

/**
 * Non-destructively writes the UI HUB MCP server entry into the editor configs
 * present on this machine (or only the selected editor). Existing files get a
 * one-time `.bak` backup and 0600 permissions. Never returns or logs the credential.
 */
export function setupEditorMcpConfigs(options: McpSetupOptions): McpSetupResult {
  if (!isSecureOrLocalUrl(options.endpoint)) {
    throw new CliError('USAGE_ERROR', `Refusing non-HTTPS MCP endpoint "${options.endpoint}".`, EXIT.USAGE);
  }
  if (typeof options.token !== 'string' || !TOKEN_RE.test(options.token)) {
    throw new CliError('AUTH_ERROR', 'A valid UI HUB credential is required to configure MCP.', EXIT.AUTH);
  }

  const env = options.env ?? process.env;
  const homeDir = options.homeDir ?? (env.UI_HUB_HOME?.trim() || homedir());
  const platform = options.platform ?? process.platform;
  const exists = options.exists ?? existsSync;
  const commandAvailable = options.commandAvailable ?? defaultCommandAvailable;
  const dryRun = options.dryRun === true;
  const auth = `Bearer ${options.token}`;

  const targets = detectTargets({ homeDir, platform, env, all: options.all === true, editor: options.editor, exists, commandAvailable });
  const updated: McpSetupTargetResult[] = [];
  const skipped: McpSetupSkipped[] = [];

  for (const target of targets) {
    try {
      let backedUp = false;
      let alreadyConfigured = false;
      if (target.kind === 'cursor-json' || target.kind === 'windsurf-json' || target.kind === 'antigravity-json') {
        const res = mergeJsonConfig(
          target.path!,
          { url: options.endpoint, headers: { Authorization: auth } },
          exists,
          dryRun,
        );
        backedUp = res.backedUp;
        alreadyConfigured = res.alreadyConfigured;
      } else if (target.kind === 'desktop-json') {
        const res = mergeJsonConfig(
          target.path!,
          { type: 'http', url: options.endpoint, headers: { Authorization: auth } },
          exists,
          dryRun,
        );
        backedUp = res.backedUp;
        alreadyConfigured = res.alreadyConfigured;
      } else if (target.kind === 'codex-toml') {
        const block = `[mcp_servers.ui-hub]\nurl = "${escapeTomlString(options.endpoint)}"\nhttp_headers = { "Authorization" = "${escapeTomlString(auth)}" }`;
        const res = mergeCodexToml(target.path!, block, exists, dryRun);
        backedUp = res.backedUp;
        alreadyConfigured = res.alreadyConfigured;
      } else {
        if (!dryRun && !runClaudeCodeAdd(options.endpoint, options.token)) {
          skipped.push({ id: target.id, name: target.name, reason: 'claude mcp add did not succeed; no change made' });
          continue;
        }
      }
      updated.push({ id: target.id, name: target.name, path: target.path, backedUp, wouldWrite: dryRun, alreadyConfigured });
    } catch (err) {
      skipped.push({
        id: target.id,
        name: target.name,
        reason: err instanceof SkipTargetError ? err.message : 'could not update configuration',
      });
    }
  }

  return { endpoint: options.endpoint, updated, skipped };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;
}

function extractFromMcpServers(obj: Record<string, unknown>): { endpoint?: string; token?: string } {
  const servers = asRecord(obj.mcpServers);
  const entry = servers ? asRecord(servers['ui-hub']) : null;
  if (!entry) return {};
  const endpoint = typeof entry.url === 'string' ? entry.url : undefined;
  const headers = asRecord(entry.headers);
  const auth = typeof headers?.Authorization === 'string' ? headers.Authorization : '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : undefined;
  return { endpoint, token };
}

function parseApplyPayloadText(text: string): Record<string, unknown> | null {
  const trimmed = text.trim();
  // 1) `ui-hub mcp apply <base64url>` (website "Copy command" output)
  const applyMatch = trimmed.match(/^(?:npx\s+--yes\s+@uihub1\/cli@latest\s+)?ui-hub\s+mcp\s+apply\s+(\S+)$/i);
  if (applyMatch) {
    const raw = applyMatch[1]!;
    try {
      const decoded = Buffer.from(raw.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8');
      return asRecord(JSON.parse(decoded));
    } catch {
      throw new CliError('USAGE_ERROR', 'The pasted setup command could not be decoded. Copy it again from /mcp/setup.', EXIT.USAGE);
    }
  }
  // 2) Raw JSON config or UI HUB setup envelope
  if (trimmed.startsWith('{')) {
    try {
      return asRecord(JSON.parse(trimmed));
    } catch {
      throw new CliError('USAGE_ERROR', 'The pasted JSON is not valid. Copy it again from /mcp/setup.', EXIT.USAGE);
    }
  }
  return null;
}

/** Parses pasted manual-mode text as data only; never executes shell commands or eval. */
export function parseManualMcpPayload(raw: string): ManualMcpPayload {
  const text = raw.trim();
  if (!text) {
    throw new CliError('CANCELLED', 'Nothing was pasted. No editor config was changed.', EXIT.CANCELLED);
  }
  if (text.length > 20000) {
    throw new CliError('USAGE_ERROR', 'Pasted MCP setup is too large.', EXIT.USAGE);
  }

  const envelope = parseApplyPayloadText(text);
  if (envelope) {
    const inner = asRecord(envelope.ui_hub_mcp) ?? envelope;
    const token = typeof inner.token === 'string' ? inner.token : extractFromMcpServers(envelope).token;
    const endpoint = typeof inner.endpoint === 'string' ? inner.endpoint : extractFromMcpServers(envelope).endpoint;
    if (!token || !TOKEN_RE.test(token)) {
      throw new CliError('AUTH_ERROR', 'The pasted MCP setup does not contain a valid UI HUB credential.', EXIT.AUTH);
    }
    if (!endpoint || !isSecureOrLocalUrl(endpoint)) {
      throw new CliError('USAGE_ERROR', 'The pasted MCP setup does not contain a secure endpoint.', EXIT.USAGE);
    }
    return {
      token,
      endpoint,
      editor: typeof inner.editor === 'string' ? (inner.editor as EditorTargetId) : undefined,
      userCode: typeof inner.user_code === 'string' ? inner.user_code : undefined,
      requestId: typeof inner.request_id === 'string' ? inner.request_id : undefined,
      sessionId: typeof inner.session_id === 'string' ? inner.session_id : undefined,
      format: 'ui-hub-apply',
    };
  }

  // 3) `claude mcp add ui-hub --transport http <url> --header "Authorization: Bearer <token>"`
  if (/^claude\s+mcp\s+add\s+/i.test(text)) {
    const args = text.match(/(?:[^\s"']+|"[^"]*"|'[^']*')+/g)?.map((s) => s.replace(/^["']|["']$/g, '')) ?? [];
    const headerIdx = args.findIndex((a) => a === '--header' || a === '-H');
    const auth = headerIdx >= 0 ? args[headerIdx + 1] ?? '' : '';
    const token = auth.startsWith('Authorization: Bearer ') ? auth.slice('Authorization: Bearer '.length).trim() : '';
    const transportIdx = args.findIndex((a) => a === '--transport');
    const endpoint = transportIdx >= 0 ? args[transportIdx + 2] ?? '' : '';
    if (!token || !TOKEN_RE.test(token) || !endpoint || !isSecureOrLocalUrl(endpoint)) {
      throw new CliError('USAGE_ERROR', 'The pasted Claude Code command is not a valid UI HUB MCP command.', EXIT.USAGE);
    }
    return { token, endpoint, editor: 'claude-code', format: 'claude-code' };
  }

  // 4) Codex TOML block
  if (text.includes('[mcp_servers.ui-hub]')) {
    const urlMatch = text.match(/^\s*url\s*=\s*"([^"]+)"/m);
    const headerMatch = text.match(/^\s*http_headers\s*=\s*\{\s*"Authorization"\s*=\s*"Bearer\s+([^"]+)"/m);
    const endpoint = urlMatch?.[1] ?? '';
    const token = headerMatch?.[1] ?? '';
    if (!token || !TOKEN_RE.test(token) || !endpoint || !isSecureOrLocalUrl(endpoint)) {
      throw new CliError('USAGE_ERROR', 'The pasted Codex TOML is not a valid UI HUB MCP config.', EXIT.USAGE);
    }
    return { token, endpoint, editor: 'codex', format: 'codex-toml' };
  }

  throw new CliError('USAGE_ERROR', 'Paste the MCP config or command generated at https://www.uihub.codes/mcp/setup.', EXIT.USAGE);
}