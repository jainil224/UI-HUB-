import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TOOLS } from '../src/tools/index.js';
import type { McpUser } from '../src/types/index.js';
import { clearVisualSelectionMemory, extractSelectionId, getVisualSelectionPublic } from '../src/services/selectionIdService.js';

vi.mock('../src/services/analyticsService.js', () => ({
  analyticsService: { track: vi.fn().mockResolvedValue(undefined) },
}));
vi.mock('../src/services/mongo.js', () => ({
  getCollection: vi.fn().mockRejectedValue(new Error('mongo unavailable in unit test')),
  getDb: vi.fn().mockRejectedValue(new Error('mongo unavailable in unit test')),
  getClient: vi.fn().mockRejectedValue(new Error('mongo unavailable in unit test')),
}));

const freeUser: McpUser = {
  userId: 'visual-test-user', email: 'vt@test.com', tier: 'FREE',
  keyId: 'k1', keyPrefix: 'uh_live_', keyStatus: 'active',
};

function tool(name: string) {
  const t = TOOLS.find((x) => x.name === name);
  if (!t) throw new Error(`tool ${name} not found`);
  return t;
}

describe('3-image visual option flow', () => {
  beforeEach(() => clearVisualSelectionMemory());

  it('get_visual_options returns 3 options with short Copy Prompt IDs and 3 image blocks', async () => {
    const res: any = await tool('get_visual_options').handler(
      { request: 'footer', kind: 'component', maxResults: 3 }, { user: freeUser } as any
    );
    expect(res.isError).toBeFalsy();
    const data = JSON.parse(res.content[0].text);
    expect(data.count).toBe(3);
    expect(data.options).toHaveLength(3);
    expect(data.reviewUrl).toMatch(/\/mcp\/review\/UH-/);
    expect(data.options.every((o: any) => /^UH-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(o.copyPromptId))).toBe(true);
    expect(data.options.every((o: any) => o.buildCommand.includes(o.copyPromptId))).toBe(true);
    const imageBlocks = res.content.filter((b: any) => b.type === 'image');
    expect(imageBlocks).toHaveLength(3);
    expect(imageBlocks.every((b: any) => typeof b.data === 'string' && b.data.length > 100)).toBe(true);
    expect(imageBlocks.every((b: any) => ['image/webp', 'image/png', 'image/gif', 'image/jpeg'].includes(b.mimeType))).toBe(true);
  });
  it('get_visual_options kind=template returns 3 template options with 3 images', async () => {
    const res: any = await tool('get_visual_options').handler(
      { request: 'hero', kind: 'template', maxResults: 3 }, { user: freeUser } as any
    );
    expect(res.isError).toBeFalsy();
    const data = JSON.parse(res.content[0].text);
    expect(data.count).toBe(3);
    expect(data.options.every((o: any) => o.kind === 'template')).toBe(true);
    expect(res.content.filter((b: any) => b.type === 'image')).toHaveLength(3);
  });

  it('resolve_uihub_selection resolves copied ID to exact source', async () => {
    const browse: any = await tool('get_visual_options').handler(
      { request: 'footer', kind: 'component' }, { user: freeUser } as any
    );
    const data = JSON.parse(browse.content[0].text);
    const id = data.options[0].copyPromptId;
    const res: any = await tool('resolve_uihub_selection').handler(
      { text: `Build UI HUB option ${id} using UI HUB MCP` }, { user: freeUser } as any
    );
    expect(res.isError).toBeFalsy();
    expect(res.content.some((b: any) => b.type === 'text' && b.text.includes('EXACT SOURCE'))).toBe(true);
    const header = JSON.parse(res.content[0].text);
    expect(header.resolvedSelectionId).toBe(id);
    expect(header.selectedOption.id).toBe(data.options[0].id);
  });

  it('public review endpoint data exposes only option metadata, no tokens or user ids', async () => {
    const browse: any = await tool('get_visual_options').handler(
      { request: 'navbar', kind: 'component' }, { user: freeUser } as any
    );
    const data = JSON.parse(browse.content[0].text);
    const pub = await getVisualSelectionPublic(data.reviewId);
    expect(pub).not.toBeNull();
    expect(pub!.options).toHaveLength(3);
    expect(JSON.stringify(pub)).not.toContain(data.selectionToken);
    expect(JSON.stringify(pub)).not.toContain(freeUser.userId);
  });

  it('extractSelectionId parses chat text case-insensitively', () => {
    expect(extractSelectionId('please build UH-7K4Q-2M9X now')).toBe('UH-7K4Q-2M9X');
    expect(extractSelectionId('no id here')).toBeNull();
  });
});

describe('automatic visual routing + inline animated hover previews', () => {
  beforeEach(() => clearVisualSelectionMemory());

  it('get_visual_options embeds universally visible auto-playing animated GIF hover previews', async () => {
    const res: any = await tool('get_visual_options').handler(
      { request: 'glass navbar', kind: 'component' }, { user: freeUser } as any
    );
    const data = JSON.parse(res.content[0].text);
    const images = res.content.filter((b: any) => b.type === 'image');
    expect(images).toHaveLength(3);
    expect(images.every((b: any) => b.mimeType === 'image/gif' && b.data.length > 100)).toBe(true);
    expect(data.options.every((o: any) => o.animatedPreviewUrl?.endsWith('.anim.gif'))).toBe(true);
    expect(res.content.some((b: any) => b.type === 'resource_link' && b.uri.endsWith('.webm'))).toBe(true);
    expect(res._meta?.ui?.resourceUri).toBe('ui://ui-hub/visual-review');
    expect(res._meta?.['ui/resourceUri']).toBe('ui://ui-hub/visual-review');
    const textBlocks = res.content.filter((b: any) => b.type === 'text').map((b: any) => String(b.text));
    const allText = textBlocks.join('\n');
    expect(allText).toContain('Copy Prompt ID');
    expect(allText).toContain('Build UI HUB option');
    expect(allText).toContain(data.reviewUrl);
    expect(allText).toContain('file:///.../media_0.gif');
    expect(allText).toContain('DISPLAY REVIEW MODE');
    expect(allText).not.toContain('<video');
    expect(allText).not.toMatch(/!\[[^\]]*\]\(https:\/\/www\.uihub\.codes\//);
    expect(data.instruction).not.toContain('<video');
    expect(data.instruction).not.toMatch(/!\[[^\]]*\]\(https:\/\/www\.uihub\.codes\//);
  });

  it('search_components and get_component_code still show 3 animated visual options', async () => {
    for (const [name, args] of [
      ['search_components', { query: 'glass', category: 'navbar' }],
      ['get_component_code', { componentId: 'awwwards-nav' }],
      ['search_uihub', { query: 'glass navbar' }],
    ] as const) {
      const res: any = await tool(name).handler(args as any, { user: freeUser } as any);
      const dataBlock = res.content.find((b: any) => b.type === 'text' && String(b.text).includes('\"visualOptions\"'));
      const data = JSON.parse(dataBlock.text);
      expect(data.visualOptions.reviewUrl).toMatch(/\/mcp\/review\/UH-/);
      expect(data.visualOptions.copyPromptIds).toHaveLength(3);
      expect(res.content.filter((b: any) => b.type === 'image')).toHaveLength(3);
    }
  });

  it('discovery tool descriptions mandate get_visual_options first', () => {
    for (const name of ['search_components', 'get_component_code', 'search_uihub', 'browse_component_options']) {
      expect(tool(name).description).toContain('get_visual_options');
    }
    expect(tool('get_visual_options').description).toContain('MANDATORY FIRST TOOL');
    expect(TOOLS[0].name).toBe('get_visual_options');
  });
});
