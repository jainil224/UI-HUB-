import { usage } from '../errors.js';
import { effectiveConfig, keyLabel, resolveCredential, saveUserConfig, userConfigPath } from '../config.js';
import { dim, out, printJson } from '../output.js';
import { isSecureOrLocalUrl, resolveAuthBase } from '../auth/resolve.js';
import { strFlag } from '../args.js';
import { performLogout } from '../auth/httpErrors.js';
async function runLogout(ctx, args) {
    const result = await performLogout({
        endpoint: ctx.endpoint,
        authBase: resolveAuthBase(ctx.endpoint, ctx.authBase ?? strFlag(args.flags, 'auth-url')),
    });
    if (ctx.json) {
        printJson(result);
        return;
    }
    out(result.message);
}
export const configCmd = {
    help: 'Show or change local CLI configuration',
    usage: 'ui-hub config [set-endpoint <url> | logout] [--json]',
    async run(ctx, args) {
        const [sub, value] = args.pos;
        if (sub === 'set-endpoint') {
            if (!value)
                usage('ui-hub config set-endpoint <url>');
            if (!isSecureOrLocalUrl(value))
                usage('Endpoint must be an https:// URL (or http://localhost for local development).');
            saveUserConfig({ endpoint: value });
            if (ctx.json) {
                printJson({ ok: true, endpoint: value });
                return;
            }
            out(`Endpoint set to ${value}`);
            return;
        }
        if (sub === 'logout' || sub === 'unset') {
            await runLogout(ctx, args);
            return;
        }
        if (sub)
            usage(`Unknown config subcommand "${sub}". Run "ui-hub help".`);
        const cfg = effectiveConfig();
        const flagKey = strFlag(args.flags, 'key');
        const cred = resolveCredential(flagKey);
        const sourceLabel = flagKey
            ? 'flag (--key)'
            : cred.source === 'none'
                ? 'none'
                : cred.source;
        if (ctx.json) {
            printJson({
                endpoint: cfg.endpoint,
                keyLabel: keyLabel(cred.apiKey),
                credentialSource: sourceLabel,
                configPath: userConfigPath(),
            });
            return;
        }
        out(`Endpoint:  ${cfg.endpoint}`);
        out(`API key:   ${keyLabel(cred.apiKey)}`);
        out(`Source:    ${sourceLabel}`);
        out(`Config:    ${userConfigPath()}`);
        out(dim('Credentials are stored in your OS secure store, never in project files.'));
    },
};
export const logout = {
    help: 'Revoke current CLI session (if applicable) and remove local credentials',
    usage: 'ui-hub logout [--json]',
    run: runLogout,
};
