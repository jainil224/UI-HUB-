import type { Ctx } from '../ctx.js';
import type { ParsedArgs } from '../args.js';
import type { Command } from './index.js';
import { out, printJson } from '../output.js';
import { strFlag } from '../args.js';
import { fetchUsage } from '../auth/api.js';
import { resolveAuthBase } from '../auth/resolve.js';
import { mapAuthApiError } from '../auth/httpErrors.js';

export const usageCommand: Command = {
  help: 'Show real account plan, usage, limits, and permissions',
  usage: 'ui-hub usage [--json]',
  async run(ctx: Ctx, args: ParsedArgs) {
    const authBase = resolveAuthBase(ctx.endpoint, ctx.authBase ?? strFlag(args.flags, 'auth-url'));
    let res;
    try {
      res = await fetchUsage(authBase, ctx.apiKey as string, { signal: ctx.signal });
    } catch (err) {
      throw mapAuthApiError(err, 'Usage lookup failed');
    }

    if (ctx.json) {
      printJson(res);
      return;
    }

    const limitText = res.limits.unlimited || res.limits.dailyLimit === null
      ? 'unlimited'
      : String(res.limits.dailyLimit);
    out(`Account:   ${res.user.email || res.user.uid}`);
    out(`Plan:      ${res.plan.tier}`);
    out(`Used:      ${res.usage.today} today (window: ${res.usage.window})`);
    out(`Limit:     ${limitText}`);
    out(`Remaining: ${res.usage.remaining === null ? 'unlimited' : String(res.usage.remaining)}`);
    out(`Resets at: ${new Date(res.limits.resetAt).toISOString()}`);
    out(`Auth type: ${res.permissions.authType}`);
    out(`Scopes:    ${res.permissions.scopes ? res.permissions.scopes.join(', ') : 'all (unrestricted)'}`);
  },
};