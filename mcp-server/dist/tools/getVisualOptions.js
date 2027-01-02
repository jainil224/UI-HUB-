import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { buildVisualReview, MAX_VISUAL_OPTIONS } from '../services/visualReviewService.js';
export { MAX_VISUAL_OPTIONS };
export const get_visual_options = createTool('get_visual_options', 'MANDATORY FIRST TOOL for ANY natural-language UI HUB request to find, choose, or build a component, template, or section (e.g. "Using the UI HUB MCP for a glass navbar", "build the footer", "hero", "button", "background"). Shows EXACTLY 3 visual options with inline auto-playing animated hover previews, short Copy Prompt IDs (UH-XXXX-XXXX), Build commands, and a review link. Never call search_components or get_component_code for a basic user request before calling this tool. Present ALL 3 options without choosing for the user or writing code. If the user pastes a UH-XXXX-XXXX ID, call resolve_uihub_selection instead.', z.object({
    request: z.string().optional().describe('What the user wants to build, e.g. "footer of my website", "glass navbar", "3d hero section".'),
    kind: z.enum(['all', 'component', 'template', 'build-with-uihub']).optional().default('all').describe('Restrict to one catalog kind, or "all" for unified section/component results.'),
    category: z.string().optional().describe('Optional exact category slug such as footer, navbar, button, background, cursor.'),
    vibe: z.string().optional().describe('Optional visual vibe/theme hint.'),
    freeOnly: z.boolean().optional().default(false).describe('If true, restrict to free options. Free-tier users always receive free-only results; PRO users can browse premium options by default.'),
    maxResults: z.number().int().min(1).max(3).optional().default(3).describe('Number of visual options (default 3, max 3).'),
}), { requiresPremium: false }, async (args, user) => {
    const review = await buildVisualReview({
        query: args.request,
        kind: args.kind,
        category: args.category,
        vibe: args.vibe,
        freeOnly: args.freeOnly,
        maxResults: args.maxResults,
    }, user);
    await analyticsService.track({
        event: 'template_browse',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        tool: 'get_visual_options',
        query: review.payload.query,
        timestamp: Date.now(),
        success: review.options.length > 0,
        metadata: { count: review.options.length, freeOnlyApplied: review.payload.freeOnlyApplied, withImage: review.options.length },
    });
    if (review.options.length === 0) {
        return mcpError('NO_OPTIONS_FOUND', `No UI HUB options matched${review.payload.query ? ` "${review.payload.query}"` : ''}. Try broader terms like "footer", "navbar", "hero", "button", "background".`);
    }
    return { content: review.content, _meta: review._meta };
});
//# sourceMappingURL=getVisualOptions.js.map