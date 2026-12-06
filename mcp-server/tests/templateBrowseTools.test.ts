import { describe, it, expect, vi } from 'vitest';
import { TOOLS } from '../src/tools/index.js';
import type { McpUser } from '../src/types/index.js';

vi.mock('../src/services/analyticsService.js', () => ({
  analyticsService: { track: vi.fn().mockResolvedValue(undefined) },
}));

const freeUser: McpUser = { userId: 'free-user', email: 'free@test.com', tier: 'FREE', keyId: 'k1', keyPrefix: 'uh_live_', keyStatus: 'active' };
const proUser: McpUser = { userId: 'pro-user', email: 'pro@test.com', tier: 'PRO', keyId: 'k2', keyPrefix: 'uh_live_', keyStatus: 'active' };

function tool(name: string) {
  const t = TOOLS.find((x) => x.name === name);
  if (!t) throw new Error(`tool ${name} not found`);
  return t;
}
function parse(result: any) { return JSON.parse(result.content[0].text); }

describe('template browse/select/verify tools', () => {
  it('browse_template_options returns 4 template options with images/links and selectionToken', async () => {
    const res: any = await tool('browse_template_options').handler({ section: 'templates', query: 'hero section', maxResults: 4, media: 'links' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.count).toBeGreaterThan(0);
    expect(data.count).toBeLessThanOrEqual(4);
    expect(typeof data.selectionToken).toBe('string');
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.options[0].section).toBe('templates');
    expect(data.options[0].thumbnailUrl === null || typeof data.options[0].thumbnailUrl === 'string').toBe(true);
    expect(data.options[0].videoUrl === null || typeof data.options[0].videoUrl === 'string').toBe(true);
  });

  it('browse_template_options returns build-with-uihub sections and forces free-only for FREE tier', async () => {
    const res: any = await tool('browse_template_options').handler({ section: 'build-with-uihub', query: 'hero', maxResults: 6, media: 'none', freeOnly: false }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.section).toBe('build-with-uihub');
    expect(data.options.length).toBeGreaterThan(0);
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.options.every((o: any) => o.isPro === false)).toBe(true);
    expect(data.options.every((o: any) => o.kind === 'build-section')).toBe(true);
    expect(data.options.some((o: any) => Array.isArray(o.componentIds))).toBe(true);
  });

  it('get_template_bundle returns exact source for selected template and verify matches', async () => {
    const browse: any = await tool('browse_template_options').handler({ section: 'templates', query: 'brandly', maxResults: 4, media: 'none' }, { user: freeUser } as any);
    const b = parse(browse);
    const pick = b.options.find((o: any) => o.id === 'brandly-preloader-hero') || b.options[0];
    const bundleRes: any = await tool('get_template_bundle').handler({ selectionToken: b.selectionToken, id: pick.id, section: pick.section, mode: 'exact' }, { user: freeUser } as any);
    expect(bundleRes.isError).toBeFalsy();
    const contract = JSON.parse(bundleRes.content[0].text);
    const sourceBlock = String(bundleRes.content[1].text);
    const source = sourceBlock.replace(/^EXACT SOURCE \(SHA-256: [a-f0-9]+\)\n\n```[a-z]*\n/, '').replace(/\n```$/, '');
    expect(contract.verbatim).toBe(true);
    expect(contract.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(source).toContain('Brandly');
    const verify: any = await tool('verify_template_output').handler({ id: pick.id, section: pick.section, code: source }, { user: freeUser } as any);
    const v = parse(verify);
    expect(v.match).toBe(true);
    expect(v.fidelityPercent).toBe(100);
  });

  it('get_template_bundle returns exact source for build-with-uihub section', async () => {
    const browse: any = await tool('browse_template_options').handler({ section: 'build-with-uihub', query: 'halo hero', maxResults: 4, media: 'none' }, { user: freeUser } as any);
    const b = parse(browse);
    const pick = b.options.find((o: any) => o.id === 'halo-arch-hero') || b.options[0];
    const bundleRes: any = await tool('get_template_bundle').handler({ selectionToken: b.selectionToken, id: pick.id, section: 'build-with-uihub', mode: 'exact' }, { user: freeUser } as any);
    expect(bundleRes.isError).toBeFalsy();
    const contract = JSON.parse(bundleRes.content[0].text);
    expect(contract.section).toBe('build-with-uihub');
    expect(contract.componentIds).toContain('deal-wheel');
    expect(['html', 'tsx']).toContain(contract.sourceKind);
  });

  it('rejects bundle fetch for id not in selection token', async () => {
    const browse: any = await tool('browse_template_options').handler({ section: 'templates', query: 'hero', maxResults: 4, media: 'none' }, { user: freeUser } as any);
    const b = parse(browse);
    const res: any = await tool('get_template_bundle').handler({ selectionToken: b.selectionToken, id: 'not-an-option', section: 'templates' }, { user: freeUser } as any);
    expect(res.isError).toBe(true);
    expect(parse(res).error).toBe('SELECTION_MISMATCH');
  });

  it('blocks source-unavailable template with clear error', async () => {
    // mood-hero exists in catalog but has no source
    const browse: any = await tool('browse_template_options').handler({ section: 'templates', query: 'mood hero', maxResults: 6, media: 'none' }, { user: proUser } as any);
    const b = parse(browse);
    const pick = b.options.find((o: any) => o.id === 'mood-hero');
    expect(pick).toBeTruthy();
    expect(pick.sourceAvailable).toBe(false);
    const res: any = await tool('get_template_bundle').handler({ selectionToken: b.selectionToken, id: 'mood-hero', section: 'templates' }, { user: proUser } as any);
    expect(res.isError).toBe(true);
    expect(parse(res).error).toBe('SOURCE_NOT_AVAILABLE');
  });
});
