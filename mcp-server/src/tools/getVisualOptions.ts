import { z } from 'zod';
import { createTool, mcpError } from './helpers.js';
import { analyticsService } from '../services/analyticsService.js';
import { signTemplateSelection, candidateKey } from '../services/templateSelectionToken.js';
import { searchAllUIHub, type DiscoverItem } from '../services/uihubDiscoveryService.js';
import { publicAssetUrl, readThumbBuffer, resolveComponentVideo } from '../services/templateSelectionService.js';
import { createVisualSelection, formatCopyPromptId, type VisualOption, type VisualOptionSection } from '../services/selectionIdService.js';
import type { McpContentBlock } from '../types/index.js';

export const MAX_VISUAL_OPTIONS = 3;

function sectionFor(kind: DiscoverItem['kind']): VisualOptionSection {
  return kind === 'component' ? 'components' : kind === 'template' ? 'templates' : 'build-with-uihub';
}

function thumbKey(item: DiscoverItem): string {
  return item.kind === 'component' ? item.id : (item.templateId || item.id);
}

function optionHasImage(item: DiscoverItem): boolean {
  return !!readThumbBuffer(thumbKey(item));
}

function videoFor(item: DiscoverItem): string | null {
  if (item.kind === 'component') return publicAssetUrl(resolveComponentVideo(item.id));
  return item.videoUrl || null;
}

export const get_visual_options = createTool(
  'get_visual_options',
  'Show EXACTLY 3 visual options (embedded preview images + short Copy Prompt IDs + Build commands) for ANY UI HUB component, template, or website section requested by the user (e.g. "build the footer", "navbar", "hero", "button", "background"). ALWAYS call this first when the user asks to build or choose a UI section/component. Present ALL 3 images and their Copy Prompt IDs / Build commands to the user without choosing for them. If the user pastes a UH-XXXX-XXXX ID, call resolve_uihub_selection instead.',
  z.object({
    request: z.string().optional().describe('What the user wants to build, e.g. "footer of my website", "glass navbar", "3d hero section".'),
    kind: z.enum(['all', 'component', 'template', 'build-with-uihub']).optional().default('all').describe('Restrict to one catalog kind, or "all" for unified section/component results.'),
    category: z.string().optional().describe('Optional exact category slug such as footer, navbar, button, background, cursor.'),
    vibe: z.string().optional().describe('Optional visual vibe/theme hint.'),
    freeOnly: z.boolean().optional().default(false).describe('If true, restrict to free options. Free-tier users always receive free-only results; PRO users can browse premium options by default.'),
    maxResults: z.number().int().min(1).max(3).optional().default(3).describe('Number of visual options (default 3, max 3).'),
  }),
  { requiresPremium: false },
  async (args, user) => {
    const query = [args.request || '', args.vibe ? args.vibe.replace(/-/g, ' ') : ''].filter(Boolean).join(' ').trim() || undefined;
    const kindArg = args.kind === 'component' ? 'components' : args.kind === 'template' ? 'templates' : args.kind || 'all';
    const requested = Math.min(MAX_VISUAL_OPTIONS, Math.max(1, args.maxResults ?? 3));

    const { items, totalCandidates, freeOnlyApplied } = searchAllUIHub({
      query,
      kind: kindArg,
      category: args.category,
      freeOnly: args.freeOnly ?? true,
      vibe: args.vibe,
      limit: 50,
    }, user);

    // Prefer options with real preview images so chat always shows 3 visible images.
    const withImage = items.filter((i) => i.sourceAvailable && optionHasImage(i));
    const withoutImage = items.filter((i) => i.sourceAvailable && !optionHasImage(i));
    const ranked = [...withImage, ...withoutImage].slice(0, requested);

    await analyticsService.track({
      event: 'template_browse',
      userId: user.userId,
      apiKeyId: user.keyId,
      tier: user.tier,
      keyPrefix: user.keyPrefix,
      tool: 'get_visual_options',
      query,
      timestamp: Date.now(),
      success: ranked.length > 0,
      metadata: { count: ranked.length, freeOnlyApplied, withImage: withImage.length },
    } as any);

    if (ranked.length === 0) {
      return mcpError('NO_OPTIONS_FOUND', `No UI HUB options matched${query ? ` "${query}"` : ''}. Try broader terms like "footer", "navbar", "hero", "button", "background".`);
    }
    const options: VisualOption[] = [];
    for (let i = 0; i < ranked.length; i++) {
      const item = ranked[i];
      const copyPromptId = formatCopyPromptId();
      options.push({
        rank: i + 1,
        copyPromptId,
        kind: item.kind,
        section: sectionFor(item.kind),
        id: item.id,
        name: item.name,
        description: item.description,
        category: item.category,
        isPremium: item.isPremium,
        access: item.access,
        previewImageUrl: item.previewImageUrl,
        videoUrl: videoFor(item),
        pageUrl: item.pageUrl,
        buildCommand: `Build UI HUB option ${copyPromptId} using UI HUB MCP`,
        why: item.why || `Matches "${query || item.category}"`,
      });
    }
    const candidateIds = options.map((o) => candidateKey(o.section as 'components' | 'templates' | 'build-with-uihub', o.id));
    const selectionToken = signTemplateSelection({
      section: 'uihub',
      candidateIds,
      tier: user.tier,
      uid: user.userId,
      query,
    }, 24 * 60 * 60 * 1000);

    const record = await createVisualSelection({
      uid: user.userId,
      tier: user.tier,
      query: query || null,
      selectionToken,
      options,
    });
    const reviewUrl = `https://www.uihub.codes/mcp/review/${record.reviewId}`;

    const payload = {
      section: 'uihub',
      query: query || null,
      count: options.length,
      totalCandidates,
      freeOnlyApplied,
      planTier: user.tier,
      reviewId: record.reviewId,
      reviewUrl,
      selectionToken,
      instruction: 'REVIEW MODE: Show ALL preview images above together with the 3 numbered options. For each option display its Copy Prompt ID (UH-XXXX-XXXX) and Build command. Do NOT choose for the user and do NOT write code yet. When the user clicks Build, pastes a Copy Prompt ID, or picks an option, call resolve_uihub_selection({ selectionId: "<UH-XXXX-XXXX>" }) and reproduce the returned source VERBATIM.',
      options: options.map((o) => ({ ...o, reviewUrl, copyPrompt: o.copyPromptId, buildButtonCommand: o.buildCommand })),
    };
    const content: McpContentBlock[] = [{ type: 'text', text: JSON.stringify(payload, null, 2) }];
    for (let i = 0; i < options.length; i++) {
      const opt = options[i];
      const img = readThumbBuffer(thumbKey(ranked[i]));
      if (img) {
        content.push({ type: 'image', data: img.buf.toString('base64'), mimeType: img.mimeType });
        content.push({
          type: 'text',
          text: `Option #${opt.rank} - ${opt.name} [${opt.copyPromptId}] | Copy Prompt ID: ${opt.copyPromptId} | Build: ${opt.buildCommand}`,
        });
      } else {
        content.push({
          type: 'text',
          text: `Option #${opt.rank} - ${opt.name} [${opt.copyPromptId}] | Preview: ${opt.previewImageUrl || 'unavailable'} | Copy Prompt ID: ${opt.copyPromptId} | Build: ${opt.buildCommand}`,
        });
      }
      if (opt.videoUrl) {
        content.push({
          type: 'resource_link',
          uri: opt.videoUrl,
          name: `${opt.name} short video loop`,
          description: `Optional short animated loop for ${opt.name}`,
          mimeType: opt.videoUrl.endsWith('.mp4') ? 'video/mp4' : 'video/webm',
        });
      }
    }
    content.push({
      type: 'text',
      text: `IF REVIEW IS VISIBLE IN CHAT: All ${options.length} images and their paired Copy Prompt ID + Build actions are listed above. Open ${reviewUrl} for clickable Copy Prompt ID / Build buttons. When the user selects an option, call resolve_uihub_selection with its UH-XXXX-XXXX ID before writing any code.`,
    });
    return { content };
  }
);
