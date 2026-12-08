import React, { useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { writeClipboardText } from '../../utils/clipboard';

export interface MobileCodeBoxProps {
    fileName?: string;
    code: string;
    /** Collapse long files behind a "Show all N lines" button. */
    collapsible?: boolean;
    /** Lines kept visible before collapsing. */
    previewLines?: number;
}

export const MobileCodeBox = ({
    fileName,
    code,
    collapsible = false,
    previewLines = 18,
}: MobileCodeBoxProps) => {
    const [copied, setCopied] = useState(false);
    const [expanded, setExpanded] = useState(false);

    const lines = useMemo(() => code.split('\n'), [code]);
    const shouldCollapse = collapsible && lines.length > previewLines;
    const visibleLines = shouldCollapse && !expanded ? lines.slice(0, previewLines) : lines;

    const handleCopy = async () => {
        // Shared helper: secure-context clipboard first, textarea fallback on
        // plain-http origins so the label never lies about a no-op.
        const written = await writeClipboardText(code);
        setCopied(written);
        if (written) {
            window.setTimeout(() => setCopied(false), 1800);
        }
    };

    return (
        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0B0C10] shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#101218] px-4 py-2.5">
                <span className="truncate font-mono text-[11px] font-medium text-neutral-400">
                    {fileName ?? 'code.tsx'}
                </span>
                <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] font-bold text-neutral-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
                >
                    {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    {copied ? 'Copied' : 'Copy'}
                </button>
            </div>

            <div className="relative overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.65]">
                <table className="w-full border-collapse">
                    <tbody>
                        {visibleLines.map((line, i) => (
                            <tr key={i} className="align-top">
                                <td className="w-8 select-none pr-4 text-right text-neutral-600">{i + 1}</td>
                                <td className="whitespace-pre text-neutral-200">{line || ' '}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {shouldCollapse && !expanded && (
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0C10] via-[#0B0C10]/80 to-transparent" />
                )}
            </div>

            {shouldCollapse && (
                <div className="flex justify-center border-t border-white/[0.06] bg-[#0B0C10] py-2.5">
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#161822] px-3.5 py-1.5 font-mono text-[11px] font-bold text-neutral-200 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                    >
                        {expanded ? (
                            <>
                                <span>Show less</span>
                                <ChevronUp size={13} />
                            </>
                        ) : (
                            <>
                                <span>Show all {lines.length} lines</span>
                                <ChevronDown size={13} />
                            </>
                        )}
                    </button>
                </div>
            )}
        </div>
    );
};