import { z } from 'zod';
import { createTool } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { searchAllUIHub } from '../services/uihubDiscoveryService.js';
export const search_uihub = createTool('search_uihub', 'Unified search across UI HUB components, templates, and Build-with-UI-HUB sections. Returns ranked matches with type, tier/access, preview image/video links, page URL, and source availability. Free users never see premium items (premium hidden). Use this as the first discovery call, then fetch exact bundle/pack for the chosen id.', z.object({
    query: z.string().min(1).describe('What to find, e.g. "hero section", "particle background", "agency footer", "pricing card"'),
    kind: z.enum(['all', 'components', 'templates', 'build-with-uihub']).optional().default('all').describe('Limit search to one catalog kind.'),
    category: z.string().optional().describe('Optional category filter (e.g. "navbar", "hero", "background").'),
    freeOnly: z.boolean().optional().default(false).describe('If true, only free items. FREE tier is always forced to free-only.'),
    limit: z.number().int().min(1).max(30).optional().default(10).describe('Max results (default 10).'),
    intent: z.enum(['discover', 'restyle']).optional().default('discover').describe('discover = normal search. restyle = prefer premium/aesthetic picks for website UI/color/theme restyling.'),
    vibe: z.string().optional().describe('Optional vibe for restyle intent (premium-aesthetic, luxury-dark, editorial-light, modern-saas, minimal-clean, futuristic-neon, warm-brand).'),
    section: z.string().optional().describe('Optional target section (hero, navbar, footer, pricing, etc.) to improve ranking.'),
}), { requiresPremium: false }, async (args, user) => {
    const { items, totalCandidates, freeOnlyApplied } = searchAllUIHub({
        query: args.query,
        kind: (args.kind || 'all'),
        category: args.category,
        freeOnly: !!args.freeOnly,
        limit: args.limit || 10,
        intent: args.intent || 'discover',
        vibe: args.vibe,
        section: args.section,
    }, user);
    await analyticsService.track({
        event: 'uihub_search',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        tool: 'search_uihub',
        query: args.query,
        timestamp: Date.now(),
        success: items.length > 0,
        metadata: { kind: args.kind || 'all', count: items.length, freeOnlyApplied, intent: args.intent || 'discover', vibe: args.vibe || null, section: args.section || null },
    });
    return {
        query: args.query,
        kind: args.kind || 'all',
        count: items.length,
        totalCandidates,
        freeOnlyApplied,
        planTier: user.tier,
        intent: args.intent || 'discover',
        vibe: args.vibe || null,
        section: args.section || null,
        instruction: args.intent === 'restyle'
            ? 'Restyle intent: pick best suitable options for the requested section/vibe. For components use get_component_bundle (mode="retheme" + presetId). For build sections use get_build_section_pack (mode="retheme"). For templates use get_template_bundle. Do not fabricate source.'
            : 'Pick the best match for the user. For templates/build sections use get_template_bundle (after browse_template_options) or get_build_section_pack. For components use get_component_bundle. Do not fabricate source.',
        items,
    };
});
//# sourceMappingURL=searchUihub.js.map