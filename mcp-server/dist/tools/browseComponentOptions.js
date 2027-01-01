import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { signTemplateSelection, candidateKey } from '../services/templateSelectionToken.js';
import { searchAllUIHub, componentPreviewBlocks } from '../services/uihubDiscoveryService.js';
export const browse_component_options = createTool('browse_component_options', 'Browse UI HUB components and return visual options (preview/page links, metadata). For the unified 3-image review with Copy Prompt IDs and Build commands, prefer get_visual_options. Use when a user asks for a component (navbar, button, cursor, background, etc.). Show options and ask user to pick one; then call get_component_bundle with selectionToken and chosen component id for EXACT source. Free users only see free components (premium hidden).', z.object({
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
    const content = [{ type: 'text', text: JSON.stringify(payload, null, 2) }];
    // include any local thumb images that exist
    for (let i = 0; i < options.length; i++)
        content.push(...componentPreviewBlocks(options[i].id, i + 1));
    content.push({ type: 'text', text: 'After the user selects an option, call get_component_bundle({ selectionToken, componentId: "<chosen id>" }).' });
    return { content };
});
//# sourceMappingURL=browseComponentOptions.js.map