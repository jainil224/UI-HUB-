import { z } from 'zod';
import { createTool } from './helpers.js';
import { componentService } from '../services/componentService.js';
import { analyticsService } from '../services/analyticsService.js';
import { permissionService } from '../services/permissionService.js';
import { buildVisualReview } from '../services/visualReviewService.js';
import type { McpContentBlock } from '../types/index.js';

export const search_components = createTool(
  'search_components',
  'Catalog keyword search for UI HUB component IDs and metadata. MANDATORY: for ANY natural-language user request to find/choose/build a UI section or component (e.g. "glass navbar", "footer", "button"), call get_visual_options FIRST to show 3 visual options with inline animated hover previews and Copy Prompt IDs. Only use search_components for exact-ID lookup, filters, or after the user has already selected an option. This tool also returns 3 inline animated visual options automatically so basic prompts never end in a text-only answer.',
  z.object({
    query: z.string().optional().describe('Free-text search keyword, e.g. "pricing card", "particle sun", "hero section"'),
    category: z
      .enum(['3d', 'background', 'button', 'cursor', 'effect', 'footer', 'form', 'image-interaction', 'interactive-background', 'loader', 'navbar', 'particles-background', 'scroll', 'text', 'text-scroll'])
      .optional()
      .describe('Component category'),
    framework: z.enum(['react']).optional().describe('Component framework'),
    styling: z.enum(['tailwind', 'css', 'scss']).optional().describe('Styling approach'),
    tags: z.array(z.string()).optional().describe('Optional tags to filter by'),
    isPremium: z.boolean().optional().describe('Filter by premium status (true = premium only)'),
  }),
  { requiresPremium: false },
  async (args, user) => {
    const canPremium = permissionService.canAccessPremium(user);
    const hits = componentService.searchComponentHits(args as any);

    await analyticsService.track({
      event: 'component_search',
      userId: user.userId,
      apiKeyId: user.keyId,
      tier: user.tier,
      keyPrefix: user.keyPrefix,
      tool: 'search_components',
      query: args.query,
      timestamp: Date.now(),
      success: hits.length > 0,
    });

    // Premium matches are surfaced as LOCKED (not hidden) so the agent can tell
    // the user a Pro component exists instead of hallucinating one. Code is
    // never part of a search result and remains gated in get_component_code.
    const components = hits.map((h) => ({
      ...h.item,
      access: h.item.isPremium ? (canPremium ? 'premium-available' : 'premium-required') : 'free',
      ...(h.matchedOn ? { matchedOn: h.matchedOn } : {}),
      ...(h.score ? { score: Math.round(h.score) } : {}),
    }));

    // Always attach the 3 animated visual options so a basic prompt answered via
    // this tool still renders inline video previews + Copy Prompt IDs in chat.
    const review = await buildVisualReview({
      query: args.query,
      kind: 'component',
      category: args.category,
    }, user);
    const visualOptions = {
      count: review.options.length,
      reviewUrl: review.reviewUrl,
      copyPromptIds: review.options.map((o) => o.copyPromptId),
      instruction: review.payload.instruction,
    };
    const content: McpContentBlock[] = [
      { type: 'text', text: JSON.stringify({ count: components.length, components, visualOptions }, null, 2) },
      ...review.content.slice(1),
    ];
    return { content, _meta: review._meta };
  }
);
