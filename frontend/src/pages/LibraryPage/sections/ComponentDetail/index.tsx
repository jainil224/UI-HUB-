import React from 'react';
import { useTheme } from '../../../../context/ThemeContext';
import { PreviewInteractionProvider } from '../../../../context/PreviewInteractionContext';
import { motion, AnimatePresence, useReducedMotion, useMotionValue } from 'motion/react';
import {
    ChevronLeft, RotateCcw, Eye, Code, Terminal,
    Check, Copy, Zap, Brain, Heart, ExternalLink, Download, Lock, ChevronDown, ChevronUp,
    Maximize2, Minimize2, Sparkles, Bot, Loader2, FolderPlus, Folder, Share2, Link2
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import CodeHighlighter from '../../../../components/ui/CodeHighlighter';
import { useIsMobile } from '../../../../hooks/use-mobile';
import * as Animations from '../../../../components/animations/TextAnimations';
import * as VisualEffects from '../../../../components/animations/VisualEffects';
import { getComponentCode, withUiHubBranding } from '../../../../utils/codeUtils';
import { applyComponentCustomization, ComponentCustomization } from '../../../../utils/componentCustomization';
import { EMBEDDED_SOURCE_CODE } from '../../../../data/embeddedSourceCode';
import { downloadComponentZip } from '../../../../utils/zipUtils';
import { fetchVibePrompt, fetchComponentSource, getFallbackVibePrompt, AISystem, VibeMeta } from '../../../../utils/promptUtils';
import { getApiBaseUrl } from '../../../../utils/apiConfig';
import { useRazorpayCheckout, detectCurrency, formatComponentPrice, Currency, COMPONENT_PRICE } from '../../../../utils/checkout';
import CheckoutOverlay from '../../../../components/ui/CheckoutOverlay';
import { useAuth } from '../../../../context/AuthContext';
import { usePromptCopyAccess } from '../../../../hooks/usePromptCopyAccess';
import { isPremiumPromptTool, promptCopyBlockMessage } from '../../../../utils/promptCopyLimit';
import type { PromptCopyResult, PromptSurface } from '../../../../utils/promptCopyLimit';
import { saveToFavorites, removeFromFavorites, getUserFavorites } from '../../../../services/favorites';
import { listCollections, addToCollection, Collection } from '../../../../services/collections';
import AuthRequiredModal from '../../../../components/ui/AuthRequiredModal';
import { COMPONENT_CONFIG, PropDefinition } from '../../../../data/componentMetadata';
import { COMPONENT_VARIANTS, getDefaultVariant, getComponentVariant } from '../../../../data/componentVariants';
import Toast, { useToastController } from '../../../../components/ui/Toast';
import MetallicButton from '../../../../components/ui/MetallicButton';
import type { CopyNotification } from '../../../../components/ui/Toast';
import { PreviewSkeleton } from '../../../../components/ui/Skeleton';
import { prefetchComponentChunk } from '../../../../utils/prefetchUtils';
import { logUserActivity } from '../../../../utils/activityLogger';
const uiHubLogo = '/logo.svg';
import {
    getComponentViewAccessibleLabel,
    getComponentViewDisplay,
    recordComponentView,
} from '../../../../services/templateViews';
import { useComponentViewCounts } from '../../../../hooks/useTemplateViewCounts';
import TerminalUIDocsSection from './TerminalUIDocsSection';
import RelatedComponents from './RelatedComponents';
import AdSlot from '../../../../components/ads/AdSlot';


/**
 * Scroll-reveal wrapper for the component detail tab blocks. Fades and lifts
 * its children as they enter the viewport (once), and renders them instantly
 * when the visitor prefers reduced motion. Purely additive: it wraps existing
 * block-level elements without changing layout or behaviour.
 */
const Reveal = ({
    children,
    className,
    delay = 0,
    fadeOnly = false,
    scale = true,
}: {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    fadeOnly?: boolean;
    scale?: boolean;
}) => {
    const reduceMotion = useReducedMotion();
    const hidden = fadeOnly
        ? { opacity: 0 }
        : scale
            ? { opacity: 0, y: 28, scale: 0.985 }
            : { opacity: 0, y: 28 };
    const shown = fadeOnly
        ? { opacity: 1 }
        : scale
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: 0 };
    return (
        <motion.div
            className={className}
            initial={reduceMotion ? false : hidden}
            whileInView={reduceMotion ? undefined : shown}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
        >
            {children}
        </motion.div>
    );
};

/**
 * Resolves whatever scrolls the page: the nearest scrollable ancestor (the
 * library's `main.main-scroll`) or the window when the document itself scrolls.
 */
const findNearestScroller = (el: HTMLElement | null): HTMLElement | Window => {
    for (let node = el?.parentElement ?? null; node; node = node.parentElement) {
        if (node === document.documentElement || node === document.body) break;
        const overflowY = getComputedStyle(node).overflowY;
        if (overflowY === 'auto' || overflowY === 'scroll') return node;
    }
    return window;
};

/**
 * Contained scroll parallax: a decorative watermark drifts as its section
 * passes through the viewport while the interactive foreground stays put. It is
 * scroll-linked against the page's real scroller (see `findNearestScroller`)
 * and renders statically when the visitor prefers reduced motion.
 */
const SectionParallax = ({
    icon: Icon,
    iconClassName = 'text-white',
    className,
    distance = 28,
    children,
}: {
    icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
    iconClassName?: string;
    className?: string;
    distance?: number;
    children: React.ReactNode;
}) => {
    const ref = React.useRef<HTMLDivElement>(null);
    const y = useMotionValue(0);
    const reduceMotion = useReducedMotion();

    React.useEffect(() => {
        if (reduceMotion) return;
        const el = ref.current;
        if (!el) return;
        const scroller = findNearestScroller(el);
        let raf = 0;
        const update = () => {
            raf = 0;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
            y.set((0.5 - progress) * 2 * distance);
        };
        const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
        update();
        scroller.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        return () => {
            if (raf) cancelAnimationFrame(raf);
            scroller.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
        };
    }, [reduceMotion, distance, y]);

    return (
        <div ref={ref} className="relative">
            <motion.div
                aria-hidden="true"
                style={{ y: reduceMotion ? 0 : y }}
                className={`pointer-events-none select-none absolute right-1 sm:right-4 -top-2 z-0 opacity-[0.05] ${iconClassName}`}
            >
                <Icon className="w-32 h-32 sm:w-60 sm:h-60" strokeWidth={1} />
            </motion.div>
            <div className={`relative z-10 ${className ?? ''}`}>{children}</div>
        </div>
    );
};

const PropsTable = ({ props }: { props: PropDefinition[]; theme?: string }) => (
    <div className="w-full overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead>
                <tr className="border-b-2 border-white text-xs font-black uppercase tracking-wider text-neutral-400">
                    <th className="py-4 px-4 font-black">PROP</th>
                    <th className="py-4 px-4 font-black">TYPE</th>
                    <th className="py-4 px-4 font-black">DEFAULT</th>
                    <th className="py-4 px-4 font-black">DESCRIPTION</th>
                </tr>
            </thead>
            <tbody className="text-xs">
                {props.map((p, i) => (
                    <tr key={i} className="border-b border-neutral-800 transition-colors hover:bg-neutral-900/50">
                        <td className="py-4 px-4 font-mono">
                            <span className="px-2 py-0.5 rounded border-2 border-white bg-brand-bg text-white font-bold">{p.name}</span>
                        </td>
                        <td className="py-4 px-4 font-mono">
                            <span className="px-2 py-0.5 rounded border-2 border-brand-blue bg-brand-bg text-brand-blue font-bold">{p.type}</span>
                        </td>
                        <td className="py-4 px-4 font-mono text-neutral-400">
                            <span className="px-2 py-0.5 rounded border border-neutral-700 bg-brand-bg text-neutral-300">{p.default}</span>
                        </td>
                        <td className="py-4 px-4 leading-relaxed text-neutral-300 font-medium">{p.description}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

import { ComponentItem } from '../../../../data/componentData';


const CodeViewer = ({
    sourceFileName,
    sourceLineCount,
    gutterLineCount,
    previewLineCount,
    isLoadingSource,
    sourceCode,
    compact = false,
    focusLine,
}: {
    sourceFileName: string;
    sourceLineCount: number;
    gutterLineCount?: number;
    previewLineCount?: number;
    isLoadingSource: boolean;
    sourceCode: string;
    compact?: boolean;
    /** 1-based line to bring into view. Used to reveal a variant's block. */
    focusLine?: number;
}) => {
    const scrollRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (!focusLine || focusLine < 1) return;
        const el = scrollRef.current;
        if (!el) return;
        // Approximate the viewer's line box: py-6 top padding plus ~19.5px per
        // row, backed off so the target sits comfortably inside the viewport.
        el.scrollTop = Math.max(0, 24 + (focusLine - 1) * 19.5 - 80);
    }, [focusLine]);

    return (
    <>
        {/* IDE-style File Header */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 bg-black border-b-2 border-white">
            <div className="flex items-center gap-1.5 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full bg-brand-red border border-black shrink-0" />
                <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow border border-black shrink-0" />
                <div className="w-2.5 h-2.5 rounded-full bg-brand-blue border border-black shrink-0" />
                <span className="ml-2 font-mono text-[11px] font-bold text-white truncate min-w-0">{sourceFileName}</span>
            </div>
            <span className="px-2 py-0.5 rounded border border-neutral-700 text-[9px] font-mono font-black uppercase tracking-widest text-neutral-400 shrink-0">
                {previewLineCount && previewLineCount < sourceLineCount
                    ? `${previewLineCount} / ${sourceLineCount} Lines`
                    : `${sourceLineCount} Lines`}
            </span>
        </div>

        {/* Code Viewer with Line Numbers */}
        <div ref={scrollRef} className={`text-xs leading-relaxed overflow-auto custom-scrollbar bg-brand-surface ${compact ? 'min-h-[120px] max-h-[300px]' : 'min-h-[400px] max-h-[600px]'}`}>
            {isLoadingSource ? (
                <div className="flex flex-col items-center justify-center py-20 text-neutral-400">
                    <div className="w-6 h-6 border-2 border-brand-blue border-t-transparent rounded-full animate-spin mb-3" />
                    <p className="text-[10px] uppercase tracking-widest font-black">DECRYPTING SOURCE...</p>
                </div>
            ) : (
                <div className="flex min-w-full w-max">
                    <div aria-hidden="true" className="sticky left-0 z-10 select-none text-right px-2.5 sm:px-3 py-4 md:py-6 font-mono text-xs leading-relaxed text-neutral-600 bg-brand-bg border-r-2 border-neutral-800">
                        {Array.from({ length: gutterLineCount ?? sourceLineCount }, (_, i) => (
                            <div key={i}>{i + 1}</div>
                        ))}
                    </div>
                    <pre className="font-mono px-3 sm:px-4 py-4 md:py-6 select-none"><code><CodeHighlighter code={sourceCode} /></code></pre>
                </div>
            )}
        </div>
    </>
    );
};

const PremiumGate = ({ message = "Unlock Premium Components" }: { message?: string }) => (
    <div className="w-full h-[420px] flex flex-col items-center justify-center bg-brand-surface p-8 text-center rounded-[inherit]">
        <div className="relative mb-4">
            <div className="w-14 h-14 rounded-lg bg-brand-bg border-2 border-white flex items-center justify-center brutal-shadow-black text-brand-yellow">
                <Lock className="w-7 h-7" />
            </div>
            {/* PRO Badge */}
            <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded bg-brand-yellow text-black border border-black text-[8px] font-black uppercase tracking-wider">
                PRO
            </span>
        </div>

        <h3 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Premium Feature</h3>
        <p className="text-neutral-400 text-xs max-w-sm mb-6 font-medium">{message}</p>

        <Link to="/pricing">
            <button className="brutal-btn-primary px-8 py-2.5 text-xs font-black uppercase tracking-wider">
                Upgrade to Pro
            </button>
        </Link>
    </div>
);

const PRO_ONLY_TOOLS: AISystem[] = ['advance', 'antigravity', 'claude', 'codex'];

/** Tools any visitor can copy without an account, still capped by the daily free limit. */
const FREE_PROMPT_TOOLS: AISystem[] = ['lovable', 'cursor'];
interface ToolTheme {
    name: string;
    sublabel: string;
    bgDefault: string;
    bgHover: string;
    bgActive: string;
    borderDefault: string;
    borderHover: string;
    borderActive: string;
    shadowActive: string;
    shadowHover: string;
    accentColor: string;
    indicatorDot: string;
    glowGradients: string;
}

const TOOL_THEMES: Record<AISystem, ToolTheme> = {
    cursor: {
        name: 'Cursor',
        sublabel: 'SMART IDE',
        bgDefault: 'bg-[#0D1117]',
        bgHover: 'hover:bg-[#161B22]',
        bgActive: 'bg-[#161B22]',
        borderDefault: 'border-[#30363D]',
        borderHover: 'hover:border-[#58A6FF]',
        borderActive: 'border-[#58A6FF]',
        shadowActive: 'shadow-[4px_4px_0px_0px_#58A6FF]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#58A6FF]',
        accentColor: 'text-[#58A6FF]',
        indicatorDot: 'bg-[#58A6FF]',
        glowGradients: 'from-[#58A6FF]/10 to-transparent'
    },
    lovable: {
        name: 'Lovable',
        sublabel: 'PLATFORM HUB',
        bgDefault: 'bg-[#160E0E]',
        bgHover: 'hover:bg-[#251515]',
        bgActive: 'bg-[#251515]',
        borderDefault: 'border-[#4A2624]',
        borderHover: 'hover:border-[#FF5A5F]',
        borderActive: 'border-[#FF5A5F]',
        shadowActive: 'shadow-[4px_4px_0px_0px_#FF5A5F]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#FF5A5F]',
        accentColor: 'text-[#FF7E67]',
        indicatorDot: 'bg-[#FF5A5F]',
        glowGradients: 'from-[#FF5A5F]/10 to-transparent'
    },
    antigravity: {
        name: 'Antigravity',
        sublabel: 'VIBE ENGINE',
        bgDefault: 'bg-[#121317]',
        bgHover: 'hover:bg-[#1B1D24]',
        bgActive: 'bg-[#1B1D24]',
        borderDefault: 'border-neutral-700',
        borderHover: 'hover:border-white',
        borderActive: 'border-white',
        shadowActive: 'shadow-[4px_4px_0px_0px_#FFFFFF]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#FFFFFF]',
        accentColor: 'text-white',
        indicatorDot: 'bg-white',
        glowGradients: 'from-white/10 to-transparent'
    },
    claude: {
        name: 'Claude',
        sublabel: 'INTELLIGENT MODEL',
        bgDefault: 'bg-[#18110D]',
        bgHover: 'hover:bg-[#261812]',
        bgActive: 'bg-[#261812]',
        borderDefault: 'border-[#42261C]',
        borderHover: 'hover:border-[#C15F3C]',
        borderActive: 'border-[#C15F3C]',
        shadowActive: 'shadow-[4px_4px_0px_0px_#C15F3C]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#C15F3C]',
        accentColor: 'text-[#F4F3EE]',
        indicatorDot: 'bg-[#C15F3C]',
        glowGradients: 'from-[#C15F3C]/10 to-transparent'
    },
    advance: {
        name: 'Advance',
        sublabel: 'ADVANCED SYSTEM',
        bgDefault: 'bg-[#0E1020]',
        bgHover: 'hover:bg-[#141833]',
        bgActive: 'bg-[#141833]',
        borderDefault: 'border-[#1E2555]',
        borderHover: 'hover:border-brand-blue',
        borderActive: 'border-brand-blue',
        shadowActive: 'shadow-[4px_4px_0px_0px_#3D5CFF]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#3D5CFF]',
        accentColor: 'text-brand-blue',
        indicatorDot: 'bg-brand-blue',
        glowGradients: 'from-[#3D5CFF]/10 to-transparent'
    },
    codex: {
        name: 'Codex',
        sublabel: 'OPENAI AGENT',
        bgDefault: 'bg-[#0A0A0A]',
        bgHover: 'hover:bg-[#141414]',
        bgActive: 'bg-[#141414]',
        borderDefault: 'border-neutral-700',
        borderHover: 'hover:border-white',
        borderActive: 'border-white',
        shadowActive: 'shadow-[4px_4px_0px_0px_#FFFFFF]',
        shadowHover: 'hover:shadow-[4px_4px_0px_0px_#FFFFFF]',
        accentColor: 'text-white',
        indicatorDot: 'bg-white',
        glowGradients: 'from-white/10 to-transparent'
    }
};

const BrandImage = ({
    src,
    alt,
    size,
    className,
}: {
    src: string;
    alt: string;
    size: number;
    className?: string;
}) => (
    <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        style={{ width: size, height: size }}
        className={`shrink-0 object-contain ${className || ''}`}
        loading="lazy"
    />
);

const LOGO_SRC: Partial<Record<AISystem, string>> = {
    antigravity: '/logos/antigravity-color.svg',
    claude: '/logos/claude-color.svg',
    cursor: '/logos/Cursor_Symbol_0.svg',
    lovable: '/logos/lovable-color.svg',
    advance: '/favicon.svg',
    codex: '/logos/codex-color.svg',
};

const LOGO_ALT: Partial<Record<AISystem, string>> = {
    antigravity: 'Antigravity logo',
    claude: 'Claude logo',
    cursor: 'Cursor logo',
    lovable: 'Lovable logo',
    advance: 'UI HUB Logo',
    codex: 'Codex logo',
};

const PROMPT_OPTIONS: { system: AISystem; label: string }[] = [
    { system: 'advance', label: 'ADVANCE' },
    { system: 'antigravity', label: 'ANTIGRAVITY' },
    { system: 'claude', label: 'CLAUDE CODE' },
    { system: 'cursor', label: 'CURSOR' },
    { system: 'lovable', label: 'LOVABLE' },
    { system: 'codex', label: 'CODEX' },
];

const COMPONENT_PREVIEW_IMAGES: Record<string, string> = {
    'pixel-drift': '/assets/component-previews/pixel-drift.png',
    'gravitational-vortex': '/assets/component-previews/gravitational-vortex.png',
    'black-hole-3d': '/assets/component-previews/black-hole-3d.png',
    'blooming-flower': '/assets/component-previews/blooming-flower.png',
    'chandelier': '/assets/component-previews/chandelier.png',
    'star-burst': '/assets/component-previews/star-burst.png',
    'spider-web': '/assets/component-previews/spider-web.png',
    'twin-galaxy-rings': '/assets/component-previews/twin-galaxy-rings.png',
    'tornado': '/assets/component-previews/tornado.png',
    'ascii-water': '/assets/component-previews/ascii-water.png',
    'globe-mesh': '/assets/component-previews/globe-mesh.png',
    'reflect-shader': '/assets/component-previews/reflect-shader.png',
    'infinite-tendrils': '/assets/component-previews/infinite-tendrils.png',
    'ocean-swell': '/assets/component-previews/ocean-swell.png',
    'morphing-glow': '/assets/component-previews/morphing-glow.png',
    'ember-husk': '/assets/component-previews/ember-husk.png',
    'particle-loader': '/assets/component-previews/particle-loader.png',
};

const getComponentPreviewImage = (item: ComponentItem): string | undefined =>
    item.imageUrl || COMPONENT_PREVIEW_IMAGES[item.id];

const ToolIcon = ({ tool, active, size = 20 }: { tool: AISystem; active: boolean; size?: number }) => {
    const src = LOGO_SRC[tool];
    if (src) {
        const isCursor = tool === 'cursor';
        return (
            <BrandImage
                src={src}
                alt={LOGO_ALT[tool] || `${tool} logo`}
                size={size}
                className={`${isCursor ? 'brightness-0 invert' : ''} ${
                    active ? 'opacity-100 drop-shadow-[0_0_6px_rgba(255,255,255,0.15)]' : 'opacity-90'
                }`}
            />
        );
    }
    return <Brain size={size} className={active ? 'text-brand-blue' : 'text-neutral-400'} />;
};

const ToolCard = React.memo(({
    tool,
    isActive,
    onClick,
    itemId,
    isLocked
}: {
    tool: AISystem;
    isActive: boolean;
    onClick: (t: AISystem) => void;
    itemId: string;
    isLocked?: boolean;
}) => {
    const theme = TOOL_THEMES[tool];

    return (
        <button
            onClick={() => onClick(tool)}
            className={`p-5 rounded-lg border-2 transition-all duration-200 text-left relative overflow-hidden flex flex-col justify-between min-h-[168px] group ${
                isLocked
                    ? 'bg-neutral-900 border-neutral-700 opacity-60 cursor-not-allowed'
                    : isActive
                    ? `${theme.bgActive} ${theme.borderActive} ${theme.shadowActive} translate-x-0.5 translate-y-0.5`
                    : `${theme.bgDefault} ${theme.borderDefault} ${theme.bgHover} ${theme.borderHover} ${theme.shadowHover} hover:translate-x-0.5 hover:translate-y-0.5`
            }`}
        >
            {/* Ambient Background Gradient */}
            <div className={`absolute -top-10 -right-10 w-24 h-24 rounded-full bg-gradient-to-br ${theme.glowGradients} blur-xl pointer-events-none transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />

            {/* Lock Badge for non-Pro users */}
            {isLocked && (
                <div className="absolute top-2 right-2 z-30">
                    <span className="px-2 py-1 rounded bg-brand-surface border border-neutral-600 text-neutral-400 text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                        <Lock size={10} /> PRO
                    </span>
                </div>
            )}

            <div className="relative z-10 w-full flex flex-col items-center text-center gap-3">
                <p className={`text-[9px] uppercase tracking-widest font-black transition-colors ${isLocked ? 'text-neutral-500' : isActive ? theme.accentColor : 'text-neutral-400 group-hover:' + theme.accentColor}`}>
                    {theme.sublabel}
                </p>

                <div className={`flex items-center justify-center transition-all duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`}>
                    <ToolIcon tool={tool} active={isActive} size={44} />
                </div>

                <h4 className={`text-xl font-black uppercase tracking-tight leading-none transition-colors ${isLocked ? 'text-neutral-500' : theme.accentColor}`}>
                    {theme.name}
                </h4>
            </div>

            {!isLocked && (
                <div className={`flex items-center justify-center gap-1.5 mt-4 transition-opacity ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                    <div className={`w-2 h-2 rounded-full ${theme.indicatorDot}`} />
                    <span className={`text-[9px] font-black uppercase tracking-widest ${theme.accentColor}`}>
                        {isActive ? 'Active' : 'Select'}
                    </span>
                </div>
            )}
        </button>
    );
});

/**
 * Variant switcher for components that declare more than one visual mode.
 * Rendered above the tab content so the preview, the source and the AI prompt
 * all describe the same active variant. Returns null for the 139 components
 * that declare no variants, so it is inert everywhere else.
 */
const VariantSwitcher = ({ componentId, active, onChange }: { componentId: string; active: string; onChange: (variantId: string) => void }) => {
    const variants = COMPONENT_VARIANTS[componentId];
    if (!variants?.length) return null;
    return (
        <div className="flex flex-wrap items-center gap-2 mb-5" role="group" aria-label="Component variants">
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 mr-1">Variant</span>
            {variants.map((v) => {
                const isActive = v.id === active;
                return (
                    <button
                        key={v.id}
                        type="button"
                        onClick={() => onChange(v.id)}
                        aria-pressed={isActive}
                        className={`px-3 py-2 rounded border-2 text-[11px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                            isActive
                                ? 'bg-white text-black border-white'
                                : 'bg-transparent text-neutral-400 border-neutral-700 hover:text-white hover:border-neutral-400'
                        }`}
                    >
                        {v.label}
                    </button>
                );
            })}
        </div>
    );
};

const VibeSystemSection = React.memo(({
    item,
    user,
    isProUser,
    isEntitled,
    onBuyComponent,
    buyLabel,
    trialsRemaining,
    trialExpiresAt,
    setTrialsRemaining,
    setTrialExpiresAt,
    componentConfig,
    vanillaCode,
    setShowAuthModal,
    variant,
    customizedSource,
    onToastStatus,
    onToastCopy,
    previewNode,
    canUsePromptTool,
    reservePromptCopy,
    promptCopiesRemaining
}: {
    item: ComponentItem;
    user: any;
    isProUser: boolean;
    isEntitled: boolean;
    onBuyComponent?: () => void;
    buyLabel?: string;
    trialsRemaining: number;
    trialExpiresAt: number | null;
    setTrialsRemaining: React.Dispatch<React.SetStateAction<number>>;
    setTrialExpiresAt: React.Dispatch<React.SetStateAction<number | null>>;
    canUsePromptTool: (system: AISystem) => boolean;
    reservePromptCopy: (system: AISystem, surface: PromptSurface, itemId?: string) => Promise<PromptCopyResult>;
    promptCopiesRemaining: number;
    componentConfig: any;
    vanillaCode: string;
    setShowAuthModal: (v: boolean) => void;
    variant?: string;
    customizedSource?: string;
    onToastStatus: (message: string) => void;
    onToastCopy: (copy: CopyNotification, message: string) => void;
    previewNode: React.ReactNode;
}) => {
    // Normal users default to 'lovable', Pro users default to 'advance'
    const defaultSystem: AISystem = isProUser ? 'advance' : 'lovable';
    const [activeTool, setActiveTool] = React.useState<AISystem>(defaultSystem);
    const [aiSystem, setAiSystemState] = React.useState<AISystem>(defaultSystem);
    const [isPending, startTransition] = React.useTransition();
    const [copied, setCopied] = React.useState<string | null>(null);
    const [fetchedPrompt, setFetchedPrompt] = React.useState<string>(() => getFallbackVibePrompt(item.id, defaultSystem, item, variant, customizedSource));
    const [isLoadingPrompt, setIsLoadingPrompt] = React.useState(false);
    const [prevProStatus, setPrevProStatus] = React.useState(isProUser);
    const [vibeExpanded, setVibeExpanded] = React.useState(false);
    const isMobile = useIsMobile();

    const setAiSystem = React.useCallback((system: AISystem) => {
        setActiveTool(system);
        startTransition(() => {
            setAiSystemState(system);
        });
    }, []);

    // Locked tools give visible feedback instead of a silent no-op
    const handleToolSelect = React.useCallback((tool: AISystem, locked?: boolean) => {
        if (locked) {
            onToastStatus('PRO TOOL â€” UPGRADE TO UNLOCK');
            return;
        }
        setAiSystem(tool);
    }, [setAiSystem, onToastStatus]);

    // Whether a non-pro user currently has at least one AI credit available.
    const trialActive = !isProUser && trialsRemaining > 0 &&
        (!trialExpiresAt || Date.now() < trialExpiresAt);

    // Whether a premium AI tool is selectable for a non-pro user (trial based).
    // Premium components are fully selectable once entitled (Pro OR bought).
    const isToolLocked = React.useCallback((tool: AISystem) => {
        if (item.isPremium && !isEntitled) return true;
        // Free users never get Advance / Antigravity / Claude, even on a trial.
        return !canUsePromptTool(tool);
    }, [item.isPremium, isEntitled, canUsePromptTool]);

    const handleToolCardSelect = React.useCallback((tool: AISystem) => (
        handleToolSelect(tool, isToolLocked(tool))
    ), [handleToolSelect, isToolLocked]);

    // Sync state when Pro status changes (e.g. after login fetch finishes)
    React.useEffect(() => {
        if (isProUser && !prevProStatus) {
            console.log(`[VibeSystem] Pro status detected, upgrading default tool to Advance`);
            setAiSystem('advance');
        } else if (!isProUser && prevProStatus) {
            setAiSystem('lovable');
        }
        setPrevProStatus(isProUser);
    }, [isProUser, prevProStatus, setAiSystem]);

    // Server-driven block state for non-pro premium AI tools (trial exhausted/expired).
    const [trialBlocked, setTrialBlocked] = React.useState<{ blocked: boolean; reason?: 'COUNT' | 'EXPIRY' }>({ blocked: false });

    const loadPrompt = React.useCallback(async () => {
        setIsLoadingPrompt(true);
        try {
            const token = user ? await user.getIdToken() : undefined;
            console.log(`[VibeSystem] Fetching prompt for ${item.id} (${aiSystem})...`);
            const result = await fetchVibePrompt(item.id, aiSystem, token, item, variant, customizedSource);

            setFetchedPrompt(result.prompt || getFallbackVibePrompt(item.id, aiSystem, item, variant, customizedSource));

            if (result.ok) {
                // Premium trial consumed on the server â€” reflect remaining count + expiry.
                // Entitled users (Pro OR component bought) never consume trials.
                if (!isProUser && !isEntitled && PRO_ONLY_TOOLS.includes(aiSystem)) {
                    if (typeof result.trialsRemaining === 'number' && result.trialsRemaining >= 0) {
                        setTrialsRemaining(result.trialsRemaining);
                    }
                    if (result.expiresAt != null) {
                        setTrialExpiresAt(result.expiresAt);
                    }
                }
                setTrialBlocked({ blocked: false });
            } else if (result.code === 'TRIAL_LIMIT') {
                setTrialBlocked({ blocked: true, reason: result.reason || 'COUNT' });
                if (typeof result.trialsRemaining === 'number' && result.trialsRemaining >= 0) {
                    setTrialsRemaining(result.trialsRemaining);
                }
                if (result.expiresAt != null) {
                    setTrialExpiresAt(result.expiresAt);
                }
            } else if (result.code === 'AUTH_REQUIRED') {
                setTrialBlocked({ blocked: false });
                setShowAuthModal(true);
            } else {
                // Network/server error on premium tool â€” don't bypass; show terminal fallback but
                // keep last known trial state.
                setTrialBlocked({ blocked: false });
            }
        } catch (error) {
            console.warn('[VibeSystem] Falling back to local blueprint for:', item.id);
            setFetchedPrompt(getFallbackVibePrompt(item.id, aiSystem, item, variant, customizedSource));
        } finally {
            setIsLoadingPrompt(false);
        }
    }, [aiSystem, item, user, isProUser, isEntitled, variant, customizedSource, setTrialsRemaining, setTrialExpiresAt]);

    React.useEffect(() => {
        loadPrompt();
    }, [loadPrompt]);
    // Reset the expanded state when variant changes so
    // the previous variant's blueprint is never shown against the new variant.
    React.useEffect(() => {
        setVibeExpanded(false);
        setFetchedPrompt(getFallbackVibePrompt(item.id, aiSystem, item, variant, customizedSource));
    }, [variant]);

    React.useEffect(() => {
        setVibeExpanded(false);
    }, [aiSystem]);

    const deferredVibePrompt = React.useDeferredValue(fetchedPrompt);

    const vibeLines = React.useMemo(() => (deferredVibePrompt || '').split('\n'), [deferredVibePrompt]);
    const vibeLineCount = vibeLines.length;
    const vibePreviewLineCount = React.useMemo(
        () => Math.min(Math.max(1, isMobile ? 8 : 12), vibeLineCount),
        [isMobile, vibeLineCount]
    );
    const vibeCanExpand = vibeLineCount > vibePreviewLineCount;
    const vibeDisplayPrompt = React.useMemo(
        () => (vibeExpanded || !vibeCanExpand ? deferredVibePrompt : vibeLines.slice(0, vibePreviewLineCount).join('\n')),
        [vibeExpanded, vibeCanExpand, deferredVibePrompt, vibeLines, vibePreviewLineCount]
    );

    // Terminal overlay states â€” when locked, render the full native lock screen (no collapse footer).
    const showAuthOverlay = (!user || user.isAnonymous) && !FREE_PROMPT_TOOLS.includes(aiSystem);
    const showProOverlay = item.isPremium
        ? !isEntitled
        : !canUsePromptTool(aiSystem);
    const showTerminalOverlay = showAuthOverlay || showProOverlay;
    const showVibeCollapsed = !showTerminalOverlay && !isLoadingPrompt && !vibeExpanded && vibeCanExpand;

    // Reset server block state when switching tools outside the trial-flow.
    React.useEffect(() => {
        setTrialBlocked({ blocked: false });
        setVibeExpanded(false);
    }, [item.id]);

    // Lovable + Cursor prompts are generated locally; copy them without requiring an account.
    // Premium AI tools and premium components stay entitlement-gated.
    const handleCopyBlueprint = async () => {
        // Free users are restricted to Lovable + Cursor before any credit is spent.
        if (!canUsePromptTool(aiSystem)) {
            onToastStatus(promptCopyBlockMessage('TOOL_LOCKED'));
            return;
        }

        if (item.isPremium && !isEntitled) {
            setShowAuthModal(false);
            return;
        }

        const reservation = await reservePromptCopy(aiSystem, 'component', item.id);
        if (!reservation.ok) {
            if (reservation.reason === 'AUTH_REQUIRED') setShowAuthModal(true);
            onToastStatus(promptCopyBlockMessage(reservation.reason));
            return;
        }

        await navigator.clipboard.writeText(deferredVibePrompt);
        setCopied('blueprint');
        const label = PROMPT_OPTIONS.find((option) => option.system === aiSystem)?.label || aiSystem.toUpperCase();
        onToastCopy(
            {
                itemTitle: item.title,
                itemKind: 'component',
                copiedType: 'prompt',
                aiTool: label,
                previewImage: getComponentPreviewImage(item),
                previewNode,
                toolLogo: <ToolIcon tool={aiSystem} active={false} size={16} />,
            },
            `${label} PROMPT COPIED`,
        );
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <motion.div
            key="vibe-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6 md:space-y-12"
        >
            {/* Tool Selector */}
            <Reveal>
            <SectionParallax icon={Zap} iconClassName="text-brand-yellow">
            <section className="space-y-3 md:space-y-6">
                <div className="px-2 lg:px-4">
                    <p className="md:hidden text-[10px] uppercase tracking-widest font-black text-neutral-500">Select AI Tool</p>
                    <h3 className="hidden md:block text-2xl lg:text-3xl font-display uppercase tracking-widest text-[var(--text-primary)]">Select AI Tool</h3>
                    {!isProUser && !item.isPremium && (
                        <span className={`inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded border text-[9px] font-black uppercase tracking-widest ${
                            promptCopiesRemaining !== 0
                                ? 'border-brand-yellow/60 text-brand-yellow bg-brand-yellow/10'
                                : 'border-neutral-600 text-neutral-400 bg-neutral-900'
                        }`}>
                            <Zap size={11} />
                            {promptCopiesRemaining !== 0
                                ? `${promptCopiesRemaining < 0 ? 5 : promptCopiesRemaining} Cop${promptCopiesRemaining === 1 ? 'y' : 'ies'} Left Today â€¢ Lovable + Cursor`
                                : 'Daily Limit Reached â€” Upgrade Or Buy Credits'}
                        </span>
                    )}
                </div>
                {/* Mobile: wrap chips â€” every tool visible, one-tap select */}
                <div className="flex flex-wrap gap-2 px-2 sm:hidden">
                    {PROMPT_OPTIONS.map(({ system: tool }) => {
                        const locked = isToolLocked(tool);
                        const chipTheme = TOOL_THEMES[tool];
                        return (
                            <button
                                key={tool}
                                onClick={() => handleToolSelect(tool, locked)}
                                aria-pressed={activeTool === tool}
                                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-lg border-2 text-xs font-black uppercase tracking-wider transition-all active:scale-95 ${
                                    locked
                                        ? 'bg-neutral-900 border-neutral-700 text-neutral-500 opacity-70'
                                        : activeTool === tool
                                            ? `${chipTheme.bgActive} ${chipTheme.borderActive} text-white ${chipTheme.shadowActive} translate-x-0.5 translate-y-0.5`
                                            : `${chipTheme.bgDefault} ${chipTheme.borderDefault} text-neutral-300 active:bg-neutral-800`
                                }`}
                            >
                                <ToolIcon tool={tool} active={activeTool === tool && !locked} size={14} />
                                <span>{chipTheme.name}</span>
                                {locked ? (
                                    <Lock size={10} className="shrink-0" />
                                ) : (
                                    activeTool === tool && <span className={`w-1.5 h-1.5 rounded-full ${chipTheme.indicatorDot}`} />
                                )}
                            </button>
                        );
                    })}
                </div>

                {/* Tablet/Desktop: tool cards grid */}
                <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-6 lg:px-4">
                    {PROMPT_OPTIONS.map(({ system: tool }) => (
                        <ToolCard
                            key={tool}
                            tool={tool}
                            isActive={activeTool === tool}
                            onClick={handleToolCardSelect}
                            itemId={item.id}
                            isLocked={isToolLocked(tool)}
                        />
                    ))}
                </div>
            </section>
            </SectionParallax>
            </Reveal>



            {/* Vibe Prompt Section - AI Terminal UI */}
            <Reveal delay={0.08} scale={false}>
            <SectionParallax icon={Zap} iconClassName="text-brand-yellow">
            <section className="space-y-4 md:space-y-8">
                <div className="flex items-end justify-between gap-3 px-2">
                    <div className="space-y-1">
                        <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white line-clamp-1">Master Blueprint</h3>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-brand-yellow" />
                            <p className="text-[10px] uppercase tracking-widest font-black text-brand-yellow">
                                AI GENERATION BLUEPRINT
                            </p>
                        </div>
                    </div>
                    <span className="hidden sm:inline px-2 py-0.5 rounded border border-neutral-700 text-[9px] font-mono font-black uppercase tracking-widest text-neutral-400 shrink-0">
                        {showVibeCollapsed ? `${vibePreviewLineCount} / ${vibeLineCount} Lines` : `${vibeLineCount} Lines`}
                    </span>
                </div>

                <div className="relative group/terminal">
                    <div className="rounded-lg overflow-hidden border-2 border-white bg-brand-surface brutal-shadow-black">
                        {/* Terminal Header / Toolbar */}
                        <div className="flex items-center justify-between gap-2 sm:gap-3 px-3 sm:px-6 py-3 border-b-2 border-white bg-black relative z-20">
                            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                                {/* Traffic Light Dots in Red, Yellow, Blue */}
                                <div className="flex gap-1 sm:gap-1.5 shrink-0">
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-brand-red border border-black" />
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-brand-yellow border border-black" />
                                    <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-brand-blue border border-black" />
                                </div>
                                <div className="h-4 w-px bg-neutral-700 shrink-0" />
                                <div className="flex items-center gap-1.5 sm:gap-2 font-mono min-w-0">
                                    <img
                                        src={uiHubLogo}
                                        alt="UI HUB Logo"
                                        className="w-4 h-4 md:w-5 md:h-5 shrink-0 object-contain"
                                        loading="lazy"
                                    />
                                    <span className={`text-[10px] font-black uppercase tracking-wider shrink-0 ${TOOL_THEMES[aiSystem]?.accentColor || 'text-brand-blue'}`}>{aiSystem}</span>
                                </div>
                            </div>

{/* Copy Button */}
                            {!showProOverlay && (
                                <button
                                    disabled={isLoadingPrompt}
                                    onClick={handleCopyBlueprint}
                                    className="brutal-btn-primary bg-brand-red! border-brand-red! hover:bg-brand-red! px-3 sm:px-4 py-1.5 text-xs font-black tracking-wider flex items-center gap-1.5 sm:gap-2 shrink-0"
                                >
                                    {copied === 'blueprint' ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
                                    <span className="sm:hidden">{copied === 'blueprint' ? 'COPIED' : 'COPY'}</span>
                                    <span className="hidden sm:inline">{copied === 'blueprint' ? 'COPIED' : 'COPY BLUEPRINT'}</span>
                                </button>
                            )}
                        </div>

                        {/* Terminal Content */}
                        <div className="relative">
                            <div
                                onClick={showVibeCollapsed ? () => setVibeExpanded(true) : undefined}
                                className={`p-4 sm:p-6 md:p-10 text-xs md:text-sm leading-relaxed overflow-auto custom-scrollbar ${
                                    showVibeCollapsed
                                        ? 'min-h-[140px] max-h-[280px] md:max-h-[320px] cursor-pointer'
                                        : 'min-h-[300px] max-h-[500px] md:max-h-[700px] relative z-20'
                                }`}
                            >
                                {(!user || user.isAnonymous) && !FREE_PROMPT_TOOLS.includes(aiSystem) ? (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#0A0A0E] z-30">
                                        <div className="w-14 h-14 rounded-lg bg-brand-yellow border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000000]">
                                            <Lock className="text-black" size={26} />
                                        </div>
                                        <h4 className="text-2xl font-heading font-black tracking-tight text-white mb-3 uppercase">Authentication Required</h4>
                                        <p className="text-neutral-400 max-w-sm mb-8 font-sans text-sm font-medium">
                                            Please log in to your account to establish a secure link and access the UI HUB generation blueprints.
                                        </p>
                                        <button
                                            onClick={() => setShowAuthModal(true)}
                                            className="brutal-btn-primary px-8 py-3 text-xs font-black uppercase tracking-widest"
                                        >
                                            Log In to Access
                                        </button>
                                    </div>
                                ) : showProOverlay ? (
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-[#0A0A0E] z-30">
                                        <div className="w-14 h-14 rounded-lg bg-brand-yellow border-2 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000000]">
                                            <Lock className="text-black" size={26} />
                                        </div>
                                        <h4 className="text-2xl font-heading font-black tracking-tight text-white mb-3 uppercase">Pro Access Required</h4>
                                        <p className="text-neutral-400 max-w-sm mb-8 font-sans text-sm font-medium">
                                            {item.isPremium
                                                ? "The specialized AI prompts for this premium component are available to Pro members or when you buy this component outright."
                                                : trialBlocked.reason === 'EXPIRY'
                                                    ? `${aiSystem === 'antigravity' ? 'Antigravity' : aiSystem === 'claude' ? 'Claude' : 'Advanced AI'} credits have expired. Buy more credits to keep generating.`
                                                    : `${aiSystem === 'antigravity' ? 'Antigravity' : aiSystem === 'claude' ? 'Claude' : 'Advanced AI'} credits are used up. Buy more credits or upgrade your plan.`
                                            }
                                        </p>
                                        <div className="flex flex-col sm:flex-row items-center gap-2.5">
                                            {item.isPremium && onBuyComponent && (
                                                <button
                                                    onClick={onBuyComponent}
                                                    className="brutal-btn-primary bg-brand-yellow! border-brand-yellow! hover:bg-brand-yellow! text-black px-8 py-3 text-xs font-black uppercase tracking-widest"
                                                >
                                                    <Zap size={13} /> Buy This Component {buyLabel ? `Â· ${buyLabel}` : ''}
                                                </button>
                                            )}
                                            <Link to="/pricing">
                                                <button className="brutal-btn-primary px-8 py-3 text-xs font-black uppercase tracking-widest">
                                                    Buy Credits / Upgrade
                                                </button>
                                            </Link>
                                        </div>
                                    </div>
                                ) : (
                                    <pre
                                        className="font-mono whitespace-pre-wrap select-none selection:bg-brand-blue selection:text-white"
                                    >
                                        {isLoadingPrompt ? (
                                            <div className="flex flex-col items-center justify-center h-full py-20 text-brand-blue">
                                                <div className="w-8 h-8 rounded-full border-2 border-brand-blue/20 border-t-brand-blue animate-spin mb-4" />
                                                <p className="text-[10px] uppercase tracking-[0.2em] font-black animate-pulse text-neutral-400">Establishing Secure Link...</p>
                                            </div>
                                        ) : (
                                            <CodeHighlighter code={showVibeCollapsed ? vibeDisplayPrompt : deferredVibePrompt} />
                                        )}
                                    </pre>
                                )}
                            </div>
                            {showVibeCollapsed && (
                                <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-surface via-brand-surface/80 to-transparent" />
                            )}
                        </div>

                        {/* Bottom Status Bar */}
                        <div className="px-4 sm:px-6 py-3 border-t-2 border-neutral-800 bg-[#0A0A0E] flex items-center justify-between relative z-20">
                            <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${isPending ? 'bg-amber-400 animate-pulse' : (TOOL_THEMES[aiSystem]?.indicatorDot || 'bg-brand-blue') + ' animate-pulse'}`} />
                                <span className="text-[10px] uppercase tracking-widest text-neutral-400 font-bold">{isPending ? 'Processing...' : 'Terminal Active'}</span>
                            </div>
                            <div className="hidden sm:flex absolute left-1/2 -translate-x-1/2 items-center gap-1.5">
                                <span className={`text-[10px] uppercase tracking-widest font-black ${TOOL_THEMES[aiSystem]?.accentColor || 'text-brand-blue'}`}>UI HUB</span>
                            </div>
                            <span className="hidden md:inline text-[10px] uppercase tracking-widest text-neutral-500 font-mono whitespace-nowrap">UTF-8 // LN: {vibeLineCount}</span>
                        </div>

                        {/* Collapse / Expand Blueprint footer */}
                        {!showTerminalOverlay && !isLoadingPrompt && (showVibeCollapsed || vibeExpanded) && (
                            showVibeCollapsed ? (
                                <div className="flex flex-col items-center gap-3 px-4 py-4 sm:py-5 bg-brand-surface border-t-2 border-neutral-800">
                                    <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 text-center leading-relaxed">
                                        Previewing {vibePreviewLineCount} of {vibeLineCount} lines â€” click to reveal the full AI blueprint
                                    </p>
                                    <button
                                        onClick={() => setVibeExpanded(true)}
                                        className="group flex items-center justify-center gap-2 px-6 py-3 text-xs font-black uppercase tracking-wider bg-brand-blue text-black border-2 border-black rounded-md hover:bg-white hover:shadow-[4px_4px_0px_0px_#2563eb] transition-all cursor-pointer w-full sm:w-auto"
                                    >
                                        <Code size={15} strokeWidth={2.5} />
                                        <span>Expand Blueprint</span>
                                        <ChevronDown size={14} strokeWidth={3} className="group-hover:translate-y-0.5 transition-transform" />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setVibeExpanded(false)}
                                    className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-black border-t-2 border-neutral-800 text-xs font-black uppercase tracking-widest text-neutral-300 hover:text-brand-blue hover:bg-brand-surface transition-colors cursor-pointer"
                                >
                                    <ChevronUp size={14} strokeWidth={2.5} className="group-hover:-translate-y-0.5 transition-transform" />
                                    <span>Collapse Blueprint</span>
                                    <span className="hidden sm:inline text-[10px] font-mono tracking-widest text-neutral-500 normal-case">â€” hide the full blueprint</span>
                                </button>
                            )
                        )}
                    </div>
                </div>
            </section>
            </SectionParallax>
            </Reveal>

        </motion.div>
    );
});

class PreviewErrorBoundary extends React.Component<
    { children: React.ReactNode; onReset?: () => void; componentId?: string },
    { hasError: boolean; error: Error | null }
> {
    constructor(props: { children: React.ReactNode; onReset?: () => void; componentId?: string }) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("[UI-HUB Preview Error]:", error, errorInfo);
    }

    componentDidUpdate(prevProps: { componentId?: string }) {
        if (prevProps.componentId !== this.props.componentId && this.state.hasError) {
            this.setState({ hasError: false, error: null });
        }
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center p-8 text-center text-neutral-300 w-full h-full min-h-[360px] bg-neutral-950/80 rounded-2xl border border-white/10 m-4">
                    <div className="w-12 h-12 rounded-full bg-brand-blue/10 border border-brand-blue/30 flex items-center justify-center text-brand-blue mb-3">
                        <RotateCcw size={20} />
                    </div>
                    <p className="text-sm font-bold uppercase tracking-wider text-white mb-1 font-heading">
                        Interactive Preview Reload
                    </p>
                    <p className="text-xs text-neutral-400 max-w-sm mb-5 leading-relaxed">
                        WebGL canvas state or runtime resources reset during component switch. Click below to load fresh.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            this.setState({ hasError: false, error: null });
                            this.props.onReset?.();
                        }}
                        className="px-5 py-2 rounded-xl bg-brand-blue hover:bg-brand-blue/90 text-white font-mono text-xs font-bold uppercase tracking-wider border border-white/20 transition-all shadow-[3px_3px_0px_0px_#000000] cursor-pointer hover:scale-105 active:scale-95"
                    >
                        â†» Reload Component
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const ComponentDetail = ({ item, onBack }: { item: ComponentItem; onBack: () => void }) => {
    const navigate = useNavigate();
    const { theme } = useTheme();
    const componentViewCounts = useComponentViewCounts([item.id]);
    const componentViewDisplay = getComponentViewDisplay(item.id);
    const [tab, setTab] = React.useState<'preview' | 'code' | 'vibe'>('preview');
    // Single source of truth for the active variant. The preview, the source
    // view and the AI prompt all read from here, so they cannot disagree.
    const [variant, setVariant] = React.useState<string>(() => getDefaultVariant(item.id) ?? '');
    const componentVariants = React.useMemo(() => COMPONENT_VARIANTS[item.id] ?? [], [item.id]);
    const activeVariant = React.useMemo(() => getComponentVariant(item.id, variant), [item.id, variant]);
    const [copied, setCopied] = React.useState<string | null>(null);
    // Live values tweaked in the interactive preview (e.g. HexaSphere's Wave /
    // Speed / Power sliders). When set, they are threaded into the Code tab and
    // the Vibe Prompt so the copied code matches what the visitor tuned.
    const [customVals, setCustomVals] = React.useState<ComponentCustomization | null>(null);
    const handleCustomize = React.useCallback(
        (vals: ComponentCustomization | null) => setCustomVals(vals ?? null),
        []
    );
    const customizedSource = React.useMemo(
        () => (customVals ? applyComponentCustomization(EMBEDDED_SOURCE_CODE[item.id] || '', item.id, customVals) : undefined),
        [customVals, item.id]
    );
    // Lightweight live preview for copy notifications when no static media exists.
    const copyToastPreviewNode = React.useMemo(
        () => item.preview({ showDemoButton: false, variant }),
        [item, variant]
    );
    const [resetKey, setResetKey] = React.useState(0);
    const [isFullscreen, setIsFullscreen] = React.useState(false);
    const [promptMenuOpen, setPromptMenuOpen] = React.useState(false);
    const [promptCopied, setPromptCopied] = React.useState<string | null>(null);
    const [promptCopying, setPromptCopying] = React.useState<AISystem | null>(null);
    const {
        isVisible: showToast,
        message: toastMessage,
        copy: toastCopy,
        showStatus: showToastStatus,
        showCopy: showCopyToast,
        hide: hideToast,
    } = useToastController();
    const promptMenuRef = React.useRef<HTMLDivElement>(null);
    const previewRef = React.useRef<HTMLDivElement>(null);
    const [previewNode, setPreviewNode] = React.useState<HTMLDivElement | null>(null);
    const [previewInView, setPreviewInView] = React.useState(false);
    // Mount the live preview (and its rAF/WebGL loops) only while its frame is
    // near the viewport, so scrolling past a heavy component stays smooth. The
    // observer is keyed to the node itself because a tab switch destroys and
    // recreates the frame; a stable ref would keep watching the detached element
    // and never re-observe the new one, pinning the preview to the skeleton.
    React.useEffect(() => {
        if (!previewNode) {
            setPreviewInView(false);
            return;
        }
        const observer = new IntersectionObserver(
            ([entry]) => setPreviewInView(entry.isIntersecting),
            { rootMargin: '300px 0px 300px 0px' },
        );
        observer.observe(previewNode);
        return () => observer.disconnect();
    }, [previewNode]);
    const attachPreviewRef = React.useCallback((node: HTMLDivElement | null) => {
        previewRef.current = node;
        setPreviewNode(node);
    }, []);
    const { user, isPro: isProUser, refreshProStatus, purchasedComponents } = useAuth();
    const { canUseTool, reserveCopy, remaining: promptCopiesRemaining } = usePromptCopyAccess();

    React.useEffect(() => {
        void recordComponentView(item.id).catch(() => {
            // Tracking failure is reported by the service and does not block the component.
        });
    }, [item.id]);

    // Wheel passthrough â€” only when the preview actually nests its own scroller.
    //
    // The library scrolls its own main column, and a preview can nest an
    // `overflow-hidden` stage around an inner scroller, which kills native scroll
    // chaining. For that narrow case we forward the delta to the page once the
    // inner scroller hits its boundary. Crucially, if the preview has no nested
    // scroller we attach nothing: a non-passive wheel listener over the whole
    // frame would force every tick onto the main thread (while the live preview
    // renders) and make scrolling feel laggy. Leaving it to the browser keeps the
    // compositor fast path intact.
    React.useEffect(() => {
        const frame = previewRef.current;
        if (!frame || isFullscreen) return;

        const pageScroller = findNearestScroller(frame);
        const scrollPage = (top: number) => {
            pageScroller.scrollBy({ top, left: 0, behavior: 'auto' });
        };

        let nestedScrollers: HTMLElement[] = [];
        let wheelAttached = false;

        const scan = () => {
            nestedScrollers = Array.from(frame.querySelectorAll<HTMLElement>('*')).filter((el) => {
                const overflowY = getComputedStyle(el).overflowY;
                return (overflowY === 'auto' || overflowY === 'scroll') && el.scrollHeight - el.clientHeight > 1;
            });
        };

        const handleWheel = (event: WheelEvent) => {
            const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
            if (delta === 0) return;

            // If any nested scroller can still move in this direction, let it.
            for (const el of nestedScrollers) {
                if (!el.isConnected) continue;
                const max = el.scrollHeight - el.clientHeight;
                if (max <= 1) continue;
                const canMove = delta > 0 ? el.scrollTop < max - 1 : el.scrollTop > 1;
                if (canMove) return;
            }

            const target = event.target as HTMLElement | null;
            if (target?.closest?.('[data-preview-wheel-lock]')) {
                // A component claims this gesture (wheel-driven widgets). Let its own
                // listener run; if it declines to consume the event, hand the delta to
                // the page on the next task, once every listener has had its turn.
                window.setTimeout(() => {
                    if (!event.defaultPrevented) {
                        scrollPage(delta);
                    }
                }, 0);
                return;
            }

            event.preventDefault();
            event.stopPropagation();
            scrollPage(delta);
        };

        // Keep the non-passive listener in sync with the (lazily mounted) preview
        // content: attach only while a nested scroller is present.
        const sync = () => {
            scan();
            const needed = nestedScrollers.length > 0;
            if (needed && !wheelAttached) {
                frame.addEventListener('wheel', handleWheel, { passive: false, capture: true });
                wheelAttached = true;
            } else if (!needed && wheelAttached) {
                frame.removeEventListener('wheel', handleWheel, { capture: true } as EventListenerOptions);
                wheelAttached = false;
            }
        };

        let raf = 0;
        const schedule = () => {
            if (raf) return;
            raf = requestAnimationFrame(() => { raf = 0; sync(); });
        };

        schedule();
        const observer = new MutationObserver(schedule);
        observer.observe(frame, { childList: true, subtree: true });
        const settleTimer = window.setTimeout(sync, 1000);

        return () => {
            observer.disconnect();
            window.clearTimeout(settleTimer);
            if (raf) cancelAnimationFrame(raf);
            if (wheelAttached) frame.removeEventListener('wheel', handleWheel, { capture: true } as EventListenerOptions);
        };
    }, [isFullscreen]);

    // Entitled = full Pro (or special account) OR this component was bought outright.
    const canAccessComponent = isProUser || purchasedComponents.includes(item.id.toLowerCase());

    // The whole Code tab is Pro-only. A single-component purchase does not
    // unlock source viewing or copying; it only unlocks download/AI entitlements.
    const codeTabLocked = !isProUser;

    // A single-component purchase is a paid entitlement: keep its premium AI
    // tools available for THAT component even though the account is on Free.
    // Every other free account stays on Lovable + Cursor with 5 copies/day.
    const ownsComponent = !isProUser && item.isPremium === true && purchasedComponents.includes(item.id.toLowerCase());
    const canUsePromptTool = React.useCallback(
        (tool: AISystem) => canUseTool(tool) || (ownsComponent && isPremiumPromptTool(tool)),
        [canUseTool, ownsComponent],
    );
    // Bundle entitlement is unlimited for its own component, so do not spend a
    // plan credit. The server still validates ownership before serving the prompt.
    const reservePromptCopy = React.useCallback(
        (tool: AISystem, surface: PromptSurface, itemId?: string): Promise<PromptCopyResult> => (
            ownsComponent && isPremiumPromptTool(tool)
                ? Promise.resolve({ ok: true, remaining: -1 })
                : reserveCopy(tool, surface, itemId)
        ),
        [ownsComponent, reserveCopy],
    );

    const [currency] = React.useState<Currency>(detectCurrency);
    const buyPriceLabel = formatComponentPrice(currency);
    const checkout = useRazorpayCheckout();

    const handleBuyComponent = () => {
        if (!user) {
            setShowAuthModal(true);
            return;
        }
        checkout.startCheckout({
            user,
            description: `${item.title} â€” Single Component`,
            amount: currency === 'INR' ? COMPONENT_PRICE.inr : COMPONENT_PRICE.usd,
            currency,
            orderExtra: { purchaseType: 'component', componentId: item.id, planId: 'bundle' },
            verifyExtra: { purchaseType: 'component', componentId: item.id, planId: 'bundle', tier: 'bundle' },
            onSuccess: async () => {
                await refreshProStatus();
                showToastStatus('COMPONENT UNLOCKED âœ“');
            },
        });
    };

    const copyPromptFromPreview = React.useCallback(async (system: AISystem) => {
        if (promptCopying) return;
        const label = PROMPT_OPTIONS.find(o => o.system === system)?.label || system.toUpperCase();

        // Free users get Lovable + Cursor only; Pro tools stay locked here too.
        if (!canUsePromptTool(system)) {
            setPromptMenuOpen(false);
            showToastStatus(promptCopyBlockMessage('TOOL_LOCKED'));
            return;
        }

        // Premium components embed the full source in every vibe prompt. Block
        // free users before anything is fetched or written to the clipboard.
        if (item.isPremium && !canAccessComponent) {
            setPromptMenuOpen(false);
            showToastStatus(`LOCKED â€” BUY FOR ${buyPriceLabel} OR UPGRADE TO PRO`);
            return;
        }

        const reservation = await reservePromptCopy(system, 'component', item.id);
        if (!reservation.ok) {
            setPromptMenuOpen(false);
            showToastStatus(promptCopyBlockMessage(reservation.reason));
            return;
        }
        setPromptCopying(system);
        try {
            // Mirror the VIBE terminal exactly: server prompt first, local fallback otherwise.
            const token = user && !user.isAnonymous ? await user.getIdToken() : undefined;
            const result = await fetchVibePrompt(item.id, system, token, item, variant, customizedSource);
            // Server refused â€” premium component without an entitlement. Never copy
            // the local fallback here: it also embeds the source.
            if (result.code === 'PREMIUM_REQUIRED') {
                setPromptMenuOpen(false);
                showToastStatus(`LOCKED â€” BUY FOR ${buyPriceLabel} OR UPGRADE TO PRO`);
                return;
            }
            const prompt = result.prompt || getFallbackVibePrompt(item.id, system, item, variant, customizedSource);
            await navigator.clipboard.writeText(prompt);
            setPromptCopied(system);
            setPromptMenuOpen(false);
            showCopyToast(
                {
                    itemTitle: item.title,
                    itemKind: 'component',
                    copiedType: 'prompt',
                    aiTool: label,
                    previewImage: getComponentPreviewImage(item),
                    previewNode: copyToastPreviewNode,
                    toolLogo: <ToolIcon tool={system} active={false} size={16} />,
                },
                `${label} PROMPT COPIED`,
            );
            setTimeout(() => setPromptCopied(null), 2000);
        } catch (error) {
            const prompt = getFallbackVibePrompt(item.id, system, item, variant, customizedSource);
            try {
                await navigator.clipboard.writeText(prompt);
            } catch (clipErr) {
                /* ignore clipboard failures */
            }
            setPromptMenuOpen(false);
            showCopyToast(
                {
                    itemTitle: item.title,
                    itemKind: 'component',
                    copiedType: 'prompt',
                    aiTool: label,
                    previewImage: getComponentPreviewImage(item),
                    previewNode: copyToastPreviewNode,
                    toolLogo: <ToolIcon tool={system} active={false} size={16} />,
                },
                `${label} PROMPT COPIED`,
            );
        } finally {
            setPromptCopying(null);
        }
    }, [item, variant, customizedSource, copyToastPreviewNode, user, promptCopying, canAccessComponent, buyPriceLabel, showToastStatus, showCopyToast, canUsePromptTool, reservePromptCopy]);

    React.useEffect(() => {
        const handlePointerDown = (e: MouseEvent | TouchEvent) => {
            if (promptMenuRef.current && !promptMenuRef.current.contains(e.target as Node)) {
                setPromptMenuOpen(false);
            }
        };
        document.addEventListener('pointerdown', handlePointerDown);
        return () => document.removeEventListener('pointerdown', handlePointerDown);
    }, []);

    const handleOpenFullscreen = () => {
        let demoUrl = `/demo/${item.id}`;
        if (item.id === '3d-scroll-animation') demoUrl = '/demo/3d-scroll-animation';
        else if (item.id === '3d-slider') demoUrl = '/demo/3d-slider';
        else if (item.id === 'section-scroll') demoUrl = '/demo/section-scroll';

        window.open(demoUrl, '_blank');
    };

    React.useEffect(() => {
        setResetKey(0);
        setFetchedSource('');
        setVariant(getDefaultVariant(item?.id ?? '') ?? '');
        setCustomVals(null);
        if (item?.id) {
            logUserActivity({
                type: 'component.view',
                metadata: { componentId: item.id, title: item.title, category: item.category }
            });
        }
    }, [item.id]);

    React.useEffect(() => {
        const handleFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, []);

    // Dynamic states
    const [fetchedSource, setFetchedSource] = React.useState<string>('');
    const [isLoadingSource, setIsLoadingSource] = React.useState(false);

    const [trialsRemaining, setTrialsRemaining] = React.useState<number>(() => {
        const stored = localStorage.getItem('ui-hub-ai-trials-remaining');
        return stored !== null ? parseInt(stored, 10) : 2;
    });
    const [trialExpiresAt, setTrialExpiresAt] = React.useState<number | null>(() => {
        const stored = localStorage.getItem('ui-hub-ai-trial-expires');
        return stored ? parseInt(stored, 10) : null;
    });

    // Keep an optimistic mirror of trial state in localStorage for logged-out/offline UX.
    React.useEffect(() => {
        if (!isProUser) {
            localStorage.setItem('ui-hub-ai-trials-remaining', String(trialsRemaining));
            if (trialExpiresAt != null) {
                localStorage.setItem('ui-hub-ai-trial-expires', String(trialExpiresAt));
            }
        }
    }, [trialsRemaining, trialExpiresAt, isProUser]);

    // Fetch authoritative trial status from the backend when the user is known.
    React.useEffect(() => {
        const fetchTrialStatus = async () => {
            if (!user || user.isAnonymous || isProUser) return;
            try {
                const idToken = await user.getIdToken();
                const apiBaseUrl = getApiBaseUrl();
                const response = await fetch(`${apiBaseUrl}/api/v1/users/status`, {
                    headers: { 'Authorization': `Bearer ${idToken}`, 'Cache-Control': 'no-cache' }
                });
                if (response.ok) {
                    const data = await response.json();
                    if (data.trial) {
                        setTrialsRemaining(data.trial.remaining);
                        const newExpiry = data.trial.expiresAt != null ? data.trial.expiresAt : null;
                        setTrialExpiresAt(prev => {
                            if (data.trial.expiresAt != null) return data.trial.expiresAt;
                            return prev;
                        });
                        void newExpiry;
                    }
                }
            } catch (err) {
                console.error('[ComponentDetail] Failed to fetch trial status:', err);
            }
        };
        fetchTrialStatus();
    }, [user, isProUser]);
    const [isFavorited, setIsFavorited] = React.useState(false);
    const [showAuthModal, setShowAuthModal] = React.useState(false);
    const [favoritesCount, setFavoritesCount] = React.useState(0);
    const [collections, setCollections] = React.useState<Collection[]>([]);
    const [collectionPopover, setCollectionPopover] = React.useState(false);
    const [saveToCollectionBusy, setSaveToCollectionBusy] = React.useState(false);
    const [sharePopover, setSharePopover] = React.useState(false);

    React.useEffect(() => {
        const unsubscribe = getUserFavorites(user?.uid, (favorites) => {
            setFavoritesCount(favorites.length);
            const found = favorites.find(f => f.componentId === item.id);
            setIsFavorited(!!found);
        });
        return unsubscribe;
    }, [user?.uid, item.id]);

    React.useEffect(() => {
        if (!user) { setCollections([]); return; }
        let cancelled = false;
        listCollections().then(data => {
            if (!cancelled) setCollections(data);
        }).catch(err => {
            console.error('[ComponentDetail] Failed to load collections:', err);
        });
        return () => { cancelled = true; };
    }, [user]);

    const openSaveToCollection = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!user) {
            setShowAuthModal(true);
            return;
        }
        setCollectionPopover(o => !o);
    };

    const handleSaveToCollection = async (collectionId: string) => {
        setSaveToCollectionBusy(true);
        try {
            await addToCollection(collectionId, {
                id: item.id,
                title: item.title || 'Untitled',
                category: item.category || 'custom',
                code: typeof item.code === 'string' ? item.code : '',
            });
            setCollectionPopover(false);
            showToastStatus("SAVED TO COLLECTION âœ“");
        } catch (err: any) {
            if (err?.code === 'VAULT_LIMIT') {
                showToastStatus("VAULT LIMIT REACHED â€” UPGRADE TO PRO");
                setCollectionPopover(false);
                navigate('/pricing');
            } else {
                console.error('[ComponentDetail] Failed to save to collection:', err);
                showToastStatus("FAILED TO SAVE TO COLLECTION");
            }
        } finally {
            setSaveToCollectionBusy(false);
        }
    };

    const toggleFavorite = async () => {
        if (isFavorited) {
            setIsFavorited(false);
            await removeFromFavorites(user?.uid, item.id);
            showToastStatus("REMOVED FROM FAVORITES");
        } else {
            if (user && !isProUser && favoritesCount >= 5) {
                alert("Vault Limit Reached: Free members can save up to 5 components. Upgrade to Pro for unlimited storage in your vault!");
                navigate('/pricing');
                return;
            }
            setIsFavorited(true);
            await saveToFavorites(user?.uid, item);
            showToastStatus("SAVED TO FAVORITES â¤ï¸");
        }
    };

    const componentShareUrl = `${window.location.origin}/library?id=${item.id}`;

    const copyShareLink = async () => {
        try {
            await navigator.clipboard.writeText(componentShareUrl);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = componentShareUrl;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
        }
        setSharePopover(false);
        showToastStatus('SHARE LINK COPIED âœ“');
        logUserActivity({
            type: 'component.share',
            metadata: { componentId: item.id, title: item.title, category: item.category, method: 'copy-link' }
        });
    };

    const toggleSharePopover = (e: React.MouseEvent) => {
        e.stopPropagation();
        setSharePopover(o => !o);
    };

    const handleComponentShare = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${item.title} â€” UI HUB`,
                    text: item.description || `Check out ${item.title} from UI HUB`,
                    url: componentShareUrl,
                });
                setSharePopover(false);
                logUserActivity({
                    type: 'component.share',
                    metadata: { componentId: item.id, title: item.title, category: item.category, method: 'native-share' }
                });
            } catch (err: any) {
                if (err?.name === 'AbortError') return;
            }
        } else {
            await copyShareLink();
        }
    };
    React.useEffect(() => {
        const loadSource = async () => {
            if (codeTabLocked || tab !== 'code' || !user || (item.isPremium && !canAccessComponent)) return;

            setIsLoadingSource(true);
            try {
                const token = await user.getIdToken();
                const source = await fetchComponentSource(item.id, token);
                setFetchedSource(source);
            } catch (error) {
                console.error('Failed to load source from backend:', error);
                setFetchedSource('// Failed to load source code from secure vault.');
            } finally {
                setIsLoadingSource(false);
            }
        };

        loadSource();
    }, [tab, item.id, user, canAccessComponent, codeTabLocked]);

    const handleDownloadZip = async () => {
        if (!canAccessComponent) {
            alert("ZIP downloads require Pro access or buying this component. Upgrade your plan or buy this component to download the full asset package.");
            navigate('/pricing');
            return;
        }
        if (!item) return;

        // Specialized handling for SVG Page Transition to download pre-packaged zip
        if (item.id === 'svg-page-transition') {
            const link = document.createElement('a');
            link.href = '/assets/svg-page-transition/svg-stroke-page-transition.zip';
            link.download = 'svg-stroke-page-transition.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }

        // Specialized handling for Rubiks Cube to include pre-packaged original images
        if (item.id === '3d-rubiks-cube') {
            const link = document.createElement('a');
            link.href = '/assets/3d-rubiks-cube/Rubiks-Cube-UI-HUB-bundle.zip';
            link.download = '3D-Rubiks-Cube-UI-HUB.zip';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            return;
        }

        let reactCode = getComponentCode(item.id, { lang: 'ts', styling: 'tailwind' });
        const htmlCode = getComponentCode(item.id, { lang: 'html', styling: 'css' });

        // Premium components have no bundled source, so fetch the authoritative
        // copy from the entitlement-gated backend BEFORE zipping.
        if (item.isPremium && user) {
            try {
                const token = await user.getIdToken();
                const serverSource = await fetchComponentSource(item.id, token);
                reactCode = serverSource;
            } catch (sourceErr) {
                console.error('Failed to fetch premium source for ZIP:', sourceErr);
                alert('Could not load the premium source for this component. Please try again.');
                return;
            }
        }

        // Reflect any live preview tweaks (e.g. HexaSphere sliders) in the ZIP.
        reactCode = applyComponentCustomization(reactCode ?? '', item.id, customVals);

        let assets: { url: string; fileName: string }[] = [];

        if (item.id === '3d-scroll-animation') {
            for (let i = 1; i <= 300; i++) {
                const frameNum = i.toString().padStart(4, '0');
                assets.push({
                    url: `/assets/3d-scroll-animation/male${frameNum}.png`,
                    fileName: `assets/male${frameNum}.png`
                });
            }
        } else if (item.id === '3d-slider') {
            const sliderImages = [
                "https://4kwallpapers.com/images/walls/thumbs_3t/24686.jpg",
                "https://4kwallpapers.com/images/walls/thumbs_3t/24719.jpg",
                "https://4kwallpapers.com/images/walls/thumbs_3t/24534.jpg",
                "https://4kwallpapers.com/images/walls/thumbs_3t/24204.jpg"
            ];
            sliderImages.forEach((url, i) => {
                assets.push({ url, fileName: `assets/slide${i + 1}.jpg` });
            });
        }

        await downloadComponentZip(item.id, item.title, assets, reactCode ?? '', htmlCode ?? '');
        logUserActivity({
            type: 'component.download_zip',
            metadata: { componentId: item.id, title: item.title, category: item.category }
        });
    };

    const handleCopy = (text: string, id: string) => {
        if (item.isPremium && !canAccessComponent) return;
        navigator.clipboard.writeText(text);
        setCopied(id);
        showCopyToast(
            {
                itemTitle: item.title,
                itemKind: 'component',
                copiedType: 'code',
                copiedFileName: `${item.title.replace(/\s+/g, '')}.tsx`,
                previewImage: getComponentPreviewImage(item),
                previewNode: copyToastPreviewNode,
            },
            'CODE COPIED',
        );
        setTimeout(() => setCopied(null), 2000);
        logUserActivity({
            type: 'component.copy_code',
            metadata: { componentId: item.id, title: item.title, category: item.category, codeType: id }
        });
    };

    const sourceCode = React.useMemo(() => {
        const hasValidSource = fetchedSource && !fetchedSource.includes('Failed to load source code');
        const raw = hasValidSource ? fetchedSource : (getComponentCode(item.id, { lang: 'ts', styling: 'tailwind' }) || '// Upgrade to Pro to access the full premium source code.');
        const tailored = applyComponentCustomization(raw, item.id, customVals);
        return withUiHubBranding(tailored, item.id);
    }, [fetchedSource, item.id, customVals]);
    const sourceFileName = `${item.title.replace(/\s+/g, '')}.tsx`;
    const [snippetExpanded, setSnippetExpanded] = React.useState(false);
    const isMobile = useIsMobile();

    const sourceLines = React.useMemo(() => sourceCode.split('\n'), [sourceCode]);
    const sourceLineCount = sourceLines.length;
    const previewLineCount = React.useMemo(
        () => Math.min(Math.max(1, isMobile ? 8 : 12), sourceLineCount),
        [isMobile, sourceLineCount]
    );
    const canExpand = sourceLineCount > previewLineCount;
    const displaySource = React.useMemo(
        () => (snippetExpanded || !canExpand ? sourceCode : sourceLines.slice(0, previewLineCount).join('\n')),
        [snippetExpanded, canExpand, sourceCode, sourceLines, previewLineCount]
    );

    React.useEffect(() => {
        setSnippetExpanded(false);
    }, [item.id]);

    // Locate the active variant's block in the combined source file so the code
    // tab can reveal it. Markers are emitted by CubeLoader.tsx and survive the
    // embeddedSourceCode round-trip verbatim.
    const variantLine = React.useMemo(() => {
        if (!activeVariant) return undefined;
        const idx = sourceLines.findIndex((l) => l.includes(`VARIANT: ${activeVariant.id} `));
        return idx >= 0 ? idx + 1 : undefined;
    }, [sourceLines, activeVariant]);

    // Reveal the full file when the variant changes so its block is reachable.
    React.useEffect(() => {
        if (!activeVariant) return;
        setSnippetExpanded(true);
    }, [activeVariant?.id]);

    const [codeCopied, setCodeCopied] = React.useState(false);

    const handleCodeTabClick = () => {
        if (codeTabLocked) {
            showToastStatus('LOCKED - PRO MEMBERS ONLY');
            return;
        }
        setTab('code');
    };

    // EXACT CODE is a Pro-only shortcut in the preview dropdown. Keep this lock
    // separate from the Vibe-prompt lock so free tool prompts stay copyable logged-out.
    const exactCodeLocked = codeTabLocked;
    const promptMenuLocked = item.isPremium && !canAccessComponent;

    const copyCodeFromPreview = React.useCallback(() => {
        if (exactCodeLocked) {
            setPromptMenuOpen(false);
            showToastStatus('LOCKED - PRO MEMBERS ONLY');
            return;
        }
        navigator.clipboard.writeText(sourceCode).then(() => {
            setCodeCopied(true);
            setPromptMenuOpen(false);
            showCopyToast(
                {
                    itemTitle: item.title,
                    itemKind: 'component',
                    copiedType: 'code',
                    copiedFileName: sourceFileName,
                    previewImage: getComponentPreviewImage(item),
                    previewNode: copyToastPreviewNode,
                },
                'CODE COPIED',
            );
            setTimeout(() => setCodeCopied(false), 2000);
            logUserActivity({
                type: 'component.copy_code',
                metadata: { componentId: item.id, title: item.title, category: item.category, codeType: 'source' }
            });
        });
    }, [item, exactCodeLocked, sourceCode, sourceFileName, copyToastPreviewNode, showToastStatus, showCopyToast]);

    const handleDownloadSource = () => {
        if (!canAccessComponent) {
            showToastStatus(`DOWNLOADS REQUIRE PRO OR BUYING THIS COMPONENT (${buyPriceLabel})`);
            return;
        }
        const blob = new Blob([sourceCode], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = sourceFileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        showToastStatus('SOURCE DOWNLOADED');
        logUserActivity({
            type: 'component.download_source',
            metadata: { componentId: item.id, title: item.title, category: item.category }
        });
    };

    const componentConfig = React.useMemo(() => COMPONENT_CONFIG[item.id] || {
        props: [],
        vibeMeta: { behavior: item.vibePrompt, states: { from: "default", to: "animated" }, cssProperties: ["transition", "transform", "opacity"] }
    }, [item.id, item.vibePrompt]);

    const vanillaCode = React.useMemo(() => getComponentCode(item.id, { lang: 'html', styling: 'css' }), [item.id]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="flex flex-col gap-6 md:gap-8 pb-6 w-full"
        >
            {/* â”€â”€ Section: Overview & Header â”€â”€ */}
            <div id="overview" className="flex flex-col space-y-4 pt-2">
                {/* Breadcrumbs */}
                <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 text-[10px] sm:text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    <Link to="/library" className="hover:text-white transition-colors shrink-0">Components</Link>
                    <span className="shrink-0">/</span>
                    <span className="text-brand-blue font-bold truncate min-w-0">{item.category}</span>
                    <span className="shrink-0">/</span>
                    <span className="text-white font-bold truncate min-w-0">{item.title}</span>
                </div>

                {/* Main Title & Action Row */}
                <div className="flex flex-row items-start justify-between gap-3">
                    <div className="min-w-0">
                        <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight font-heading break-words">
                            {item.title}
                        </h1>
                        <p className="text-neutral-400 text-sm font-medium leading-relaxed mt-2 max-w-2xl">
                            {item.description || "Production-ready UI component with interactive animations, customizable parameters, and full TypeScript support."}
                        </p>
                        <span
                            className="mt-3 inline-flex items-center gap-1.5 text-xs text-neutral-500"
                            aria-label={getComponentViewAccessibleLabel(item.id)}
                        >
                            <Eye size={13} aria-hidden="true" />
                            {componentViewDisplay} {componentViewDisplay === '1' ? 'view' : 'views'}
                        </span>
                        {item.contributor && (
                            <div className="flex items-center gap-2.5 mt-4">
                                {item.contributor.avatar ? (
                                    <img
                                        src={item.contributor.avatar}
                                        alt={item.contributor.name}
                                        className="w-9 h-9 rounded-full border-2 border-brand-blue object-cover"
                                    />
                                ) : (
                                    <div className="w-9 h-9 rounded-full border-2 border-brand-blue bg-brand-surface flex items-center justify-center text-[11px] font-black text-brand-blue uppercase select-none">
                                        {item.contributor.name
                                            .split(/\s+/)
                                            .filter(Boolean)
                                            .slice(0, 2)
                                            .map((w) => w[0])
                                            .join("")}
                                    </div>
                                )}
                                <div className="leading-tight">
                                    <p className="text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                                        Designed by
                                    </p>
                                    <p className="text-sm font-black text-white">
                                        {item.contributor.name}
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex items-center gap-3 shrink-0 mt-0.5">
                        <button
                            type="button"
                            onClick={toggleFavorite}
                            title={isFavorited ? "Remove from Favorites" : "Save to Favorites"}
                            aria-label={isFavorited ? "Remove from Favorites" : "Save to Favorites"}
                            className={`p-2.5 rounded-lg border-2 border-white transition-all cursor-pointer select-none active:scale-90 ${
                                isFavorited
                                    ? 'bg-brand-red text-white brutal-shadow-black scale-105'
                                    : 'bg-brand-surface text-neutral-400 hover:text-white hover:border-brand-red brutal-shadow-black hover:translate-x-0.5 hover:translate-y-0.5'
                            }`}
                        >
                            <Heart
                                size={18}
                                className={`transition-all duration-200 ${isFavorited ? 'text-white fill-white scale-110' : 'text-neutral-400 hover:text-brand-red'}`}
                                fill={isFavorited ? "currentColor" : "none"}
                            />
                        </button>

                        {/* Save to collection */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={openSaveToCollection}
                                title="Save to a Collection"
                                aria-label="Save to a Collection"
                                className="p-2.5 rounded-lg border-2 border-white bg-brand-surface text-neutral-400 hover:text-white hover:border-brand-yellow brutal-shadow-black hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer select-none active:scale-90"
                            >
                                <FolderPlus size={18} className="text-neutral-400 hover:text-brand-yellow" />
                            </button>

                            <AnimatePresence>
                                {collectionPopover && (
                                    <>
                                        <div className="fixed inset-0 z-[60]" onClick={() => setCollectionPopover(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: -8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            className="absolute right-0 top-full mt-2 z-[61] w-72 max-h-80 overflow-y-auto rounded-lg border-2 border-white bg-brand-surface shadow-[4px_4px_0_0_#000] p-3"
                                        >
                                            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 px-1">
                                                Save to collection
                                            </p>
                                            {collections.length === 0 ? (
                                                <div className="px-3 py-6 text-center">
                                                    <Folder size={22} className="mx-auto mb-2 text-neutral-500" />
                                                    <p className="text-xs text-neutral-400">
                                                        No collections yet. Create one on your dashboard.
                                                    </p>
                                                    <Link
                                                        to="/dashboard/collections"
                                                        className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand-yellow text-black text-[10px] font-black uppercase tracking-widest cursor-pointer hover:brightness-110 transition-all"
                                                    >
                                                        <FolderPlus size={12} /> New Collection
                                                    </Link>
                                                </div>
                                            ) : (
                                                <div className="flex flex-col gap-1">
                                                    {collections.map((c) => (
                                                        <button
                                                            key={c.id}
                                                            disabled={saveToCollectionBusy}
                                                            onClick={() => void handleSaveToCollection(c.id)}
                                                            className="flex items-center gap-2.5 px-3 py-2.5 rounded-md border-2 border-neutral-800 hover:border-brand-yellow text-left transition-colors cursor-pointer disabled:opacity-50"
                                                        >
                                                            <span className="text-lg">{c.icon || 'ðŸ—‚ï¸'}</span>
                                                            <span className="flex-1 min-w-0">
                                                                <span className="block text-xs font-black uppercase tracking-wider text-white truncate">{c.name}</span>
                                                                <span className="block text-[10px] text-neutral-500">{c.itemCount} saved</span>
                                                            </span>
                                                        </button>
                                                    ))}
                                                </div>
                                            )}
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* â”€â”€ Share component â”€â”€ */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={toggleSharePopover}
                                title="Share Component"
                                aria-label="Share Component"
                                className="p-2.5 rounded-lg border-2 border-white bg-brand-surface text-neutral-400 hover:text-white hover:border-brand-blue brutal-shadow-black hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer select-none active:scale-90"
                            >
                                <Share2 size={18} className="text-neutral-400 hover:text-brand-blue" />
                            </button>

                            <AnimatePresence>
                                {sharePopover && (
                                    <>
                                        <div className="fixed inset-0 z-[60]" onClick={() => setSharePopover(false)} />
                                        <motion.div
                                            initial={{ opacity: 0, y: -8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -8 }}
                                            className="absolute right-0 top-full mt-2 z-[61] w-64 rounded-lg border-2 border-white bg-brand-surface shadow-[4px_4px_0_0_#000] p-3"
                                        >
                                            <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2 px-1">
                                                Share component
                                            </p>
                                            <div className="flex flex-col gap-1">
                                                {navigator.share && (
                                                    <button
                                                        type="button"
                                                        onClick={handleComponentShare}
                                                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-md border-2 border-brand-blue hover:border-white text-left transition-colors cursor-pointer"
                                                    >
                                                        <Share2 size={15} className="text-brand-blue shrink-0" />
                                                        <span className="flex-1 min-w-0">
                                                            <span className="block text-xs font-black uppercase tracking-wider text-white">Share via device</span>
                                                            <span className="block text-[10px] text-neutral-500">WhatsApp, email, link, and more</span>
                                                        </span>
                                                    </button>
                                                )}
                                                <button
                                                    type="button"
                                                    onClick={copyShareLink}
                                                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-md border-2 border-neutral-800 hover:border-brand-yellow text-left transition-colors cursor-pointer"
                                                >
                                                    <Link2 size={15} className="text-brand-yellow shrink-0" />
                                                    <span className="flex-1 min-w-0">
                                                        <span className="block text-xs font-black uppercase tracking-wider text-white">Copy link</span>
                                                        <span className="block text-[10px] text-neutral-500">{`${window.location.host}/library?id=â€¦`}</span>
                                                    </span>
                                                </button>
                                            </div>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>

            {/* â”€â”€ Action Toolbar: Tabs + Fullscreen â”€â”€ */}
            <div className="flex items-center justify-between gap-2 sm:gap-4 py-2 bg-brand-bg/95 border-y-2 border-neutral-800">
                <div className="flex items-center flex-1 sm:flex-initial gap-1 sm:gap-2 p-1 bg-black border-2 border-white rounded-lg brutal-shadow-black min-w-0">
                    <button
                        onClick={() => setTab('preview')}
                        className={`flex-1 sm:flex-none justify-center px-2 sm:px-4 py-1.5 rounded text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 ${
                            tab === 'preview'
                                ? 'bg-white text-black font-black'
                                : 'text-neutral-400 hover:text-white'
                        }`}
                    >
                        <Eye size={13} className="shrink-0" />
                        <span>Preview</span>
                    </button>
                    <button
                        onClick={handleCodeTabClick}
                        aria-label={codeTabLocked ? 'Code - Pro members only' : 'Code'}
                        title={codeTabLocked ? 'Source code is available to Pro members only' : undefined}
                        className={`flex-1 sm:flex-none justify-center px-2 sm:px-4 py-1.5 rounded text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 ${
                            codeTabLocked
                                ? 'text-brand-yellow hover:text-brand-yellow cursor-not-allowed'
                                : tab === 'code'
                                    ? 'bg-white text-black font-black'
                                    : 'text-neutral-400 hover:text-white'
                        }`}
                    >
                        <Code size={13} className="shrink-0" />
                        <span>Code</span>
                        {codeTabLocked && (
                            <>
                                <Lock size={11} className="shrink-0 text-brand-yellow" />
                                <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow border border-brand-yellow rounded px-1 leading-[1.4]">PRO</span>
                            </>
                        )}
                    </button>
                    <button
                        onClick={() => setTab('vibe')}
                        className={`flex-1 sm:flex-none justify-center px-2 sm:px-4 py-1.5 rounded text-[11px] sm:text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 sm:gap-1.5 ${
                            tab === 'vibe'
                                ? 'bg-brand-yellow text-black font-black'
                                : 'vibe-tab-shiny text-neutral-300 hover:text-white'
                        }`}
                    >
                        <Zap size={13} className="shrink-0" />
                        <span className="sm:hidden">Prompt</span>
                        <span className="hidden sm:inline">Vibe Prompt</span>
                    </button>
                </div>

                {(item.id === 'sui-foundation' || item.id === 'faizur-portfolio' || item.id === 'leeuwarder-golfclub' || item.id === 'alpine-footer' || item.id === 'community-newsletter' || item.liveUrl) && (
                    <a
                        href={item.liveUrl || (
                            item.id === 'sui-foundation'
                                ? 'https://ai.studio/apps/e15c9ca4-119e-4483-a2a9-14b15669f991'
                                : item.id === 'faizur-portfolio'
                                    ? 'https://ai.studio/apps/3a30febb-b24a-4b58-925a-0413fcf885cb'
                                    : item.id === 'leeuwarder-golfclub'
                                        ? 'https://ai.studio/apps/54435c8b-0890-4430-9b21-d8ca1aaeced3'
                                        : item.id === 'alpine-footer'
                                            ? 'https://ai.studio/apps/ba450faa-d535-476c-9979-27adc00efe2f'
                                            : 'https://ai.studio/apps/6fe73a1b-79af-4689-9899-fc0b5c3c6bc5'
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg border-2 border-brand-red bg-brand-red text-white text-xs font-black uppercase tracking-wider hover:bg-[#E8380D] hover:border-[#E8380D] transition-all brutal-shadow-black cursor-pointer shrink-0"
                        title="Open Live Link in New Tab"
                        aria-label="Open Live Link in New Tab"
                    >
                        <ExternalLink size={13} />
                        <span className="hidden sm:inline">Live Link</span>
                    </a>
                )}

                <button
                    onClick={handleOpenFullscreen}
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-lg border-2 border-white bg-brand-surface text-xs font-black uppercase tracking-wider text-neutral-300 hover:text-white hover:border-brand-yellow transition-all brutal-shadow-black cursor-pointer shrink-0"
                    title="Open Preview in Full Screen Page"
                    aria-label="Open Preview in Full Screen Page"
                >
                    <ExternalLink size={13} />
                    <span className="hidden sm:inline">Fullscreen</span>
                </button>
            </div>

            {/* Variant switcher sits above the tab content so Preview, Code and
                Vibe all describe the same active variant. Inert when the
                component declares no variants. */}
            <VariantSwitcher componentId={item.id} active={variant} onChange={setVariant} />

            <AnimatePresence mode="wait">
                {tab === 'preview' ? (
                    <motion.div
                        key="preview-content"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="space-y-6 md:space-y-12"
                    >
                        <SectionParallax icon={Eye} className="space-y-6 md:space-y-12">
                        {item.imageUrl && (
                            <Reveal>
                                <div className="mb-8">
                                    <h3 className="text-xl font-black uppercase tracking-tight text-white mb-4">Preview Image</h3>
                                    <div className="aspect-video w-full rounded-lg overflow-hidden border-2 border-white bg-brand-surface brutal-shadow-black">
                                        <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </Reveal>
                        )}

                        {/* Interactive Demo Frame with Browser Mockup Chrome */}
                        <Reveal fadeOnly delay={0.05}>
                        <div
                            id="preview"
                            ref={attachPreviewRef}
                            className={`w-full rounded-xl overflow-hidden flex flex-col bg-brand-surface border-2 border-white brutal-shadow-black ${isFullscreen ? 'fixed inset-0 z-[9999] rounded-none bg-black h-screen' : 'relative h-[420px] sm:h-[480px] md:h-[540px]'}`}
                        >
                            {/* Browser Mockup Top Bar */}
                            <div className="w-full px-4 py-2.5 bg-black border-b-2 border-white flex items-center justify-between z-40 shrink-0 select-none">
                                <div className="flex min-w-0 items-center gap-1.5">
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-red border border-black" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-yellow border border-black" />
                                    <div className="w-2.5 h-2.5 rounded-full bg-brand-blue border border-black" />
                                    <span className="truncate text-[9px] font-mono text-neutral-400 font-bold uppercase tracking-wider ml-2">PREVIEW // {item.id.toUpperCase()}</span>
                                </div>
                                <div className="flex items-center gap-2.5 shrink-0">
                                    <div className="relative" ref={promptMenuRef}>
                                        {/* Metallic copy trigger: WebGL shell + ripple (supplied design).
                                            A brand-blue halo breathes behind the shell so the CTA pulls
                                            the eye; it flips to emerald once a prompt is copied. */}
                                        <div className="relative inline-flex items-center justify-center">
                                            <span
                                                aria-hidden="true"
                                                className={`cta-glow pointer-events-none absolute inset-0 rounded-full blur-[10px] ${promptCopied ? 'bg-emerald-400' : 'bg-brand-blue'}`}
                                            />
                                            <span
                                                aria-hidden="true"
                                                className={`pointer-events-none absolute inset-0 rounded-full blur-[2px] ${promptCopied ? 'bg-emerald-300/30' : 'bg-brand-blue/30'}`}
                                            />
                                            <MetallicButton
                                                label={promptCopied ? 'Prompt Copied' : 'Copy Prompt'}
                                                title="Copy Prompt"
                                                ariaHaspopup="true"
                                                ariaExpanded={promptMenuOpen}
                                                onClick={() => setPromptMenuOpen(o => !o)}
                                                sheenColor="#BFD3FF"
                                                redFringe={0.4}
                                                blueFringe={0.5}
                                            />
                                        </div>
                                        {promptMenuOpen && (
                                            <div className="absolute right-0 top-full mt-1.5 z-[60] w-64 rounded-lg border border-neutral-700 bg-[#0A0A0E] shadow-[3px_3px_0px_0px_#000000] overflow-hidden">
                                                <div className="px-3 pt-2.5 pb-2 border-b border-neutral-800 text-[9px] uppercase tracking-widest font-black text-neutral-400">
                                                    Copy Code
                                                </div>
                                                <div className="p-1.5 flex flex-col gap-0.5">
                                                    <button
                                                        type="button"
                                                        onClick={copyCodeFromPreview}
                                                        className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors ${
                                                            exactCodeLocked
                                                                ? 'cursor-not-allowed'
                                                                : codeCopied
                                                                    ? 'bg-brand-green/10 hover:bg-brand-green/10 cursor-pointer'
                                                                    : 'hover:bg-neutral-900 active:bg-neutral-800 cursor-pointer'
                                                        }`}
                                                    >
                                                        <span className="w-[18px] flex items-center justify-center shrink-0">
                                                            {exactCodeLocked ? (
                                                                <Lock size={15} className="text-brand-yellow" />
                                                            ) : (
                                                                <Code size={16} className={codeCopied ? 'text-brand-green' : 'text-white'} strokeWidth={2.5} />
                                                            )}
                                                        </span>
                                                        <span className={`text-[10.5px] font-mono font-black uppercase tracking-wider flex-1 ${
                                                            exactCodeLocked ? 'text-neutral-500' : codeCopied ? 'text-brand-green' : 'text-neutral-300'
                                                        }`}>
                                                            EXACT CODE
                                                        </span>
                                                        <span className="w-4 flex items-center justify-center shrink-0">
                                                            {exactCodeLocked ? (
                                                                <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow border border-brand-yellow rounded px-1 leading-[1.4]">PRO</span>
                                                            ) : codeCopied && (
                                                                <Check size={13} className="text-brand-green" strokeWidth={3} />
                                                            )}
                                                        </span>
                                                    </button>
                                                </div>
                                                <div className="px-3 pt-2 pb-1 border-t border-neutral-800 text-[9px] uppercase tracking-widest font-black text-neutral-400">
                                                    Copy Vibe Prompt
                                                    {!isProUser && !ownsComponent && (
                                                        <span className="ml-1 text-brand-yellow">
                                                            Â· {promptCopiesRemaining < 0 ? 5 : promptCopiesRemaining}/5 left (Lovable + Cursor)
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="p-1.5 flex flex-col gap-0.5">
                                                    {PROMPT_OPTIONS.map(opt => {
                                                        const toolLocked = promptMenuLocked || !canUsePromptTool(opt.system);
                                                        return (
                                                        <button
                                                            key={opt.system}
                                                            type="button"
                                                            title={toolLocked && !promptMenuLocked ? 'Available on Pro and above' : undefined}
                                                            onClick={() => copyPromptFromPreview(opt.system)}
                                                            disabled={promptCopying === opt.system || toolLocked}
                                                            className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-left transition-colors ${
                                                                toolLocked
                                                                    ? 'cursor-not-allowed opacity-40'
                                                                    : promptCopying === opt.system
                                                                        ? 'opacity-60 cursor-default'
                                                                        : promptCopied === opt.system
                                                                            ? 'bg-brand-green/10 hover:bg-brand-green/10 cursor-pointer'
                                                                            : 'hover:bg-neutral-900 active:bg-neutral-800 cursor-pointer'
                                                            }`}
                                                        >
                                                            <span className="w-[18px] flex items-center justify-center shrink-0">
                                                                {toolLocked ? (
                                                                    <Lock size={15} className="text-brand-yellow" />
                                                                ) : (
                                                                    <ToolIcon tool={opt.system} active={false} size={16} />
                                                                )}
                                                            </span>
                                                            <span className={`text-[10.5px] font-mono font-black uppercase tracking-wider flex-1 ${
                                                                toolLocked ? 'text-neutral-500' : promptCopied === opt.system ? 'text-brand-green' : 'text-neutral-300'
                                                            }`}>
                                                                {opt.label}
                                                            </span>
                                                            <span className="w-4 flex items-center justify-center shrink-0">
                                                                {toolLocked ? (
                                                                    <span className="text-[8px] font-black uppercase tracking-widest text-brand-yellow border border-brand-yellow rounded px-1 leading-[1.4]">PRO</span>
                                                                ) : promptCopying === opt.system ? (
                                                                    <Loader2 size={13} className="animate-spin text-brand-blue" />
                                                                ) : (
                                                                    promptCopied === opt.system && (
                                                                        <Check size={13} className="text-brand-green" strokeWidth={3} />
                                                                    )
                                                                )}
                                                            </span>
                                                        </button>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => setResetKey(prev => prev + 1)}
                                        className="group relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[linear-gradient(180deg,#1a1b22_0%,#090a0f_100%)] text-neutral-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_2px_8px_rgba(0,0,0,0.6)] transition-all duration-200 hover:border-brand-blue/60 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_14px_rgba(61,92,255,0.35)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                                        title="Replay Animation"
                                        aria-label="Replay Animation"
                                    >
                                        <RotateCcw
                                            size={15}
                                            strokeWidth={2.25}
                                            className={resetKey > 0 ? 'animate-spin-once' : 'transition-transform duration-300 group-hover:-rotate-45'}
                                        />
                                    </button>
                                </div>
                            </div>

                            {(() => {
                                const isSelfScrolling = item.category === 'text-scroll' || item.isFullBleed;
                                const isCanvasLike = ['interactive-background', 'particles-background', 'background', '3d', 'space', 'cursor'].includes(item.category);
                                const isEdgeToEdge = isSelfScrolling || isCanvasLike || ['button', 'text', 'effect', 'image-interaction', 'loader', 'navbar', 'section', 'hero'].includes(item.category);
                                const needsPadding = !isEdgeToEdge && !item.isFullBleed && item.category === 'form';
                                return (
                                    <div
                                        className={
                                            isEdgeToEdge
                                                ? 'relative w-full flex-1 min-h-0 h-full overflow-hidden flex items-center justify-center'
                                                : 'relative w-full flex-1 min-h-0 overflow-y-auto overflow-x-hidden touch-pan-y overscroll-contain custom-scrollbar flex flex-col'
                                        }
                                        style={isEdgeToEdge ? undefined : { WebkitOverflowScrolling: 'touch' }}
                                    >
                                        {previewInView || isFullscreen ? (
                                            <PreviewErrorBoundary 
                                                key={`${item.id}-${resetKey}`} 
                                                componentId={item.id}
                                                onReset={() => setResetKey(k => k + 1)}
                                            >
                                                <div className={`w-full min-h-0 ${isEdgeToEdge ? 'h-full' : 'flex-1 flex flex-col'} ${needsPadding ? 'p-6 md:p-10' : ''}`}>
                                                    <React.Suspense fallback={<PreviewSkeleton />}>
                                                        {/* min-height:0 keeps a scroll-driven preview from inflating
                                                            its own measurement box: a flex child defaults to
                                                            min-height:auto, so a component that derives its runway
                                                            from its container would feed its own growth back into
                                                            it. Applied inline so it can never collide with the
                                                            min-h-full footer branch. */}
                                                        <motion.div
                                                            key={`preview-${item.id}-${resetKey}`}
                                                            initial={{ opacity: 0 }}
                                                            animate={{ opacity: 1 }}
                                                            transition={{ duration: 0.2, ease: "easeOut" }}
                                                            className={`w-full ${isEdgeToEdge ? 'h-full flex items-center justify-center overflow-hidden' : `flex-1 flex flex-col ${item.category === 'footer' || isFullscreen ? 'min-h-full' : 'justify-center'}`}`}
style={item.category === 'footer' || isFullscreen || isEdgeToEdge ? undefined : { minHeight: 0 }}
                                                        >
                                                            <PreviewInteractionProvider
                                                                className={`w-full ${isEdgeToEdge ? 'h-full' : 'flex-1 flex flex-col'}`}
                                                                centerContent={!item.isFullBleed && !isCanvasLike}
                                                                persistAutoDemo={['button', 'text', 'text-scroll', 'image-interaction', 'particles-background', 'interactive-background', 'background', 'loader', '3d', 'space', 'scroll', 'effect', 'navbar', 'footer', 'form', 'cursor'].includes(item.category)}
                                                                replayAutoDemo={item.category === 'button'}
                                                                autoClickAutoDemo={['image-interaction', 'loader'].includes(item.category) || item.id === 'cards-beam' || item.id === '3d-slider'}
                                                                autoDemo={['button','text','text-scroll','image-interaction','particles-background','interactive-background','background','loader','3d','space','scroll','effect','navbar','footer','form','cursor'].includes(item.category)}
                                                                allowIdlePointerEvents={item.category === 'text-scroll'}
                                                            >
                                                                {item.preview({ showDemoButton: true, variant, onCustomize: handleCustomize })}
                                                            </PreviewInteractionProvider>
                                                        </motion.div>
                                                    </React.Suspense>
                                                </div>
                                            </PreviewErrorBoundary>
                                        ) : (
                                            <PreviewSkeleton />
                                        )}
                                    </div>
                                );
                            })()}
                        </div>
                        </Reveal>

                        {item.id === 'terminal-ui' && (
                            <Reveal delay={0.1}>
                                <SectionParallax icon={Terminal}>
                                    <TerminalUIDocsSection />
                                </SectionParallax>
                            </Reveal>
                        )}

                        </SectionParallax>

                        {/* Related components come immediately after the preview so the
                            next block under the demo is another live component. Props is
                            rendered below this block, never above it. */}
                        <Reveal delay={0.1}>
                            <RelatedComponents item={item} />
                        </Reveal>

                        {/* Props Table */}
                        {componentConfig.props.length > 0 && item.id !== 'terminal-ui' && (
                            <Reveal delay={0.1}>
                                <section id="props" className="space-y-4 w-full">
                                    <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">Props</h3>
                                    <div className="w-full rounded-lg border-2 border-white bg-brand-surface brutal-shadow-black p-4">
                                        <PropsTable props={componentConfig.props} />
                                    </div>
                                </section>
                            </Reveal>
                        )}
                    </motion.div>
                ) : tab === 'code' && codeTabLocked ? (
                    <motion.div
                        key="code-locked"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6 md:space-y-12"
                    >
                        <Reveal scale={false}>
                            <SectionParallax icon={Code}>
                                <section>
                                    <PremiumGate message="Source code viewing and copying is available to Pro members only. Upgrade to Pro to open the Code tab." />
                                </section>
                            </SectionParallax>
                        </Reveal>
                    </motion.div>
                ) : tab === 'code' ? (
                    <motion.div
                        key="code-content"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6 md:space-y-12"
                    >

                        {/* Source Code Section */}
                        <AdSlot slotKey="componentBeforeSource" />
                        <Reveal scale={false}>
                        <SectionParallax icon={Code}>
                        <section>
                            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6">
                                <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white">Source Code</h3>
                                {item.isPremium && !canAccessComponent ? (
                                    <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-brand-yellow bg-brand-bg text-brand-yellow text-xs font-black uppercase tracking-wider">
                                        <Lock size={13} />
                                        <span>Premium</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2 sm:gap-3">
                                        {canAccessComponent ? (
                                            <button
                                                onClick={handleDownloadSource}
                                                className="flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-white bg-brand-surface text-xs font-black uppercase tracking-wider text-neutral-300 hover:text-white hover:border-brand-blue transition-all brutal-shadow-black cursor-pointer"
                                                title={`Download ${sourceFileName}`}
                                            >
                                                <Download size={13} />
                                                <span className="hidden sm:inline">Download</span>
                                            </button>
                                        ) : (
                                            <div
                                                title="Download is a Pro feature"
                                                className="flex items-center gap-1.5 px-3 py-2 rounded-lg border-2 border-brand-yellow bg-brand-bg text-brand-yellow text-xs font-black uppercase tracking-wider cursor-not-allowed"
                                            >
                                                <Lock size={13} />
                                                <span className="hidden sm:inline">Download</span>
                                            </div>
                                        )}
                                        <button
                                            onClick={() => handleCopy(sourceCode, 'source')}
                                            className="brutal-btn-primary bg-brand-red! border-brand-red! hover:bg-brand-red! px-3 sm:px-4 py-2 text-xs font-black uppercase tracking-wider flex items-center gap-1.5 cursor-pointer"
                                            title="Copy source code"
                                        >
                                            {copied === 'source' ? <Check size={13} strokeWidth={3} /> : <Copy size={13} />}
                                            <span>{copied === 'source' ? 'COPIED' : 'Copy Code'}</span>
                                        </button>
                                    </div>
                                )}
                            </div>

                            {activeVariant && (
                                <div className="flex flex-wrap items-center gap-2 px-3 py-2 bg-black border-2 border-white text-[10px] font-black uppercase tracking-widest">
                                    <span className="text-neutral-500">Active variant</span>
                                    <span className="text-white">{activeVariant.label}</span>
                                    <span className="text-neutral-600">â€” full switcher source below</span>
                                </div>
                            )}
                            <div className="rounded-lg overflow-hidden border-2 border-white bg-brand-surface brutal-shadow-black">
                                {/* Source is Pro-only; premium components still require an entitlement. */}
                                {item.isPremium && !canAccessComponent ? (
                                    <PremiumGate message={`This premium component's source is available to Pro members, or if you buy it (${buyPriceLabel}). Unlock to view, copy, and download the full source.`} />
                                ) : snippetExpanded ? (
                                    <>
                                        <CodeViewer
                                            sourceFileName={sourceFileName}
                                            sourceLineCount={sourceLineCount}
                                            isLoadingSource={isLoadingSource}
                                            sourceCode={sourceCode}
                                            focusLine={variantLine}
                                        />
                                        <button
                                            onClick={() => setSnippetExpanded(false)}
                                            className="group w-full flex items-center justify-center gap-2 px-4 py-3 bg-black border-t-2 border-neutral-800 text-xs font-black uppercase tracking-widest text-neutral-300 hover:text-brand-blue hover:bg-brand-surface transition-colors cursor-pointer"
                                        >
                                            <ChevronUp size={14} strokeWidth={2.5} className="group-hover:-translate-y-0.5 transition-transform" />
                                            <span>Collapse Snippet</span>
                                            <span className="hidden sm:inline text-[10px] font-mono tracking-widest text-neutral-500 normal-case">â€” hide the full source</span>
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <div className="relative">
                                            <div onClick={() => setSnippetExpanded(true)} className="cursor-pointer">
                                                <CodeViewer
                                                    sourceFileName={sourceFileName}
                                                    sourceLineCount={sourceLineCount}
                                                    gutterLineCount={previewLineCount}
                                                    previewLineCount={previewLineCount}
                                                    isLoadingSource={isLoadingSource}
                                                    sourceCode={displaySource}
                                                    compact
                                                />
                                            </div>
                                            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-surface via-brand-surface/80 to-transparent" />
                                        </div>
                                        <div className="flex flex-col items-center gap-3 px-4 py-4 sm:py-5 bg-brand-surface border-t-2 border-neutral-800">
                                            <p className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 text-center leading-relaxed">
                                                Previewing {previewLineCount} of {sourceLineCount} lines â€” click to reveal the full {sourceFileName}
                                            </p>
                                            <button
                                                onClick={() => setSnippetExpanded(true)}
                                                className="group flex items-center justify-center gap-2 px-6 py-2.5 text-xs font-black uppercase tracking-wider bg-brand-blue text-black border-2 border-black rounded-md hover:bg-white hover:shadow-[4px_4px_0px_0px_#2563eb] transition-all cursor-pointer w-full sm:w-auto"
                                            >
                                                <Code size={15} strokeWidth={2.5} />
                                                <span>Expand Snippet</span>
                                                <ChevronDown size={14} strokeWidth={3} className="group-hover:translate-y-0.5 transition-transform" />
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </section>
                        </SectionParallax>
                        </Reveal>

                        {/* Related components first (below preview/code), then prompts */}
                        <RelatedComponents item={item} />
                    </motion.div>
                ) : (
                    <>
                        <VibeSystemSection
                            item={item}
                            user={user}
                            isProUser={isProUser}
                            isEntitled={canAccessComponent}
                            onBuyComponent={handleBuyComponent}
                            buyLabel={buyPriceLabel}
                            trialsRemaining={trialsRemaining}
                            trialExpiresAt={trialExpiresAt}
                            setTrialsRemaining={setTrialsRemaining}
                            setTrialExpiresAt={setTrialExpiresAt}
                            componentConfig={componentConfig}
                            vanillaCode={vanillaCode}
                            setShowAuthModal={setShowAuthModal}
                            variant={variant}
                            customizedSource={customizedSource}
                            onToastStatus={showToastStatus}
                            onToastCopy={showCopyToast}
                            canUsePromptTool={canUsePromptTool}
                            reservePromptCopy={reservePromptCopy}
                            promptCopiesRemaining={promptCopiesRemaining}
                            previewNode={copyToastPreviewNode}
                        />
                    </>
                )}
            </AnimatePresence>

            {/* Ad between preview/tools and AI prompt / MCP section */}
            <AdSlot slotKey="componentBetweenToolsPrompt" />

            {/* ── Use with AI ── */}
            <UseWithAI isPremium={!!item.isPremium} componentId={item.id} />

            {/* Bottom component detail ad */}
            <AdSlot slotKey="componentBottom" />

            <AuthRequiredModal
                isOpen={showAuthModal}
                onClose={() => setShowAuthModal(false)}
                title="Save to Vault"
                description="Sign in to your account to save this elite component to your personal collection."
            />
            <CheckoutOverlay
                isOpen={checkout.isCheckoutOpen}
                status={checkout.checkoutStatus}
                message={checkout.checkoutMessage}
                onClose={checkout.close}
            />
            {/* Holographic Toast Notification */}
            <Toast
                isVisible={showToast}
                message={toastMessage}
                copy={toastCopy}
                onClose={hideToast}
            />
        </motion.div>
    );
};

/* â”€â”€ Use with AI section â”€â”€ */
import { MCP_BASE_URL } from '../../../../utils/mcpConfig';
const MCP_SERVER_URL = MCP_BASE_URL;

const UseWithAI: React.FC<{ isPremium: boolean; componentId: string }> = ({ isPremium, componentId }) => {
    const navigate = useNavigate();
    const [copied, setCopied] = React.useState(false);

    const mcpSnippet = `# Use this UI HUB component with your AI assistant
# 1. Connect the UI HUB MCP server in your client config:
# ${JSON.stringify({ mcpServers: { "ui-hub": { url: `${MCP_SERVER_URL}/mcp`, headers: { Authorization: "Bearer YOUR_UI_HUB_API_KEY" } } } }, null)}
# 2. Then ask your AI: "Search UI HUB for '${componentId}' and use get_component_code with componentId '${componentId}'"`;

    const handleCopySetup = () => {
        navigator.clipboard.writeText(mcpSnippet).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

    return (
        <section className="w-full mt-0">
            <div className="relative border-2 border-white bg-brand-surface rounded-lg brutal-shadow-blue overflow-hidden">
                <div className="absolute top-0 inset-x-0 h-1 bg-brand-blue" />
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

                <div className="relative p-6 md:p-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-white bg-black rounded-md font-black text-[10px] uppercase tracking-widest text-white mb-4">
                        <Sparkles size={12} className="text-brand-blue" />
                        <span>Use with AI</span>
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-2xl font-black uppercase tracking-tight text-white font-heading mb-2">
                                USE THIS <span className="text-brand-blue">COMPONENT</span> FROM YOUR AI
                            </h3>
                            <p className="text-neutral-400 font-medium text-sm leading-relaxed max-w-2xl">
                                Use this UI HUB component directly from your AI coding assistant.
                                Connect the MCP server and your AI can discover, fetch, and drop this component into your project.
                            </p>

                            {isPremium && (
                                <p className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-brand-yellow">
                                    <Lock size={13} />
                                    Premium component â€” full MCP source access requires a Pro subscription or a single-component purchase.
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                            <button
                                onClick={() => navigate('/dashboard/mcp')}
                                className="brutal-btn-primary px-6 py-3 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                            >
                                <Bot size={15} /> Connect MCP
                            </button>
                            <button
                                onClick={handleCopySetup}
                                className="brutal-btn-outline px-6 py-3 text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                            >
                                {copied ? <Check size={15} /> : <Copy size={15} />}
                                {copied ? 'Copied' : 'Copy MCP Setup'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ComponentDetail;
