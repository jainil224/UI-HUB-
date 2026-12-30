import { usage } from '../errors.js';
import { clearLegacyApiKey, keyLabel, saveUserConfig } from '../config.js';
import { McpClient } from '../mcp.js';
import { dim, green, out, printJson } from '../output.js';
import { boolFlag, strFlag } from '../args.js';
import { CliError } from '../errors.js';
import { runBrowserDeviceFlow, toPublicLoginResult } from '../auth/deviceFlow.js';
import { saveCredential } from '../auth/storage.js';
import { cliVersion } from '../version.js';
import { mapAuthApiError } from '../auth/httpErrors.js';
export const login = {
    help: 'Sign in via browser (or --paste for manual URL, or --key <uh_live_...>)',
    usage: 'ui-hub login [--paste|--manual|--no-browser] [--key <uh_live_...>] [--json]',
    async run(ctx, args) {
        const flags = args.flags;
        const hasExplicitKey = 'key' in flags || 'api-key' in flags;
        const explicitKey = strFlag(flags, 'key') ?? strFlag(flags, 'api-key');
        if (hasExplicitKey) {
            if (!explicitKey || !explicitKey.trim())
                usage('--key requires a non-empty value (for example uh_live_...).');
            const key = explicitKey.trim();
            const client = new McpClient(ctx.endpoint, key);
            let toolCount = 0;
            try {
                const list = await client.listTools();
                toolCount = list.tools.length;
            }
            catch (err) {
                if (err instanceof CliError) {
                    throw new CliError(err.code, `${err.message} The credential was not saved.`, err.exitCode);
                }
                throw mapAuthApiError(err, 'API key validation failed');
            }
            let saved;
            try {
                saved = saveCredential(key);
            }
            catch (err) {
                throw mapAuthApiError(err, 'Could not store credential');
            }
            saveUserConfig({ endpoint: ctx.endpoint });
            clearLegacyApiKey();
            if (ctx.json) {
                printJson({
                    ok: true,
                    authType: key.startsWith('uh_cli_') ? 'cli_session' : 'api_key',
                    endpoint: ctx.endpoint,
                    keyLabel: keyLabel(key),
                    toolCount,
                    storageBackend: saved.backend,
                    warning: saved.warning ?? null,
                });
                return;
            }
            out(green('Authenticated.'));
            out(`${toolCount} tools available at ${ctx.endpoint}`);
            out(dim(`Credential stored via ${saved.backend}. config.json stores only the endpoint.`));
            return;
        }
        const pasteOnly = boolFlag(flags, 'paste') || boolFlag(flags, 'manual') || boolFlag(flags, 'no-browser');
        const result = await runBrowserDeviceFlow({
            endpoint: ctx.endpoint,
            authBase: ctx.authBase ?? strFlag(flags, 'auth-url'),
            cliVersion: cliVersion(),
            pasteOnly,
            signal: ctx.signal,
        });
        if (ctx.json) {
            printJson(toPublicLoginResult(result));
            return;
        }
        out(green('Signed in to UI HUB.'));
        if (result.user) {
            const label = result.user.name ? `${result.user.name} <${result.user.email}>` : result.user.email;
            out(`Account:  ${label}`);
        }
        if (result.tier)
            out(`Plan:     ${result.tier}`);
        out(`Endpoint: ${result.mcpEndpoint}`);
        out(`Scopes:   ${result.scopes.length ? result.scopes.join(', ') : 'default'}`);
        out(`Storage:  ${result.storageBackend}`);
        out(dim('Manage or revoke CLI sessions at https://www.uihub.codes/dashboard/mcp'));
    },
};
