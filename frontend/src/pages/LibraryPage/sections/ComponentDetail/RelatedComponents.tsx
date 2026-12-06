import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronsRight, Layers } from 'lucide-react';
import { categoryLabel } from '../../../../seo/taxonomy';
import { componentPath } from '../../../../seo/metadata';
import { getRelatedComponents } from '../../../../data/relatedComponents';
import type { ComponentItem } from '../../../../data/componentData';
import { PreviewInteractionProvider } from '../../../../context/PreviewInteractionContext';
import { PERSISTENT_AUTO_DEMO_CATEGORIES } from '../../../../utils/previewAutoDemo';

/** Categories whose preview needs centring and natural sizing inside a tile. */
const NATURAL_SIZE_CATEGORIES = new Set<ComponentItem['category']>([
    'button',
    'text',
    'effect',
    'image-interaction',
    'form',
]);

const FIT_STYLE: React.CSSProperties = { minWidth: 0, minHeight: 0, width: '100%', height: '100%' };

function fitPreview(node: React.ReactNode): React.ReactNode {
    if (!React.isValidElement(node)) return node;
    const el = node as React.ReactElement<{ style?: React.CSSProperties }>;
    return React.cloneElement<{ style?: React.CSSProperties }>(el, {
        style: { ...el.props.style, ...FIT_STYLE },
    });
}

/** Mount the live preview only once the card is close to the viewport. */
function useNearViewport<T extends HTMLElement>(rootMargin = '220px 0px') {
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
 * A non-interactive live thumbnail. Pointer events stay off so the parent
 * anchor owns every click; the preview only needs to render its first frame.
 */
const RelatedPreview = ({ item, rounded = 'rounded-lg' }: RelatedPreviewProps) => {
    const [ref, visible] = useNearViewport<HTMLDivElement>();
    const natural = NATURAL_SIZE_CATEGORIES.has(item.category) && !item.isFullBleed;
    const canPreview = typeof item.preview === 'function';

    return (
        <div
            ref={ref}
            className={'absolute inset-0 overflow-hidden bg-[#0B0B0D] pointer-events-none [&_*]:pointer-events-none ' + rounded}
            style={{ contain: 'paint' }}
        >
            {!canPreview ? (
                <div className="w-full h-full flex items-center justify-center">
                    <span className="text-[9px] font-black uppercase tracking-widest text-neutral-600">No preview</span>
                </div>
            ) : visible ? (
                <RelatedPreviewBoundary>
                    <PreviewInteractionProvider
                        className="relative w-full h-full"
                        centerContent={natural}
                        persistAutoDemo={PERSISTENT_AUTO_DEMO_CATEGORIES.has(item.category)}
                        replayAutoDemo={item.category === 'button'}
                        autoClickAutoDemo={item.category === 'image-interaction'}
                    >
                        <React.Suspense
                            fallback={
                                <div className="w-full h-full flex items-center justify-center bg-[#0B0B0D]">
                                    <span className="w-4 h-4 rounded-full border-2 border-brand-blue border-t-transparent animate-spin" />
                                </div>
                            }
                        >
                            {natural ? (
                                <div className={'w-full h-full flex items-center justify-center ' + (item.category === 'text' ? 'p-3' : 'p-5')}>
                                    {item.preview()}
                                </div>
                            ) : (
                                <div className="w-full h-full overflow-hidden">{fitPreview(item.preview())}</div>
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
 * Internal-link block at the bottom of a component detail page. Desktop shows a
 * three-column grid of large live-preview cards; mobile shows a swipeable snap
 * rail of compact preview cards. Both are real `<Link>` anchors (not click
 * handlers) so the related components stay crawlable in the prerendered seed.
 */
const RelatedComponents = ({ item }: { item: ComponentItem }) => {
    const related = useMemo(() => getRelatedComponents(item), [item]);

    if (related.length === 0) return null;

    return (
        <section aria-labelledby="related-components-heading" className="w-full mt-10 md:mt-14">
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
                Similar {categoryLabel(item.category).toLowerCase()} components you can use with this style.
            </p>

            {/* Desktop: large grid */}
            <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((component) => (
                    <Link
                        key={component.id}
                        to={componentPath(component)}
                        aria-label={`Open ${component.title}`}
                        className="group flex flex-col rounded-xl border-2 border-neutral-800 bg-brand-surface overflow-hidden hover:border-white hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#000000] transition-all duration-200"
                    >
                        <div className="relative aspect-[16/10] border-b-2 border-neutral-800 bg-[#0B0B0D] overflow-hidden">
                            <RelatedPreview item={component} rounded="rounded-none" />
                            <div className="absolute top-2 left-2 z-10">
                                <CategoryChip category={component.category} />
                            </div>
                            {component.isPremium && (
                                <span className="absolute top-2 right-2 z-10 px-1.5 py-0.5 rounded-sm border border-brand-yellow/70 bg-black/80 text-[8px] font-black uppercase tracking-widest text-brand-yellow">
                                    Pro
                                </span>
                            )}
                        </div>
                        <div className="flex items-center justify-between gap-3 p-3">
                            <span className="truncate text-sm font-black uppercase tracking-tight text-white transition-colors group-hover:text-brand-blue">
                                {component.title}
                            </span>
                            <ArrowUpRight
                                size={15}
                                className="shrink-0 text-neutral-500 transition-all group-hover:text-brand-blue group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </div>
                    </Link>
                ))}
            </div>

            {/* Mobile: swipeable preview rail */}
            <div className="md:hidden">
                <div className="-mx-2 px-2 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 custom-scrollbar">
                    {related.map((component) => (
                        <Link
                            key={component.id}
                            to={componentPath(component)}
                            aria-label={`Open ${component.title}`}
                            className="group w-[210px] shrink-0 snap-start flex flex-col rounded-lg border-2 border-neutral-800 bg-brand-surface overflow-hidden active:border-white transition-colors"
                        >
                            <div className="relative aspect-[4/3] border-b-2 border-neutral-800 bg-[#0B0B0D] overflow-hidden">
                                <RelatedPreview item={component} rounded="rounded-none" />
                                <div className="absolute bottom-1.5 left-1.5 z-10">
                                    <CategoryChip category={component.category} />
                                </div>
                            </div>
                            <div className="flex items-center justify-between gap-2 px-2.5 py-2">
                                <span className="truncate text-[11px] font-black uppercase tracking-tight text-white">
                                    {component.title}
                                </span>
                                <ArrowUpRight size={13} className="shrink-0 text-neutral-500" />
                            </div>
                        </Link>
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