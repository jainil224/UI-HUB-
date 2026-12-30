import { out, printJson } from '../output.js';
import { strFlag } from '../args.js';
import { EXIT } from '../errors.js';
import { readUserConfigSafe } from '../config.js';
import { probeStorage } from '../auth/storage.js';
import { fetchAuthHealth, fetchMe, requestAuthJson } from '../auth/api.js';
import { isSecureOrLocalUrl, resolveAuthBase } from '../auth/resolve.js';
import { mapAuthApiError } from '../auth/httpErrors.js';
import { detectProject } from '../project.js';
import { cliVersion } from '../version.js';
function nodeMeetsMinimum(version) {
    const parts = version.replace(/^v/, '').split('.').map((n) => parseInt(n, 10) || 0);
    const [maj = 0, min = 0] = parts;
    return maj > 18 || (maj === 18 && min >= 18);
}
export async function collectDoctorReport(ctx, args, deps = {}) {
    const checks = [];
    let credentialRejected = false;
    const fetchImpl = deps.fetchImpl;
    const nodeVersion = deps.nodeVersion ?? process.versions.node;
    const runtimeOk = nodeMeetsMinimum(nodeVersion);
    checks.push({
        name: 'runtime',
        ok: runtimeOk,
        detail: `Node ${nodeVersion} (minimum 18.18.0)`,
        fix: runtimeOk ? undefined : 'Upgrade Node.js to v18.18.0 or newer from https://nodejs.org/.',
    });
    checks.push({
        name: 'cli-version',
        ok: true,
        detail: `ui-hub ${cliVersion()}`,
    });
    let authBase = '';
    let configOk = true;
    const configState = readUserConfigSafe();
    let configDetail = configState.exists
        ? configState.valid ? `config valid (${configState.data.endpoint ?? 'default endpoint'})` : (configState.error ?? 'invalid config.json')
        : 'using defaults (no user config.json yet)';
    if (!isSecureOrLocalUrl(ctx.endpoint)) {
        configOk = false;
        configDetail = `Endpoint must be HTTPS (or http://localhost): ${ctx.endpoint}`;
    }
    try {
        authBase = resolveAuthBase(ctx.endpoint, ctx.authBase ?? strFlag(args.flags, 'auth-url'));
    }
    catch (err) {
        configOk = false;
        configDetail = err instanceof Error ? err.message : String(err);
    }
    if (configOk && typeof configState.data.apiKey === 'string' && configState.data.apiKey) {
        configDetail += '; note: legacy apiKey found in config.json (run "ui-hub login" to migrate it to OS storage)';
    }
    checks.push({
        name: 'configuration',
        ok: configOk,
        detail: configDetail,
        fix: configOk ? undefined : 'Run "ui-hub config set-endpoint https://www.uihub.codes/api/mcp" and check --auth-url / UI_HUB_AUTH_URL.',
    });
    let probe;
    try {
        probe = deps.probeStorageImpl ? deps.probeStorageImpl() : probeStorage();
    }
    catch (err) {
        probe = { ok: false, backend: 'file-0600', detail: err instanceof Error ? err.message : String(err) };
    }
    checks.push({
        name: 'credential-store',
        ok: probe.ok,
        detail: `${probe.backend}: ${probe.detail}`,
        fix: probe.ok ? undefined : 'CLI will use a 0600 fallback file outside your project. Unlock your OS keyring (Keychain / Secret Service / DPAPI) for stronger storage.',
    });
    const origin = (() => { try {
        return new URL(ctx.endpoint).origin;
    }
    catch {
        return '';
    } })();
    try {
        const h = await fetchAuthHealth(authBase, { fetchImpl, timeoutMs: 6000 });
        const ok = h.ok !== false;
        checks.push({
            name: 'auth-api',
            ok,
            detail: `status=${h.status ?? (ok ? 'ok' : 'degraded')} mongo=${h.mongo ?? 'unknown'} (${authBase}/health)`,
            fix: ok ? undefined : 'The auth API is running but MongoDB is unreachable. Check MONGODB_URI in your backend deployment.',
        });
    }
    catch (err) {
        checks.push({
            name: 'auth-api',
            ok: false,
            detail: `Unreachable at ${authBase}/health: ${err instanceof Error ? err.message : String(err)}`,
            fix: 'Verify backend deployment and that /api/cli/auth is mounted on your API host.',
        });
    }
    try {
        const b = await requestAuthJson(origin || ctx.endpoint, '/api/health', { fetchImpl, timeoutMs: 6000 });
        const status = String(b?.status ?? 'ok');
        const ok = status !== 'unhealthy';
        checks.push({
            name: 'backend-health',
            ok,
            detail: `status=${status}${b?.message ? ` (${b.message})` : ''}`,
            fix: ok ? undefined : 'Backend reports unhealthy dependencies. Check /api/health and database connectivity.',
        });
    }
    catch (err) {
        checks.push({
            name: 'backend-health',
            ok: false,
            detail: `Backend health check failed at ${origin}/api/health: ${err instanceof Error ? err.message : String(err)}`,
            fix: 'Check backend deployment status and network access.',
        });
    }
    const mcpHealthBase = ctx.endpoint.replace(/\/+$/, '');
    try {
        const m = await requestAuthJson(mcpHealthBase, '/health', { fetchImpl, timeoutMs: 6000 });
        const ok = String(m?.status ?? 'ok') === 'ok';
        checks.push({
            name: 'mcp-endpoint',
            ok,
            detail: `status=${m?.status ?? 'unknown'} service=${m?.service ?? 'ui-hub-mcp'} (${mcpHealthBase}/health)`,
            fix: ok ? undefined : 'MCP server endpoint is not healthy. Check /mcp or /api/mcp routing on the server.',
        });
    }
    catch (err) {
        checks.push({
            name: 'mcp-endpoint',
            ok: false,
            detail: `MCP health failed at ${mcpHealthBase}/health: ${err instanceof Error ? err.message : String(err)}`,
            fix: 'Verify the MCP endpoint with "ui-hub config set-endpoint <url>" (default https://www.uihub.codes/api/mcp).',
        });
    }
    if (!ctx.apiKey) {
        checks.push({
            name: 'authentication',
            ok: true,
            detail: 'Not signed in (optional; run "ui-hub login" to sign in). No local credential found.',
        });
    }
    else {
        try {
            const me = await fetchMe(authBase, ctx.apiKey, { fetchImpl, timeoutMs: 6000 });
            checks.push({
                name: 'authentication',
                ok: true,
                detail: `${me.user.email || me.user.uid} (${me.tier}, ${me.authType}) - token valid`,
            });
        }
        catch (err) {
            const mapped = mapAuthApiError(err, 'Credential check');
            if (mapped.code === 'AUTH_ERROR')
                credentialRejected = true;
            checks.push({
                name: 'authentication',
                ok: false,
                detail: mapped.message,
                fix: credentialRejected
                    ? 'Run "ui-hub login" to sign in again, or update --key / UI_HUB_API_KEY if using an API key.'
                    : 'Credential could not be verified due to a network/server issue. Retry shortly.',
            });
        }
    }
    try {
        const p = deps.projectInfo ?? detectProject();
        checks.push({
            name: 'project',
            ok: true,
            detail: `${p.framework} | ${p.packageManager} | ${p.styling} (${p.packageJsonFound ? 'package.json found' : 'no package.json'}) at ${p.root}`,
        });
    }
    catch {
        checks.push({ name: 'project', ok: true, detail: 'No project metadata detected in current directory (optional).' });
    }
    const failed = checks.filter((c) => !c.ok);
    const fixes = Array.from(new Set(failed.map((c) => c.fix).filter((f) => Boolean(f))));
    const report = { ok: failed.length === 0, checks, fixes };
    const exitCode = report.ok ? EXIT.OK : credentialRejected ? EXIT.AUTH : EXIT.TOOL;
    return { report, exitCode };
}
export const doctor = {
    help: 'Diagnose runtime, storage, network, backend, and authentication health',
    usage: 'ui-hub doctor [--json]',
    async run(ctx, args) {
        const { report, exitCode } = await collectDoctorReport(ctx, args);
        if (ctx.json) {
            printJson(report);
        }
        else {
            out(`ui-hub doctor (${process.platform})`);
            out('');
            for (const c of report.checks) {
                out(`  [${c.ok ? 'ok' : 'FAIL'}] ${c.name}: ${c.detail}`);
                if (!c.ok && c.fix)
                    out(`         fix: ${c.fix}`);
            }
            out('');
            out(report.ok ? 'All checks passed.' : `Some checks need attention (exit code ${exitCode}).`);
        }
        process.exitCode = exitCode;
    },
};
