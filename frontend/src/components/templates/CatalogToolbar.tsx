import React from "react";
import { Search, SlidersHorizontal } from "lucide-react";

export type CatalogSort = "popular" | "az" | "pro";

interface CatalogToolbarProps {
    search: string;
    onSearchChange: (value: string) => void;
    category: string;
    categories: string[];
    onCategoryChange: (value: string) => void;
    sort: CatalogSort;
    onSortChange: (value: CatalogSort) => void;
    resultCount: number;
    noun: string;
}

const SORT_LABELS: Record<CatalogSort, string> = {
    popular: "Most viewed",
    az: "A-Z",
    pro: "Pro first",
};

/**
 * Sticky mobile-first discovery bar shared by the Templates and Build catalogs.
 * Desktop keeps the same controls but the bar stops spanning the full viewport.
 */
const CatalogToolbar: React.FC<CatalogToolbarProps> = ({
    search,
    onSearchChange,
    category,
    categories,
    onCategoryChange,
    sort,
    onSortChange,
    resultCount,
    noun,
}) => (
    <div className="sticky top-[64px] z-30 -mx-3 mb-5 border-y-2 border-neutral-800 bg-[#0A0A0A]/95 px-3 py-3 backdrop-blur-md sm:mx-0 sm:rounded-lg sm:border-2 sm:px-4 lg:top-[72px]">
        <div className="flex items-center gap-2 rounded-lg border-2 border-neutral-800 bg-[#141414] px-3 py-2.5">
            <Search size={16} className="shrink-0 text-[#FFC700]" aria-hidden="true" />
            <input
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder={`Search ${noun}...`}
                aria-label={`Search ${noun}`}
                className="min-w-0 flex-1 bg-transparent font-mono text-[11px] font-bold uppercase tracking-wider text-white outline-none placeholder:text-neutral-500"
            />
        </div>

        <div className="-mx-3 mt-2.5 flex gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none]">
            {categories.map((item) => (
                <button
                    key={item}
                    type="button"
                    onClick={() => onCategoryChange(item)}
                    aria-pressed={item === category}
                    className={`shrink-0 rounded-full border-2 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-wider transition-colors ${
                        item === category
                            ? "border-black bg-[#3D5CFF] text-white shadow-[2px_2px_0px_0px_#000000]"
                            : "border-neutral-800 bg-[#121212] text-neutral-300 hover:border-white"
                    }`}
                >
                    {item}
                </button>
            ))}
        </div>

        <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
            <span>
                {resultCount} {noun}
                {resultCount === 1 ? "" : "s"}
            </span>
            <label className="inline-flex items-center gap-2 rounded-md border-2 border-neutral-800 bg-[#141414] px-2 py-1.5 text-neutral-300">
                <SlidersHorizontal size={12} className="text-[#3D5CFF]" aria-hidden="true" />
                <span className="sr-only">Sort {noun}</span>
                <select
                    value={sort}
                    onChange={(event) => onSortChange(event.target.value as CatalogSort)}
                    className="bg-transparent font-mono text-[10px] font-black uppercase tracking-wider text-white outline-none"
                >
                    {(Object.keys(SORT_LABELS) as CatalogSort[]).map((key) => (
                        <option key={key} value={key} className="bg-[#141414] text-white">
                            {SORT_LABELS[key]}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    </div>
);

export default CatalogToolbar;
