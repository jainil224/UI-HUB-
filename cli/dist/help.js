import { dim, out } from './output.js';
import { CliError, EXIT } from './errors.js';
const ALIAS_NOTE = {
    init: 'alias of "mcp"',
};
function commandLines(commands) {
    const entries = Object.entries(commands);
    const width = Math.max(...entries.map(([name]) => name.length)) + 3;
    return entries.map(([name, cmd]) => {
        const suffix = ALIAS_NOTE[name] ? ` (${ALIAS_NOTE[name]})` : '';
        return `  ${name.padEnd(width)}${cmd.help}${suffix}`;
    });
}
export function printHelp(commands) {
    out('ui-hub - UI HUB CLI. Search, inspect, and pull components, templates, and animations.');
    out('');
    out('Usage:');
    out('  ui-hub <command> [args] [options]');
    out('');
    out('Commands:');
    for (const line of commandLines(commands))
        out(line);
    out('  help          Show help (use help --all or help <command> for details)');
    out('  version       Print the CLI version');
    out('');
    out('Common options:');
    out('  --json            Print machine-readable JSON on stdout');
    out('  --endpoint <url>  Override the MCP endpoint (default https://www.uihub.codes/api/mcp)');
    out('  --key <key>       Override credential for this run (env: UI_HUB_API_KEY)');
    out('  --auth-url <url>  Override the auth base URL (env: UI_HUB_AUTH_URL)');
    out('  -h, --help        Show help');
    out('  -v, --version     Show version');
    out('');
    out('Examples:');
    out('  ui-hub login');
    out('  ui-hub login --paste');
    out('  ui-hub whoami');
    out('  ui-hub usage');
    out('  ui-hub doctor');
    out('  ui-hub search "pricing card"');
    out('  ui-hub use spotlight-cards ./src/components --dry-run');
    out('');
    out(dim('Run "ui-hub help --all" for all flags, storage details, and environment variables.'));
    out(dim('Premium source code and AI prompts require a Pro account or Pro API key.'));
}
export function printFullHelp(commands) {
    printHelp(commands);
    out('');
    out('All commands and usage:');
    const seen = new Set();
    for (const [name, cmd] of Object.entries(commands)) {
        const key = cmd.usage;
        out(`  ${cmd.usage}${seen.has(key) && name === 'init' ? ' (same as mcp)' : ''}`);
        seen.add(key);
    }
    out('  ui-hub help [--all | <command>]');
    out('  ui-hub version');
    out('');
    out('Authentication:');
    out('  Browser login uses OAuth 2.0 Device Authorization Grant (RFC 8628) with PKCE S256.');
    out('  Approval happens in your browser at https://www.uihub.codes/cli/auth.');
    out('  The browser never receives your CLI token, and the CLI never asks you to paste a token.');
    out('  Credential precedence: --key > UI_HUB_API_KEY > OS secure store > legacy config.json apiKey.');
    out('  Automatic sign-in on protected commands runs at most once when signed out in an interactive');
    out('  terminal. It never triggers on --key, UI_HUB_API_KEY, CI, non-TTY, network/5xx errors, rate');
    out('  limits, scope errors, or write operations. Set UI_HUB_NO_AUTO_LOGIN=1 to disable it.');
    out('');
    out('Secure credential storage by OS:');
    out('  Windows  Windows DPAPI (CurrentUser) encrypted blob in %APPDATA%\\ui-hub\\credentials.dpapi');
    out('  macOS    Keychain via /usr/bin/security (service "ui-hub-cli")');
    out('  Linux    Secret Service via secret-tool (service "ui-hub"); falls back if no keyring');
    out('  Fallback credentials.json in user config directory with 0600 permissions (never in project).');
    out('  Browser sessions save only { endpoint } in ~/.config/ui-hub/config.json.');
    out('  Set UI_HUB_DISABLE_OS_KEYSTORE=1 to force the 0600 file fallback.');
    out('');
    out('Safe file writes (use, code -o, template source -o):');
    out('  Shows project root, framework, package manager, and missing packages on stderr.');
    out('  Never overwrites an existing file without --force/--yes or interactive confirmation.');
    out('  Supports --dry-run to preview without writing. Writes use atomic temp+rename.');
    out('  Note: "mcp init" connects in your browser and writes real credentials into editor configs (0600 + .bak). Use "mcp init --print" for static snippets with a placeholder.');
    out('');
    out('Environment variables:');
    out('  UI_HUB_API_KEY             API key (uh_live_...) for CI / non-interactive runs');
    out('  UI_HUB_ENDPOINT            Override MCP endpoint URL');
    out('  UI_HUB_AUTH_URL            Override auth API base URL (must be HTTPS or localhost)');
    out('  UI_HUB_NO_AUTO_LOGIN=1     Disable automatic browser sign-in prompts');
    out('  UI_HUB_CONFIG_DIR          Override user config directory');
    out('  UI_HUB_DISABLE_OS_KEYSTORE=1  Force 0600 file credential storage');
    out('');
    out('Exit codes: 0 ok, 1 tool/usage-runtime failure, 2 usage error, 3 auth error, 130 Ctrl+C.');
    out('With --json, errors print on stdout as: { "error": "<CODE>", "message": "..." }.');
}
export function printCommandHelp(commands, name) {
    const clean = name.trim();
    if (clean === 'help') {
        out('Usage: ui-hub help [--all | <command>]');
        out('Show concise help, all commands with flags/env details (--all), or help for one command.');
        return;
    }
    if (clean === 'version') {
        out('Usage: ui-hub version');
        out('Print the installed ui-hub CLI version.');
        return;
    }
    const cmd = commands[clean];
    if (!cmd) {
        throw new CliError('USAGE_ERROR', `Unknown help topic "${name}". Run "ui-hub help" to see commands.`, EXIT.USAGE);
    }
    out(cmd.help);
    out('');
    out(`Usage: ${cmd.usage}`);
    out('');
    out('Global flags: --json, --endpoint <url>, --key <key>, --auth-url <url>');
}
