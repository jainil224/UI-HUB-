import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { MobileCodeBox } from './MobileCodeBox';
import MetallicButton from '../ui/MetallicButton';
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
 * Shows the active language variant (`React Native` / `Kotlin`) and provides an
 * `AI Prompt` dropdown that copies the generated prompt directly to the
 * clipboard and displays the Component Library Toast notification without
 * exposing the raw prompt text.
 */
export const MobileSourcePanel = ({ component }: MobileSourcePanelProps) => {
    const [language, setLanguage] = useState<MobileCodeLanguage>(
        component.codeVariants[0]?.language ?? 'react-native',
    );
    const [copiedTool, setCopiedTool] = useState<MobileAiSystem | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);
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
        setCopiedTool(null);
    }, [language, component.id]);

    // Drop the timer on unmount so a copy made right before navigating away
    // cannot drive state on a dead component.
    useEffect(() => clearCopiedTimer, []);

    /**
     * Copy one tool prompt directly to the clipboard and raise the same
     * confirmation toast the component library uses.
     */
    const copyPromptFor = async (next: MobileAiSystem) => {
        const targetTool = MOBILE_AI_TOOLS.find((entry) => entry.key === next) ?? null;
        if (!targetTool) return;

        const written = await writeClipboardText(buildMobilePrompt(next, manifest));
        if (!written) {
            clearCopiedTimer();
            setCopiedTool(null);
            showStatus('COPY BLOCKED - PLEASE ALLOW CLIPBOARD ACCESS');
            return;
        }

        clearCopiedTimer();
        setCopiedTool(next);
        copiedTimer.current = window.setTimeout(() => {
            copiedTimer.current = null;
            setCopiedTool(null);
        }, 2000);

        showCopy(
            {
                itemTitle: component.title,
                itemKind: 'component',
                copiedType: 'prompt',
                aiTool: targetTool.name,
                previewNode: component.preview(),
                toolLogo: (
                    <img
                        src={targetTool.logo || '/logo.svg'}
                        alt=""
                        aria-hidden="true"
                        className={`h-4 w-4 object-contain ${targetTool.key === 'cursor' ? 'brightness-0 invert' : ''}`}
                        style={targetTool.key === 'advance' ? { mixBlendMode: 'screen' } : undefined}
                    />
                ),
            },
            targetTool.name.toUpperCase() + ' PROMPT COPIED',
        );
    };

    const selectTool = (next: MobileAiSystem) => {
        setMenuOpen(false);
        void copyPromptFor(next);
    };

    const copiedEntry = useMemo(
        () => MOBILE_AI_TOOLS.find((entry) => entry.key === copiedTool) ?? null,
        [copiedTool],
    );

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div
                    role="tablist"
                    aria-label="Source language"
                    className="inline-flex rounded-md border-2 border-white/15 bg-black p-1"
                >
                    {component.codeVariants.map((variant) => {
                        const isActive = variant.language === language;
                        return (
                            <button
                                key={variant.language}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setLanguage(variant.language)}
                                className={
                                    'rounded-sm px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer ' +
                                    (isActive
                                        ? 'bg-brand-blue text-white border border-white'
                                        : 'text-neutral-400 hover:text-white')
                                }
                            >
                                {variant.label}
                            </button>
                        );
                    })}
                </div>

                <div ref={menuWrapRef} className="relative shrink-0">
                    <div className="relative inline-flex items-center justify-center">
                        <span
                            aria-hidden="true"
                            className={`cta-glow pointer-events-none absolute inset-0 rounded-sm blur-[10px] ${copiedEntry ? 'bg-emerald-400' : 'bg-brand-blue'}`}
                        />
                        <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-0 rounded-sm blur-[2px] ${copiedEntry ? 'bg-emerald-300/30' : 'bg-brand-blue/30'}`}
                        />
                        <MetallicButton
                            shape="sm"
                            buttonRef={triggerRef}
                            label={copiedEntry ? 'Prompt Copied' : 'Copy Prompt'}
                            title="Copy Prompt"
                            ariaHaspopup="menu"
                            ariaExpanded={menuOpen}
                            onClick={() => setMenuOpen((v) => !v)}
                            sheenColor="#BFD3FF"
                            redFringe={0.4}
                            blueFringe={0.5}
                        />
                    </div>

                    {menuOpen && (
                        <div
                            role="menu"
                            aria-label="AI prompt tools"
                            className="absolute right-0 z-30 mt-2 w-64 overflow-hidden rounded-lg border-2 border-white bg-brand-surface shadow-[4px_4px_0px_0px_#000000]"
                        >
                            {MOBILE_AI_TOOLS.map((entry) => {
                                const isCopied = entry.key === copiedTool;
                                return (
                                    <button
                                        key={entry.key}
                                        type="button"
                                        role="menuitem"
                                        onClick={() => selectTool(entry.key)}
                                        className={
                                            'flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors cursor-pointer ' +
                                            (isCopied ? 'bg-emerald-400/10' : 'hover:bg-white/[0.05]')
                                        }
                                    >
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-neutral-700 bg-black">
                                            <img
                                                src={entry.logo || '/logo.svg'}
                                                alt=""
                                                aria-hidden="true"
                                                className={`h-4 w-4 object-contain ${entry.key === 'cursor' ? 'brightness-0 invert' : ''}`}
                                                style={entry.key === 'advance' ? { mixBlendMode: 'screen' } : undefined}
                                            />
                                        </span>
                                        <span className="min-w-0 flex-1">
                                            <span className="block truncate text-[11px] font-black uppercase tracking-wider text-white">
                                                {entry.name}
                                            </span>
                                            <span className="block truncate text-[10px] text-neutral-500">
                                                {entry.tagline}
                                            </span>
                                        </span>
                                        {isCopied && <Check size={13} className="shrink-0 text-emerald-400" strokeWidth={3} />}
                                    </button>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {activeVariant ? (
                <MobileCodeBox fileName={activeVariant.fileName} code={activeVariant.code} collapsible />
            ) : null}

            <Toast message={message} isVisible={isVisible} onClose={hide} copy={copy} />
        </div>
    );
};

export default MobileSourcePanel;