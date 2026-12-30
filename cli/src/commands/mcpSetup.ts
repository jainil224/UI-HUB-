import { spawnSync } from 'node:child_process';
import { chmodSync, copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { CliError, EXIT } from '../errors.js';
import { isSecureOrLocalUrl } from '../auth/resolve.js';

export type EditorTargetId = 'cursor' | 'claude-desktop' | 'codex' | 'claude-code';
type TargetKind = 'cursor-json' | 'desktop-json' | 'codex-toml' | 'claude-code';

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
  homeDir?: string;
  platform?: NodeJS.Platform;
  env?: NodeJS.ProcessEnv;
  all?: boolean;
  dryRun?: boolean;
  exists?: (path: string) => boolean;
  commandAvailable?: (command: string) => boolean;
}

class SkipTargetError extends Error {}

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

function defaultCommandAvailable(command: string): boolean {
  const res = spawnSync(command, ['--version'], {
    stdio: 'ignore',
    timeout: 5000,
    windowsHide: true,
  });
  return res.error === undefined && res.status === 0;
}

function detectTargets(options: Required<Pick<McpSetupOptions, 'homeDir' | 'platform' | 'env' | 'all' | 'exists' | 'commandAvailable'>>): DetectedTarget[] {
  const cursorPath = join(options.homeDir, '.cursor', 'mcp.json');
  const desktopPath = claudeDesktopConfigPath(options.platform, options.env, options.homeDir);
  const codexPath = join(options.homeDir, '.codex', 'config.toml');

  const isPresent = (filePath: string) => options.exists(filePath) || options.exists(dirname(filePath));
  const targets: DetectedTarget[] = [];

  if (options.all || isPresent(cursorPath)) {
    targets.push({ id: 'cursor', name: 'Cursor / Windsurf / Antigravity', kind: 'cursor-json', path: cursorPath });
  }
  if (options.all || isPresent(desktopPath)) {
    targets.push({ id: 'claude-desktop', name: 'Claude Desktop', kind: 'desktop-json', path: desktopPath });
  }
  if (options.all || isPresent(codexPath)) {
    targets.push({ id: 'codex', name: 'OpenAI Codex', kind: 'codex-toml', path: codexPath });
  }
  if (options.env.UI_HUB_SKIP_CLAUDE_CODE !== '1' && options.commandAvailable('claude')) {
    targets.push({ id: 'claude-code', name: 'Claude Code', kind: 'claude-code' });
  }

  // No editor directory detected: still give the user a valid config they can point any MCP client at.
  if (targets.length === 0) {
    targets.push({ id: 'cursor', name: 'Cursor / Windsurf / Antigravity', kind: 'cursor-json', path: cursorPath });
  }
  return targets;
}

function backupAndWrite(filePath: string, contents: string, dryRun: boolean, exists: (path: string) => boolean): boolean {
  const backupPath = `${filePath}.bak`;
  const backedUp = exists(filePath) && !exists(backupPath);
  if (dryRun) return backedUp;
  mkdirSync(dirname(filePath), { recursive: true, mode: 0o700 });
  if (backedUp) copyFileSync(filePath, backupPath);
  writeFileSync(filePath, contents, { encoding: 'utf8', mode: 0o600 });
  try {
    chmodSync(filePath, 0o600);
  } catch {
    // best effort on filesystems without POSIX permissions (e.g. Windows FAT)
  }
  return backedUp;
}

function mergeJsonConfig(
  filePath: string,
  serverEntry: Record<string, unknown>,
  exists: (path: string) => boolean,
  dryRun: boolean,
): boolean {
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

function mergeCodexToml(filePath: string, block: string, exists: (path: string) => boolean, dryRun: boolean): boolean {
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
 * present on this machine. Existing files get a one-time `.bak` backup and 0600
 * permissions. Never returns or logs the credential.
 */
export function setupEditorMcpConfigs(options: McpSetupOptions): McpSetupResult {
  if (!isSecureOrLocalUrl(options.endpoint)) {
    throw new CliError('USAGE_ERROR', `Refusing non-HTTPS MCP endpoint "${options.endpoint}".`, EXIT.USAGE);
  }
  if (typeof options.token !== 'string' || !/^uh_(cli|live)_[A-Za-z0-9._-]+$/.test(options.token)) {
    throw new CliError('AUTH_ERROR', 'A valid UI HUB credential is required to configure MCP.', EXIT.AUTH);
  }

  const env = options.env ?? process.env;
  const homeDir = options.homeDir ?? (env.UI_HUB_HOME?.trim() || homedir());
  const platform = options.platform ?? process.platform;
  const exists = options.exists ?? existsSync;
  const commandAvailable = options.commandAvailable ?? defaultCommandAvailable;
  const dryRun = options.dryRun === true;
  const auth = `Bearer ${options.token}`;

  const targets = detectTargets({ homeDir, platform, env, all: options.all === true, exists, commandAvailable });
  const updated: McpSetupTargetResult[] = [];
  const skipped: McpSetupSkipped[] = [];

  for (const target of targets) {
    try {
      let backedUp = false;
      if (target.kind === 'cursor-json') {
        backedUp = mergeJsonConfig(
          target.path!,
          { url: options.endpoint, headers: { Authorization: auth } },
          exists,
          dryRun,
        );
      } else if (target.kind === 'desktop-json') {
        backedUp = mergeJsonConfig(
          target.path!,
          { type: 'http', url: options.endpoint, headers: { Authorization: auth } },
          exists,
          dryRun,
        );
      } else if (target.kind === 'codex-toml') {
        const block = `[mcp_servers.ui-hub]\nurl = "${escapeTomlString(options.endpoint)}"\nhttp_headers = { "Authorization" = "${escapeTomlString(auth)}" }`;
        backedUp = mergeCodexToml(target.path!, block, exists, dryRun);
      } else {
        if (!dryRun && !runClaudeCodeAdd(options.endpoint, options.token)) {
          skipped.push({ id: target.id, name: target.name, reason: 'claude mcp add did not succeed; no change made' });
          continue;
        }
      }
      updated.push({ id: target.id, name: target.name, path: target.path, backedUp, wouldWrite: dryRun });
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