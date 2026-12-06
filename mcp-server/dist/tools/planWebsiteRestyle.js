import { z } from 'zod';
import { createTool } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { planWebsiteRestyle } from '../services/restylePlannerService.js';
export const plan_website_restyle = createTool('plan_website_restyle', 'Plan a premium/aesthetic website UI + color/theme restyle. Returns style tokens and best suitable UI HUB component/template/section picks per section. FREE tier receives only free selectable options. Use this when user asks to change website UI/color/theme to feel premium.', z.object({
    brief: z.string().min(3).describe('What the user wants, e.g. "make my SaaS landing page feel premium and change color theme to dark gold"'),
    currentStack: z.enum(['nextjs-react', 'vite-react', 'react', 'html', 'unknown']).optional().default('unknown'),
    sections: z.array(z.string()).optional().describe('Sections to plan (navbar,hero,features,pricing,testimonials,footer,cta,about,gallery,contact). If omitted, inferred.'),
    currentColors: z.array(z.string()).optional().describe('Current brand/colors to respect or replace.'),
    targetVibe: z.string().optional().default('premium-aesthetic').describe('premium-aesthetic|luxury-dark|editorial-light|modern-saas|minimal-clean|futuristic-neon|warm-brand'),
    constraints: z.object({ keepLayout: z.boolean().optional(), keepCopy: z.boolean().optional(), keepBrandColors: z.boolean().optional() }).optional(),
    freeOnly: z.boolean().optional().default(false),
    limitPerSection: z.number().int().min(1).max(4).optional().default(3),
}), { requiresPremium: false }, async (args, user) => {
    const plan = planWebsiteRestyle({
        brief: args.brief,
        currentStack: args.currentStack,
        sections: args.sections,
        currentColors: args.currentColors,
        targetVibe: args.targetVibe,
        constraints: args.constraints,
        freeOnly: !!args.freeOnly,
        limitPerSection: args.limitPerSection || 3,
    }, user);
    await analyticsService.track({
        event: 'restyle_plan',
        userId: user.userId,
        apiKeyId: user.keyId,
        tier: user.tier,
        keyPrefix: user.keyPrefix,
        tool: 'plan_website_restyle',
        query: args.brief,
        timestamp: Date.now(),
        success: true,
        metadata: { vibe: args.targetVibe || 'premium-aesthetic', sections: plan.sectionPlans.map((s) => s.section), freeOnlyApplied: plan.freeOnlyApplied },
    });
    return plan;
});
//# sourceMappingURL=planWebsiteRestyle.js.map