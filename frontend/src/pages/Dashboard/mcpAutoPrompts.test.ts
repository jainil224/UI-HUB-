import { describe, it, expect } from 'vitest';
import { TOOLS } from './MCPPage';

const URL = 'https://www.uihub.codes/api/mcp';
const KEY = 'uh_live_TESTKEY123';

const toolById = (id: string) => {
  const tool = TOOLS.find((t) => t.id === id);
  if (!tool) throw new Error('Missing tool: ' + id);
  return tool;
};

describe('MCP page per-provider auto-setup prompts', () => {
  it('covers every provider shown on the MCP page', () => {
    expect(TOOLS.map((t) => t.id)).toEqual([
      'antigravity', 'claude', 'codex', 'cursor', 'vscode', 'lovable', 'opencode',
    ]);
  });

  it.each(TOOLS)('$id exposes a ready-to-paste MCP prompt with endpoint and key', (tool) => {
    const prompt = tool.autoPrompt(URL, KEY);
    expect(prompt).toContain(URL);
    expect(prompt).toContain(KEY);
    expect(prompt).toContain('ui-hub');
    expect(prompt).toContain('get_visual_options');
    expect(prompt).toContain('```');
    expect(prompt).not.toContain('YOUR_UI_HUB_API_KEY');
    expect(tool.build(URL, KEY)).toContain(URL);
  });

  it('Antigravity prompt targets gemini MCP config and refresh flow', () => {
    const p = toolById('antigravity').autoPrompt(URL, KEY);
    expect(p).toContain('~/.gemini/config/mcp_config.json');
    expect(p).toContain('Manage MCP Servers');
    expect(p).toContain('21st');
    expect(p).toContain('"mcpServers"');
  });

  it('Claude Code prompt uses the native claude mcp add CLI + verification', () => {
    const p = toolById('claude').autoPrompt(URL, KEY);
    expect(p).toContain('claude mcp add ui-hub --transport http');
    expect(p).toContain('claude mcp list');
    expect(p).toContain('/mcp');
  });

  it('Codex prompt writes the native TOML server section', () => {
    const p = toolById('codex').autoPrompt(URL, KEY);
    expect(p).toContain('~/.codex/config.toml');
    expect(p).toContain('[mcp_servers.ui-hub]');
    expect(p).toContain('http_headers');
  });

  it('Cursor, VS Code, Lovable and OpenCode prompts target their native config paths', () => {
    expect(toolById('cursor').autoPrompt(URL, KEY)).toContain('.cursor/mcp.json');
    expect(toolById('vscode').autoPrompt(URL, KEY)).toContain('.vscode/mcp.json');
    expect(toolById('lovable').autoPrompt(URL, KEY)).toContain('Settings -> Integrations -> MCP');
    expect(toolById('opencode').autoPrompt(URL, KEY)).toContain('opencode.json');
  });
});
