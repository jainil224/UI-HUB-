import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronsRight, Layers } from 'lucide-react';
import { categoryLabel } from '../../../../seo/taxonomy';
import { componentPath } from '../../../../seo/metadata';
import { getRelatedComponents } from '../../../../data/relatedComponents';
import type { ComponentItem } from '../../../../data/componentData';
import { PreviewInteractionProvider } from '../../../../context/PreviewInteractionContext';
import { PERSISTENT_AUTO_DEMO_CATEGORIES } from '../../../../utils/previewAutoDemo';

/**
 * Related previews come in two shapes:
 *
 * - Page-level compositions (navbars, footers, backgrounds, scroll runners) are
 *   authored for a full page width. They are composed on a fixed design stage
 *   and scaled down as one unit, so their breakpoints never collapse and nothing
 *   is cropped.
 * - Content-sized components (buttons) must stay big enough to read and to
 *   interact with, so they render at natural size in the middle of the tile and
 *   only shrink if the component itself would be larger than the card.
 */
const LAYOUT_STAGE = { width: 1024, height: 640 } as const;
const COMPONENT_STAGE = { width: 720, height: 450 } as const;

const LAYOUT_CATEGORIES = new Set<ComponentItem['category']>([
    'background',
    'interactive-background',
    'particles-background',
    '3d',
    'space',
    'scroll',
    'text-scroll',
    'navbar',
    'footer',
]);

/** Categories rendered at natural size and kept interactive inside the tile. */
const INTERACTIVE_CATEGORIES = new Set<ComponentItem['category']>(['button']);
const isInteractiveItem = (item: ComponentItem) =>
    INTERACTIVE_CATEGORIES.has(item.category) && !item.isFullBleed;

/** Mount the live preview only once the card is close to the viewport. */
function useNearViewport<T extends HTMLElement>(rootMargin = '260px') {
    const ref = useRef<T | null>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (!node || visible) return;
        if (typeof IntersectionObserver === 'undefined') {
            setVisible(true);
            return;
        }
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { rootMargin },
        );
        observer.observe(node);
        return () => observer.disconnect();
    }, [rootMargin, visible]);

    return [ref, visible] as const;
}

/**
 * Composes children at a fixed viewport and scales the whole frame down to fit,
 * so nothing is re-flowed or cropped by the thumbnail's size.
 */
const ScaledStage = ({
    width,
    height,
    children,
}: {
    width: number;
    height: number;
    children: React.ReactNode;
}) => {
    const frameRef = useRef<HTMLDivElement | null>(null);
    const [scale, setScale] = useState(0);

    useEffect(() => {
        const frame = frameRef.current;
        if (!frame) return;

        const measure = () => {
            const rect = frame.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            setScale(Math.min(rect.width / width, rect.height / height));
        };

        measure();
        if (typeof ResizeObserver === 'undefined') {
            window.addEventListener('resize', measure);
            return () => window.removeEventListener('resize', measure);
        }
        const observer = new ResizeObserver(measure);
        observer.observe(frame);
        return () => observer.disconnect();
    }, [width, height]);

    return (
        <div ref={frameRef} className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div
                className="shrink-0 overflow-hidden"
                style={{
                    width,
                    height,
                    transform: `scale(${scale})`,
                    transformOrigin: 'center center',
                    visibility: scale > 0 ? 'visible' : 'hidden',
                }}
            >
                {children}
            </div>
        </div>
    );
};

/**
 * Renders a content-sized component at full size, centred in the tile. It only
 * shrinks when the component is physically bigger than the card, so a button
 * always reads at its real proportions and never gets cut by the frame.
 */
const NaturalFit = ({ children }: { children: React.ReactNode }) => {
    const frameRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement | null>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const frame = frameRef.current;
        const content = contentRef.current;
        if (!frame || !content) return;

        const measure = () => {
            const frameRect = frame.getBoundingClientRect();
            if (frameRect.width <= 0 || frameRect.height <= 0) return;

            // Measure the payload, not the padded wrapper: previews often wrap a
            // small control in p-8/p-16 containers, and shrinking by that padding
            // makes the control unreadable. offsetWidth/offsetHeight are layout
            // sizes (unaffected by this transform), so measuring cannot feed back
            // into the scale and oscillate.
            const controls = Array.from(content.querySelectorAll<HTMLElement>('button'));
            const payloads = controls.length > 0 ? controls : [content];
            const width = Math.max(...payloads.map((node) => node.offsetWidth));
            const height = Math.max(...payloads.map((node) => node.offsetHeight));
            if (width <= 0 || height <= 0) return;

            const fit = Math.min(1, (frameRect.width - 24) / width, (frameRect.height - 24) / height);
            const next = Math.max(0.35, fit);
            setScale((previous) => (Math.abs(previous - next) < 0.01 ? previous : next));
        };

        measure();
        const raf = window.requestAnimationFrame(measure);
        const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
        resizeObserver?.observe(frame);
        resizeObserver?.observe(content);
        // Lazy previews can mount after the first paint; watch the subtree until
        // everything has settled, then rely on resize only.
        const mutations = new MutationObserver(measure);
        mutations.observe(frame, { childList: true, subtree: true });
        const settle = window.setTimeout(() => mutations.disconnect(), 4000);

        return () => {
            window.cancelAnimationFrame(raf);
            window.clearTimeout(settle);
            mutations.disconnect();
            resizeObserver?.disconnect();
        };
    }, []);

    return (
        <div ref={frameRef} className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <div
                ref={contentRef}
                className="flex items-center justify-center"
                style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
            >
                {children}
            </div>
        </div>
    );
};

const PreviewSpinner = () => (
    <div className="w-full h-full flex items-center justify-center bg-[#0B0B0D]">
        <span className="w-4 h-4 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
    </div>
);

interface PreviewBoundaryState {
    failed: boolean;
}

class RelatedPreviewBoundary extends React.Component<{ children: React.ReactNode }, PreviewBoundaryState> {
    state: PreviewBoundaryState = { failed: false };

    static getDerivedStateFromError(): PreviewBoundaryState {
        return { failed: true };
    }

    componentDidCatch(error: unknown) {
        console.error('[RelatedComponents] preview failed', error);
    }

    render() {
        if (this.state.failed) {
            return (
                <div className="w-full h-full flex items-center justify-center bg-[#0B0B0D]">
                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-600">Preview unavailable</span>
                </div>
            );
        }
        return this.props.children;
    }
}

interface RelatedPreviewProps {
    item: ComponentItem;
    rounded?: string;
}

/**
 * A live thumbnail. Page compositions stay pointer-inert so the parent anchor
 * owns every click; buttons stay interactive so their hover and pointer effects
 * can actually be tried. The anchor still handles navigation.
 */
const RelatedPreview = ({ item, rounded = 'rounded-lg' }: RelatedPreviewProps) => {
    const [ref, visible] = useNearViewport<HTMLDivElement>();
    const canPreview = typeof item.preview === 'function';
    const interactive = isInteractiveItem(item);
    const stage = LAYOUT_CATEGORIES.has(item.category) && !item.isFullBleed ? LAYOUT_STAGE : COMPONENT_STAGE;

    return (
        <div
            ref={ref}
            className={
                'absolute inset-0 overflow-hidden bg-[#0B0B0D] ' +
                (interactive ? '' : 'pointer-events-none [&_*]:pointer-events-none ') +
                rounded
            }
        >
            {!canPreview ? (
                <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-600">No preview</span>
                </div>
            ) : visible ? (
                <RelatedPreviewBoundary>
                    <PreviewInteractionProvider
                        className="relative w-full h-full"
                        persistAutoDemo={PERSISTENT_AUTO_DEMO_CATEGORIES.has(item.category)}
                        replayAutoDemo={item.category === 'button'}
                        autoClickAutoDemo={item.category === 'image-interaction'}
                        autoDemo={interactive}
                        allowIdlePointerEvents={interactive}
                    >
                        <React.Suspense fallback={<PreviewSpinner />}>
                            {interactive ? (
                                <NaturalFit>{item.preview()}</NaturalFit>
                            ) : (
                                <ScaledStage width={stage.width} height={stage.height}>
                                    {item.preview()}
                                </ScaledStage>
                            )}
                        </React.Suspense>
                    </PreviewInteractionProvider>
                </RelatedPreviewBoundary>
            ) : (
                <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-600">Loading</span>
                </div>
            )}
        </div>
    );
};

const CategoryChip = ({ category }: { category: ComponentItem['category'] }) => (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm border border-white/15 bg-black/70 backdrop-blur-sm text-[8px] font-black uppercase tracking-widest text-neutral-300">
        {categoryLabel(category)}
    </span>
);

/**
 * One related card.
 *
 * The card is deliberately a plain element and never an anchor: navbar and
 * footer previews render their own links, and an `<a>` inside an `<a>` is
 * invalid HTML (React logs a hydration error and browsers break the inner link).
 * Navigation therefore lives in sibling links - a full-tile overlay for inert
 * previews plus the title row. Button tiles stay fully interactive, so their
 * overlay is skipped and the footer link carries the navigation instead.
 */
const RelatedCard = ({ component, compact = false }: { component: ComponentItem; compact?: boolean }) => {
    const interactive = isInteractiveItem(component);
    const link = componentPath(component);

    return (
        <div
            className={
                'group relative flex flex-col bg-brand-surface overflow-hidden ' +
                (compact
                    ? 'w-[210px] shrink-0 snap-start rounded-lg border-2 border-neutral-800 active:border-white transition-colors'
                    : 'rounded-xl border-2 border-neutral-800 hover:border-white hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all duration-200')
            }
        >
            <div className="relative aspect-[16/10] border-b-2 border-neutral-800 bg-[#0B0B0D] overflow-hidden">
                <RelatedPreview item={component} rounded="rounded-none" />

                {!interactive && (
                    <Link
                        to={link}
                        aria-hidden="true"
                        tabIndex={-1}
                        className="absolute inset-0 z-20 cursor-pointer"
                    />
                )}

                <div className={(compact ? 'absolute bottom-1.5 left-1.5' : 'absolute top-2 left-2') + ' z-30'}>
                    <CategoryChip category={component.category} />
                </div>

                {!compact && component.isPremium && (
                    <span className="absolute top-2 right-2 z-30 px-1.5 py-0.5 rounded-sm border border-brand-yellow/70 bg-black/80 text-[8px] font-black uppercase tracking-widest text-brand-yellow">
                        Pro
                    </span>
                )}

                {interactive && (
                    <span className="pointer-events-none absolute bottom-1.5 right-1.5 z-30 px-1.5 py-0.5 rounded-sm border border-brand-blue/60 bg-black/80 text-[8px] font-black uppercase tracking-widest text-brand-blue">
                        Try it
                    </span>
                )}
            </div>

            <Link
                to={link}
                className={
                    compact
                        ? 'flex items-center justify-between gap-2 px-2.5 py-2'
                        : 'flex items-center justify-between gap-3 p-3'
                }
            >
                <span
                    className={
                        compact
                            ? 'truncate text-[11px] font-black uppercase tracking-tight text-white'
                            : 'truncate text-sm font-black uppercase tracking-tight text-white transition-colors group-hover:text-brand-blue'
                    }
                >
                    {component.title}
                </span>
                <ArrowUpRight
                    size={compact ? 13 : 15}
                    className={
                        compact
                            ? 'shrink-0 text-neutral-500'
                            : 'shrink-0 text-neutral-500 transition-all group-hover:text-brand-blue group-hover:-translate-y-0.5 group-hover:translate-x-0.5'
                    }
                />
            </Link>
        </div>
    );
};

/**
 * Internal-link block under a component preview. Desktop shows a three-column
 * grid of live-preview cards; mobile shows a swipeable snap rail. Both keep real
 * `<Link>` anchors in the DOM, so related components stay crawlable in the
 * prerendered SEO seed.
 */
const RelatedComponents = ({ item }: { item: ComponentItem }) => {
    const related = useMemo(() => getRelatedComponents(item), [item]);

    if (related.length === 0) return null;

    return (
        <section aria-labelledby="related-components-heading" className="w-full">
            <div className="flex flex-wrap items-center gap-3 mb-5">
                <h2
                    id="related-components-heading"
                    className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-white bg-brand-bg rounded-md text-[10px] font-black uppercase tracking-widest text-brand-yellow"
                >
                    <Layers size={12} />
                    Related components
                </h2>
                <span className="flex-1 h-px bg-neutral-800" />
                <Link
                    to={`/components/${item.category}`}
                    className="text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-brand-blue transition-colors"
                >
                    View all {categoryLabel(item.category)}
                </Link>
            </div>
            <p className="mb-4 text-xs text-neutral-400">
                Hand-picked {categoryLabel(item.category).toLowerCase()} work that shares this vibe.
            </p>

            {/* Desktop: large grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((component) => (
                    <RelatedCard key={component.id} component={component} />
                ))}
            </div>

            {/* Mobile: swipeable preview rail */}
            <div className="md:hidden">
                <div className="-mx-2 px-2 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 custom-scrollbar">
                    {related.map((component) => (
                        <RelatedCard key={component.id} component={component} compact />
                    ))}
                </div>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-neutral-500">
                    <ChevronsRight size={11} />
                    Swipe for more
                </p>
            </div>
        </section>
    );
};

export default RelatedComponents;
