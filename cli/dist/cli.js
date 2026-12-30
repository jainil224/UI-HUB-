#!/usr/bin/env node
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs, strFlag } from './args.js';
import { effectiveConfig, resolveCredential } from './config.js';
import { CliError, EXIT } from './errors.js';
import { McpClient } from './mcp.js';
import { out, printJson, red } from './output.js';
import { commands as defaultCommands } from './commands/index.js';
import { printCommandHelp, printFullHelp, printHelp } from './help.js';
import { runBrowserDeviceFlow } from './auth/deviceFlow.js';
import { cliVersion } from './version.js';
function isPureReadCommand(command, rest, flags) {
    const hasOutput = 'o' in flags || 'output' in flags;
    switch (command) {
        case 'whoami':
        case 'usage':
        case 'search':
        case 'show':
        case 'deps':
        case 'categories':
        case 'animation':
        case 'behavior':
        case 'prompt':
            return true;
        case 'code':
            return !hasOutput;
        case 'template':
            return !(rest[0] === 'source' && hasOutput);
        default:
            return false;
    }
}
export function isAutoLoginInteractive(env = process.env) {
    const ci = env.CI;
    const ciActive = ci !== undefined && ci !== '' && ci !== '0' && ci.toLowerCase() !== 'false';
    if (ciActive)
        return false;
    if (env.UI_HUB_NO_AUTO_LOGIN === '1')
        return false;
    return process.stdin.isTTY === true && process.stderr.isTTY === true;
}
async function invokeSafely(run) {
    const prev = process.exitCode;
    try {
        await run();
        const set = process.exitCode;
        return typeof set === 'number' ? set : EXIT.OK;
    }
    finally {
        process.exitCode = prev;
    }
}
export async function runCli(argv, deps = {}) {
    const env = deps.env ?? process.env;
    const cmds = deps.commands ?? defaultCommands;
    const jsonRequested = argv.includes('--json');
    try {
        const { pos, flags } = parseArgs(argv);
        const [command, ...rest] = pos;
        const json = flags.json === true;
        if (argv.length === 0) {
            printHelp(cmds);
            return EXIT.OK;
        }
        if (command === 'help') {
            if (flags.all === true)
                printFullHelp(cmds);
            else if (rest[0])
                printCommandHelp(cmds, rest[0]);
            else
                printHelp(cmds);
            return EXIT.OK;
        }
        if (flags.help === true) {
            if (command && cmds[command])
                printCommandHelp(cmds, command);
            else
                printHelp(cmds);
            return EXIT.OK;
        }
        if (command === 'version' || flags.version === true) {
            if (json)
                printJson({ name: 'ui-hub', version: cliVersion() });
            else
                out(`ui-hub ${cliVersion()}`);
            return EXIT.OK;
        }
        const cmd = command ? cmds[command] : undefined;
        if (!cmd || !command) {
            throw new CliError('USAGE_ERROR', `Unknown command "${command ?? ''}".`, EXIT.USAGE);
        }
        const flagEndpoint = strFlag(flags, 'endpoint');
        const flagKey = strFlag(flags, 'key') ?? strFlag(flags, 'api-key');
        const authUrlFlag = strFlag(flags, 'auth-url');
        const explicitEndpoint = flagEndpoint ?? env.UI_HUB_ENDPOINT;
        let endpoint = effectiveConfig({ endpoint: explicitEndpoint }, env).endpoint;
        const hasExplicitKey = flagKey !== undefined || Boolean(env.UI_HUB_API_KEY);
        let cred = deps.credential ?? resolveCredential(flagKey, env);
        let apiKey = cred.apiKey;
        let credentialSource = cred.source;
        let storeBackend = cred.storeBackend;
        const needsKey = !['login', 'logout', 'config', 'mcp', 'init', 'doctor'].includes(command);
        const makeClient = deps.clientFactory ?? ((ep, key) => new McpClient(ep, key));
        const doLogin = deps.runLoginFlow
            ? deps.runLoginFlow
            : (opts) => runBrowserDeviceFlow({
                endpoint: opts.endpoint,
                authBase: opts.authBase,
                cliVersion: cliVersion(),
            }).then((r) => ({ token: r.token, mcpEndpoint: r.mcpEndpoint }));
        const interactiveAllowed = () => deps.isInteractive ? deps.isInteractive() : isAutoLoginInteractive(env);
        const buildCtx = () => ({
            client: makeClient(endpoint, apiKey),
            json,
            endpoint,
            apiKey,
            authBase: authUrlFlag,
            flags,
            credentialSource,
            storeBackend,
        });
        // 1. Signed-out protected command: auto-login once only in interactive terminals
        //    and never for explicit --key / env overrides or when disabled.
        if (needsKey && !apiKey && !hasExplicitKey && interactiveAllowed()) {
            console.error('Not signed in. Starting browser sign-in... (Ctrl+C to cancel)');
            const res = await doLogin({ endpoint, authBase: authUrlFlag });
            apiKey = res.token;
            if (res.mcpEndpoint)
                endpoint = res.mcpEndpoint;
            credentialSource = 'store';
            // Original command resumes exactly once after login.
            return await invokeSafely(() => cmd.run(buildCtx(), { pos: rest, flags }));
        }
        if (needsKey && !apiKey) {
            throw new CliError('AUTH_ERROR', 'No UI HUB credentials found. Run "ui-hub login" (or set UI_HUB_API_KEY).', EXIT.AUTH);
        }
        const ctx = buildCtx();
        try {
            return await invokeSafely(() => cmd.run(ctx, { pos: rest, flags }));
        }
        catch (runErr) {
            // 2. Post-error re-auth: at most once, only for an expired/revoked stored uh_cli_
            //    browser session on pure read-only commands. Never for explicit keys, network
            //    failures, 5xx, -32003 (DB), -32029/429 (rate limit), scope errors, tool errors,
            //    or any write / mutation operation.
            const canReauth = runErr instanceof CliError &&
                runErr.code === 'AUTH_ERROR' &&
                credentialSource === 'store' &&
                typeof apiKey === 'string' &&
                apiKey.startsWith('uh_cli_') &&
                !hasExplicitKey &&
                interactiveAllowed() &&
                isPureReadCommand(command, rest, flags);
            if (!canReauth)
                throw runErr;
            console.error('Your browser session is no longer valid. Re-authenticating in your browser...');
            const res = await doLogin({ endpoint, authBase: authUrlFlag });
            apiKey = res.token;
            if (res.mcpEndpoint)
                endpoint = res.mcpEndpoint;
            return await invokeSafely(() => cmd.run(buildCtx(), { pos: rest, flags }));
        }
    }
    catch (err) {
        const e = err;
        const code = e?.code ?? 'ERROR';
        const message = e?.message ?? String(err);
        if (jsonRequested) {
            printJson({ error: code, message });
        }
        else {
            console.error(red(`error: ${message}`));
            if (code === 'USAGE_ERROR')
                console.error('Run "ui-hub help" for usage.');
        }
        return typeof e?.exitCode === 'number' ? e.exitCode : EXIT.TOOL;
    }
}
function isMainModule() {
    const entry = process.argv[1];
    if (!entry)
        return false;
    try {
        return resolve(entry) === resolve(fileURLToPath(import.meta.url));
    }
    catch {
        return false;
    }
}
if (isMainModule()) {
    runCli(process.argv.slice(2)).then((code) => {
        process.exitCode = code;
    });
}
