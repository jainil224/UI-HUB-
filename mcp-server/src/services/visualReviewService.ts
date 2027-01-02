import { signTemplateSelection, candidateKey } from './templateSelectionToken.js';
import { searchAllUIHub, type DiscoverItem } from './uihubDiscoveryService.js';
import {
  publicAssetUrl,
  readAnimatedThumbBuffer,
  readInlineAnimatedGif,
  resolveComponentAnimatedGifUrl,
  resolveComponentAnimatedPreview,
  resolveComponentVideo,
  resolveTemplateAnimatedGifUrl,
} from './templateSelectionService.js';
import {
  createVisualSelection,
  formatCopyPromptId,
  type VisualOption,
  type VisualOptionSection,
} from './selectionIdService.js';
import { VISUAL_REVIEW_UI_META } from './visualReviewAppResource.js';
import type { McpContentBlock, McpUser } from '../types/index.js';

export const MAX_VISUAL_OPTIONS = 3;

export const REVIEW_DISPLAY_DIRECTIVE =
  'DISPLAY REVIEW MODE: Show ALL 3 VIDEO-FORMAT visual options to the user together using the 3 inline auto-playing animated GIF image blocks above, each paired with its Copy Prompt ID (UH-XXXX-XXXX), Build command, and clickable reviewUrl. The GIF image blocks auto-play like a short video directly inside the chat image section. If your chat client offloads inline images to local files, embed the offloaded local path in Markdown as ![Option preview](file:///.../media_0.gif), ![Option preview](file:///.../media_1.gif), ![Option preview](file:///.../media_2.gif) in the same order as the image blocks; otherwise rely on the inline image blocks and the clickable reviewUrl. NEVER emit Markdown image links pointing to https://www.uihub.codes/... (they are blocked and render as "Click to load image"), NEVER emit raw HTML video tags in chat text, NEVER replace the previews with a plain text list of component IDs or demo URLs, and NEVER leave the image section blank. Do NOT choose for the user, do NOT write code yet, and do NOT ask the user to name any tool. When the user pastes a Copy Prompt ID or says Build, call resolve_uihub_selection with that ID and reproduce the returned EXACT SOURCE verbatim.';

export interface VisualReviewArgs {
  query?: string;
  kind?: 'all' | 'component' | 'template' | 'build-with-uihub';
  category?: string;
  vibe?: string;
  freeOnly?: boolean;
  maxResults?: number;
}

function sectionFor(kind: DiscoverItem['kind']): VisualOptionSection {
  return kind === 'component' ? 'components' : kind === 'template' ? 'templates' : 'build-with-uihub';
}

function thumbKey(item: DiscoverItem): string {
  return item.kind === 'component' ? item.id : (item.templateId || item.id);
}

function hasThumb(item: DiscoverItem): boolean {
  return !!readAnimatedThumbBuffer(thumbKey(item));
}

function optionVideoUrl(item: DiscoverItem): string | null {
  if (item.kind === 'component') return publicAssetUrl(resolveComponentVideo(item.id));
  return item.videoUrl || null;
}

function optionAnimatedUrl(item: DiscoverItem): string | null {
  if (item.kind === 'component') {
    return publicAssetUrl(resolveComponentAnimatedGifUrl(item.id) || resolveComponentAnimatedPreview(item.id));
  }
  return publicAssetUrl(resolveTemplateAnimatedGifUrl(thumbKey(item)));
}

/**
 * Builds the canonical 3-visual-option review response used by get_visual_options
 * and by discovery tools that a natural-language prompt may hit first.
 * Chat-visible `image` blocks carry an auto-playing animated GIF hover loop so
 * the preview renders inline without the user opening any link.
 */
export async function buildVisualReview(args: VisualReviewArgs, user: McpUser): Promise<{
  content: McpContentBlock[];
  payload: Record<string, any>;
  options: VisualOption[];
  reviewUrl: string;
  _meta: Record<string, unknown>;
}> {
  const query = [args.query || '', args.vibe ? args.vibe.replace(/-/g, ' ') : ''].filter(Boolean).join(' ').trim() || undefined;
  const kindArg = args.kind === 'component' ? 'components' : args.kind === 'template' ? 'templates' : args.kind || 'all';
  const requested = Math.min(MAX_VISUAL_OPTIONS, Math.max(1, args.maxResults ?? 3));

  const { items, totalCandidates, freeOnlyApplied } = searchAllUIHub({
    query,
    kind: kindArg,
    category: args.category,
    freeOnly: args.freeOnly ?? false,
    vibe: args.vibe,
    limit: 50,
  }, user);

  const withImage = items.filter((i) => i.sourceAvailable && hasThumb(i));
  const withoutImage = items.filter((i) => i.sourceAvailable && !hasThumb(i));
  const ranked = [...withImage, ...withoutImage].slice(0, requested);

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
      videoUrl: optionVideoUrl(item),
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
    instruction: REVIEW_DISPLAY_DIRECTIVE,
    options: options.map((o, idx) => ({
      ...o,
      animatedPreviewUrl: optionAnimatedUrl(ranked[idx]),
      reviewUrl,
      copyPrompt: o.copyPromptId,
      buildButtonCommand: o.buildCommand,
    })),
  };

  const content: McpContentBlock[] = [{ type: 'text', text: JSON.stringify(payload, null, 2) }];
  for (let i = 0; i < options.length; i++) {
    const opt = options[i];
    const img = await readInlineAnimatedGif(optionAnimatedUrl(ranked[i])) || readAnimatedThumbBuffer(thumbKey(ranked[i]));
    if (img) {
      // Animated GIF base64 is universally rendered in chat image sections (WebP is blank in some IDE chat widgets).
      content.push({ type: 'image', data: img.buf.toString('base64'), mimeType: img.mimeType });
      const localFallback = `file:///.../media_${i}.gif`;
      content.push({
        type: 'text',
        text: [
          `### Option #${opt.rank} - ${opt.name}`,
          `Category: ${opt.category} | Copy Prompt ID: ${opt.copyPromptId}`,
          `Build: ${opt.buildCommand}`,
          `Page: ${opt.pageUrl}`,
          `Preview: inline animated GIF image block #${i + 1} (auto-playing). If offloaded locally, embed ![${opt.name} preview](${localFallback}) in Markdown; do NOT link external https://www.uihub.codes/ preview URLs as Markdown images.`,
        ].join('\n'),
      });
    } else {
      content.push({
        type: 'text',
        text: `Option #${opt.rank} - ${opt.name} [${opt.copyPromptId}] | Category: ${opt.category} | Copy Prompt ID: ${opt.copyPromptId} | Build: ${opt.buildCommand} | Page: ${opt.pageUrl}`,
      });
    }
    if (opt.videoUrl) {
      content.push({
        type: 'resource_link',
        uri: opt.videoUrl,
        name: `${opt.name} - hover video preview`,
        description: `Optional muted hover-animation video preview for ${opt.name}. The inline animated GIF image block above is the immediate auto-playing preview.`,
        mimeType: opt.videoUrl.endsWith('.mp4') ? 'video/mp4' : 'video/webm',
      });
    }
  }
  content.push({
    type: 'text',
    text: `${REVIEW_DISPLAY_DIRECTIVE}\nInteractive visual review app: ui://ui-hub/visual-review (auto-playing previews + Copy Prompt ID / Copy Build Command buttons). Full review page: ${reviewUrl}`,
  });
  return { content, payload, options, reviewUrl, _meta: { ...VISUAL_REVIEW_UI_META } };
}