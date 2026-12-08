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
        <div className="relative overflow-hidden rounded-lg border-2 border-white bg-brand-surface shadow-[4px_4px_0px_0px_#000000]">
            <div className="flex items-center justify-between gap-3 border-b-2 border-white bg-black px-4 py-2.5">
                <span className="truncate font-mono text-[11px] font-bold text-white">
                    {fileName ?? 'code.tsx'}
                </span>
                <button
                    type="button"
                    onClick={() => void handleCopy()}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border-2 border-white/20 bg-brand-bg px-2 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-300 transition-colors hover:border-brand-blue hover:text-white cursor-pointer"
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
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-brand-surface via-brand-surface/80 to-transparent" />
                )}
            </div>

            {shouldCollapse && (
                <div className="flex justify-center border-t-2 border-white/10 bg-black py-2.5">
                    <button
                        type="button"
                        onClick={() => setExpanded((v) => !v)}
                        className="inline-flex items-center gap-1.5 rounded-sm border-2 border-white/20 bg-brand-surface px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-200 transition-colors hover:border-brand-blue hover:text-white cursor-pointer"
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