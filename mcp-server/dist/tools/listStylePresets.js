import { z } from 'zod';
import { createTool } from './helpers.js';
import { listStylePresets } from '../services/stylePresetService.js';
export const list_style_presets = createTool('list_style_presets', 'List curated premium/aesthetic style presets (color tokens, typography, mood) for website retheming. Use before plan_website_restyle or when user asks to change website color/theme.', z.object({
    vibe: z.string().optional().describe('Optional vibe filter: premium-aesthetic, luxury-dark, editorial-light, modern-saas, minimal-clean, futuristic-neon, warm-brand.'),
    limit: z.number().int().min(1).max(20).optional().default(10),
}), { requiresPremium: false }, async (args) => {
    const items = listStylePresets(args.vibe).slice(0, args.limit || 10).map((p) => ({
        id: p.id, name: p.name, mood: p.mood, bestFor: p.bestFor, light: p.light,
        tokens: p.tokens, fontHeading: p.fontHeading, fontBody: p.fontBody, radius: p.radius,
    }));
    return { count: items.length, items };
});
//# sourceMappingURL=listStylePresets.js.map