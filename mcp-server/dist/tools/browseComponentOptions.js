import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { signTemplateSelection, candidateKey } from '../services/templateSelectionToken.js';
import { searchAllUIHub } from '../services/uihubDiscoveryService.js';
import { buildVisualReview } from '../services/visualReviewService.js';
export const browse_component_options = createTool('browse_component_options', 'Browse UI HUB components and return visual options with inline animated hover previews. MANDATORY: for ANY natural-language user request to find/choose/build a UI component, call get_visual_options FIRST for the canonical 3-option review with Copy Prompt IDs and Build commands; this tool is a secondary catalog browser. Show ALL options without choosing; when the user selects one, call resolve_uihub_selection with its UH-XXXX-XXXX ID for EXACT source. Free users only see free components.', z.object({
    query: z.string().optional().describe('What the user wants, e.g. "magnetic button", "particle hero background", "glass navbar".'),
    category: z.string().optional().describe('Optional category filter (navbar, footer, button, cursor, background, etc.).'),
    freeOnly: z.boolean().optional().default(true).describe('If true, only free options. Free-tier users always get free-only results.'),
    maxResults: z.number().int().min(1).max(6).optional().default(4).describe('Number of options (default 4, max 6).'),
}), { requiresPremium: false }, async (args, user) => {
    const { items, totalCandidates, freeOnlyApplied } = searchAllUIHub({
        query: args.query,
        kind: 'components',
        category: args.category,
        freeOnly: args.freeOnly ?? true,
        limit: args.maxResults ?? 4,
    }, user);
    const options = items.filter((i) => i.kind === 'component').slice(0, args.maxResults ?? 4);
    await analyticsService.track({
        event: 'template_browse',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        tool: 'browse_component_options',
        query: args.query,
        timestamp: Date.now(),
        success: options.length > 0,
        metadata: { count: options.length, freeOnlyApplied },
    });
    if (options.length === 0) {
        return mcpError('NO_OPTIONS_FOUND', `No component options matched${args.query ? ` "${args.query}"` : ''}. Try broader terms like "button", "navbar", "background", "cursor".`);
    }
    const selectionToken = signTemplateSelection({
        section: 'components',
        candidateIds: options.map((o) => candidateKey('components', o.id)),
        tier: user.tier,
        uid: user.userId,
        query: args.query,
    });
    const payload = {
        section: 'components',
        query: args.query || null,
        count: options.length,
        totalCandidates,
        freeOnlyApplied,
        planTier: user.tier,
        selectionToken,
        instruction: 'Show these component options to the user (numbered list with image/page link). Do NOT choose for the user. Ask which one they want. When the user picks one, call get_component_bundle with selectionToken and the chosen id. Then reproduce the returned source EXACTLY as-is unless the user explicitly asks to adapt it.',
        options: options.map((o, idx) => ({
            rank: idx + 1,
            id: o.id,
            kind: 'component',
            section: 'components',
            name: o.name,
            description: o.description,
            category: o.category,
            isPremium: o.isPremium,
            access: o.access,
            sourceAvailable: o.sourceAvailable,
            sourceKind: o.sourceKind,
            framework: o.framework,
            styling: o.styling,
            tags: o.tags || [],
            pageUrl: o.pageUrl,
            previewImageUrl: o.previewImageUrl,
            why: o.why,
        })),
    };
    const review = await buildVisualReview({ query: args.query, kind: 'component', category: args.category, freeOnly: args.freeOnly }, user);
    const content = [{ type: 'text', text: JSON.stringify({ ...payload, visualOptions: { reviewUrl: review.reviewUrl, copyPromptIds: review.options.map((o) => o.copyPromptId) } }, null, 2) }];
    // Canonical 3 animated visual options (auto-playing inline hover previews + Copy Prompt IDs).
    content.push(...review.content.slice(1));
    return { content, _meta: review._meta };
});
//# sourceMappingURL=browseComponentOptions.js.map