import { createInterface } from 'node:readline/promises';
import { CliError, EXIT } from '../errors.js';
/** Exact "Works in" AI agents shown on the UI HUB website (frontend/src/data/mcpAgents.ts). */
export const EDITOR_CHOICES = [
    { id: 'antigravity', label: 'Antigravity', displayName: 'Antigravity', configHint: '.antigravity/mcp.json', restartHint: 'Antigravity', target: 'antigravity' },
    { id: 'claude', label: 'Claude', displayName: 'Claude', configHint: 'claude_desktop_config.json', restartHint: 'Claude Desktop', target: 'claude-desktop' },
    { id: 'cursor', label: 'Cursor', displayName: 'Cursor', configHint: '.cursor/mcp.json', restartHint: 'Cursor', target: 'cursor' },
    { id: 'codex', label: 'Codex', displayName: 'Codex', configHint: '~/.codex/config.toml', restartHint: 'OpenAI Codex', target: 'codex' },
    { id: 'lovable', label: 'Lovable', displayName: 'Lovable', configHint: 'Settings \u2192 Integrations \u2192 MCP', restartHint: 'Lovable', target: 'other' },
    { id: 'advance', label: 'Advance', displayName: 'Advance', configHint: '.cursor/mcp.json', restartHint: 'Advance', target: 'other' },
];
const LEGACY_ALIASES = {
    'claude-desktop': 'claude',
    'claude-code': 'claude',
    windsurf: 'cursor',
    other: 'advance',
};
function defaultLog(line) {
    process.stdout.write(line + '\n');
}
async function defaultAskLine(prompt) {
    if (!process.stdin.isTTY || !process.stdout.isTTY) {
        throw new CliError('CANCELLED', 'Interactive setup requires a terminal.', EXIT.CANCELLED);
    }
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    try {
        return await rl.question(prompt);
    }
    finally {
        rl.close();
    }
}
/** Reads a single-line pasted MCP payload without echoing its credential to the terminal. */
async function defaultReadPaste() {
    if (!process.stdin.isTTY) {
        throw new CliError('CANCELLED', 'Manual paste requires an interactive terminal.', EXIT.CANCELLED);
    }
    const rl = createInterface({
        input: process.stdin,
        // Discard echo so a pasted credential never appears on screen.
        output: { write: () => true },
        terminal: true,
    });
    try {
        return (await rl.question('> ')).trim();
    }
    finally {
        rl.close();
    }
}
function parseChoice(raw, max, allowYesNo = false) {
    const value = raw.trim().toLowerCase();
    if (value === '' || value === '1')
        return 1;
    if (allowYesNo && (value === 'y' || value === 'yes'))
        return 1;
    if (allowYesNo && (value === 'n' || value === 'no'))
        return 0;
    const num = Number(value);
    if (!Number.isInteger(num) || num < 1 || num > max) {
        throw new CliError('USAGE_ERROR', `Please enter a number between 1 and ${max}.`, EXIT.USAGE);
    }
    return num;
}
export function editorById(id) {
    if (!id)
        return undefined;
    const clean = id.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    const canonical = (EDITOR_CHOICES.find((e) => e.id === clean)?.id ?? LEGACY_ALIASES[clean]);
    return canonical ? EDITOR_CHOICES.find((e) => e.id === canonical) : undefined;
}
export async function promptSetupMode(deps = {}) {
    const log = deps.log ?? defaultLog;
    const ask = deps.askLine ?? defaultAskLine;
    log('\u2699\uFE0F  UI HUB MCP Server setup');
    log('');
    log('    1) Automatic  - select your AI editor, confirm once, connect in one click');
    log('    2) Manual     - select your AI editor, create MCP on the website, paste it here');
    log('');
    const choice = parseChoice(await ask('Select [1/2]: '), 2);
    return choice === 2 ? 'manual' : 'automatic';
}
export async function promptEditor(deps = {}) {
    const log = deps.log ?? defaultLog;
    const ask = deps.askLine ?? defaultAskLine;
    log('');
    log('Select your AI editor:');
    EDITOR_CHOICES.forEach((choice, index) => {
        log(`    ${index + 1}) ${choice.label}`);
    });
    log('');
    const choice = parseChoice(await ask(`Select [1-${EDITOR_CHOICES.length}]: `), EDITOR_CHOICES.length);
    return EDITOR_CHOICES[choice - 1];
}
export async function promptAutomaticConfirmation(editor, deps = {}) {
    const ask = deps.askLine ?? defaultAskLine;
    const answer = (await ask(`Connect UI HUB MCP to ${editor.displayName} automatically? [Y/n] `)).trim().toLowerCase();
    if (answer === '' || answer === 'y' || answer === 'yes')
        return true;
    if (answer === 'n' || answer === 'no')
        return false;
    throw new CliError('USAGE_ERROR', 'Please answer Y or n.', EXIT.USAGE);
}
export async function promptManualPaste(deps = {}) {
    const log = deps.log ?? defaultLog;
    const readPaste = deps.readPaste ?? defaultReadPaste;
    log('');
    log('Paste the MCP command you copied from https://www.uihub.codes/api/cli/auth/setup and press Enter:');
    const pasted = await readPaste();
    if (!pasted) {
        throw new CliError('CANCELLED', 'Nothing was pasted. No editor config was changed.', EXIT.CANCELLED);
    }
    return pasted;
}
