import { keyLabel } from '../config.js';
import { dim, out, printJson } from '../output.js';
import { strFlag } from '../args.js';
import { fetchMe } from '../auth/api.js';
import { resolveAuthBase } from '../auth/resolve.js';
import { mapAuthApiError } from '../auth/httpErrors.js';
export const whoami = {
    help: 'Show your signed-in account, plan, and session metadata',
    usage: 'ui-hub whoami [--json]',
    async run(ctx, args) {
        const authBase = resolveAuthBase(ctx.endpoint, ctx.authBase ?? strFlag(args.flags, 'auth-url'));
        let me;
        try {
            me = await fetchMe(authBase, ctx.apiKey, { signal: ctx.signal });
        }
        catch (err) {
            throw mapAuthApiError(err, 'Account lookup failed');
        }
        let toolCount = null;
        try {
            const list = await ctx.client.listTools();
            toolCount = list.tools.length;
        }
        catch {
            toolCount = null;
        }
        if (ctx.json) {
            printJson({
                ok: true,
                endpoint: ctx.endpoint,
                keyLabel: keyLabel(ctx.apiKey),
                credentialSource: ctx.credentialSource ?? null,
                toolsAvailable: toolCount,
                ...me,
            });
            return;
        }
        out(`Account:  ${me.user.name ? `${me.user.name} <${me.user.email}>` : me.user.email}`);
        out(`Plan:     ${me.tier}`);
        out(`Auth:     ${me.authType === 'cli_session' ? 'Browser CLI session' : 'API key'} (${keyLabel(ctx.apiKey)})`);
        if (me.session) {
            out(`Session:  ${me.session.deviceName || 'CLI'} (expires ${new Date(me.session.expiresAt).toISOString()})`);
        }
        if (me.key) {
            out(`Key:      ${me.key.name || 'API key'} (${me.key.prefix || keyLabel(ctx.apiKey)})`);
        }
        out(`Scopes:   ${me.scopes ? me.scopes.join(', ') : 'all (unrestricted API key)'}`);
        out(`Endpoint: ${ctx.endpoint}`);
        if (toolCount !== null)
            out(`Tools:    ${toolCount} available`);
        out(dim('Plan tier, rate limits, and permissions are enforced server-side.'));
    },
};
