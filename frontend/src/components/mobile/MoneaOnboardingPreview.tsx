import React, { useRef, useState } from 'react';

/**
 * Live preview for the Monea onboarding screen.
 *
 * This is a browser-side recreation of the production React Native source in
 * `mobileSourceCode.ts` so the iPhone frame can render it without a simulator.
 * Layout, colours, motion timings, and copy mirror the native implementation.
 */

interface Blob {
    id: string;
    color: string;
    opacity: number;
    width: number;
    height: number;
    left?: number;
    right?: number;
    top: number;
    duration: number;
    delay: number;
}

interface PageTheme {
    accent: string;
    primary: string;
    blobs: Blob[];
    scrim: string;
}

const BLUE: PageTheme = {
    accent: '#2F86FF',
    primary: '#1F7BFF',
    scrim: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0.88) 60%, #000000 74%)',
    blobs: [
        { id: 'blue-a', color: '#DBE6FF', opacity: 0.95, width: 95, height: 46, right: -28, top: -12, duration: 11, delay: 0 },
        { id: 'blue-b', color: '#1D57FF', opacity: 1, width: 110, height: 56, left: -30, top: 4, duration: 14, delay: 0.7 },
        { id: 'blue-c', color: '#0B2FC4', opacity: 0.9, width: 80, height: 40, left: 10, top: 30, duration: 17, delay: 1.4 },
    ],
};

const ORANGE: PageTheme = {
    accent: '#FF4A2C',
    primary: '#FF4A2F',
    scrim: 'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0) 38%, rgba(0,0,0,0.9) 64%, #000000 74%)',
    blobs: [
        { id: 'orange-a', color: '#FFA21F', opacity: 1, width: 130, height: 42, left: -15, top: -10, duration: 12, delay: 0 },
        { id: 'orange-b', color: '#FF4326', opacity: 1, width: 78, height: 36, left: 11, top: 13, duration: 15, delay: 0.7 },
        { id: 'orange-c', color: '#FF8A00', opacity: 0.9, width: 60, height: 34, right: -22, top: 6, duration: 18, delay: 1.4 },
    ],
};

const PREVIEW_CSS = `
@keyframes monea-drift {
  0% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(12%, 8%) scale(1.16); }
  66% { transform: translate(-9%, 14%) scale(0.94); }
  100% { transform: translate(7%, -7%) scale(1.08); }
}
@keyframes monea-sheen {
  from { left: 24%; }
  to { left: 68%; }
}
.monea-blob { animation-name: monea-drift; animation-timing-function: ease-in-out; animation-iteration-count: infinite; animation-direction: alternate; }
.monea-sheen { animation: monea-sheen 5s ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) {
  .monea-blob, .monea-sheen { animation: none !important; }
}
`;

const BrandMark = ({ color }: { color: string }) => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 15c0-5 5-7 9-3s9 2 9-3" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 20c0-5 5-7 9-3s9 2 9-3" stroke={color} strokeOpacity={0.55} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

interface MoneaOnboardingPreviewProps {
    /** The OS draws its own home indicator on a real device, so the play route hides this one. */
    showHomeIndicator?: boolean;
}

export const MoneaOnboardingPreview = ({ showHomeIndicator = true }: MoneaOnboardingPreviewProps) => {
    const [page, setPage] = useState<0 | 1>(0);
    const [drag, setDrag] = useState({ x: 0, y: 0 });
    const startX = useRef(0);
    const dragging = useRef(false);

    const spec = page === 0
        ? {
            theme: BLUE,
            title: 'Own Your Money,',
            accentWord: 'Shape Your Life.',
            subtitle: 'From saving smart to spending wise, your financial goals begin to rise.',
            primaryLabel: 'Next',
            showDots: true,
        }
        : {
            theme: ORANGE,
            title: 'Build Wealth with',
            accentWord: 'Confidence',
            subtitle: 'Track your spending, grow your savings, and achieve your goals - effortlessly.',
            primaryLabel: 'Start Planning',
            showDots: false,
        };

    const advance = () => setPage(1);

    return (
        <div
            className="relative h-full w-full overflow-hidden select-none"
            style={{ backgroundColor: '#02070D', touchAction: 'pan-y' }}
            onPointerDown={(event) => {
                dragging.current = true;
                startX.current = event.clientX;
            }}
            onPointerMove={(event) => {
                if (!dragging.current) return;
                const dx = Math.max(-16, Math.min(16, event.clientX - startX.current));
                setDrag({ x: dx, y: 0 });
            }}
            onPointerUp={(event) => {
                if (!dragging.current) return;
                dragging.current = false;
                const dx = event.clientX - startX.current;
                setDrag({ x: 0, y: 0 });
                if (dx < -28) setPage(1);
                else if (dx > 28) setPage(0);
            }}
            onPointerLeave={() => {
                dragging.current = false;
                setDrag({ x: 0, y: 0 });
            }}
        >
            <style>{PREVIEW_CSS}</style>

            <div
                className="pointer-events-none absolute inset-0"
                style={{ transform: 'translate(' + drag.x + 'px, ' + drag.y + 'px)', transition: 'transform 400ms ease-out' }}
            >
                {spec.theme.blobs.map((blob) => (
                    <div
                        key={blob.id}
                        className="monea-blob absolute rounded-full"
                        style={{
                            width: blob.width + '%',
                            height: blob.height + '%',
                            left: blob.left !== undefined ? blob.left + '%' : undefined,
                            right: blob.right !== undefined ? blob.right + '%' : undefined,
                            top: blob.top + '%',
                            backgroundColor: blob.color,
                            opacity: blob.opacity,
                            filter: 'blur(26px)',
                            animationDuration: blob.duration + 's',
                            animationDelay: blob.delay + 's',
                        }}
                    />
                ))}
            </div>

            <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: spec.theme.scrim }} />

            <div className="absolute inset-x-0 bottom-0 flex flex-col px-4 pb-6">
                <div className="mb-3 flex items-center gap-1.5 text-[10px] font-semibold text-white">
                    <BrandMark color="#FFFFFF" />
                    <span>Monea</span>
                </div>

                <h2 className="m-0 text-[20px] font-medium leading-[1.18] tracking-[-0.03em] text-white">
                    {spec.title}
                    <br />
                    <span style={{ color: spec.theme.accent }}>{spec.accentWord}</span>
                </h2>

                <p className="mt-2 max-w-[30ch] text-[9.5px] leading-[1.4] text-white/60">{spec.subtitle}</p>

                {spec.showDots ? (
                    <div className="mt-2.5 mb-4 flex items-center gap-1" aria-label="Step 1 of 2">
                        <span className="h-1 w-6 rounded-full" style={{ backgroundColor: spec.theme.primary }} />
                        <span className="h-1 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1 w-1.5 rounded-full bg-white/25" />
                        <span className="h-1 w-1.5 rounded-full bg-white/25" />
                    </div>
                ) : (
                    <div className="mt-2.5 mb-4 h-1" />
                )}

                <button
                    type="button"
                    onClick={page === 0 ? advance : undefined}
                    className="relative flex h-9 w-full items-center justify-center overflow-hidden rounded-xl text-[11px] font-medium text-white transition-opacity active:opacity-85 cursor-pointer"
                    style={{ backgroundColor: spec.theme.primary }}
                >
                    <span
                        className="monea-sheen pointer-events-none absolute top-1/2 h-[220%] w-[60%] -translate-x-1/2 -translate-y-1/2"
                        style={{ background: 'radial-gradient(closest-side, rgba(255,255,255,0.45), transparent)' }}
                    />
                    <span className="relative z-10">{spec.primaryLabel}</span>
                </button>

                {page === 0 ? (
                    <button
                        type="button"
                        onClick={advance}
                        className="mt-3 text-center text-[10.5px] font-medium text-white cursor-pointer"
                    >
                        Skip
                    </button>
                ) : (
                    <p className="mt-3 text-center text-[10.5px] font-medium text-white">
                        Already have an account?{' '}
                        <span className="cursor-pointer" style={{ color: spec.theme.accent }}>
                            Log in
                        </span>
                    </p>
                )}
            </div>

            {showHomeIndicator ? (
                <div className="absolute bottom-1.5 left-1/2 h-1 w-[38%] -translate-x-1/2 rounded-full bg-white/90" />
            ) : null}
        </div>
    );
};

export default MoneaOnboardingPreview;