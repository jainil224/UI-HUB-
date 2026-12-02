import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Layers } from 'lucide-react';
import { categoryLabel } from '../../../../seo/taxonomy';
import { componentPath } from '../../../../seo/metadata';
import { getRelatedComponents } from '../../../../data/relatedComponents';
import type { ComponentItem } from '../../../../data/componentData';

/**
 * Internal-link block at the bottom of a component detail page. Uses real
 * `<Link>` anchors (not click handlers) so the related components are crawlable
 * both in the prerendered seed HTML and in the client-rendered page.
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {related.map((component) => (
                    <Link
                        key={component.id}
                        to={componentPath(component)}
                        className="group flex flex-col gap-1.5 p-4 rounded-lg border-2 border-neutral-800 bg-brand-surface hover:border-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000000] transition-all"
                    >
                        <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                            {categoryLabel(component.category)}
                        </span>
                        <span className="flex items-center justify-between gap-3">
                            <span className="truncate text-sm font-black uppercase tracking-tight text-white transition-colors group-hover:text-brand-blue">
                                {component.title}
                            </span>
                            <ArrowUpRight
                                size={14}
                                className="shrink-0 text-neutral-500 transition-colors group-hover:text-brand-blue"
                            />
                        </span>
                    </Link>
                ))}
            </div>
        </section>
    );
};

export default RelatedComponents;