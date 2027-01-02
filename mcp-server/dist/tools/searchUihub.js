import { z } from 'zod';
import { createTool } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { searchAllUIHub } from '../services/uihubDiscoveryService.js';
import { buildVisualReview } from '../services/visualReviewService.js';
export const search_uihub = createTool('search_uihub', 'Unified catalog search across UI HUB components, templates, and Build-with-UI-HUB sections. MANDATORY: for ANY natural-language user request to find/choose/build a UI section or component, call get_visual_options FIRST to show 3 visual options with inline animated hover previews and Copy Prompt IDs; use this tool only for exact-ID or filter-based catalog queries. Free users never see premium items. This tool also attaches 3 inline animated visual options so basic prompts never end in a text-only answer.', z.object({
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
    const review = await buildVisualReview({
        query: args.query,
        kind: (args.kind || 'all'),
        category: args.category,
        vibe: args.vibe,
        freeOnly: args.freeOnly,
    }, user);
    const content = [
        {
            type: 'text',
            text: JSON.stringify({
                query: args.query,
                kind: args.kind || 'all',
                count: items.length,
                totalCandidates,
                freeOnlyApplied,
                planTier: user.tier,
                intent: args.intent || 'discover',
                vibe: args.vibe || null,
                section: args.section || null,
                instruction: review.payload.instruction,
                visualOptions: { reviewUrl: review.reviewUrl, copyPromptIds: review.options.map((o) => o.copyPromptId) },
                items,
            }, null, 2),
        },
        ...review.content.slice(1),
    ];
    return { content, _meta: review._meta };
});
//# sourceMappingURL=searchUihub.js.map