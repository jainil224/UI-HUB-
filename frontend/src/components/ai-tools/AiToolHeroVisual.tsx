import React, { useEffect, useRef, useState } from 'react';
import type { AiToolGuide } from '../../data/aiToolGuides';

/**
 * Hero visual for an AI tool guide.
 *
 * When a guide supplies a hero video, the video is rendered edge to edge with
 * no card chrome. Its edges are softly masked and the page gradient is
 * sampled from the video palette, so the character sits on one continuous
 * background. The video is muted, looping and replaced by its poster when the
 * user prefers reduced motion.
 *
 * Guides without a video keep the designed prompt-panel fallback.
 */
const AiToolHeroVisual = ({ guide }: { guide: AiToolGuide }) => {
    const [reduceMotion, setReduceMotion] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    });
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setReduceMotion(query.matches);
        sync();
        query.addEventListener('change', sync);
        return () => query.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        if (reduceMotion) return;
        const video = videoRef.current;
        if (!video) return;

        if (typeof IntersectionObserver === 'undefined') {
            void video.play().catch(() => undefined);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    void video.play().catch(() => undefined);
                } else {
                    video.pause();
                }
            },
            { threshold: 0.15 },
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, [reduceMotion]);

    const { media } = guide;
    const previewBlocks = guide.blocks.slice(0, 3);

    if (media.videoSrc) {
        const blendMask =
            'radial-gradient(ellipse 82% 78% at 58% 48%, black 58%, transparent 100%)';

        return (
            <div className="relative w-full max-w-[480px]">
                <div
                    aria-hidden="true"
                    className="absolute inset-x-[12%] -bottom-6 h-10 rounded-full blur-2xl"
                    style={{ backgroundColor: guide.accent, opacity: 0.3 }}
                />
                {!reduceMotion ? (
                    <video
                        ref={videoRef}
                        data-hero-video="true"
                        className="relative block h-auto w-full object-contain"
                        style={{
                            aspectRatio: media.aspectRatio ?? '686 / 780',
                            maskImage: blendMask,
                            WebkitMaskImage: blendMask,
                        }}
                        src={media.videoSrc}
                        poster={media.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-label={media.alt}
                    />
                ) : (
                    <img
                        data-hero-poster="true"
                        className="relative block h-auto w-full object-contain"
                        style={{
                            aspectRatio: media.aspectRatio ?? '686 / 780',
                            maskImage: blendMask,
                            WebkitMaskImage: blendMask,
                        }}
                        src={media.poster ?? media.videoSrc}
                        alt={media.alt}
                    />
                )}
            </div>
        );
    }

    return (
        <div className="relative w-full max-w-[440px]">
            <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-black bg-[#141414]"
            />
            <figure className="relative overflow-hidden rounded-2xl border-2 border-neutral-700 bg-[#0B0B0D] shadow-[10px_10px_0px_0px_#000000]">
                <div className="flex items-center justify-between gap-3 border-b-2 border-neutral-800 bg-[#0A0A0A] px-3 py-2">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2 w-2 rounded-full bg-[#FF3B30]" />
                        <span className="h-2 w-2 rounded-full bg-[#FFC700]" />
                        <span className="h-2 w-2 rounded-full bg-[#3D5CFF]" />
                    </div>
                    <span className="truncate font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-500">
                        /ai-tools/{guide.slug}
                    </span>
                </div>

                <div className="relative aspect-[4/3] w-full">
                    <div
                        aria-hidden="true"
                        className="absolute inset-0"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.045) 1px,transparent 1px)',
                            backgroundSize: '26px 26px',
                            maskImage: 'linear-gradient(to bottom,black 55%,transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom,black 55%,transparent 100%)',
                        }}
                    />
                    <div
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-3xl"
                        style={{ backgroundColor: guide.accent }}
                    />

                    <div className="relative flex h-full flex-col items-center justify-center gap-4 px-5 py-6">
                        <div
                            className={`${reduceMotion ? '' : 'animate-hero-float'} flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-white/20 ${guide.logoBg} p-3 shadow-[6px_6px_0px_0px_#000000]`}
                        >
                            <img
                                src={guide.logo}
                                alt={`${guide.name} logo`}
                                className={`h-full w-full object-contain ${guide.logoInvert ? 'brightness-0 invert' : ''}`}
                                draggable={false}
                            />
                        </div>

                        <ul className="w-full space-y-1.5">
                            {previewBlocks.map((block, index) => (
                                <li
                                    key={block.label}
                                    className="flex items-center gap-2 rounded border border-neutral-800 bg-[#141414]/90 px-2.5 py-1.5"
                                >
                                    <span
                                        className="font-mono text-[9px] font-black"
                                        style={{ color: guide.accent }}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="truncate font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                                        {block.label}
                                    </span>
                                </li>
                            ))}
                            <li className="flex items-center gap-2 rounded border border-neutral-800 bg-[#141414]/60 px-2.5 py-1.5">
                                <span className="font-mono text-[9px] font-black text-neutral-500">
                                    +{guide.blocks.length - previewBlocks.length}
                                </span>
                                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                                    more blocks
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <figcaption className="border-t-2 border-neutral-800 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-widest text-neutral-500">
                    {media.caption}
                </figcaption>
            </figure>
        </div>
    );
};

export default AiToolHeroVisual;
