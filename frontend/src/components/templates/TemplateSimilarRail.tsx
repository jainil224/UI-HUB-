import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp, Eye } from 'lucide-react';
import { TemplateItem, websiteTemplates, BUILD_WITH_UI_HUB_IDS } from '../../data/templatesData';
import {
    getRelatedTemplates,
    toMatchPercent,
    RelatedTemplate,
} from '../../utils/templateRelevance';
import { prefetchTemplateChunk } from './registry';
import { formatViewCount } from '../../services/templateViews';
import { useTemplateViewCounts } from '../../hooks/useTemplateViewCounts';

/** How many matches the rail shows before "Show all" is pressed. */
export const SIMILAR_COLLAPSED_COUNT = 5;

interface TemplateSimilarRailProps {
    /** The template currently open - it is never listed among its own matches. */
    template: TemplateItem;
    /** True when the visitor asked to see the full match list. */
    expanded: boolean;
    onToggleExpanded: () => void;
    /** While true, rail WebM cards hold at preload="metadata" and stay paused so
     * their downloads do not compete with the main live preview still loading. */
    suspendVideos?: boolean;
}

/**
 * Video-only thumbnail, loaded lazily as it approaches the viewport.
 *
 * The rail deliberately never uses `previewImage`: of the 16 `previewImage`
 * paths in the catalogue only `logo-here.png` actually exists - the other 15
 * return the SPA's index.html, so an <img> branch rendered a broken icon on
 * almost every card. The .webm files are the only real preview assets.
 *
 * Templates with no .webm (LogoHere) fall back to their own brand gradient, so
 * a card is never blank. The gradient is the base layer rather than only a
 * fallback, which means the card paints its brand colour immediately and the
 * video fades in over it instead of flashing black.
 *
 * Bandwidth: these files are 65 KB - 1.5 MB each, so five of them starting at
 * once is up to ~4.7 MB. That used to be requested with `preload="auto"` as soon
 * as a card came within 200px, which put every rail video in direct competition
 * with the main preview's JS chunk - and the live preview paints nothing until
 * its chunk arrives, so the page looked like it had failed to load. Cards now
 * mount at `preload="metadata"` and only buffer in full once they are actually
 * on screen, and a card that scrolls out of the rail is paused rather than left
 * downloading. Hovering or focusing a card pre-buffers it, so the card the
 * visitor is actually about to click has time to fill without any of the cards
 * they skip past paying for it.
 */
const RelatedThumbnail: React.FC<{
    template: TemplateItem;
    isHovered: boolean;
    /** While the main live preview is still loading, rail videos hold at
     * preload="metadata" and stay paused so they do not compete with the chunk. */
    suspendVideos: boolean;
}> = ({ template, isHovered, suspendVideos }) => {
    const holderRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [shouldLoad, setShouldLoad] = useState(false);
    const [inView, setInView] = useState(false);

    // The observer stays connected (rather than disconnecting on first hit) so
    // playback can follow the card in and out of the rail's scroll area.
    useEffect(() => {
        if (!template.previewVideo) return;

        const holder = holderRef.current;
        if (!holder) return;

        if (typeof IntersectionObserver === 'undefined') {
            setShouldLoad(true);
            setInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.some((entry) => entry.isIntersecting);
                if (visible) setShouldLoad(true);
                setInView(visible);
            },
            { rootMargin: '120px' },
        );

        observer.observe(holder);
        return () => observer.disconnect();
    }, [template.previewVideo]);

    // Play only while the card is on screen and the tab is in front. Autoplay can
    // still be refused (data saver, low-power mode), and a silently frozen first
    // frame is worse than no attempt at all.
    useEffect(() => {
        const video = videoRef.current;
        if (!shouldLoad || !video) return;

        if (!inView || document.hidden || suspendVideos) {
            video.pause();
            return;
        }

        const attempt = video.play();
        if (attempt) attempt.catch(() => {});
    }, [shouldLoad, inView, suspendVideos]);

    // A backgrounded tab should not keep pulling preview media.
    useEffect(() => {
        if (!shouldLoad) return;

        const handleVisibility = () => {
            const video = videoRef.current;
            if (!video) return;
            if (document.hidden) {
                video.pause();
            } else if (inView && !suspendVideos) {
                video.play().catch(() => {});
            }
        };

        document.addEventListener('visibilitychange', handleVisibility);
        return () => document.removeEventListener('visibilitychange', handleVisibility);
    }, [shouldLoad, inView, suspendVideos]);

    // Setting the attribute alone does not reliably restart buffering on an
    // already-mounted element, so the hover upgrade is also applied directly.
    useEffect(() => {
        const video = videoRef.current;
        if (!shouldLoad || !video) return;
        video.preload = suspendVideos || (!inView && !isHovered) ? 'metadata' : 'auto';
    }, [shouldLoad, inView, isHovered, suspendVideos]);

    return (
        <div
            ref={holderRef}
            className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${template.previewGradient}`}
        >
            {template.previewVideo && shouldLoad && (
                <video
                    ref={videoRef}
                    src={template.previewVideo}
                    muted
                    loop
                    playsInline
                    // Full buffering is opted into only once the card is on screen,
                    // the visitor has signalled intent, and the main live preview
                    // is not still loading (suspendVideos).
                    preload={suspendVideos || !(inView || isHovered) ? 'metadata' : 'auto'}
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                />
            )}
        </div>
    );
};

/**
 * One related template.
 */
const RelatedCard: React.FC<{
    item: RelatedTemplate;
    onNavigate: (id: string) => void;
    suspendVideos: boolean;
    viewCount: number;
}> = ({ item, onNavigate, suspendVideos, viewCount }) => {
    const { template } = item;
    const matchPercent = toMatchPercent(item.score);
    const [isHovered, setIsHovered] = useState(false);

    // Warms both halves of the destination in one gesture: the live component
    // chunk and the rail thumbnail the visitor is about to land on.
    const warm = useCallback(() => prefetchTemplateChunk(template.id), [template.id]);
    const handleEnter = useCallback(() => {
        setIsHovered(true);
        warm();
    }, [warm]);
    const handleLeave = useCallback(() => setIsHovered(false), []);

    return (
        <button
            type="button"
            onClick={() => onNavigate(template.id)}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            onFocus={handleEnter}
            onBlur={handleLeave}
            aria-label={`${template.title} - ${matchPercent}% match`}
            className="group flex w-full flex-col overflow-hidden rounded-lg border-2 border-neutral-800 bg-[#0B0B0D] text-left transition-all hover:border-white hover:shadow-[4px_4px_0px_0px_#000000] focus-visible:border-white focus-visible:outline-none"
        >
            <div className="relative">
                <RelatedThumbnail template={template} isHovered={isHovered} suspendVideos={suspendVideos} />
                <span className="absolute right-1.5 top-1.5 rounded-sm border-2 border-black bg-[#3D5CFF] px-1.5 py-0.5 font-mono text-[9px] font-black tabular-nums text-white shadow-[2px_2px_0px_0px_#000000]">
                    {matchPercent}%
                </span>
            </div>

            <div className="min-w-0 px-3 py-2.5">
                <span className="block truncate font-mono text-[11px] font-bold uppercase tracking-wide text-neutral-300 transition-colors group-hover:text-white">
                    {template.title}
                </span>

                <span
                    className="mt-1.5 flex items-center gap-1 font-mono text-[10px] text-neutral-500"
                    aria-label={`${viewCount} views`}
                >
                    <Eye size={10} aria-hidden="true" />
                    {formatViewCount(viewCount)}
                </span>
            </div>
        </button>
    );
};

/**
 * The template currently open, pinned above the ranked list.
 *
 * `getRelatedTemplates` deliberately excludes a template from its own matches, so
 * there is no card in the list to highlight - folding the current template back
 * in would change the ranking output. This card states the selection without
 * touching the ranking: it uses the same shell and the same thumbnail component
 * as a ranked card, so it reads as part of the rail rather than as new UI.
 *
 * Its thumbnail is the one WebM on screen that is meant to be watched: the
 * visitor is looking at the rail while the live preview is still loading, which
 * is exactly the window `suspendVideos` would otherwise hold paused.
 */
const CurrentTemplateCard: React.FC<{ template: TemplateItem; viewCount: number }> = ({ template, viewCount }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            aria-current="page"
            className="flex w-full flex-col overflow-hidden rounded-lg border-2 border-[#3D5CFF] bg-[#141414] text-left shadow-[4px_4px_0px_0px_#000000]"
        >
            <div className="relative">
                <RelatedThumbnail template={template} isHovered={isHovered} suspendVideos={false} />
                <span className="absolute left-1.5 top-1.5 rounded-sm border-2 border-black bg-[#FFC700] px-1.5 py-0.5 font-mono text-[9px] font-black uppercase tracking-widest text-black shadow-[2px_2px_0px_0px_#000000]">
                    Viewing
                </span>
            </div>

            <div className="min-w-0 px-3 py-2.5">
                <span className="block truncate font-mono text-[11px] font-bold uppercase tracking-wide text-white">{template.title}</span>
                <span
                    className="mt-1.5 flex items-center gap-1 font-mono text-[10px] text-neutral-500"
                    aria-label={`${viewCount} views`}
                >
                    <Eye size={10} aria-hidden="true" />
                    {formatViewCount(viewCount)}
                </span>
            </div>
        </div>
    );
};

/**
 * "Similar Templates" navigation for the template detail page.
 *
 * Renders two presentations from one ranked list and one shared card:
 *   - lg and up: a sticky 280px rail, top 5 with a "Show all" toggle
 *   - below lg:  a horizontally scrollable strip, because the rail used to be
 *                `hidden lg:flex` and therefore entirely absent on phones
 *
 * When expanded on a small screen the strip becomes a vertical list so the
 * `?similar=all` URL state behaves the same at every breakpoint.
 */
const TemplateSimilarRail: React.FC<TemplateSimilarRailProps> = ({
    template,
    expanded,
    onToggleExpanded,
    suspendVideos = false,
}) => {
    const navigate = useNavigate();

    // A template promoted to "Build with UI HUB" owns a different canonical page,
    // so listing it here would offer a card that can never open as a template
    // preview - it would redirect away the moment it was clicked.
    const similarCatalog = useMemo(
        () => websiteTemplates.filter((item) => !BUILD_WITH_UI_HUB_IDS.includes(item.id)),
        [],
    );
    const templateViewCounts = useTemplateViewCounts(similarCatalog.map((item) => item.id));

    const allRelated = useMemo(
        () => getRelatedTemplates(template, similarCatalog),
        [template, similarCatalog],
    );
    const visible = useMemo(
        () => (expanded ? allRelated : allRelated.slice(0, SIMILAR_COLLAPSED_COUNT)),
        [allRelated, expanded],
    );

    const hiddenCount = allRelated.length - visible.length;

    const handleNavigate = useCallback(
        (id: string) => {
            prefetchTemplateChunk(id);
            // Carry the expansion forward so hopping through matches keeps the
            // rail open and the browser Back button lands on the same view.
            navigate({ pathname: `/templates/${id}`, search: expanded ? '?similar=all' : '' });
        },
        [navigate, expanded],
    );

    return (
        <>
            {/* ── Desktop rail ── */}
            <aside className="sticky top-[72px] hidden h-[calc(100vh-72px)] w-[280px] shrink-0 self-start flex-col border-r-2 border-neutral-800 bg-[#0B0B0D] lg:flex">
                <div className="flex h-14 shrink-0 items-center justify-between gap-2 border-b-2 border-neutral-800 px-4">
                    <button
                        onClick={() => navigate('/templates')}
                        className="inline-flex items-center gap-2 rounded-sm border-2 border-black bg-[#1C1C1C] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-300 shadow-[2px_2px_0px_0px_#000000] transition-colors hover:bg-[#3D5CFF] hover:text-white"
                    >
                        <ArrowLeft size={14} />
                        Go back
                    </button>
                </div>

                <div className="px-4 py-3">
                    <div className="font-mono text-[11px] font-black uppercase tracking-[0.2em] text-neutral-200">Similar Templates</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {expanded
                            ? `All ${allRelated.length} ranked by relevance`
                            : `Top ${visible.length} of ${allRelated.length} ranked by relevance`}
                    </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
                    <div className="space-y-2">
                        <CurrentTemplateCard
                            template={template}
                            viewCount={templateViewCounts[template.id] ?? 0}
                        />
                        {visible.map((item) => (
                            <RelatedCard
                                key={item.template.id}
                                item={item}
                                onNavigate={handleNavigate}
                                suspendVideos={suspendVideos}
                                viewCount={templateViewCounts[item.template.id] ?? 0}
                            />
                        ))}
                    </div>

                    {allRelated.length > SIMILAR_COLLAPSED_COUNT && (
                        <button
                            type="button"
                            onClick={onToggleExpanded}
                            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-sm border-2 border-black bg-[#1C1C1C] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-300 shadow-[2px_2px_0px_0px_#000000] transition-colors hover:bg-[#3D5CFF] hover:text-white"
                        >
                            {expanded ? (
                                <>
                                    <ChevronUp size={13} />
                                    Show fewer
                                </>
                            ) : (
                                <>
                                    <ChevronDown size={13} />
                                    Show all {allRelated.length}
                                </>
                            )}
                        </button>
                    )}
                </div>
            </aside>

            {/* ── Mobile / tablet strip ── */}
            <div className="order-2 w-full shrink-0 border-t-2 border-neutral-800 bg-[#0B0B0D] px-4 py-4 lg:hidden">
                <div className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-[11px] font-black uppercase tracking-[0.2em] text-neutral-200">
                        Similar Templates
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {expanded ? `All ${allRelated.length}` : `Top ${visible.length} of ${allRelated.length}`}
                    </span>
                    <span className="font-mono text-[9px] font-black uppercase tracking-wider text-[#8FB0FF] sm:hidden">Swipe →</span>
                </div>

                {expanded ? (
                    <div className="mt-3 space-y-2">
                        <CurrentTemplateCard
                            template={template}
                            viewCount={templateViewCounts[template.id] ?? 0}
                        />
                        {visible.map((item) => (
                            <RelatedCard
                                key={item.template.id}
                                item={item}
                                onNavigate={handleNavigate}
                                suspendVideos={suspendVideos}
                                viewCount={templateViewCounts[item.template.id] ?? 0}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="-mx-4 mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
                        <div className="w-[210px] shrink-0 snap-start sm:w-[230px]">
                            <CurrentTemplateCard
                                template={template}
                                viewCount={templateViewCounts[template.id] ?? 0}
                            />
                        </div>
                        {visible.map((item) => (
                            <div
                                key={item.template.id}
                                className="w-[210px] shrink-0 snap-start sm:w-[230px]"
                            >
                                <RelatedCard
                                    item={item}
                                    onNavigate={handleNavigate}
                                    suspendVideos={suspendVideos}
                                    viewCount={templateViewCounts[item.template.id] ?? 0}
                                />
                            </div>
                        ))}
                    </div>
                )}

                {allRelated.length > SIMILAR_COLLAPSED_COUNT && (
                    <button
                        type="button"
                        onClick={onToggleExpanded}
                        className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-sm border-2 border-black bg-[#1C1C1C] px-3 py-2 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-300 shadow-[2px_2px_0px_0px_#000000] transition-colors hover:bg-[#3D5CFF] hover:text-white"
                    >
                        {expanded ? (
                            <>
                                <ChevronUp size={13} />
                                Show fewer
                            </>
                        ) : (
                            <>
                                <ChevronDown size={13} />
                                Show all {allRelated.length}
                                {hiddenCount > 0 && (
                                    <span className="text-neutral-600">(+{hiddenCount})</span>
                                )}
                            </>
                        )}
                    </button>
                )}
            </div>
        </>
    );
};

export default TemplateSimilarRail;
