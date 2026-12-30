import { execFile as nodeExecFile } from 'node:child_process';
import { CliError, EXIT } from '../errors.js';
import { isSecureOrLocalUrl } from './resolve.js';

export type ExecFileImpl = (
  file: string,
  args: readonly string[],
  options: { timeout?: number; windowsHide?: boolean },
  callback: (error: Error | null) => void,
) => unknown;

export interface BrowserDeps {
  platform?: NodeJS.Platform;
  execFileImpl?: ExecFileImpl;
}

export function assertSafeBrowserUrl(rawUrl: string): string {
  if (!isSecureOrLocalUrl(rawUrl)) {
    throw new CliError(
      'USAGE_ERROR',
      `Refusing to open unsafe browser URL. Only https:// URLs (or http://localhost) are allowed.`,
      EXIT.USAGE,
    );
  }
  const u = new URL(rawUrl);
  u.hash = '';
  return u.toString();
}

export function browserCommandFor(rawUrl: string, platform: NodeJS.Platform = process.platform): { file: string; args: string[] } {
  const url = assertSafeBrowserUrl(rawUrl);
  if (platform === 'win32') {
    return { file: 'rundll32.exe', args: ['url.dll,FileProtocolHandler', url] };
  }
  if (platform === 'darwin') {
    return { file: 'open', args: [url] };
  }
  return { file: 'xdg-open', args: [url] };
}

/** Launches the OS default browser without a shell. Returns false if launching fails. */
export async function openBrowser(rawUrl: string, deps: BrowserDeps = {}): Promise<boolean> {
  let cmd: { file: string; args: string[] };
  try {
    cmd = browserCommandFor(rawUrl, deps.platform ?? process.platform);
  } catch {
    return false;
  }
  const execImpl: ExecFileImpl =
    deps.execFileImpl ??
    ((file, args, options, cb) => {
      nodeExecFile(file, [...args], options, (err) => cb(err));
    });

  return new Promise<boolean>((resolvePromise) => {
    let settled = false;
    const finish = (value: boolean) => {
      if (!settled) {
        settled = true;
        resolvePromise(value);
      }
    };
    try {
      execImpl(cmd.file, cmd.args, { timeout: 15000, windowsHide: true }, (error) => finish(!error));
    } catch {
      finish(false);
    }
  });
}