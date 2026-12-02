import { usage } from '../errors.js';
import type { Ctx } from '../ctx.js';
import type { ParsedArgs } from '../args.js';
import type { Command } from './index.js';
import { dim, out, printJson } from '../output.js';
import { strFlag } from '../args.js';

const SYSTEMS = ['claude', 'antigravity', 'lovable', 'codex'];

interface ToolResponse {
  error?: string;
  message?: string;
  prompt?: string;
  prompts?: Record<string, string>;
}

export const prompt: Command = {
  help: 'Print AI generation prompts for a component (Codex is free; others require Pro)',
  usage: 'ui-hub prompt <componentId> [--system claude|antigravity|lovable|codex] [--json]',
  async run(ctx: Ctx, args: ParsedArgs) {
    const id = args.pos[0];
    if (!id) usage('ui-hub prompt <componentId>');

    const params: Record<string, unknown> = { componentId: id };
    const system = strFlag(args.flags, 'system');
    if (system) {
      if (!SYSTEMS.includes(system)) usage('--system must be claude, antigravity, lovable, or codex.');
      params.system = system;
    }

    // Codex is generated from the source vault and free on every plan, so it
    // uses its own tool instead of the Pro-gated get_ai_prompts endpoint.
    const isCodex = system === 'codex';
    const res = (await ctx.client.callTool(
      isCodex ? 'get_codex_prompt' : 'get_ai_prompts',
      isCodex ? { componentId: id } : params
    )) as ToolResponse;

    if (ctx.json) {
      printJson(res);
      return;
    }

    if (res?.error) {
      out(dim(`${res.error}${res.message ? ': ' + res.message : ''}`));
      return;
    }

    if (isCodex) {
      if (typeof res?.prompt !== 'string' || res.prompt.length === 0) {
        out(dim('No prompts available for this component.'));
        return;
      }
      out(dim('# codex'));
      out(res.prompt);
      out('');
      return;
    }

    const prompts = res?.prompts ?? {};
    const entries = Object.entries(prompts);
    if (entries.length === 0) {
      out(dim('No prompts available for this component.'));
      return;
    }
    for (const [systemName, text] of entries) {
      out(dim(`# ${systemName}`));
      out(text ?? '');
      out('');
    }
  },
};
