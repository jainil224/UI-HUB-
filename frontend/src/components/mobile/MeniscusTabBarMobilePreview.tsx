import React, { useState } from 'react';
import MeniscusLiquidTabBar, { DEFAULT_ITEMS } from '../ui/MeniscusLiquidTabBar';

/**
 * Live preview for the Meniscus tab bar on the mobile section.
 *
 * The dock itself is rendered by the same `MeniscusLiquidTabBar` the web
 * library ships, which is the visual contract both native ports mirror, so the
 * preview cannot drift from the code shown in the source panel.
 *
 * Everything above the dock is a calm, editorial app screen: a kicker pill, a
 * two-line greeting, one progress card with a seven-day strip, a two-column
 * stat row and a single hint line. On a tab change the block re-mounts and
 * its children rise in sequence (60 ms apart), the progress ring draws itself
 * and the bars grow from the baseline. All of it collapses under
 * `prefers-reduced-motion`.
 */

interface Screen {
    kicker: string;
    title: string;
    copy: string;
    heroLabel: string;
    heroValue: string;
    /** 0-1, drives the ring arc. */
    progress: number;
    /** Seven 0-1 values drives the bar strip. */
    series: number[];
    stats: Array<{ label: string; value: string }>;
    hint: string;
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const RING_RADIUS = 19;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const SCREENS: Screen[] = [
    {
        kicker: 'Today',
        title: 'Good evening,\nJainil',
        copy: 'Two focus blocks left before the day closes.',
        heroLabel: 'Focus today',
        heroValue: '42 min',
        progress: 0.68,
        series: [0.38, 0.62, 0.45, 0.78, 0.55, 0.7, 0.9],
        stats: [
            { label: 'Streak', value: '12 days' },
            { label: 'Next block', value: '20:30' },
        ],
        hint: 'On track for your weekly goal',
    },
    {
        kicker: 'Profile',
        title: 'Your month,\nat a glance',
        copy: 'Every metric on this screen belongs to the tab under the bead.',
        heroLabel: 'Goal met',
        heroValue: '18%',
        progress: 0.18,
        series: [0.3, 0.44, 0.52, 0.38, 0.6, 0.7, 0.82],
        stats: [
            { label: 'Sessions', value: '36' },
            { label: 'Badges', value: '4 new' },
        ],
        hint: '3 sessions to a new record',
    },
    {
        kicker: 'Messages',
        title: 'Three threads\nunread',
        copy: 'Drag the bead and the surface leans into the gesture.',
        heroLabel: 'Unread',
        heroValue: '3',
        progress: 0.36,
        series: [0.55, 0.35, 0.68, 0.48, 0.6, 0.4, 0.74],
        stats: [
            { label: 'Design team', value: '2m' },
            { label: 'Payments', value: '1h' },
        ],
        hint: 'Replies are waiting',
    },
    {
        kicker: 'Camera',
        title: 'Scan a\nreceipt',
        copy: 'The socket stretches with speed, then settles without a wobble.',
        heroLabel: 'Scans left',
        heroValue: '5',
        progress: 0.5,
        series: [0.25, 0.5, 0.36, 0.58, 0.7, 0.52, 0.8],
        stats: [
            { label: 'Last scan', value: 'Today' },
            { label: 'Storage', value: '72%' },
        ],
        hint: 'Point at any receipt',
    },
    {
        kicker: 'Settings',
        title: 'Tune the\nfeel',
        copy: 'Stiffness and liquid are props. Reduce motion snaps.',
        heroLabel: 'Spring',
        heroValue: '140',
        progress: 0.7,
        series: [0.6, 0.4, 0.52, 0.66, 0.34, 0.58, 0.7],
        stats: [
            { label: 'Theme', value: 'Dark' },
            { label: 'Haptics', value: 'On' },
        ],
        hint: 'Reduce motion snaps the bead',
    },
];

const PREVIEW_CSS = `
@keyframes mn-rise {
  from { opacity: 0; transform: translateY(9px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes mn-bar {
  from { opacity: 0; transform: scaleY(0.12); }
  to { opacity: 1; transform: scaleY(1); }
}
@keyframes mn-ring {
  from { stroke-dashoffset: ${RING_CIRCUMFERENCE}; }
}
@keyframes mn-bloom {
  from { opacity: 0; }
  to { opacity: 1; }
}
.mn-rise { animation: mn-rise .5s cubic-bezier(.22,1,.36,1) both; }
.mn-bar { animation: mn-bar .55s cubic-bezier(.22,1,.36,1) both; transform-origin: bottom center; }
.mn-ring { animation: mn-ring .95s cubic-bezier(.22,1,.36,1) both; }
.mn-bloom { animation: mn-bloom .6s ease-out both; }
@media (prefers-reduced-motion: reduce) {
  .mn-rise, .mn-bar, .mn-ring, .mn-bloom { animation: none !important; }
  .mn-rise { opacity: 1 !important; transform: none !important; }
  .mn-bar { opacity: 1 !important; transform: none !important; }
}
`;

interface MeniscusTabBarMobilePreviewProps {
    /** The OS draws its own home indicator on a real device, so the play route hides this one. */
    showHomeIndicator?: boolean;
}

export const MeniscusTabBarMobilePreview = ({
    showHomeIndicator = true,
}: MeniscusTabBarMobilePreviewProps) => {
    const [tab, setTab] = useState(0);
    const index = Math.max(0, Math.min(tab, DEFAULT_ITEMS.length - 1));
    const screen = SCREENS[index];
    const accent = DEFAULT_ITEMS[index].accent;
    const pad = (value: number) => (value < 10 ? '0' + value : String(value));

    return (
        <div
            className="relative flex h-full w-full select-none flex-col overflow-hidden"
            style={{
                backgroundColor: '#0B0713',
                paddingBottom: 'env(safe-area-inset-bottom)',
            }}
        >
            <style>{PREVIEW_CSS}</style>

            {/* Neutral base bloom so the top of the screen never reads as flat black. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
                style={{
                    background:
                        'radial-gradient(120% 82% at 50% -6%, rgba(255,255,255,0.05) 0%, transparent 62%)',
                }}
            />

            {/* Accent bloom fades in behind the content on every tab change. */}
            <div
                key={'bloom-' + index}
                aria-hidden="true"
                className="mn-bloom pointer-events-none absolute inset-x-0 top-0 h-[58%]"
                style={{
                    background:
                        'radial-gradient(120% 82% at 50% -6%, ' + accent + '2e 0%, transparent 62%)',
                }}
            />

            {/* Dot-grid texture, faded out before it reaches the card. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                    backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.07) 0.5px, transparent 0.5px)',
                    backgroundSize: '15px 15px',
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.75), transparent 52%)',
                    WebkitMaskImage:
                        'linear-gradient(180deg, rgba(0,0,0,0.75), transparent 52%)',
                }}
            />

            <div
                key={index}
                className="relative flex min-h-0 flex-1 flex-col justify-between px-4 pb-2 pt-7"
            >
                <div>
                    <div className="mn-rise flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] py-1 pl-2 pr-2.5">
                            <span
                                aria-hidden="true"
                                className="h-[3px] w-[3px] rounded-full"
                                style={{ backgroundColor: accent }}
                            />
                            <span className="text-[7.5px] font-semibold uppercase tracking-[0.18em] text-white/65">
                                {screen.kicker}
                            </span>
                        </span>
                        <span aria-hidden="true" className="flex items-center gap-[3px]">
                            {[0, 1, 2].map((dot) => (
                                <span
                                    key={dot}
                                    className="h-[2.5px] w-[2.5px] rounded-full bg-white/20"
                                />
                            ))}
                        </span>
                    </div>

                    <h2 className="mn-rise mt-3.5 whitespace-pre-line text-[21px] font-semibold leading-[1.16] tracking-[-0.03em] text-white">
                        {screen.title}
                    </h2>
                    <p className="mn-rise mt-1.5 max-w-[30ch] text-[9.5px] leading-[1.5] text-white/[0.45]">
                        {screen.copy}
                    </p>
                </div>

                <div
                    className="mn-rise mt-4 rounded-2xl border border-white/[0.07] p-3"
                    style={{
                        background:
                            'linear-gradient(165deg, ' +
                            accent +
                            '1f 0%, rgba(255,255,255,0.02) 52%, rgba(255,255,255,0.01) 100%)',
                        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                    }}
                >
                    <div className="flex items-center gap-3">
                        <svg
                            width="46"
                            height="46"
                            viewBox="0 0 46 46"
                            fill="none"
                            aria-hidden="true"
                            className="shrink-0"
                        >
                            <circle
                                cx="23"
                                cy="23"
                                r={RING_RADIUS}
                                fill="none"
                                stroke="rgba(255,255,255,0.1)"
                                strokeWidth="3"
                            />
                            <circle
                                cx="23"
                                cy="23"
                                r={RING_RADIUS}
                                fill="none"
                                stroke={accent}
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeDasharray={RING_CIRCUMFERENCE}
                                strokeDashoffset={RING_CIRCUMFERENCE * (1 - screen.progress)}
                                transform="rotate(-90 23 23)"
                                className="mn-ring"
                                style={{ filter: 'drop-shadow(0 0 5px ' + accent + '55)' }}
                            />
                        </svg>

                        <div className="min-w-0">
                            <p className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-white/[0.45]">
                                {screen.heroLabel}
                            </p>
                            <p className="mt-1 truncate text-[19px] font-semibold leading-none tracking-[-0.02em] text-white">
                                {screen.heroValue}
                            </p>
                        </div>

                        <span className="ml-auto self-start font-mono text-[7px] tracking-[0.14em] text-white/[0.28]">
                            {pad(index + 1)}
                            <span className="text-white/[0.14]">/{pad(DEFAULT_ITEMS.length)}</span>
                        </span>
                    </div>

                    <div className="mt-3 flex h-[54px] items-end justify-between gap-1.5">
                        {screen.series.map((value, i) => {
                            const isLast = i === screen.series.length - 1;
                            return (
                                <div
                                    key={i}
                                    className="mn-bar flex-1 rounded-[2px]"
                                    style={{
                                        height: Math.round(8 + value * 40) + 'px',
                                        backgroundColor: isLast
                                            ? accent
                                            : 'rgba(255,255,255,0.13)',
                                        boxShadow: isLast ? '0 0 12px ' + accent + '66' : 'none',
                                        animationDelay: 90 + i * 45 + 'ms',
                                    }}
                                />
                            );
                        })}
                    </div>

                    <div className="mt-1.5 flex justify-between">
                        {DAYS.map((day, i) => (
                            <span
                                key={day + i}
                                className="w-full text-center text-[6.5px] font-semibold uppercase tracking-[0.08em]"
                                style={{
                                    color:
                                        i === DAYS.length - 1
                                            ? accent
                                            : 'rgba(255,255,255,0.22)',
                                }}
                            >
                                {day}
                            </span>
                        ))}
                    </div>
                </div>

                <div>
                    <div
                        className="mn-rise grid grid-cols-2 divide-x divide-white/[0.07] overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.025]"
                        style={{ animationDelay: '210ms' }}
                    >
                        {screen.stats.map((stat) => (
                            <div key={stat.label} className="px-3 py-2">
                                <p className="text-[6.5px] font-semibold uppercase tracking-[0.14em] text-white/[0.35]">
                                    {stat.label}
                                </p>
                                <p className="mt-0.5 truncate text-[10px] font-semibold text-white/90">
                                    {stat.value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <p
                        className="mn-rise mt-2 flex items-center gap-1.5 text-[7.5px] font-medium text-white/[0.32]"
                        style={{ animationDelay: '280ms' }}
                    >
                        <span
                            aria-hidden="true"
                            className="h-[3px] w-[3px] shrink-0 rounded-full"
                            style={{ backgroundColor: accent, opacity: 0.8 }}
                        />
                        <span className="truncate">{screen.hint}</span>
                    </p>
                </div>
            </div>

            {/* The bead rises half its height above the bar, so the dock keeps a
                generous top gutter instead of clipping the socket. */}
            <div className="relative px-3 pb-1 pt-8">
                <MeniscusLiquidTabBar
                    items={DEFAULT_ITEMS}
                    value={index}
                    onChange={setTab}
                    theme="dark"
                    height={62}
                    ariaLabel="App sections"
                />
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

export default MeniscusTabBarMobilePreview;