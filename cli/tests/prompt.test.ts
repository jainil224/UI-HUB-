import { test } from 'node:test';
import assert from 'node:assert/strict';
import { prompt } from '../src/commands/prompt.js';
import type { Ctx } from '../src/ctx.js';
import type { ParsedArgs } from '../src/args.js';

interface Call {
  name: string;
  args: Record<string, unknown>;
}

function makeCtx(calls: Call[], response: unknown): Ctx {
  const client = {
    async callTool(name: string, args: Record<string, unknown>) {
      calls.push({ name, args });
      return response;
    },
  };
  return { client: client as unknown as Ctx['client'], json: false, endpoint: 'https://example.test/mcp' };
}

async function capture(fn: () => Promise<void>): Promise<string> {
  const lines: string[] = [];
  const original = console.log;
  console.log = (...values: unknown[]) => { lines.push(values.map(String).join(' ')); };
  try {
    await fn();
  } finally {
    console.log = original;
  }
  return lines.join('\n');
}

test('prompt --system codex calls the generated free tool and prints the contract', async () => {
  const calls: Call[] = [];
  const ctx = makeCtx(calls, { componentId: 'cube-loader', system: 'codex', prompt: '# CODEX BUILD TASK - Cube Loader' });
  const args: ParsedArgs = { pos: ['cube-loader'], flags: { system: 'codex' } };
  const text = await capture(() => prompt.run(ctx, args));
  assert.equal(calls.length, 1);
  assert.equal(calls[0]!.name, 'get_codex_prompt');
  assert.deepEqual(calls[0]!.args, { componentId: 'cube-loader' });
  assert.ok(text.includes('# CODEX BUILD TASK - Cube Loader'));
});

test('prompt without --system keeps using the Pro tool', async () => {
  const calls: Call[] = [];
  const ctx = makeCtx(calls, { prompts: { claude: 'CLAUDE CONTRACT' } });
  const args: ParsedArgs = { pos: ['cube-loader'], flags: {} };
  const text = await capture(() => prompt.run(ctx, args));
  assert.equal(calls[0]!.name, 'get_ai_prompts');
  assert.ok(text.includes('CLAUDE CONTRACT'));
});

test('prompt --system codex surfaces tool errors without a stack trace', async () => {
  const calls: Call[] = [];
  const ctx = makeCtx(calls, { error: 'COMPONENT_NOT_FOUND', message: 'not found' });
  const args: ParsedArgs = { pos: ['missing'], flags: { system: 'codex' } };
  const text = await capture(() => prompt.run(ctx, args));
  assert.equal(calls[0]!.name, 'get_codex_prompt');
  assert.ok(text.includes('COMPONENT_NOT_FOUND: not found'));
});
