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

describe('uihub discovery/bundle tools', () => {
  it('search_uihub returns mixed results and hides premium for FREE', async () => {
    const res: any = await tool('search_uihub').handler({ query: 'hero section', kind: 'all', limit: 10 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.count).toBeGreaterThan(0);
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.items.every((i: any) => i.isPremium === false)).toBe(true);
    // should not include premium build sections like distill (cards-beam is premium)
    expect(data.items.find((i: any) => i.id === 'distill')).toBeFalsy();
  });

  it('search_uihub can include premium for PRO when not freeOnly', async () => {
    const res: any = await tool('search_uihub').handler({ query: 'distill', kind: 'build-with-uihub', limit: 10 }, { user: proUser } as any);
    const data = parse(res);
    // distill exists but is gated by premium component; pro can see it
    expect(data.items.some((i: any) => i.id === 'distill')).toBe(true);
  });

  it('browse_component_options returns free-only options for FREE with selectionToken', async () => {
    const res: any = await tool('browse_component_options').handler({ query: 'button', maxResults: 4 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.section).toBe('components');
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.options.length).toBeGreaterThan(0);
    expect(data.options.every((o: any) => o.isPremium === false)).toBe(true);
    expect(typeof data.selectionToken).toBe('string');
  });

  it('get_component_bundle returns exact source for selected free component', async () => {
    const browse: any = await tool('browse_component_options').handler({ query: 'globe', maxResults: 4 }, { user: freeUser } as any);
    const b = parse(browse);
    const pick = b.options[0];
    const res: any = await tool('get_component_bundle').handler({ componentId: pick.id, selectionToken: b.selectionToken, mode: 'exact' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    const source = String(res.content[1].text).replace(/^EXACT SOURCE \(SHA-256: [a-f0-9]+\)\n\n```tsx\n/, '').replace(/\n```$/, '');
    expect(contract.verbatim).toBe(true);
    expect(contract.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(source.length).toBeGreaterThan(50);
  });

  it('get_component_bundle blocks premium component for FREE', async () => {
    const res: any = await tool('get_component_bundle').handler({ componentId: 'particle-sphere' }, { user: freeUser } as any);
    expect(res.isError).toBe(true);
    expect(parse(res).error).toBe('PREMIUM_ACCESS_REQUIRED');
  });

  it('get_component_bundle allows premium component for PRO', async () => {
    const res: any = await tool('get_component_bundle').handler({ componentId: 'particle-sphere' }, { user: proUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    expect(contract.isPro).toBe(true);
    expect(contract.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
  });

  it('get_build_section_pack returns full pack for free section', async () => {
    const res: any = await tool('get_build_section_pack').handler({ slug: 'halo-arch-hero' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    expect(contract.kind).toBe('build-section-pack');
    expect(contract.template.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
    expect(contract.components.some((c: any) => c.id === 'deal-wheel' && c.sourceAvailable === true)).toBe(true);
    expect(res.content.some((c: any) => String(c.text).includes('TEMPLATE SOURCE'))).toBe(true);
    expect(res.content.some((c: any) => String(c.text).includes('COMPONENT SOURCE (deal-wheel)'))).toBe(true);
  });

  it('get_build_section_pack blocks free user when section includes premium component', async () => {
    const res: any = await tool('get_build_section_pack').handler({ slug: 'distill' }, { user: freeUser } as any);
    expect(res.isError).toBe(true);
    const err = parse(res);
    expect(err.error).toBe('PREMIUM_ACCESS_REQUIRED');
    expect(String(err.message)).toContain('cards-beam');
  });

  it('get_build_section_pack allows PRO for section with premium component', async () => {
    const res: any = await tool('get_build_section_pack').handler({ slug: 'distill' }, { user: proUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    expect(contract.premiumComponentIds).toContain('cards-beam');
  });

  it('compare_options compares mixed items and marks premium access for FREE', async () => {
    const res: any = await tool('compare_options').handler({ items: [
      { kind: 'build-with-uihub', id: 'halo-arch-hero' },
      { kind: 'build-with-uihub', id: 'distill' },
      { kind: 'component', id: 'globe' },
    ] }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.count).toBe(3);
    const distill = data.items.find((i: any) => i.id === 'distill');
    expect(distill.access).toBe('premium-required');
    const halo = data.items.find((i: any) => i.id === 'halo-arch-hero');
    expect(halo.access).toBe('free');
  });

  it('get_free_alternatives returns free options for premium component', async () => {
    const res: any = await tool('get_free_alternatives').handler({ componentId: 'particle-sphere', limit: 5 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.requested.isPremium).toBe(true);
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.alternatives.every((a: any) => a.isPremium === false)).toBe(true);
  });

  it('get_install_plan returns plan without source and marks premium-required for free', async () => {
    const res: any = await tool('get_install_plan').handler({ kind: 'build-with-uihub', id: 'distill' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.access).toBe('premium-required');
    expect(data.nextTool).toBe('get_free_alternatives');
    expect(data.sourceAvailable).toBe(true);
  });
});
