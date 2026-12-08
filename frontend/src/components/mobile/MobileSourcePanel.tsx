import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Check, ChevronDown, Copy } from 'lucide-react';
import { MobileCodeBox } from './MobileCodeBox';
import Toast, { useToastController } from '../ui/Toast';
import type { MobileCodeLanguage, MobileComponentItem } from '../../data/mobileComponentsData';
import { writeClipboardText } from '../../utils/clipboard';
import {
    MOBILE_AI_TOOLS,
    buildMobilePrompt,
    toMobilePromptManifest,
    type MobileAiSystem,
} from '../../utils/mobilePromptBuilders';

interface MobileSourcePanelProps {
    component: MobileComponentItem;
}

/**
 * Source panel for a mobile component.
 *
 * Two view modes share one header: `code` shows the active language variant,
 * `prompt` shows the generated AI prompt for the selected tool. Prompts are
 * always rebuilt from `mobileSourceCode.ts`, never stored in the data layer.
 */
export const MobileSourcePanel = ({ component }: MobileSourcePanelProps) => {
    const [language, setLanguage] = useState<MobileCodeLanguage>(
        component.codeVariants[0]?.language ?? 'react-native',
    );
    const [tool, setTool] = useState<MobileAiSystem | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const { isVisible, message, copy, hide, showCopy, showStatus } = useToastController();

    const menuWrapRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const copiedTimer = useRef<number | null>(null);

    const clearCopiedTimer = () => {
        if (copiedTimer.current !== null) {
            window.clearTimeout(copiedTimer.current);
            copiedTimer.current = null;
        }
    };

    const activeVariant = useMemo(
        () => component.codeVariants.find((variant) => variant.language === language) ?? component.codeVariants[0],
        [component.codeVariants, language],
    );

    const manifest = useMemo(() => toMobilePromptManifest(component), [component]);

    const prompt = useMemo(
        () => (tool ? buildMobilePrompt(tool, manifest) : ''),
        [manifest, tool],
    );

    const activeTool = useMemo(
        () => MOBILE_AI_TOOLS.find((entry) => entry.key === tool) ?? null,
        [tool],
    );

    useEffect(() => {
        if (!menuOpen) return;

        const handlePointerDown = (event: MouseEvent) => {
            if (menuWrapRef.current && !menuWrapRef.current.contains(event.target as Node)) {
                setMenuOpen(false);
            }
        };
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setMenuOpen(false);
                triggerRef.current?.focus();
            }
        };

        document.addEventListener('mousedown', handlePointerDown);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handlePointerDown);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen]);

    useEffect(() => {
        clearCopiedTimer();
        setCopied(false);
    }, [language]);

    // Drop the timer on unmount so a copy made right before navigating away
    // cannot drive state on a dead component.
    useEffect(() => clearCopiedTimer, []);

    /**
     * Copy one tool prompt and raise the same confirmation the component
     * library uses: button flips to a check, spring-in toast with the item
     * identity, tool pill, logo and a draining progress bar.
     */
    const copyPromptFor = async (next: MobileAiSystem) => {
        const targetTool = MOBILE_AI_TOOLS.find((entry) => entry.key === next) ?? null;
        if (!targetTool) return;

        const written = await writeClipboardText(buildMobilePrompt(next, manifest));
        if (!written) {
            clearCopiedTimer();
            setCopied(false);
            showStatus('COPY BLOCKED - SELECT THE PROMPT AND PRESS CTRL+C');
            return;
        }

        clearCopiedTimer();
        setCopied(true);
        copiedTimer.current = window.setTimeout(() => {
            copiedTimer.current = null;
            setCopied(false);
        }, 2000);

        showCopy(
            {
                itemTitle: component.title,
                itemKind: 'component',
                copiedType: 'prompt',
                aiTool: targetTool.name,
                // Same left-hand preview tile the component library fills with the
                // item itself. ADR-041: stage the shipped preview instead of a
                // hand-rolled thumbnail, so the toast can never disagree with the
                // phone frame on the page.
                previewNode: component.preview(),
                toolLogo: targetTool.logo ? (
                    <img src={targetTool.logo} alt="" aria-hidden="true" className="h-4 w-4" />
                ) : (
                    <span className="font-mono text-[11px] font-black text-[#7A9DFF]">U</span>
                ),
            },
            targetTool.name.toUpperCase() + ' PROMPT COPIED',
        );
    };

    const copyPrompt = () => {
        if (!tool) return;
        void copyPromptFor(tool);
    };

    const selectLanguage = (next: MobileCodeLanguage) => {
        setLanguage(next);
        setTool(null);
    };

    // Picking a tool copies its prompt immediately, exactly like the library
    // "Copy Vibe Prompt" menu, then leaves the prompt visible for reference.
    const selectTool = (next: MobileAiSystem) => {
        setTool(next);
        setMenuOpen(false);
        void copyPromptFor(next);
    };

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                    role="tablist"
                    aria-label="Source language"
                    className="inline-flex rounded-lg border border-white/10 bg-[#101218] p-1"
                >
                    {component.codeVariants.map((variant) => {
                        const isActive = variant.language === language && tool === null;
                        return (
                            <button
                                key={variant.language}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => selectLanguage(variant.language)}
                                className={
                                    'rounded-md px-3 py-1.5 font-mono text-[11px] font-bold transition-colors cursor-pointer ' +
                                    (isActive
                                        ? 'bg-[#3D5CFF] text-white shadow-[0_2px_10px_rgba(61,92,255,0.45)]'
                                        : 'text-neutral-400 hover:text-white')
                                }
                            >
                                {variant.label}
                            </button>
                        );
                    })}
                </div>

                <div ref={menuWrapRef} className="relative">
                    <button
                        ref={triggerRef}
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((v) => !v)}
                        className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#12141C] px-3 py-1.5 text-[11px] font-bold text-neutral-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                    >
                        <span className="font-mono uppercase tracking-wider">
                            {activeTool ? activeTool.name : 'AI Prompt'}
                        </span>
                        <ChevronDown size={13} className={menuOpen ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    </button>

                    {menuOpen && (
                        <div
                            role="menu"
                            aria-label="AI prompt tools"
                            className="absolute right-0 z-30 mt-2 w-64 overflow-hidden rounded-xl border border-white/12 bg-[#0B0C11] shadow-[0_18px_50px_rgba(0,0,0,0.65)]"
                        >
                            {MOBILE_AI_TOOLS.map((entry) => {
                                const isActive = entry.key === tool;
                                return (
                                    <button
                                        key={entry.key}
                                        type="button"
                                        role="menuitem"
                                        aria-current={isActive}
                                        onClick={() => selectTool(entry.key)}
                                        className={
                                            'flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer ' +
                                            (isActive ? 'bg-[#3D5CFF]/15' : 'hover:bg-white/[0.05]')
                                        }
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04]">
                                            {entry.logo ? (
                                                <img src={entry.logo} alt="" aria-hidden="true" className="h-4 w-4" />
                                            ) : (
                                                <span className="font-mono text-[11px] font-black text-[#7A9DFF]">U</span>
                                            )}
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-[12px] font-semibold text-white">
                                                {entry.name}
                                            </span>
                                            <span className="block truncate text-[10px] text-neutral-500">
                                                {entry.tagline}
                                            </span>
                                        </span>
                                        {isActive && <Check size={13} className="shrink-0 text-[#7A9DFF]" />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {tool === null ? (
                activeVariant ? (
                    <MobileCodeBox fileName={activeVariant.fileName} code={activeVariant.code} collapsible />
                ) : null
            ) : (
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0B0C10] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
                    <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101218] px-4 py-2.5">
                        <div className="flex min-w-0 items-center gap-2">
                            {activeTool?.logo ? (
                                <img src={activeTool.logo} alt="" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                            ) : null}
                            <span className="truncate font-mono text-[11px] font-medium text-neutral-300">
                                {activeTool?.name ?? 'Prompt'}
                            </span>
                            <span className="hidden shrink-0 font-mono text-[10px] uppercase tracking-wider text-neutral-600 sm:inline">
                                {activeTool?.sublabel}
                            </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setTool(null)}
                                className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-bold text-neutral-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                            >
                                <ArrowLeft size={12} />
                                Code
                            </button>
                            <button
                                type="button"
                                onClick={copyPrompt}
                                aria-label="Copy AI prompt"
                                className={
                                    'inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold transition-all active:scale-[0.96] cursor-pointer ' +
                                    (copied
                                        ? 'border-emerald-400/45 bg-emerald-400/10 text-emerald-300'
                                        : 'border-white/10 bg-white/[0.04] text-neutral-300 hover:border-white/25 hover:text-white')
                                }
                            >
                                {copied ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
                                {copied ? 'Copied' : 'Copy prompt'}
                            </button>
                        </div>
                    </div>

                    <div className="max-h-[560px] overflow-y-auto px-4 py-4">
                        <pre className="whitespace-pre-wrap break-words font-mono text-[11.5px] leading-[1.65] text-neutral-200">
                            {prompt}
                        </pre>
                    </div>
                </div>
            )}

            <Toast message={message} isVisible={isVisible} onClose={hide} copy={copy} />
        </div>
    );
};

export default MobileSourcePanel;