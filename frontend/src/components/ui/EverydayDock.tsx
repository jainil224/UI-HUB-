/**
 * Everyday Dock
 *
 * The dock for a day-in-the-life app: Today, Saved, Create, You, Settings.
 * One white hairline slides under the selected slot while a soft white
 * spotlight blooms over each icon and dims with distance from the selection,
 * so the bar stays monochrome and the eye follows light instead of colour.
 *
 * Supplied as a demo component; rebuilt here as a reusable one: no global
 * `html, body` rules, no hardcoded 100vh stage, and the geometry derives from
 * the item size and gap props, so the same bar reads correctly in a library
 * card, in a phone frame and at full width.
 *
 * Motion is CSS-only: the indicator slides with a 400ms ease, the spotlight
 * cross-fades with the same clock and a 100ms lag when it arrives on the active
 * slot. `prefers-reduced-motion` removes both.
 */
import React, { useState } from 'react';

/** The subset of props a slot icon receives; lucide icons and any equivalent fit. */
export type EverydayDockIcon = React.ComponentType<{
    className?: string;
    size?: number | string;
    strokeWidth?: number | string;
    style?: React.CSSProperties;
    color?: string;
}>;

export interface EverydayDockItem {
    /** Any icon component with the EverydayDockIcon shape (lucide, custom SVG wrappers). */
    icon: EverydayDockIcon;
    /** Accessible name for the slot; also used as the React key. */
    label: string;
}

export interface EverydayDockProps {
    /** Slots left to right. Defaults to the five reference slots. */
    items?: EverydayDockItem[];
    /** Controlled selected index. Leave out to let the dock own it. */
    value?: number;
    /** Initial index when uncontrolled. */
    defaultValue?: number;
    /** Fired with the new index after a press. */
    onChange?: (index: number) => void;
    /** Square touch target in px; the pitch is this plus `gap`. */
    itemSize?: number;
    /** Space between two touch targets in px. */
    gap?: number;
    /** Extra classes on the plate. */
    className?: string;
    /** Inline styles merged onto the plate. */
    style?: React.CSSProperties;
    /** Accessible label for the tab list. */
    ariaLabel?: string;
}

/**
 * Inline transitions cannot be reached by a media query, so the dock carries one
 * scoped stylesheet: under reduce-motion the hairline, the bloom and the icon
 * colour report their new value on the press frame instead of easing to it.
 */
const REDUCED_MOTION_CSS = `
@media (prefers-reduced-motion: reduce) {
  .everyday-dock [data-dock-motion] { transition: none !important; }
}
`;

export const DEFAULT_EVERYDAY_ITEMS: EverydayDockItem[] = [];

interface EverydaySlotProps {
    item: EverydayDockItem;
    index: number;
    active: boolean;
    distance: number;
    itemSize: number;
    gap: number;
    onSelect: (index: number) => void;
}

const EverydaySlot: React.FC<EverydaySlotProps> = ({
    item,
    index,
    active,
    distance,
    itemSize,
    gap,
    onSelect,
}) => {
    const Icon = item.icon;
    // The reference fades the bloom by 60% per slot of distance.
    const glow = active ? 1 : Math.max(0, 1 - distance * 0.6);

    return (
        <button
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={item.label}
            onClick={() => onSelect(index)}
            className="relative flex items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            style={{
                width: itemSize,
                height: itemSize,
                marginLeft: gap / 2,
                marginRight: gap / 2,
                WebkitTapHighlightColor: 'transparent',
            }}
        >
            <span
                aria-hidden="true"
                data-dock-motion="bloom"
                className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                    width: itemSize,
                    height: itemSize * 2,
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.4), transparent)',
                    filter: 'blur(16px)',
                    opacity: glow,
                    transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                    transitionDelay: active ? '100ms' : '0ms',
                }}
            />
            <Icon
                className={active ? 'text-white' : 'text-gray-500 hover:text-gray-300'}
                size={24}
                strokeWidth={active ? 2.5 : 2}
                data-dock-motion="icon"
                style={{ transition: 'color 200ms cubic-bezier(0.4, 0, 0.2, 1)' }}
            />
        </button>
    );
};

export const EverydayDock: React.FC<EverydayDockProps> = ({
    items = DEFAULT_EVERYDAY_ITEMS,
    value,
    defaultValue = 0,
    onChange,
    itemSize = 48,
    gap = 16,
    className = '',
    style,
    ariaLabel = 'Sections',
}) => {
    const [internal, setInternal] = useState(defaultValue);
    const selected = value ?? internal;
    const lastIndex = Math.max(0, items.length - 1);
    const index = Math.max(0, Math.min(selected, lastIndex));
    const pitch = itemSize + gap;

    const select = (next: number) => {
        if (value === undefined) setInternal(next);
        onChange?.(next);
    };

    return (
        <nav
            aria-label={ariaLabel}
            className={
                'everyday-dock relative flex items-center rounded-md border border-white/10 bg-black/90 shadow-lg backdrop-blur-sm ' +
                className
            }
            style={{ paddingLeft: 8, paddingRight: 8, paddingTop: 12, paddingBottom: 12, ...style }}
        >
            {/* Scoped, so the library never styles the document (no html/body rules). */}
            <style>{REDUCED_MOTION_CSS}</style>
            <span
                aria-hidden="true"
                data-dock-motion="hair"
                className="pointer-events-none absolute top-0 h-[2px] bg-white"
                style={{
                    left: index * pitch + gap,
                    width: itemSize,
                    transform: 'translateY(-1px)',
                    transition: 'left 400ms cubic-bezier(0.4, 0, 0.2, 1)',
                }}
            />
            <div role="tablist" aria-label={ariaLabel} className="flex items-center">
                {items.map((item, slot) => (
                    <EverydaySlot
                        key={item.label}
                        item={item}
                        index={slot}
                        active={slot === index}
                        distance={Math.abs(index - slot)}
                        itemSize={itemSize}
                        gap={gap}
                        onSelect={select}
                    />
                ))}
            </div>
        </nav>
    );
};

export default EverydayDock;