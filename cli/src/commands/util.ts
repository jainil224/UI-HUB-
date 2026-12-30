import { existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import readline from 'node:readline';
import type { McpClient } from '../mcp.js';
import { CliError, EXIT } from '../errors.js';
import { detectProject, summarizeDependencies, type ProjectInfo } from '../project.js';

/** Best-effort secondary fetch: returns undefined if the tool errors (e.g. missing metadata). */
export async function safeFetch<T = any>(
  client: McpClient,
  name: string,
  args: Record<string, unknown> = {},
): Promise<T | undefined> {
  return client.callTool(name, args).catch(() => undefined);
}

export interface WriteCodeOptions {
  force?: boolean;
  yes?: boolean;
  dryRun?: boolean;
  isTty?: boolean;
  confirm?: (question: string) => Promise<boolean>;
  requiredDependencies?: unknown;
  project?: ProjectInfo;
  errLog?: (line: string) => void;
}

export interface WriteCodeResult {
  path: string;
  written: boolean;
  overwritten: boolean;
  dryRun: boolean;
  bytes: number;
  project: ProjectInfo;
  dependencies: { required: string[]; missing: string[]; installCommand: string | null };
}

function promptStderr(question: string): Promise<boolean> {
  return new Promise((resolvePromise) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stderr, terminal: true });
    let done = false;
    const finish = (answer: string) => {
      if (done) return;
      done = true;
      rl.close();
      const v = answer.trim().toLowerCase();
      resolvePromise(v === 'y' || v === 'yes');
    };
    rl.on('SIGINT', () => finish('n'));
    rl.question(question, finish);
  });
}

export async function writeCodeFile(
  filePath: string,
  code: string,
  options: WriteCodeOptions = {},
): Promise<WriteCodeResult> {
  const abs = resolve(filePath);
  const content = code.endsWith('\n') ? code : code + '\n';
  const exists = existsSync(abs);
  const dryRun = options.dryRun === true;
  const project = options.project ?? detectProject(dirname(abs));
  const deps = summarizeDependencies(options.requiredDependencies, project);
  const errLog = options.errLog ?? ((line: string) => console.error(line));

  errLog('');
  errLog('Planned file change:');
  errLog(`  Target:     ${abs}`);
  errLog(`  Action:     ${exists ? 'overwrite existing file' : 'create new file'}${dryRun ? ' (DRY RUN - nothing written)' : ''}`);
  errLog(`  Project:    ${project.root}`);
  errLog(`  Stack:      ${project.framework} | ${project.styling} | ${project.packageManager} (${project.packageJsonFound ? 'package.json found' : 'no package.json found'})`);
  if (deps.required.length) {
    errLog(`  Packages:   required ${deps.required.join(', ')}`);
    errLog(`  Missing:    ${deps.missing.length ? deps.missing.join(', ') : 'none missing in package.json (not auto-installed)'}`);
    if (deps.installCommand) errLog(`  To install: ${deps.installCommand}`);
  }

  const baseResult = {
    path: abs,
    overwritten: exists,
    bytes: Buffer.byteLength(content, 'utf8'),
    project,
    dependencies: deps,
  };

  if (dryRun) {
    return { ...baseResult, written: false, dryRun: true };
  }

  let consentGranted = Boolean(options.force || options.yes);
  if (exists && !options.force && !options.yes) {
    let approved = false;
    if (options.confirm) {
      approved = await options.confirm(`Overwrite ${abs}?`);
    } else {
      const isTty = options.isTty ?? (process.stdin.isTTY === true && process.stderr.isTTY === true);
      if (!isTty) {
        throw new CliError(
          'FILE_EXISTS',
          `Refusing to overwrite existing file ${abs} without consent. Re-run with --force (or --yes) to overwrite, or --dry-run to preview.`,
          EXIT.TOOL,
        );
      }
      errLog('Warning: target file already exists. Existing content will be replaced if you confirm.');
      approved = await promptStderr(`Overwrite ${abs}? [y/N] `);
    }
    if (approved) consentGranted = true;
    if (!approved) {
      throw new CliError('FILE_SKIPPED', `Skipped ${abs} - existing file left unchanged.`, EXIT.TOOL);
    }
  }

  mkdirSync(dirname(abs), { recursive: true });
  const tmp = resolve(dirname(abs), `.${process.pid}.${randomBytes(6).toString('hex')}.write-tmp`);
  try {
    writeFileSync(tmp, content, { encoding: 'utf8', flag: 'wx' });
    try {
      renameSync(tmp, abs);
    } catch (err: any) {
      if (err && (err.code === 'EEXIST' || err.code === 'EPERM') && exists && consentGranted) {
        rmSync(abs, { force: true });
        renameSync(tmp, abs);
      } else {
        throw err;
      }
    }
  } catch (err) {
    try { rmSync(tmp, { force: true }); } catch { /* ignore cleanup */ }
    throw new CliError(
      'WRITE_ERROR',
      `Could not write ${abs}: ${err instanceof Error ? err.message : String(err)}`,
      EXIT.TOOL,
    );
  }

  return { ...baseResult, written: true, dryRun: false };
}

export function sanitizeName(name: string): string {
  const cleaned = name
    .replace(/[^A-Za-z0-9.-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'Component';
}

export function componentFileName(id: string, name: string | undefined): string {
  return `${sanitizeName(name || id)}.tsx`;
}

export function joinDir(dir: string, fileName: string): string {
  return `${dir.replace(/[\\/]+$/, '')}/${fileName}`;
}

export function resolveOutputPath(flagValue: string, id: string, name: string | undefined): string {
  if (flagValue.endsWith('/') || flagValue.endsWith('\\')) {
    return joinDir(flagValue, componentFileName(id, name));
  }
  return flagValue;
}

export function printDepsNote(deps: unknown): void {
  const list = Array.isArray(deps) ? deps : [];
  if (list.length === 0) return;
  console.error(`dependencies: ${list.join(' ')}`);
}