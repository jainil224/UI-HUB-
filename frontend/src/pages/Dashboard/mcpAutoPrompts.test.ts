import { describe, it, expect } from 'vitest';
import { TOOLS } from './MCPPage';

const URL = 'https://www.uihub.codes/api/mcp';
const KEY = 'uh_live_TESTKEY123';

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
});
