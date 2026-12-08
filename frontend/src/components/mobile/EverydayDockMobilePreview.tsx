import React, { useEffect, useRef, useState } from 'react';
import { Bookmark, Home, PlusCircle, Settings, User } from 'lucide-react';
import EverydayDock, { type EverydayDockItem } from '../ui/EverydayDock';

/**
 * Phone-frame presentation for the Everyday Dock.
 *
 * The dock itself is the shipped `EverydayDock` - the same five slots, the
 * same hairline indicator and the same distance-weighted spotlight bloom - so
 * the preview cannot drift from the source in the code panel. The host only
 * scales the bar down until it fits the phone screen: at 275px wide the
 * reference 320px plate would overflow, so it is fitted with a ResizeObserver
 * (never stretched, never re-authored).
 *
 * Above the dock is a calm, everyday-life screen: a kicker, a two-line
 * headline, one stat card with a hairline meter and a three-row list, each tab
 * naming a slice of the day (today, saved things, a new spark, you, settings). The
 * block re-mounts on every tab change and its children rise in sequence. All
 * of it collapses under `prefers-reduced-motion`.
 */

interface Screen {
    kicker: string;
    title: string;
    copy: string;
    statLabel: string;
    statValue: string;
    progress: number;
    rows: Array<{ label: string; meta: string }>;
    hint: string;
}

const SCREENS: Screen[] = [
    {
        kicker: 'Today',
        title: 'Your day,\nlined up',
        copy: 'Three blocks left before the evening closes.',
        statLabel: 'Focus today',
        statValue: '2h 14m',
        progress: 0.64,
        rows: [
            { label: 'Deep work', meta: '09:30 - 11:00' },
            { label: 'Long walk', meta: '18:15' },
            { label: 'Read 20 pages', meta: '21:00' },
        ],
        hint: 'On track for your weekly goal',
    },
    {
        kicker: 'Saved',
        title: 'Nine things\nkept close',
        copy: 'Everything you flagged this week, newest first.',
        statLabel: 'Collected',
        statValue: '09',
        progress: 0.42,
        rows: [
            { label: 'One-pan dinners', meta: 'Food' },
            { label: 'Standing desk setup', meta: 'Home' },
            { label: 'Weekend in Lonavala', meta: 'Travel' },
        ],
        hint: 'Two saved items are unread',
    },
    {
        kicker: 'Create',
        title: 'Start from\na spark',
        copy: 'A blank page, a photo, or last night\'s voice note.',
        statLabel: 'Drafts',
        statValue: '03',
        progress: 0.28,
        rows: [
            { label: 'Voice note - 0:42', meta: 'Yesterday' },
            { label: 'Photo dump', meta: '12 shots' },
            { label: 'Half-written plan', meta: 'Edited 2h ago' },
        ],
        hint: 'Pick one and it opens where you left it',
    },
    {
        kicker: 'You',
        title: 'Twelve weeks\nof streaks',
        copy: 'Small habits, stacked quietly in the background.',
        statLabel: 'Streak',
        statValue: '84 days',
        progress: 0.86,
        rows: [
            { label: 'Morning pages', meta: '84 days' },
            { label: 'No phone before 8', meta: '31 days' },
            { label: 'Stretch', meta: '12 days' },
        ],
        hint: 'One miss does not reset the chain',
    },
    {
        kicker: 'Settings',
        title: 'Tune the\nsurface',
        copy: 'The dock is props: size, gap and selection.',
        statLabel: 'Slots',
        statValue: '05',
        progress: 1,
        rows: [
            { label: 'Theme', meta: 'Graphite' },
            { label: 'Haptics', meta: 'On' },
            { label: 'Motion', meta: 'System' },
        ],
        hint: 'Reduce motion snaps the indicator',
    },
];

const DOCK_ITEMS: EverydayDockItem[] = [
    { icon: Home, label: 'Home' },
    { icon: Bookmark, label: 'Saved' },
    { icon: PlusCircle, label: 'Create' },
    { icon: User, label: 'You' },
    { icon: Settings, label: 'Settings' },
];

/** Reference plate: 5 x 48px targets, 16px gap, 8px side padding. */
const DOCK_WIDTH = 5 * 48 + 4 * 16 + 16;

const PREVIEW_CSS = `
@keyframes sd-rise {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes sd-grow {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
.sd-rise { animation: sd-rise 460ms cubic-bezier(0.22, 1, 0.36, 1) both; }
.sd-grow { transform-origin: left center; animation: sd-grow 760ms cubic-bezier(0.22, 1, 0.36, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .sd-rise, .sd-grow { animation: none !important; }
  .sd-rise { opacity: 1 !important; transform: none !important; }
  .sd-grow { transform: none !important; }
}
`;

interface EverydayDockMobilePreviewProps {
    /** The OS draws its own home indicator on a real device, so the play route hides this one. */
    showHomeIndicator?: boolean;
}

export const EverydayDockMobilePreview = ({
    showHomeIndicator = true,
}: EverydayDockMobilePreviewProps) => {
    const [tab, setTab] = useState(0);
    const index = Math.max(0, Math.min(tab, SCREENS.length - 1));
    const screen = SCREENS[index];

    const dockHost = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
        const host = dockHost.current;
        if (!host) return;
        const fit = () => {
            const width = host.getBoundingClientRect().width;
            if (!width) return;
            setScale(Math.min(1, width / DOCK_WIDTH));
        };
        const observer = new ResizeObserver(fit);
        observer.observe(host);
        fit();
        return () => observer.disconnect();
    }, []);

    return (
        <div
            className="relative flex h-full w-full select-none flex-col overflow-hidden bg-[#0B0B0C]"
            style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
        >
            <style>{PREVIEW_CSS}</style>

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[54%]"
                style={{
                    background:
                        'radial-gradient(130% 88% at 50% -10%, rgba(255,255,255,0.07) 0%, transparent 62%)',
                }}
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.06) 0.5px, transparent 0.5px)',
                    backgroundSize: '16px 16px',
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.7), transparent 46%)',
                    WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.7), transparent 46%)',
                }}
            />

            <div
                key={index}
                className="relative flex min-h-0 flex-1 flex-col justify-between px-4 pb-2 pt-6"
            >
                <div>
                    <div className="sd-rise flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] py-1 pl-2 pr-2.5">
                            <span aria-hidden="true" className="h-[3px] w-[3px] rounded-full bg-white/80" />
                            <span className="text-[7.5px] font-semibold uppercase tracking-[0.18em] text-white/65">
                                {screen.kicker}
                            </span>
                        </span>
                        <span aria-hidden="true" className="flex items-center gap-[3px]">
                            {[0, 1, 2].map((dot) => (
                                <span key={dot} className="h-[2.5px] w-[2.5px] rounded-full bg-white/20" />
                            ))}
                        </span>
                    </div>

                    <h2 className="sd-rise mt-3 whitespace-pre-line text-[21px] font-semibold leading-[1.14] tracking-[-0.035em] text-white" style={{ animationDelay: '40ms' }}>
                        {screen.title}
                    </h2>
                    <p className="sd-rise mt-1.5 max-w-[30ch] text-[9.5px] leading-[1.5] text-white/[0.45]" style={{ animationDelay: '80ms' }}>
                        {screen.copy}
                    </p>
                </div>

                <div className="sd-rise mt-4 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-3" style={{ animationDelay: '120ms' }}>
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-white/[0.42]">
                                {screen.statLabel}
                            </p>
                            <p className="mt-1 text-[19px] font-semibold leading-none tracking-[-0.02em] text-white">
                                {screen.statValue}
                            </p>
                        </div>
                        <span className="font-mono text-[7px] tracking-[0.14em] text-white/[0.28]">
                            {String(index + 1).padStart(2, '0')}
                            <span className="text-white/[0.14]">/05</span>
                        </span>
                    </div>
                    <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                            className="sd-grow h-full rounded-full bg-white/85"
                            style={{ width: Math.round(screen.progress * 100) + '%' }}
                        />
                    </div>
                </div>

                <div className="sd-rise" style={{ animationDelay: '180ms' }}>
                    <div className="divide-y divide-white/[0.06] overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02]">
                        {screen.rows.map((row) => (
                            <div key={row.label} className="flex items-center justify-between px-3 py-2">
                                <span className="truncate text-[9.5px] font-medium text-white/85">
                                    {row.label}
                                </span>
                                <span className="ml-2 shrink-0 font-mono text-[7px] tracking-[0.06em] text-white/30">
                                    {row.meta}
                                </span>
                            </div>
                        ))}
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 text-[7.5px] font-medium text-white/[0.32]">
                        <span aria-hidden="true" className="h-[3px] w-[3px] shrink-0 rounded-full bg-white/50" />
                        <span className="truncate">{screen.hint}</span>
                    </p>
                </div>
            </div>

            {/* The bloom lifts above the plate edge, so the dock keeps a top gutter. */}
            <div ref={dockHost} className="relative flex justify-center px-3 pb-1 pt-10">
                <div
                    style={{
                        width: DOCK_WIDTH,
                        transform: 'scale(' + scale.toFixed(4) + ')',
                        transformOrigin: 'bottom center',
                    }}
                >
                    <EverydayDock
                        items={DOCK_ITEMS}
                        value={index}
                        onChange={setTab}
                        ariaLabel="App sections"
                    />
                </div>
            </div>

            {showHomeIndicator ? (
                <div
                    aria-hidden="true"
                    className="mx-auto mb-1.5 h-1 w-[36%] shrink-0 rounded-full bg-white/85"
                />
            ) : (
                <div className="h-2 shrink-0" />
            )}
        </div>
    );
};

export default EverydayDockMobilePreview;