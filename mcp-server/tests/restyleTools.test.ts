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

describe('restyle/style planning tools', () => {
  it('list_style_presets returns presets', async () => {
    const res: any = await tool('list_style_presets').handler({ limit: 10 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.count).toBeGreaterThan(0);
    expect(data.items[0]).toHaveProperty('tokens');
  });

  it('get_style_preset returns tokens and guide', async () => {
    const res: any = await tool('get_style_preset').handler({ presetId: 'luxury-dark-gold' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.preset.id).toBe('luxury-dark-gold');
    expect(data.guide.mode).toBe('retheme');
    expect(Array.isArray(data.guide.safeToChange)).toBe(true);
  });

  it('plan_website_restyle returns free-only selectable options for FREE', async () => {
    const res: any = await tool('plan_website_restyle').handler({ brief: 'make my website premium and aesthetic, change color theme', targetVibe: 'premium-aesthetic', sections: ['hero','footer'], limitPerSection: 3 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.planTier).toBe('FREE');
    expect(data.sectionPlans.length).toBe(2);
    for (const sec of data.sectionPlans) {
      for (const rec of sec.recommended) {
        expect(rec.isPremium).toBe(false);
        expect(rec.access).not.toBe('premium-required');
      }
    }
  });

  it('plan_website_restyle can include premium-available for PRO', async () => {
    const res: any = await tool('plan_website_restyle').handler({ brief: 'premium hero section restyle', targetVibe: 'luxury-dark', sections: ['hero'], limitPerSection: 4 }, { user: proUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.freeOnlyApplied).toBe(false);
    // PRO may see premium items in general; at least plan works and has recommendations
    expect(data.sectionPlans[0].recommended.length).toBeGreaterThan(0);
  });

  it('get_section_component_recommendations returns free-only for FREE', async () => {
    const res: any = await tool('get_section_component_recommendations').handler({ section: 'background', vibe: 'futuristic-neon', limit: 6 }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const data = parse(res);
    expect(data.freeOnlyApplied).toBe(true);
    expect(data.items.every((i: any) => i.isPremium === false)).toBe(true);
  });

  it('get_component_bundle supports retheme mode with adaptationGuide', async () => {
    // find a free component
    const browse: any = await tool('browse_component_options').handler({ query: 'button', maxResults: 1 }, { user: freeUser } as any);
    const b = parse(browse);
    const id = b.options[0].id;
    const res: any = await tool('get_component_bundle').handler({ componentId: id, selectionToken: b.selectionToken, mode: 'retheme', presetId: 'modern-saas-indigo' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    expect(contract.mode).toBe('retheme');
    expect(contract.adaptationGuide).toBeTruthy();
    expect(contract.adaptationGuide.presetId).toBe('modern-saas-indigo');
    expect(contract.promptContract).toContain('RETHEME MODE');
  });

  it('get_build_section_pack supports retheme mode for free section', async () => {
    const res: any = await tool('get_build_section_pack').handler({ slug: 'halo-arch-hero', mode: 'retheme', presetId: 'luxury-dark-gold' }, { user: freeUser } as any);
    expect(res.isError).toBeFalsy();
    const contract = JSON.parse(res.content[0].text);
    expect(contract.mode).toBe('retheme');
    expect(contract.adaptationGuide.presetId).toBe('luxury-dark-gold');
  });
});
