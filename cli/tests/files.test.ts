import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, mkdirSync, writeFileSync, readFileSync, existsSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { detectProject } from '../src/project.js';
import { writeCodeFile, componentFileName, resolveOutputPath } from '../src/commands/util.js';
import { CliError } from '../src/errors.js';
import { useCommand } from '../src/commands/use.js';
import { code } from '../src/commands/code.js';
import type { McpClient } from '../src/mcp.js';

function tempDir(prefix = 'uihub-files-'): string {
  return mkdtempSync(join(tmpdir(), prefix));
}

function fakeClient(payload: unknown): McpClient {
  return { callTool: async () => payload } as unknown as McpClient;
}

test('detectProject finds git root, package manager from lockfiles, framework and styling', () => {
  const dir = tempDir();
  try {
    mkdirSync(join(dir, '.git'));
    writeFileSync(join(dir, 'package.json'), JSON.stringify({
      dependencies: { next: '14.0.0', react: '18.0.0', tailwindcss: '3.4.0', 'lucide-react': '0.400.0' },
    }));
    writeFileSync(join(dir, 'pnpm-lock.yaml'), 'lockfileVersion: 9');
    const nested = join(dir, 'src', 'components');
    mkdirSync(nested, { recursive: true });

    const info = detectProject(nested, {});
    assert.equal(info.root, dir);
    assert.equal(info.packageManager, 'pnpm');
    assert.equal(info.framework, 'Next.js');
    assert.equal(info.styling, 'Tailwind CSS');
    assert.equal(info.packageJsonFound, true);

    rmSync(join(dir, 'pnpm-lock.yaml'));
    writeFileSync(join(dir, 'yarn.lock'), '');
    assert.equal(detectProject(nested, {}).packageManager, 'yarn');
    rmSync(join(dir, 'yarn.lock'));
    writeFileSync(join(dir, 'bun.lockb'), '');
    assert.equal(detectProject(nested, {}).packageManager, 'bun');

    const dir2 = tempDir();
    try {
      writeFileSync(join(dir2, 'package.json'), JSON.stringify({ dependencies: { react: '18', vite: '5' } }));
      assert.equal(detectProject(dir2, {}).framework, 'React + Vite');
    } finally {
      rmSync(dir2, { recursive: true, force: true });
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('writeCodeFile creates new files atomically with stderr summary and no temp leftovers', async () => {
  const dir = tempDir();
  try {
    const target = join(dir, 'sub', 'Button.tsx');
    const errs: string[] = [];
    const r = await writeCodeFile(target, 'export const Button = 1;', {
      requiredDependencies: ['motion', 'lucide-react@^0.400.0'],
      project: { root: dir, packageJsonFound: true, packageManager: 'pnpm', framework: 'React + Vite', styling: 'Tailwind CSS', dependencies: ['lucide-react'] },
      errLog: (l) => errs.push(l),
    });
    assert.equal(r.written, true);
    assert.equal(r.dryRun, false);
    assert.equal(readFileSync(target, 'utf8'), 'export const Button = 1;\n');
    assert.deepEqual(r.dependencies.missing, ['motion']);
    assert.equal(r.dependencies.installCommand, 'pnpm add motion');

    const summary = errs.join('\n');
    assert.ok(summary.includes('Planned file change:'));
    assert.ok(summary.includes(target));
    assert.ok(summary.includes('React + Vite'));
    assert.ok(summary.includes('pnpm add motion'));
    assert.deepEqual(readdirSync(join(dir, 'sub')).filter((f) => f.includes('.write-tmp')), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
test('writeCodeFile refuses overwrite without consent, honors confirm, --force, --yes, and --dry-run', async () => {
  const dir = tempDir();
  try {
    const target = join(dir, 'Existing.tsx');
    writeFileSync(target, 'ORIGINAL', 'utf8');

    await assert.rejects(
      () => writeCodeFile(target, 'NEW', { isTty: false, errLog: () => {} }),
      (err: unknown) => err instanceof CliError && err.code === 'FILE_EXISTS' && err.exitCode === 1,
    );
    assert.equal(readFileSync(target, 'utf8'), 'ORIGINAL');

    await assert.rejects(
      () => writeCodeFile(target, 'NEW', { confirm: async () => false, errLog: () => {} }),
      (err: unknown) => err instanceof CliError && err.code === 'FILE_SKIPPED',
    );
    assert.equal(readFileSync(target, 'utf8'), 'ORIGINAL');

    const dry = await writeCodeFile(target, 'NEW', { dryRun: true, errLog: (l) => { assert.ok(l !== undefined); } });
    assert.equal(dry.written, false);
    assert.equal(dry.dryRun, true);
    assert.equal(dry.overwritten, true);
    assert.equal(readFileSync(target, 'utf8'), 'ORIGINAL');

    const newDryTarget = join(dir, 'NotCreated.tsx');
    await writeCodeFile(newDryTarget, 'NEW', { dryRun: true, errLog: () => {} });
    assert.equal(existsSync(newDryTarget), false);

    const okConfirm = await writeCodeFile(target, 'NEW', { confirm: async () => true, errLog: () => {} });
    assert.equal(okConfirm.written, true);
    assert.equal(okConfirm.overwritten, true);
    assert.equal(readFileSync(target, 'utf8'), 'NEW\n');

    writeFileSync(target, 'BEFORE_FORCE', 'utf8');
    await writeCodeFile(target, 'FORCED', { force: true, confirm: async () => { throw new Error('should not prompt'); }, errLog: () => {} });
    assert.equal(readFileSync(target, 'utf8'), 'FORCED\n');

    writeFileSync(target, 'BEFORE_YES', 'utf8');
    await writeCodeFile(target, 'YES', { yes: true, isTty: false, errLog: () => {} });
    assert.equal(readFileSync(target, 'utf8'), 'YES\n');
    assert.deepEqual(readdirSync(dir).filter((f) => f.includes('.write-tmp')), []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('componentFileName and resolveOutputPath sanitize names and directory targets', () => {
  assert.equal(componentFileName('spotlight-cards', 'Spotlight Cards'), 'Spotlight-Cards.tsx');
  assert.equal(componentFileName('a/b:c', ''), 'a-b-c.tsx');
  assert.equal(resolveOutputPath('./out/', 'x', 'Card'), './out/Card.tsx');
  assert.equal(resolveOutputPath('./out/MyFile.tsx', 'x', 'Card'), './out/MyFile.tsx');
});
test('use --json and code -o --json keep stdout pure JSON while summaries go to stderr', async () => {
  const dir = tempDir();
  const origOut = process.stdout.write;
  const origErr = process.stderr.write;
  const prevExit = process.exitCode;
  try {
    const payload = { name: 'Spotlight Card', code: 'export const SpotlightCard = () => null;', dependencies: ['motion', 'lucide-react'] };
    for (const mode of ['use', 'code'] as const) {
      let stdout = '';
      let stderr = '';
      (process.stdout as any).write = (c: any) => { stdout += String(c); return true; };
      (process.stderr as any).write = (c: any) => { stderr += String(c); return true; };
      try {
        const ctx = { client: fakeClient(payload), json: true, endpoint: 'https://www.uihub.codes/api/mcp' };
        if (mode === 'use') {
          await useCommand.run(ctx as any, { pos: ['spotlight-card', dir], flags: { json: true } });
        } else {
          await code.run(ctx as any, { pos: ['spotlight-card'], flags: { o: join(dir, 'out.tsx'), json: true } });
        }
      } finally {
        process.stdout.write = origOut;
        process.stderr.write = origErr;
      }
      const parsed = JSON.parse(stdout);
      assert.equal(parsed.ok, true);
      assert.equal(parsed.written, true);
      assert.equal(existsSync(parsed.path), true);
      assert.ok(stderr.includes('Planned file change:'));
      assert.deepEqual(parsed.dependencies.required, ['motion', 'lucide-react']);
      assert.ok(stderr.includes('Packages:   required motion, lucide-react'));
    }

    // Refusal on existing file with --json also prints pure JSON error envelope to stdout
    let out2 = '';
    let err2 = '';
    (process.stdout as any).write = (c: any) => { out2 += String(c); return true; };
    (process.stderr as any).write = (c: any) => { err2 += String(c); return true; };
    let codeExit = -1;
    try {
      const { runCli } = await import('../src/cli.js');
      codeExit = await runCli(['code', 'spotlight-card', '-o', join(dir, 'out.tsx'), '--json'], {
        credential: { apiKey: 'uh_live_testKey123456789012', source: 'flag' },
        clientFactory: () => fakeClient(payload),
      });
    } finally {
      process.stdout.write = origOut;
      process.stderr.write = origErr;
      process.exitCode = prevExit;
    }
    assert.equal(codeExit, 1);
    const env = JSON.parse(out2);
    assert.equal(env.error, 'FILE_EXISTS');
    assert.equal(typeof env.message, 'string');
  } finally {
    process.stdout.write = origOut;
    process.stderr.write = origErr;
    rmSync(dir, { recursive: true, force: true });
  }
});