import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, Flame } from 'lucide-react';
import { useSkeleton } from '../../../context/SkeletonContext';
import { HeroSkeleton } from '../../../components/ui/Skeleton';
import SearchBox from '../../../components/ui/SearchBox';

// ─── 5 AI platforms ───────────────────────────────────────────────────────────

const AI_PLATFORMS = [
    {
        name: 'Antigravity',
        // Single color matching the Antigravity brand yellow
        color: '#FFE432',
        isGradient: false,
        bg: 'bg-black',
        logo: (
            <img src="/logos/antigravity-color.svg" alt="Antigravity"
                className="w-full h-full object-contain" draggable={false} />
        ),
    },
    {
        name: 'Claude',
        color: '#D97757',
        isGradient: false,
        bg: 'bg-[#F5E6DC]',
        logo: (
            <img src="/logos/claude-color.svg" alt="Claude"
                className="w-full h-full object-contain" draggable={false} />
        ),
    },
    {
        name: 'Cursor',
        color: '#B0B8C8',
        isGradient: false,
        bg: 'bg-[#1A1A1A]',
        logo: (
            <img src="/logos/cursor.svg" alt="Cursor"
                className="w-full h-full object-contain"
                style={{ filter: 'invert(1)' }} draggable={false} />
        ),
    },
    {
        name: 'Lovable',
        color: '#FF529A',
        isGradient: false,
        bg: 'bg-[#1A1020]',
        logo: (
            <img src="/logos/lovable-color.svg" alt="Lovable"
                className="w-full h-full object-contain" draggable={false} />
        ),
    },
    {
        name: 'CodeX',
        color: '#7A9DFF',
        isGradient: false,
        bg: 'bg-white',
        logo: (
            <img src="/logos/codex-color.svg" alt="CodeX"
                className="w-full h-full object-contain" draggable={false} />
        ),
    },
] as const;

// ─── AI Name chip (natural-reflow version) ────────────────────────────────────
//
// Key design decisions:
//   • NO fixed minWidth on the outer container — the chip is exactly as
//     wide as its content, so the surrounding "Build stunning …" text can
//     naturally reflow when a longer/shorter name appears.
//   • motion.div with layout="size" animates the width change smoothly.
//   • AnimatePresence mode="wait" ensures old name fully fades before new
//     one enters — no ghost/blink at the bottom-right corner.
//   • The inner animated span uses position:relative (not absolute), so
//     it contributes to the layout width; overflow:hidden on the outer
//     clips the y-sliding exit without fixing the width.
//
const ENTER  = { opacity: 0, y: 12, scale: 0.95 };
const SHOW   = { opacity: 1, y: 0,  scale: 1    };
const EXIT   = { opacity: 0, y: -12, scale: 0.95 };

const AIChip: React.FC<{ prefersReduced: boolean }> = ({ prefersReduced }) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (prefersReduced) return;
        const id = setInterval(() => setIndex(i => (i + 1) % AI_PLATFORMS.length), 2800);
        return () => clearInterval(id);
    }, [prefersReduced]);

    const p = AI_PLATFORMS[index];
    const nameStyle: React.CSSProperties = { color: p.color };

    return (
        /*
         * This outer span has NO fixed width — it shrinks/grows with content.
         * overflow:hidden clips the exiting element's y-slide out of view.
         * display:inline-flex keeps it inline with Prompts+ and the logo.
         */
        <motion.span
            layout="size"
            transition={{ layout: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
            className="relative inline-flex items-center overflow-hidden"
            style={{ height: '1.3em', verticalAlign: 'middle' }}
            aria-live="polite"
            aria-atomic="true"
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={p.name}
                    initial={prefersReduced ? false : ENTER}
                    animate={SHOW}
                    exit={prefersReduced ? undefined : EXIT}
                    transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
                    className="inline-flex items-center whitespace-nowrap"
                    style={{ gap: '0.22em' }}
                >
                    {/* AI brand logo badge */}
                    <span
                        className={`inline-flex items-center justify-center rounded-[22%] border-2 border-black/50 shrink-0 overflow-hidden ${p.bg}`}
                        style={{ width: '0.82em', height: '0.82em', boxShadow: '0.04em 0.06em 0 rgba(0,0,0,0.5)' }}
                    >
                        {p.logo}
                    </span>

                    {/* AI brand name */}
                    <span className="font-black italic" style={nameStyle}>
                        {p.name}
                    </span>
                </motion.span>
            </AnimatePresence>
        </motion.span>
    );
};

// ─── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
    const { isLoading } = useSkeleton();
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();
    const prefersReduced = useRef(
        typeof window !== 'undefined'
            ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : false
    ).current;

    const handleSearch = (e?: React.FormEvent | React.MouseEvent) => {
        e?.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/library?q=${encodeURIComponent(searchQuery)}`);
        }
    };

    return (
        <AnimatePresence mode="wait">
            {isLoading ? (
                <motion.div
                    key="hero-skeleton"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full"
                >
                    <HeroSkeleton />
                </motion.div>
            ) : (
                <motion.section
                    key="hero-real"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    id="hero"
                    className="relative bg-[#0A0A0A] flex flex-col items-center justify-center px-6 pt-28 pb-24 overflow-hidden border-b-4 border-black"
                >
                    {/* Grid backdrop */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            backgroundImage:
                                'linear-gradient(rgba(255,255,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.03) 1px,transparent 1px)',
                            backgroundSize: '32px 32px',
                            maskImage: 'linear-gradient(to bottom,black 60%,transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom,black 60%,transparent 100%)',
                        }}
                    />

                    {/* Top-Left Red Circle */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7, x: -30 }}
                        animate={{ opacity: 1, scale: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="hidden md:block absolute top-28 sm:top-32 left-4 sm:left-10 md:left-16 w-28 h-28 md:w-40 md:h-40 rounded-full bg-[#E52520] border-4 border-black shadow-[6px_6px_0px_0px_#000000] pointer-events-none z-0"
                    />

                    {/* Bottom-Right Yellow Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7, rotate: 0 }}
                        animate={{ opacity: 1, scale: 1, rotate: 12 }}
                        transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
                        className="hidden md:block absolute top-1/2 right-4 sm:right-10 md:right-16 w-28 h-28 md:w-40 md:h-40 bg-[#FFC700] border-4 border-black shadow-[8px_8px_0px_0px_#000000] pointer-events-none z-0 rotate-12"
                    />

                    {/* Blue Floating Pill */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:flex absolute top-[46%] left-16 px-4 py-2 rounded-full bg-[#1F4BFF] border-2 border-black shadow-[3px_3px_0px_0px_#000000] items-center gap-2 pointer-events-none z-0"
                    >
                        <Flame size={14} className="text-yellow-300 fill-yellow-300" />
                        <span className="text-[10px] font-black text-white uppercase tracking-wider">60FPS MOTION</span>
                    </motion.div>

                    {/* ── Main Content ── */}
                    <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center">

                        {/* Eyebrow Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border-2 border-black bg-white text-black font-black text-xs uppercase tracking-widest shadow-[3px_3px_0px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 transition-transform cursor-default"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#E52520] animate-pulse" />
                            <span>UI HUB 2.0 IS LIVE</span>
                            <span className="px-1.5 py-0.5 rounded bg-black text-white text-[10px] font-mono ml-1">PRO</span>
                        </motion.div>

                        {/* ── Headline: flowing, responsive composition with intelligent reflow ── */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="mb-6 w-full max-w-4xl mx-auto"
                        >
                            <h1
                                className="font-black text-white text-center leading-[1.22] mb-0 flex flex-wrap items-center justify-center"
                                style={{
                                    fontSize: 'clamp(24px, 4.6vw, 58px)',
                                    columnGap: '0.26em',
                                    rowGap: '0.14em',
                                }}
                            >
                                {['Build', 'stunning', 'interfaces', 'with'].map((word) => (
                                    <motion.span
                                        key={word}
                                        layout="position"
                                        transition={{ layout: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
                                        className="font-semibold whitespace-nowrap"
                                    >
                                        {word}
                                    </motion.span>
                                ))}

                                {/* UI HUB logo + "Prompts +" kept together as one unit */}
                                <motion.span
                                    layout="position"
                                    transition={{ layout: { duration: 0.35, ease: [0.4, 0, 0.2, 1] } }}
                                    className="inline-flex items-center whitespace-nowrap font-black"
                                    style={{ gap: '0.22em' }}
                                >
                                    <img
                                        src="/logo.svg"
                                        alt="UI HUB"
                                        draggable={false}
                                        className="shrink-0 object-contain"
                                        style={{ width: '1.1em', height: '1.1em', mixBlendMode: 'screen' }}
                                    />
                                    <span>Prompts&nbsp;+</span>
                                </motion.span>

                                {/* Dynamic AI chip — natural width, no fixed minWidth */}
                                <AIChip prefersReduced={prefersReduced} />
                            </h1>
                        </motion.div>

                        {/* Subtitle */}
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-sm sm:text-base md:text-lg text-neutral-300 max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
                        >
                            A curated collection of <strong className="text-white font-black">100+ premium</strong>, production-ready UI components, AI-powered design prompts, and physics-driven animations.
                        </motion.p>

                        {/* Search */}
                        <motion.form
                            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                            onSubmit={handleSearch}
                            className="w-full max-w-2xl mx-auto mb-10 relative"
                        >
                            <SearchBox
                                value={searchQuery}
                                onChange={setSearchQuery}
                                onSubmit={() => handleSearch()}
                                placeholder="SEARCH 100+ COMPONENTS, 3D, ANIMATIONS..."
                                containerClassName="relative"
                                inputWrapperClassName="group flex items-center rounded-xl border-3 border-black bg-white shadow-[6px_6px_0px_0px_#000000] overflow-hidden transition-all"
                                iconClassName="pl-4 pr-3 flex items-center"
                                icon={<Search size={20} strokeWidth={3} className="text-black/60" />}
                                inputClassName="flex-1 w-full py-3 bg-transparent text-black placeholder-neutral-500 focus:outline-none font-bold text-xs sm:text-sm uppercase tracking-wide"
                                action={
                                    <button
                                        type="submit"
                                        className="px-6 py-4 bg-[#1F4BFF] text-white font-black uppercase tracking-wider text-xs border-l-3 border-black hover:bg-blue-700 transition-colors flex items-center gap-2 shrink-0 cursor-pointer"
                                    >
                                        <span>SEARCH</span>
                                        <ArrowRight size={15} strokeWidth={3} />
                                    </button>
                                }
                            />
                        </motion.form>

                        {/* CTAs */}
                        <motion.div
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-10 w-full sm:w-auto"
                        >
                            <Link to="/library" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl border-3 border-black bg-[#1F4BFF] text-white font-black text-xs uppercase tracking-widest shadow-[5px_5px_0px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#000000] transition-all flex items-center justify-center gap-2.5 cursor-pointer">
                                    <span className="w-2 h-2 rounded-full bg-white" />
                                    <span>COMPONENTS</span>
                                    <ArrowRight size={15} strokeWidth={3} />
                                </button>
                            </Link>
                            <Link to="/templates" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl border-3 border-black bg-[#FFC700] text-black font-black text-xs uppercase tracking-widest shadow-[5px_5px_0px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#000000] transition-all flex items-center justify-center gap-2 cursor-pointer">
                                    <Sparkles size={15} className="text-black fill-black" />
                                    <span>TEMPLATES</span>
                                    <span className="px-1.5 py-0.5 bg-black text-white text-[8px] font-mono rounded font-bold">NEW</span>
                                </button>
                            </Link>
                            <Link to="/pricing" className="w-full sm:w-auto">
                                <button className="w-full sm:w-auto px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl border-3 border-black bg-white text-black font-black text-xs uppercase tracking-widest shadow-[5px_5px_0px_0px_#000000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#000000] transition-all flex items-center justify-center gap-2 cursor-pointer">
                                    <span>VIEW PLANS</span>
                                </button>
                            </Link>
                        </motion.div>
                    </div>
                </motion.section>
            )}
        </AnimatePresence>
    );
};

export default Hero;
