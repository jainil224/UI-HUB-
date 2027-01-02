import React, { useState, useRef, useEffect, useMemo, useCallback, lazy, Suspense } from 'react';
import { useParams, useNavigate, useSearchParams, Navigate } from 'react-router-dom';
import {
    Check,
    ChevronDown,
    ChevronRight,
    RotateCcw,
    Code2,
    Eye,
    ExternalLink,
    Lock,
    Maximize2,
    Minimize2,
    Terminal
} from 'lucide-react';
import { websiteTemplates, buildWithUIHubSlugByTemplateId, TemplateItem } from '../../data/templatesData';
import TemplateSimilarRail from '../../components/templates/TemplateSimilarRail';
import { TemplatePreviewStage } from '../../components/templates/TemplatePreviewStage';
import Toast, { useToastController } from '../../components/ui/Toast';
import MetallicButton from '../../components/ui/MetallicButton';
import { formatViewCount, recordTemplateView } from '../../services/templateViews';
import { useTemplateViewCounts } from '../../hooks/useTemplateViewCounts';
import { useSeo } from '../../components/Seo';
import AdSlot from '../../components/ads/AdSlot';
import { buildDetailSeoConfig, templateSeoConfig } from '../../seo/runtime';
import { usePromptCopyAccess } from '../../hooks/usePromptCopyAccess';
import { promptCopyBlockMessage } from '../../utils/promptCopyLimit';

// The Code tab is behind a click, but a static import cost this page ~3.2 MB of
// JavaScript before the preview could paint anything: TemplateCodeViewer pulls
// data/templateSourceCode, which embeds the full text of all 19 template
// components as ?raw strings, and templatePromptUtils pulls the component
// library catalog through utils/promptUtils. Neither is needed to show a preview,
// so both are loaded on demand instead.
const TemplateCodeViewer = lazy(
    () => import('../../components/templates/TemplateCodeViewer'),
);

type AISystem = 'advance' | 'antigravity' | 'claude' | 'cursor' | 'lovable' | 'codex';

const PROMPT_OPTIONS: { system: AISystem; label: string; iconPath: string }[] = [
    { system: 'advance', label: 'ADVANCE', iconPath: '/favicon.svg' },
    { system: 'antigravity', label: 'ANTIGRAVITY', iconPath: '/logos/antigravity-color.svg' },
    { system: 'claude', label: 'CLAUDE CODE', iconPath: '/logos/claude-color.svg' },
    { system: 'cursor', label: 'CURSOR', iconPath: '/logos/Cursor_Symbol_0.svg' },
    { system: 'lovable', label: 'LOVABLE', iconPath: '/logos/lovable-color.svg' },
    { system: 'codex', label: 'CODEX', iconPath: '/logos/codex-color.svg' },
];

/** Query param that keeps the Similar Templates rail fully expanded. */
const SIMILAR_PARAM = 'similar';

const TemplateDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    // Unknown ids used to silently fall back to websiteTemplates[0], so a typo
    // or a removed template rendered an unrelated page as if it were the real one.
    const template: TemplateItem | undefined = useMemo(
        () => websiteTemplates.find((t) => t.id === id),
        [id],
    );
    const templateViewCounts = useTemplateViewCounts(template ? [template.id] : []);

    const similarExpanded = searchParams.get(SIMILAR_PARAM) === 'all';

    const toggleSimilarExpanded = useCallback(() => {
        setSearchParams(
            (prev) => {
                const next = new URLSearchParams(prev);
                if (next.get(SIMILAR_PARAM) === 'all') {
                    next.delete(SIMILAR_PARAM);
                } else {
                    next.set(SIMILAR_PARAM, 'all');
                }
                return next;
            },
            // Push a history entry so the browser Back button collapses the rail
            // again instead of only leaving the page.
            { replace: false },
        );
    }, [setSearchParams]);

    const [promptMenuOpen, setPromptMenuOpen] = useState(false);
    const [promptCopied, setPromptCopied] = useState<string | null>(null);
    const [resetKey, setResetKey] = useState(0);
    const [isLoadingIframe, setIsLoadingIframe] = useState(true);
    const {
        isVisible: showToast,
        message: toastMessage,
        copy: toastCopy,
        showCopy: showCopyToast,
        showStatus: showToastStatus,
        hide: hideToast,
    } = useToastController();
    const [showCode, setShowCode] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    // False while the main live preview chunk is still loading: it suspends the
    // Similar Templates WebM cards so they do not compete for bandwidth, and is
    // lifted the moment the live component paints (see handleLiveReady).
    const [mainPreviewReady, setMainPreviewReady] = useState(false);

    const promptMenuRef = useRef<HTMLDivElement>(null);
    const promptMenuMobileRef = useRef<HTMLDivElement>(null);
    const { canUseTool, reserveCopy, remaining, isPro: canUseAllTools } = usePromptCopyAccess();

    // Scroll window to top when template detail page opens or changes, and
    // rebuild the preview from scratch. The Similar rail is a same-route
    // navigation, so without this the previous template's component instance is
    // reused. ScaledTemplateScene remounts on template.id (see TemplatePreview
    // Stage), which is what clears the previous template's measured height
    // instead of inheriting it while the new chunk is still in flight.
    useEffect(() => {
        window.scrollTo(0, 0);
        setResetKey(0);
        setMainPreviewReady(false);
    }, [id]);

    // If the live chunk never reports ready (load error, blocked request, ...),
    // do not let the sidebar WebM cards stay frozen forever - release the gate
    // after a few seconds so the rail resumes its normal lazy loading.
    useEffect(() => {
        if (mainPreviewReady) return;
        const timer = setTimeout(() => setMainPreviewReady(true), 6000);
        return () => clearTimeout(timer);
    }, [id, mainPreviewReady]);

    const handleLiveReady = useCallback(() => setMainPreviewReady(true), []);

    useEffect(() => {
        if (!template) return;
        void recordTemplateView(template.id).catch(() => {
            // Tracking failure is reported by the service and does not block the preview.
        });
    }, [template?.id]);

    // Runtime head must match the prerendered page. Templates promoted to a
    // "Build with UI HUB" section redirect to their build-detail page, so use
    // that page's metadata here rather than the template's own /templates route
    // (which has no prerendered document).
    const seoConfig = useMemo(() => {
        if (!id) return undefined;
        const buildSlug = buildWithUIHubSlugByTemplateId[id];
        return buildSlug ? buildDetailSeoConfig(buildSlug) : templateSeoConfig(id);
    }, [id]);

    useSeo(
        seoConfig ?? {
            title: 'Template Not Found | UI Hub',
            description:
                'That template could not be found. Browse all free React and Tailwind website templates on UI HUB instead.',
            canonicalPath: '/404',
            robots: 'noindex, follow',
            jsonLd: [],
        },
    );

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (promptMenuRef.current && !promptMenuRef.current.contains(e.target as Node) && !(promptMenuMobileRef.current && promptMenuMobileRef.current.contains(e.target as Node))) {
                setPromptMenuOpen(false);
            }
        };
        if (promptMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [promptMenuOpen]);

    // Every hook above runs unconditionally so hook order stays stable; the
    // redirects and the unknown-id bail-out have to come after them all.
    //
    // A template that has been promoted to a "Build with UI HUB" section keeps
    // its id in websiteTemplates, so this route still matches it. Redirecting
    // here gives each template exactly one canonical page no matter whether the
    // visitor arrived from a stale link, a search result or a Similar rail.
    const buildWithSlug = template ? buildWithUIHubSlugByTemplateId[template.id] : undefined;
    if (buildWithSlug) {
        return <Navigate to={`/build-with-ui-hub/${buildWithSlug}`} replace />;
    }

    if (!template) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-[#101114] px-6 text-center text-white">
                <div className="text-2xl font-semibold">Template not found</div>
                <p className="max-w-md text-sm text-neutral-400">
                    We could not find a template with the id <code className="text-neutral-200">{id}</code>.
                    It may have been renamed or removed.
                </p>
                <button
                    onClick={() => navigate('/templates')}
                    className="rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-neutral-200 transition-colors hover:bg-white/[0.1] hover:text-white"
                >
                    Back to all templates
                </button>
            </div>
        );
    }

    // Async because the prompt builder is no longer part of the page's static
    // graph: it drags in the component library catalog, which is far larger than
    // the preview the visitor actually came for. Cached by the module system, so
    // only the first copy pays for it.
    const [isBuildingPrompt, setIsBuildingPrompt] = useState(false);

    const handleCopyPrompt = async (system: AISystem = 'cursor') => {
        if (!canUseTool(system)) {
            setPromptMenuOpen(false);
            showToastStatus(promptCopyBlockMessage('TOOL_LOCKED'));
            return;
        }
        setIsBuildingPrompt(true);
        try {
            const reservation = await reserveCopy(system, 'template', template.id);
            if (!reservation.ok) {
                setPromptMenuOpen(false);
                showToastStatus(promptCopyBlockMessage(reservation.reason));
                return;
            }
            const { buildTemplatePrompt } = await import('../../utils/templatePromptUtils');
            const text = buildTemplatePrompt(template, system);
            navigator.clipboard.writeText(text);
            setPromptCopied(system);
            setTimeout(() => setPromptCopied(null), 2500);
            setPromptMenuOpen(false);

            const selectedOption = PROMPT_OPTIONS.find(o => o.system === system);
            const label = selectedOption?.label || system.toUpperCase();
            showCopyToast(
                {
                    itemTitle: template.title,
                    itemKind: 'template',
                    copiedType: 'prompt',
                    aiTool: label,
                    previewImage: template.previewImage || template.thumbnailUrl,
                    previewVideo: template.previewVideo,
                    toolLogo: selectedOption ? (
                        <img
                            src={selectedOption.iconPath}
                            alt={selectedOption.label}
                            className={`h-4 w-4 shrink-0 object-contain ${system === 'cursor' ? 'brightness-0 invert' : ''
                                }`}
                        />
                    ) : undefined,
                },
                `${label} PROMPT COPIED`,
            );
        } finally {
            setIsBuildingPrompt(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0A0A0A] text-white pt-16 lg:pt-[72px]">
            <div className="flex min-h-[calc(100vh-64px)] flex-col lg:flex-row">
                <TemplateSimilarRail
                    template={template}
                    expanded={similarExpanded}
                    onToggleExpanded={toggleSimilarExpanded}
                    suspendVideos={!mainPreviewReady}
                />

                <main className="order-1 w-full min-w-0 px-4 pb-8 sm:px-6 lg:order-none lg:flex-1 lg:px-9">
                    <div className="mx-auto max-w-[1500px]">
                        <div className="flex min-h-14 flex-wrap items-center justify-between gap-3 py-3">
                            <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                                <button onClick={() => navigate('/templates')} className="font-mono font-bold uppercase tracking-wider text-neutral-400 hover:text-white">Templates</button>
                                <ChevronRight size={15} />
                                <span className="hidden sm:inline truncate">{template.category}</span>
                                <ChevronRight size={15} className="hidden sm:block" />
                                <span className="truncate text-white">{template.title}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="relative hidden" ref={promptMenuRef}>
                                    <div className="relative inline-flex items-center justify-center">
                                        <span
                                            aria-hidden="true"
                                            className={`cta-glow pointer-events-none absolute inset-0 rounded-sm blur-[10px] ${promptCopied ? 'bg-emerald-400' : 'bg-brand-blue'}`}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`pointer-events-none absolute inset-0 rounded-sm blur-[2px] ${promptCopied ? 'bg-emerald-300/30' : 'bg-brand-blue/30'}`}
                                        />
                                        <MetallicButton
                                            shape="sm"
                                            onClick={() => setPromptMenuOpen((open) => !open)}
                                            title="Copy a prompt for an AI coding tool"
                                            ariaHaspopup="menu"
                                            ariaExpanded={promptMenuOpen}
                                            sheenColor="#BFD3FF"
                                            redFringe={0.4}
                                            blueFringe={0.5}
                                        >
                                            <Terminal size={15} />
                                            <span>AI Prompt</span>
                                            <ChevronDown size={13} className={`transition-transform ${promptMenuOpen ? 'rotate-180' : ''}`} />
                                        </MetallicButton>
                                    </div>
                                    {promptMenuOpen && (
                                        <div className="absolute right-0 top-full z-[60] mt-2 w-56 overflow-hidden rounded-md border-2 border-black bg-[#141414] shadow-[6px_6px_0px_0px_#000000]">
                                            <div className="border-b-2 border-neutral-800 px-3 py-2 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                                {isBuildingPrompt
                                                    ? 'Preparing prompt...'
                                                    : canUseAllTools
                                                        ? 'Copy prompt for'
                                                        : `${remaining} of 5 copies left today`}
                                            </div>
                                            {PROMPT_OPTIONS.map((option) => {
                                                const locked = !canUseTool(option.system);
                                                return (
                                                    <button
                                                        key={option.system}
                                                        type="button"
                                                        disabled={isBuildingPrompt || locked}
                                                        title={locked ? 'Available on Pro and above' : undefined}
                                                        onClick={() => handleCopyPrompt(option.system)}
                                                        className={`flex w-full items-center justify-between px-3 py-2.5 text-left font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-200 hover:bg-white/[0.06] disabled:hover:bg-transparent ${
                                                            locked ? 'cursor-not-allowed opacity-40' : 'disabled:opacity-50'
                                                        }`}
                                                    >
                                                        <span className="flex items-center gap-2.5">
                                                            <img src={option.iconPath} alt="" className={`h-4 w-4 object-contain ${option.system === 'cursor' ? 'brightness-0 invert' : ''}`} />
                                                            {option.label}
                                                        </span>
                                                        {locked
                                                            ? <Lock size={13} className="text-neutral-500" />
                                                            : promptCopied === option.system && <Check size={14} className="text-emerald-400" />}
                                                    </button>
                                                );
                                            })}
                                            {!canUseAllTools && (
                                                <div className="border-t-2 border-neutral-800 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                                                    Advance / Antigravity / Claude require Pro
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {template.liveDemoUrl && (
                                    <a
                                        href={template.liveDemoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-sm border-2 border-black bg-white px-4 py-2 font-mono text-[11px] font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_0px_#000000] hover:bg-[#FFC700] transition-colors"
                                    >
                                        Live Link <ExternalLink size={14} />
                                    </a>
                                )}
                                {template.codeUrl && (
                                    <a
                                        href={template.codeUrl}
                                        className="inline-flex items-center gap-2 rounded-sm border-2 border-black bg-[#1C1C1C] px-3 py-2 font-mono text-[11px] font-black uppercase tracking-wider text-white shadow-[3px_3px_0px_0px_#000000] hover:bg-[#3D5CFF] transition-colors"
                                        title="Open the source code in Google AI Studio"
                                    >
                                        <Code2 size={15} />
                                        <span>Source code</span>
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-400">
                            <Eye size={14} className="text-[#FFC700]" aria-hidden="true" />
                            <span aria-label={`${templateViewCounts[template.id] ?? 0} views`}>
                                {formatViewCount(templateViewCounts[template.id] ?? 0)} views
                            </span>
                            <span className="text-neutral-600">•</span>
                            <span>{template.framework}</span>
                        </div>

                        <section
                            className={`${isFullscreen ? 'fixed inset-0 z-[100] flex flex-col overflow-hidden bg-[#0A0A0A] p-4 sm:p-6' : `relative rounded-xl border-2 border-neutral-800 bg-[#0B0B0D] shadow-[6px_6px_0px_0px_#000000] ${promptMenuOpen ? 'overflow-visible' : 'overflow-hidden'}`}`}
                        >
                            <div className="flex min-h-14 shrink-0 items-center justify-between gap-3 border-b-2 border-neutral-800 bg-[#0A0A0A] px-3 sm:px-4">
                                <div className="flex items-center gap-1 rounded-md border-2 border-black bg-[#141414] p-1 shadow-[3px_3px_0px_0px_#000000]">
                                    <button onClick={() => setShowCode(false)} className={`inline-flex items-center gap-2 rounded-sm px-3 py-1.5 font-mono text-[11px] font-black uppercase tracking-wider ${!showCode ? 'border-2 border-black bg-[#3D5CFF] text-white shadow-[2px_2px_0px_0px_#000000]' : 'border-2 border-transparent text-neutral-400 hover:text-white'}`}>
                                        <Eye size={15} /> Preview
                                    </button>
                                    <button onClick={() => setShowCode(true)} className={`rounded-sm p-1.5 ${showCode ? 'border-2 border-black bg-[#FFC700] text-black shadow-[2px_2px_0px_0px_#000000]' : 'border-2 border-transparent text-neutral-400 hover:text-white'}`} title="View source code" aria-label="View source code">
                                        <Code2 size={16} />
                                    </button>
                                </div>
                                <div className="flex items-center gap-1">
                                <div className="relative" ref={promptMenuMobileRef}>
                                    <div className="relative inline-flex items-center justify-center">
                                        <span
                                            aria-hidden="true"
                                            className={`cta-glow pointer-events-none absolute inset-0 rounded-sm blur-[10px] ${promptCopied ? 'bg-emerald-400' : 'bg-brand-blue'}`}
                                        />
                                        <span
                                            aria-hidden="true"
                                            className={`pointer-events-none absolute inset-0 rounded-sm blur-[2px] ${promptCopied ? 'bg-emerald-300/30' : 'bg-brand-blue/30'}`}
                                        />
                                        <MetallicButton
                                            shape="sm"
                                            onClick={() => setPromptMenuOpen((open) => !open)}
                                            label={promptCopied ? 'Prompt Copied' : 'AI Prompt'}
                                            title="Copy a prompt for an AI coding tool"
                                            ariaHaspopup="menu"
                                            ariaExpanded={promptMenuOpen}
                                            sheenColor="#BFD3FF"
                                            redFringe={0.4}
                                            blueFringe={0.5}
                                        />
                                    </div>
                                    {promptMenuOpen && (
                                        <div className="absolute right-0 top-full z-[80] mt-2 w-56 overflow-hidden rounded-md border-2 border-black bg-[#141414] shadow-[6px_6px_0px_0px_#000000]">
                                            <div className="border-b-2 border-neutral-800 px-3 py-2 font-mono text-[10px] font-black uppercase tracking-widest text-neutral-400">
                                                {isBuildingPrompt
                                                    ? 'Preparing prompt...'
                                                    : canUseAllTools
                                                        ? 'Copy prompt for'
                                                        : `${remaining} of 5 copies left today`}
                                            </div>
                                            {PROMPT_OPTIONS.map((option) => {
                                                const locked = !canUseTool(option.system);
                                                return (
                                                    <button
                                                        key={option.system}
                                                        type="button"
                                                        disabled={isBuildingPrompt || locked}
                                                        title={locked ? 'Available on Pro and above' : undefined}
                                                        onClick={() => handleCopyPrompt(option.system)}
                                                        className={`flex w-full items-center justify-between px-3 py-2.5 text-left font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-200 hover:bg-white/[0.06] disabled:hover:bg-transparent ${locked ? 'cursor-not-allowed opacity-40' : 'disabled:opacity-50'}`}
                                                    >
                                                        <span className="flex items-center gap-2.5">
                                                            <img src={option.iconPath} alt="" className={`h-4 w-4 object-contain ${option.system === 'cursor' ? 'brightness-0 invert' : ''}`} />
                                                            {option.label}
                                                        </span>
                                                        {locked ? <Lock size={13} className="text-neutral-500" /> : promptCopied === option.system && <Check size={14} className="text-emerald-400" />}
                                                    </button>
                                                );
                                            })}
                                            {!canUseAllTools && (
                                                <div className="border-t-2 border-neutral-800 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                                                    Advance / Antigravity / Claude require Pro
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                                    <button
                                        onClick={() => setIsFullscreen((fullscreen) => !fullscreen)}
                                        className="rounded-sm border-2 border-black bg-[#1C1C1C] p-2 text-neutral-400 shadow-[2px_2px_0px_0px_#000000] hover:bg-[#3D5CFF] hover:text-white"
                                        title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
                                        aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen preview'}
                                    >
                                        {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setResetKey((previous) => previous + 1);
                                            setIsLoadingIframe(true);
                                            setMainPreviewReady(false);
                                        }}
                                        className="rounded-sm border-2 border-black bg-[#1C1C1C] p-2 text-neutral-400 shadow-[2px_2px_0px_0px_#000000] hover:bg-[#3D5CFF] hover:text-white"
                                        title="Reload preview"
                                        aria-label="Reload preview"
                                    >
                                        <RotateCcw size={16} />
                                    </button>
                                </div>
                            </div>

                            {showCode ? (
                                <Suspense
                                    fallback={
                                        <div className="flex min-h-[65vh] items-center justify-center gap-3 bg-[#0B0B0D] font-mono text-[11px] font-bold uppercase tracking-widest text-neutral-400">
                                            <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#3D5CFF] border-t-transparent" />
                                            <span className="font-mono text-[11px] font-black uppercase tracking-widest">Loading source code...</span>
                                        </div>
                                    }
                                >
                                    <TemplateCodeViewer
                                        templateId={template.id}
                                        title={template.title}
                                        isFullscreen={isFullscreen}
                                        notificationKind="template"
                                        previewImage={template.previewImage || template.thumbnailUrl}
                                        previewVideo={template.previewVideo}
                                        onNotify={(copy) => {
                                            showCopyToast(copy, 'CODE COPIED');
                                        }}
                                    />
                                </Suspense>
                            ) : (
                                <TemplatePreviewStage
                                    template={template}
                                    resetKey={resetKey}
                                    isLoadingIframe={isLoadingIframe}
                                    onIframeLoad={() => setIsLoadingIframe(false)}
                                    onLiveReady={handleLiveReady}
                                    onRetry={() => setIsLoadingIframe(true)}
                                />
                            )}
                        </section>

                        <AdSlot slotKey="templateDetailBottom" className="mt-4" />

                    </div>
                </main>
            </div>

            {/* Bottom Center Toast Notification on Prompt Copy */}
            <Toast
                isVisible={showToast}
                message={toastMessage}
                copy={toastCopy}
                position="bottom-center"
                onClose={hideToast}
            />
        </div>
    );
};

export default TemplateDetailPage;
