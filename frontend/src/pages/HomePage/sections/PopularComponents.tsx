import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Flame } from 'lucide-react';
import { componentList, type ComponentItem } from '../../../data/componentData';
import { categoryLabel } from '../../../seo/taxonomy';
import { componentPath } from '../../../seo/metadata';
import { POPULAR_COMPONENT_IDS } from '../../../data/popularComponents';

/**
 * Reuses the curated home-page bento list as the "most popular" set, but renders
 * it as plain `<Link>` anchors instead of live previews. The bento cards are
 * interactive demos that cannot be wrapped in an anchor, so this compact block
 * is what actually gives crawlers 12 real component links from the home page.
 */
const popularComponents: ComponentItem[] = POPULAR_COMPONENT_IDS.map((id) =>
    componentList.find((component) => component.id === id),
).filter(
    (component): component is ComponentItem =>
        component !== undefined && component.category !== 'custom',
);

const PopularComponents = () => (
    <section
        aria-labelledby="popular-components-heading"
        className="relative py-14 sm:py-20 px-4 sm:px-6 max-w-[1400px] mx-auto w-full bg-brand-bg border-t-2 border-neutral-900"
    >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
                <p className="flex items-center gap-2 text-[10px] font-mono font-black uppercase tracking-[0.25em] text-brand-yellow mb-2">
                    <Flame size={12} fill="currentColor" />
                    Most viewed
                </p>
                <h2
                    id="popular-components-heading"
                    className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white"
                >
                    Popular <span className="text-brand-blue">components</span>
                </h2>
            </div>
            <Link
                to="/library"
                className="group inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
            >
                Browse the full library
                <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
            </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {popularComponents.map((component, index) => (
                <Link
                    key={component.id}
                    to={componentPath(component)}
                    className="group flex items-center gap-3 p-4 rounded-lg border-2 border-neutral-800 bg-[#0B0B0D] hover:border-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000000] transition-all"
                >
                    <span className="flex items-center justify-center w-8 h-8 shrink-0 rounded-md border border-neutral-700 bg-black text-[11px] font-mono font-black text-neutral-500 group-hover:text-brand-blue group-hover:border-brand-blue transition-colors">
                        {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-black uppercase tracking-tight text-white group-hover:text-brand-blue transition-colors">
                            {component.title}
                        </span>
                        <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                            {categoryLabel(component.category)}
                        </span>
                    </span>
                    <ArrowUpRight
                        size={14}
                        className="shrink-0 text-neutral-600 transition-colors group-hover:text-brand-blue"
                    />
                </Link>
            ))}
        </div>
    </section>
);

export default PopularComponents;