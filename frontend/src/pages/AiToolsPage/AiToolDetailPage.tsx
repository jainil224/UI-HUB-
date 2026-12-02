import React, { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Check,
    Copy,
    ListChecks,
    Loader2,
    ShieldAlert,
    Sparkles,
    Terminal,
} from 'lucide-react';
import { useSeo } from '../../components/Seo';
import AiToolHeroVisual from '../../components/ai-tools/AiToolHeroVisual';
import {
    AI_TOOL_CLI_NOTES,
    AI_TOOL_GUIDES,
    aiToolGuideBySlug,
    aiToolPath,
    type AiToolCodeSample,
    type AiToolGuide,
} from '../../data/aiToolGuides';
import { aiToolSeoConfig, aiToolsIndexSeoConfig } from '../../seo/runtime';

interface CodePanelProps {
    id: string;
    sample: AiToolCodeSample;
    copiedId: string | null;
    copyErrorId: string | null;
    onCopy: (id: string, code: string) => Promise<void>;
}

const CodePanel = ({ id, sample, copiedId, copyErrorId, onCopy }: CodePanelProps) => {
    const isCopied = copiedId === id;
    const hasError = copyErrorId?.startsWith(id + ':') === true;

    return (
        <div className="overflow-hidden rounded-xl border-2 border-neutral-800 bg-[#0B0B0D]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-neutral-800 bg-[#141414] px-4 py-3">
                <div className="flex items-center gap-2">
                    <Terminal size={14} className="text-[#3D5CFF]" aria-hidden="true" />
                    <h4 className="font-mono text-[10px] font-black uppercase tracking-widest text-neutral-300">
                        {sample.title}
                    </h4>
                    <span className="rounded border border-neutral-700 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-neutral-500">
                        {sample.language}
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => void onCopy(id, sample.code)}
                    className="inline-flex items-center gap-1.5 rounded border border-neutral-700 px-2.5 py-1.5 font-mono text-[9px] font-black uppercase tracking-widest text-neutral-300 transition-colors hover:border-[#3D5CFF] hover:text-white"
                    aria-label={'Copy ' + sample.title}
                >
                    {isCopied ? <Check size={12} /> : <Copy size={12} />}
                    {isCopied ? 'Copied' : hasError ? 'Copy blocked' : 'Copy'}
                </button>
            </div>
            {sample.note ? (
                <p className="border-b border-neutral-800 px-4 py-2 text-xs leading-relaxed text-neutral-500">
                    {sample.note}
                </p>
            ) : null}
            <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-neutral-300">
                <code>{sample.code}</code>
            </pre>
        </div>
    );
};

const BLEND_MASK = 'radial-gradient(ellipse 82% 82% at 50% 50%, black 58%, transparent 100%)';

const PIPELINE_STEPS = [
    { label: 'Structure', detail: 'Layout & props' },
    { label: 'Motion Rules', detail: 'Timings & easing' },
    { label: 'Reference TSX', detail: 'Exact source' },
] as const;

const SegmentedConnector = ({
    active,
    color,
    reduceMotion,
}: {
    active: boolean;
    color: string;
    reduceMotion: boolean;
}) => (
    <div
        className="relative flex w-28 items-center gap-[3px] lg:w-full"
        aria-hidden="true"
    >
        {Array.from({ length: 12 }).map((_, idx) => (
            <motion.span
                key={idx}
                className="h-2 flex-1 rounded-[2px]"
                animate={
                    active
                        ? {
                            backgroundColor: color,
                            boxShadow: `0 0 8px ${color}`,
                            opacity: 1,
                        }
                        : {
                            backgroundColor: '#1E2028',
                            boxShadow: 'none',
                            opacity: 0.65,
                        }
                }
                transition={{
                    duration: reduceMotion ? 0 : active ? 0.22 : 0.12,
                    delay: reduceMotion ? 0 : active ? idx * 0.11 : 0,
                }}
            />
        ))}
    </div>
);

const ProgressStackCard = ({
    phase,
    reduceMotion,
    targetLabel,
    targetAccent,
}: {
    phase: number;
    reduceMotion: boolean;
    targetLabel: string;
    targetAccent: string;
}) => {
    const isIdle = phase === 0;
    const isComplete = phase === 4;

    return (
        <div
            className="w-full max-w-[276px] shrink-0 overflow-hidden rounded-xl border-2 border-black bg-[#111114] shadow-[6px_6px_0px_0px_#000000] transition-all duration-300"
            style={{
                outline: isComplete ? `2px solid ${targetAccent}66` : '1px solid rgba(255,255,255,0.1)',
            }}
        >
            {/* Header bar matching UI HUB card style */}
            <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#17181E] px-4 py-2.5">
                <div className="flex items-center gap-2">
                    <span
                        className={
                            'h-2 w-2 rounded-full ' +
                            (isIdle
                                ? 'bg-neutral-600'
                                : isComplete
                                    ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                                    : 'bg-[#3D5CFF] shadow-[0_0_8px_#3D5CFF]')
                        }
                    />
                    <span className="font-mono text-[10px] font-black uppercase tracking-widest text-neutral-200">
                        {isIdle ? 'Waiting Prompt' : isComplete ? `Sent to ${targetLabel}` : 'Structuring'}
                    </span>
                </div>
                <span className="rounded border border-white/10 bg-black/50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-neutral-400">
                    {isIdle ? '0/3' : isComplete ? '3/3' : `${phase}/3`}
                </span>
            </div>

            {/* 3 sequential steps — only animate during phases 1, 2, 3 */}
            <ul className="divide-y divide-white/10 p-1">
                {PIPELINE_STEPS.map((step, idx) => {
                    const stepNum = idx + 1;
                    const isDone = phase > stepNum || isComplete;
                    const isActive = phase === stepNum;

                    return (
                        <li
                            key={step.label}
                            className={
                                'rounded-lg px-3 py-2.5 transition-colors duration-200 ' +
                                (isActive ? 'bg-white/[0.05]' : '')
                            }
                        >
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <div className="flex h-5 w-5 shrink-0 items-center justify-center">
                                        {isDone ? (
                                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-black">
                                                <Check size={11} strokeWidth={3} aria-hidden="true" />
                                            </span>
                                        ) : isActive ? (
                                            <Loader2
                                                size={15}
                                                className={!reduceMotion ? 'animate-spin text-[#7A9DFF]' : 'text-[#7A9DFF]'}
                                                aria-hidden="true"
                                            />
                                        ) : (
                                            <span className="h-4 w-4 rounded-full border border-neutral-700 bg-black/40" />
                                        )}
                                    </div>
                                    <div>
                                        <p
                                            className={
                                                'text-xs font-bold leading-tight ' +
                                                (isDone || isActive ? 'text-white' : 'text-neutral-500')
                                            }
                                        >
                                            {step.label}
                                        </p>
                                        <p className="font-mono text-[9px] text-neutral-500">
                                            {step.detail}
                                        </p>
                                    </div>
                                </div>
                                <span
                                    className={
                                        'font-mono text-[9px] font-black uppercase tracking-wider ' +
                                        (isDone
                                            ? 'text-emerald-400'
                                            : isActive
                                                ? 'text-[#7A9DFF]'
                                                : 'text-neutral-600')
                                    }
                                >
                                    {isDone ? 'Done' : isActive ? 'Running' : 'Queued'}
                                </span>
                            </div>

                            {/* Step progress bar — GPU-composited scaleX from left */}
                            <div className="mt-2.5 ml-7 h-1.5 w-[calc(100%-1.75rem)] overflow-hidden rounded-full bg-neutral-800/90 ring-1 ring-white/5">
                                <motion.div
                                    className="h-full w-full origin-left rounded-full"
                                    initial={false}
                                    animate={{
                                        scaleX: isDone || isActive ? 1 : 0,
                                        backgroundColor: isDone ? '#10B981' : '#3D5CFF',
                                        boxShadow: isDone
                                            ? '0 0 10px rgba(16,185,129,0.5)'
                                            : isActive
                                                ? '0 0 12px rgba(61,92,255,0.75)'
                                                : 'none',
                                    }}
                                    transition={{
                                        scaleX: {
                                            duration: reduceMotion ? 0 : isActive ? 2.6 : phase === 0 ? 0 : 0.15,
                                            ease: 'linear',
                                        },
                                        backgroundColor: { duration: phase === 0 ? 0 : 0.25 },
                                    }}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
};

const PromptTransferSection = ({ guide }: { guide: AiToolGuide }) => {
    const [reduceMotion, setReduceMotion] = useState(false);
    // phase: 0 = input flow, 1 = step 1, 2 = step 2, 3 = step 3, 4 = output flow to AI
    const [phase, setPhase] = useState(0);
    const [advanceTargetIdx, setAdvanceTargetIdx] = useState(0);

    const isAdvance = guide.key === 'advance';
    const advanceTargets = AI_TOOL_GUIDES.filter(
        (item) => item.key !== 'advance' && Boolean(item.media.videoSrc),
    );

    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const sync = () => setReduceMotion(query.matches);
        sync();
        query.addEventListener('change', sync);
        return () => query.removeEventListener('change', sync);
    }, []);

    useEffect(() => {
        if (reduceMotion) {
            setPhase(4);
            return;
        }
        // Strict sequential durations so each animation finishes 100% before the next starts:
        // 0: left dots (1800ms) -> 1: Structure (2800ms) -> 2: Motion Rules (2800ms) -> 3: Reference TSX (2800ms) -> 4: right dots (2100ms)
        const durations = [1800, 2800, 2800, 2800, 2100];
        const timer = setTimeout(() => {
            if (phase === 4) {
                if (isAdvance && advanceTargets.length > 1) {
                    setAdvanceTargetIdx((idx) => (idx + 1) % advanceTargets.length);
                }
                setPhase(0);
            } else {
                setPhase((prev) => prev + 1);
            }
        }, durations[phase]);
        return () => clearTimeout(timer);
    }, [phase, reduceMotion, isAdvance, advanceTargets.length]);

    const activeTarget = isAdvance
        ? advanceTargets[advanceTargetIdx % advanceTargets.length]
        : guide;
    const targetVideoSrc = activeTarget?.media.videoSrc;
    const targetPosterSrc = activeTarget?.media.poster;
    const targetLabel = activeTarget?.name ?? guide.name;
    const targetAccent = activeTarget?.accent ?? guide.accent;
    const headingTarget = isAdvance ? 'Any AI Coding Platform' : guide.name;

    if (!targetVideoSrc) return null;

    const inputActive = phase === 0;
    const outputActive = phase === 4;

    return (
        <section className="border-t-4 border-black bg-[#0B0B0D] px-6 py-14">
            <div className="mx-auto max-w-6xl">
                <div className="text-center">
                    <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                        Live handoff
                    </p>
                    <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                        UI HUB sends the exact blueprint to {headingTarget}
                    </h2>
                    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">
                        Your prompt is structured, paired with motion rules and reference code, and handed straight to {headingTarget}.
                    </p>
                </div>

                {/* Seamless atmospheric stage — characters + full-span dot bridges + Processing card */}
                <div
                    className="relative mt-10 flex flex-col items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 px-6 py-10 sm:px-10 lg:flex-row lg:gap-2"
                    style={{
                        background: `radial-gradient(ellipse 40% 85% at 14% 50%, rgba(61,92,255,0.38) 0%, rgba(26,56,168,0.14) 48%, transparent 78%), radial-gradient(ellipse 44% 90% at 86% 50%, ${targetAccent}48 0%, ${targetAccent}1C 48%, transparent 78%), linear-gradient(90deg, #0D1633 0%, #0D0E12 50%, #111114 100%)`,
                    }}
                >
                    {/* LEFT: UI HUB character — boxless & solid */}
                    <div className="relative flex shrink-0 flex-col items-center gap-3">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-[10%] bottom-6 h-12 rounded-full bg-[#3D5CFF] opacity-40 blur-2xl"
                        />
                        <div className="relative h-36 w-36 sm:h-40 sm:w-40">
                            {!reduceMotion ? (
                                <video
                                    src="/assets/ai-tool-guides/advance/uihub-typing-video.webm"
                                    poster="/assets/ai-tool-guides/advance/advance-hero-poster.webp"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    aria-label="UI HUB prompt source animation"
                                    className="h-full w-full object-contain"
                                    style={{
                                        maskImage: BLEND_MASK,
                                        WebkitMaskImage: BLEND_MASK,
                                    }}
                                />
                            ) : (
                                <img
                                    src="/assets/ai-tool-guides/advance/advance-hero-poster.webp"
                                    alt="UI HUB prompt source"
                                    className="h-full w-full object-contain"
                                    style={{
                                        maskImage: BLEND_MASK,
                                        WebkitMaskImage: BLEND_MASK,
                                    }}
                                />
                            )}
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3D5CFF]/40 bg-[#3D5CFF]/20 px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-[#9BB4FF]">
                            UI HUB Prompt
                        </span>
                    </div>

                    {/* CONNECTOR 1: UI HUB -> ProgressStack */}
                    <div className="my-2 rotate-90 lg:my-0 lg:flex-1 lg:rotate-0">
                        <SegmentedConnector
                            active={inputActive}
                            color="#3D5CFF"
                            reduceMotion={reduceMotion}
                        />
                    </div>

                    {/* CENTER: UI HUB Blueprint Card */}
                    <ProgressStackCard
                        phase={phase}
                        reduceMotion={reduceMotion}
                        targetLabel={targetLabel}
                        targetAccent={targetAccent}
                    />

                    {/* CONNECTOR 2: ProgressStack -> Target AI */}
                    <div className="my-2 rotate-90 lg:my-0 lg:flex-1 lg:rotate-0">
                        <SegmentedConnector
                            active={outputActive}
                            color={targetAccent}
                            reduceMotion={reduceMotion}
                        />
                    </div>

                    {/* RIGHT: Target AI Tool character — boxless, solid, synced label + video */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTarget?.key ?? guide.key}
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.94 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className="relative flex shrink-0 flex-col items-center gap-3"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-x-[10%] bottom-6 h-14 rounded-full blur-2xl transition-opacity duration-300"
                                style={{
                                    backgroundColor: targetAccent,
                                    opacity: outputActive ? 0.55 : 0.3,
                                }}
                            />
                            <div className="relative h-44 w-44 sm:h-48 sm:w-48">
                                {!reduceMotion ? (
                                    <video
                                        src={targetVideoSrc}
                                        poster={targetPosterSrc}
                                        autoPlay
                                        muted
                                        loop
                                        playsInline
                                        preload="metadata"
                                        aria-label={`${targetLabel} receiving UI HUB prompt`}
                                        className="h-full w-full object-contain"
                                        style={{
                                            maskImage: BLEND_MASK,
                                            WebkitMaskImage: BLEND_MASK,
                                        }}
                                    />
                                ) : (
                                    <img
                                        src={targetPosterSrc ?? targetVideoSrc}
                                        alt={targetLabel}
                                        className="h-full w-full object-contain"
                                        style={{
                                            maskImage: BLEND_MASK,
                                            WebkitMaskImage: BLEND_MASK,
                                        }}
                                    />
                                )}
                            </div>
                            <span
                                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-black uppercase tracking-widest"
                                style={{
                                    borderColor: `${targetAccent}66`,
                                    color: targetAccent,
                                    backgroundColor: `${targetAccent}1A`,
                                }}
                            >
                                {targetLabel}
                            </span>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};

/*
 * From Uiverse.io by Spacious74 - https://uiverse.io/Spacious74/helpless-tiger-55
 * MIT License, Copyright (c) Spacious74 (VishalS)
 */
const BrowseComponentsRealismButton = () => (
    <Link
        to="/library"
        className="group relative inline-block cursor-pointer rounded-[16px] p-[2px] transition-transform duration-200 hover:-translate-y-0.5"
        style={{
            background: 'radial-gradient(circle 80px at 80% -10%, #ffffff, #181b1b)',
        }}
    >
        {/* Top-right soft ambient glow (.button::after) */}
        <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 -z-10 h-[60%] w-[65%] rounded-[120px]"
            style={{ boxShadow: '0 0 20px #ffffff38' }}
        />

        {/* Bottom-left cyan/blue radial blob (.blob1) */}
        <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-full w-[70px] rounded-[16px]"
            style={{
                background: 'radial-gradient(circle 60px at 0% 100%, #3fe9ff, #0000ff80, transparent)',
                boxShadow: '-10px 10px 30px #0051ff2d',
            }}
        />

        {/* Inner dark metallic surface (.inner + .inner::before) */}
        <span
            className="relative z-[3] inline-flex items-center gap-2 overflow-hidden rounded-[14px] px-6 py-3.5 font-mono text-[11px] font-black uppercase tracking-wider text-white"
            style={{
                background: 'radial-gradient(circle 80px at 80% -50%, #777777, #0f1111)',
            }}
        >
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[14px]"
                style={{
                    background: 'radial-gradient(circle 60px at 0% 100%, #00e1ff1a, #0000ff11, transparent)',
                }}
            />
            <span className="relative z-10">Browse components</span>
            <ArrowUpRight size={15} strokeWidth={2.5} className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
    </Link>
);

const AiToolDetailPage = () => {
    const { slug } = useParams<{ slug: string }>();
    const guide = aiToolGuideBySlug(slug);
    const seoConfig = guide ? aiToolSeoConfig(guide.slug) : aiToolsIndexSeoConfig();
    useSeo(seoConfig);

    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [copyErrorId, setCopyErrorId] = useState<string | null>(null);

    const copySample = async (id: string, code: string): Promise<void> => {
        try {
            if (!navigator.clipboard) {
                throw new Error('Clipboard API is unavailable in this browser');
            }
            await navigator.clipboard.writeText(code);
            setCopiedId(id);
            setCopyErrorId(null);
        } catch (error: unknown) {
            const reason = error instanceof Error ? error.message : String(error);
            setCopyErrorId(id + ':' + reason);
            setCopiedId(null);
        }
    };

    if (!guide) {
        return <Navigate to="/ai-tools" replace />;
    }

    const cliNote = AI_TOOL_CLI_NOTES[guide.key];
    const heroBackground = guide.media.heroBackground;
    const relatedGuides = AI_TOOL_GUIDES.filter((item) => item.key !== guide.key).slice(0, 3);

    return (
        <div className="min-h-screen flex flex-col bg-[#0A0A0A] text-white pt-16">
            <section
                className="relative overflow-hidden border-b-4 border-black px-6 pb-14 pt-10 sm:pt-16"
                style={heroBackground ? { background: heroBackground } : undefined}
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        backgroundImage:
                            'linear-gradient(rgba(255,255,255,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.035) 1px,transparent 1px)',
                        backgroundSize: '34px 34px',
                        maskImage: 'linear-gradient(to bottom,black 45%,transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to bottom,black 45%,transparent 100%)',
                    }}
                />

                <div className="relative mx-auto max-w-6xl">
                    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                        <Link to="/" className="hover:text-white">Home</Link>
                        <span aria-hidden="true">/</span>
                        <Link to="/ai-tools" className="hover:text-white">AI Tool Guides</Link>
                        <span aria-hidden="true">/</span>
                        <span className="text-neutral-300">{guide.name}</span>
                    </nav>

                    <div className="mt-8 grid items-center gap-10 lg:grid-cols-2">
                        <div>
                            <div className="inline-flex flex-wrap items-center gap-2">
                                <span
                                    className="rounded border px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-widest"
                                    style={{ borderColor: guide.accent, color: guide.accent }}
                                >
                                    {guide.promptName}
                                </span>
                                <span
                                    className={
                                        'rounded border px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-widest ' +
                                        (guide.tier === 'Free'
                                            ? 'border-emerald-500/40 text-emerald-400'
                                            : 'border-[#FFC700]/40 text-[#FFC700]')
                                    }
                                >
                                    {guide.tier} tool
                                </span>
                            </div>

                            <h1 className="mt-6 max-w-2xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-6xl">
                                {guide.name} Prompt Guide
                            </h1>

                            <p className="mt-3 text-sm font-bold uppercase tracking-widest" style={{ color: guide.accent }}>
                                {guide.tagline}
                            </p>

                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 sm:text-base">
                                {guide.promptSummary}
                            </p>

                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <a
                                    href="#prompt-architecture"
                                    className="inline-flex items-center gap-2 rounded-xl border-2 border-black px-6 py-3.5 font-mono text-[11px] font-black uppercase tracking-wider transition-all hover:-translate-y-0.5"
                                    style={{
                                        backgroundColor: guide.accent,
                                        color: guide.key === 'advance' ? '#FFFFFF' : '#0A0A0A',
                                        boxShadow: `4px 4px 0px 0px #000000, 0 0 24px ${guide.accent}40`,
                                    }}
                                >
                                    How it works
                                    <ArrowRight size={15} strokeWidth={2.5} />
                                </a>
                                <BrowseComponentsRealismButton />
                            </div>

                            <ul className="mt-7 flex flex-col gap-2.5 max-w-xl">
                                {guide.bestFor.slice(0, 3).map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-center gap-2.5 text-xs font-medium text-neutral-300"
                                    >
                                        <span
                                            className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                                            style={{
                                                backgroundColor: `${guide.accent}24`,
                                                color: guide.accent,
                                            }}
                                        >
                                            <Check size={10} strokeWidth={3} aria-hidden="true" />
                                        </span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex justify-center lg:justify-end">
                            <AiToolHeroVisual guide={guide} />
                        </div>
                    </div>
                </div>
            </section>

            {(() => {
                const steps = guide.workflow.slice(0, 3);
                const doItems = guide.add.slice(0, 3);
                const dontItems = guide.avoid.slice(0, 3);

                return (
                    <>
                        {/* 1. Easy 3-Step Quick Start */}
                        <section id="prompt-architecture" className="px-6 py-14">
                            <div className="mx-auto max-w-6xl">
                                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                                    <div>
                                        <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                            Easy {steps.length}-step guide
                                        </p>
                                        <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                            How to use {guide.name} in {steps.length} simple steps
                                        </h2>
                                    </div>
                                    <Link
                                        to="/ai-tools"
                                        className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400 hover:text-white"
                                    >
                                        <ArrowLeft size={13} />
                                        All guides
                                    </Link>
                                </div>

                                <ol className="grid gap-5 md:grid-cols-3">
                                    {steps.map((step, index) => (
                                        <li
                                            key={step.title}
                                            className="rounded-xl border-2 border-neutral-800 bg-[#111111] p-6"
                                        >
                                            <span
                                                className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-black font-mono text-xs font-black text-black"
                                                style={{ backgroundColor: guide.accent }}
                                            >
                                                {index + 1}
                                            </span>
                                            <h3 className="mt-4 text-base font-black uppercase tracking-wide text-white">
                                                {step.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                                                {step.detail}
                                            </p>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        </section>

                        {/* 2. Clear Do & Don't Rules */}
                        <section className="border-y-4 border-black bg-[#0B0B0D] px-6 py-14">
                            <div className="mx-auto max-w-6xl">
                                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                    Why it works
                                </p>
                                <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                    What to include &amp; what to avoid
                                </h2>

                                <div className="mt-8 grid gap-5 lg:grid-cols-2">
                                    <div className="rounded-xl border-2 border-emerald-500/40 bg-[#0D1512] p-6">
                                        <ListChecks size={20} className="text-emerald-400" aria-hidden="true" />
                                        <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-white">
                                            What to include
                                        </h3>
                                        <ul className="mt-4 space-y-3">
                                            {doItems.map((item) => (
                                                <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                                                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="rounded-xl border-2 border-[#FF3B30]/40 bg-[#160D0D] p-6">
                                        <ShieldAlert size={20} className="text-[#FF6B61]" aria-hidden="true" />
                                        <h3 className="mt-3 text-xl font-black uppercase tracking-tight text-white">
                                            What to avoid
                                        </h3>
                                        <ul className="mt-4 space-y-3">
                                            {dontItems.map((item) => (
                                                <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B61]" aria-hidden="true" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. Without UI HUB vs With UI HUB Comparison */}
                        <section className="px-6 py-14">
                            <div className="mx-auto max-w-6xl">
                                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                    Before vs after
                                </p>
                                <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                    Without UI HUB vs With UI HUB {guide.name} Prompt
                                </h2>
                                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-neutral-400">
                                    See what happens when you ask {guide.name} with a normal prompt versus pasting a structured UI HUB prompt.
                                </p>

                                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                                    {/* LEFT: Without UI HUB */}
                                    <div className="flex flex-col justify-between rounded-xl border-2 border-[#FF3B30]/40 bg-[#160D0D] p-6">
                                        <div>
                                            <span className="inline-block rounded border border-[#FF3B30]/40 bg-[#FF3B30]/10 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-[#FF6B61]">
                                                Without UI HUB
                                            </span>
                                            <h3 className="mt-4 text-lg font-black uppercase tracking-tight text-white">
                                                1. Prompt you give directly
                                            </h3>
                                            <div className="mt-3 rounded-lg border border-neutral-800 bg-[#0B0B0D] p-4 font-mono text-xs leading-relaxed text-neutral-300">
                                                &ldquo;Make me a cool animated glowing orbit button in React with Tailwind.&rdquo;
                                            </div>

                                            <h4 className="mt-6 text-sm font-black uppercase tracking-wider text-white">
                                                2. Result {guide.name} gives back
                                            </h4>
                                            <ul className="mt-3 space-y-2.5">
                                                {[
                                                    'Guesses layout, colors, and animation speed on its own.',
                                                    'Uses basic CSS transitions instead of real spring physics or easing.',
                                                    'Takes 4–5 follow-up prompts to fix bugs, types, and responsiveness.',
                                                ].map((item) => (
                                                    <li key={item} className="flex gap-3 text-xs leading-relaxed text-neutral-300">
                                                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B61]" aria-hidden="true" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    {/* RIGHT: With UI HUB Prompt */}
                                    <div className="flex flex-col justify-between rounded-xl border-2 border-emerald-500/40 bg-[#0D1512] p-6">
                                        <div>
                                            <span className="inline-block rounded border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-widest text-emerald-400">
                                                With UI HUB Prompt
                                            </span>
                                            <h3 className="mt-4 text-lg font-black uppercase tracking-tight text-white">
                                                1. Prompt you paste from UI HUB
                                            </h3>
                                            <div className="mt-3">
                                                {guide.examples[0] ? (
                                                    <CodePanel
                                                        id={'example-' + guide.slug + '-0'}
                                                        sample={guide.examples[0]}
                                                        copiedId={copiedId}
                                                        copyErrorId={copyErrorId}
                                                        onCopy={copySample}
                                                    />
                                                ) : null}
                                            </div>

                                            <h4 className="mt-6 text-sm font-black uppercase tracking-wider text-white">
                                                2. Result {guide.name} gives back
                                            </h4>
                                            <ul className="mt-3 space-y-2.5">
                                                {[
                                                    'Builds the exact component with matching animations & easing on the first try.',
                                                    'Includes the right npm packages, clean TypeScript props, and zero placeholders.',
                                                    'Adapts smoothly to your project imports and Tailwind setup.',
                                                ].map((item) => (
                                                    <li key={item} className="flex gap-3 text-xs leading-relaxed text-neutral-300">
                                                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                                                        {item}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6">
                                    <CodePanel
                                        id={'cli-' + guide.slug}
                                        sample={cliNote.sample}
                                        copiedId={copiedId}
                                        copyErrorId={copyErrorId}
                                        onCopy={copySample}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* 4. Visual Prompt Transfer (UI HUB -> AI Tool) */}
                        <PromptTransferSection guide={guide} />

                        {/* 5. Quick FAQ */}
                        <section className="border-y-4 border-black bg-[#0B0B0D] px-6 py-14">
                            <div className="mx-auto max-w-6xl">
                                <p className="font-mono text-[10px] font-black uppercase tracking-widest text-[#3D5CFF]">
                                    FAQ
                                </p>
                                <h2 className="mt-2 text-2xl font-black uppercase tracking-tight sm:text-3xl">
                                    Quick answers
                                </h2>

                                <div className="mt-8 grid gap-3 md:grid-cols-3">
                                    {guide.faq.map((item) => (
                                        <details
                                            key={item.question}
                                            className="group rounded-xl border-2 border-neutral-800 bg-[#111111] px-5 py-4"
                                        >
                                            <summary className="flex cursor-pointer items-center justify-between gap-3 text-sm font-black text-white">
                                                {item.question}
                                                <Sparkles size={14} className="shrink-0 text-neutral-500" aria-hidden="true" />
                                            </summary>
                                            <p className="mt-3 text-xs leading-relaxed text-neutral-400">{item.answer}</p>
                                        </details>
                                    ))}
                                </div>
                            </div>
                        </section>
                    </>
                );
            })()}

            <section className="px-6 py-14">
                <div className="mx-auto max-w-6xl">
                    <h2 className="text-2xl font-black uppercase tracking-tight sm:text-3xl">
                        Compare the other formats
                    </h2>
                    <div className="mt-8 grid gap-4 md:grid-cols-3">
                        {relatedGuides.map((item) => (
                            <Link
                                key={item.key}
                                to={aiToolPath(item.slug)}
                                className="group rounded-xl border-2 border-neutral-800 bg-[#111111] p-5 transition-all hover:-translate-y-1 hover:border-neutral-500 hover:shadow-[6px_6px_0px_0px_#000000]"
                            >
                                <span className="flex items-center justify-between gap-3">
                                    <span className={'flex h-10 w-10 items-center justify-center rounded border-2 border-white/15 ' + item.logoBg + ' p-1.5'}>
                                        <img
                                            src={item.logo}
                                            alt={item.name + ' logo'}
                                            className={'h-full w-full object-contain ' + (item.logoInvert ? 'brightness-0 invert' : '')}
                                        />
                                    </span>
                                    <ArrowUpRight size={16} className="text-neutral-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                                </span>
                                <h3 className="mt-4 text-sm font-black uppercase tracking-wider text-white">
                                    {item.name}
                                </h3>
                                <p className="mt-2 text-xs leading-relaxed text-neutral-500">{item.promptName}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AiToolDetailPage;
