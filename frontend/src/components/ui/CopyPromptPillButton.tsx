import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronDown, Sparkles } from 'lucide-react';

export interface CopyPromptPillButtonProps {
    label?: string;
    copied?: boolean;
    menuOpen?: boolean;
    onClick: () => void;
    buttonRef?: React.RefObject<HTMLButtonElement | null>;
    title?: string;
    ariaLabel?: string;
    ariaHaspopup?: 'menu' | 'true';
    ariaExpanded?: boolean;
}

/**
 * Glowing pill button with dual counter-moving border streaks (top: right-to-left,
 * bottom: left-to-right) used by both Web Component Library and Mobile Copy Prompt triggers.
 */
export const CopyPromptPillButton = ({
    label = 'Copy Prompt',
    copied = false,
    menuOpen = false,
    onClick,
    buttonRef,
    title = 'Copy Prompt',
    ariaLabel = 'Copy Prompt',
    ariaHaspopup = 'menu',
    ariaExpanded = false,
}: CopyPromptPillButtonProps) => (
    <button
        ref={buttonRef}
        type="button"
        title={title}
        aria-label={ariaLabel}
        aria-haspopup={ariaHaspopup}
        aria-expanded={ariaExpanded}
        onClick={onClick}
        className="group relative inline-flex cursor-pointer items-center overflow-hidden rounded-full p-[1.5px] transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]"
    >
        {/* Dual counter-moving border streaks (top: right-to-left, bottom: left-to-right) */}
        <motion.span
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[260%] w-[260%] -translate-x-1/2 -translate-y-1/2"
            style={{
                background: copied
                    ? 'conic-gradient(from 0deg, transparent 0deg, #34D399 42deg, #10B981 68deg, transparent 105deg, transparent 180deg, #34D399 222deg, #10B981 248deg, transparent 285deg)'
                    : 'conic-gradient(from 0deg, transparent 0deg, #FDBA74 38deg, #F97316 64deg, transparent 102deg, transparent 180deg, #93C5FD 218deg, #3D5CFF 244deg, transparent 282deg)',
            }}
        />

        {/* Inner pill surface */}
        <span
            className="relative z-10 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full py-1.5 pl-4 pr-1.5 text-[12px] font-semibold tracking-tight text-white"
            style={{
                background:
                    'radial-gradient(circle at 80% 90%, rgba(249,115,22,0.18), transparent 55%), radial-gradient(circle at 18% 20%, rgba(61,92,255,0.22), transparent 55%), #111218',
            }}
        >
            <span>{label}</span>
            <span className="flex h-6 w-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-black shadow-sm">
                {copied ? (
                    <Check size={12} strokeWidth={3} className="text-emerald-600" />
                ) : menuOpen ? (
                    <ChevronDown size={13} strokeWidth={2.5} className="rotate-180 transition-transform" />
                ) : (
                    <Sparkles size={12} strokeWidth={2.5} className="transition-transform duration-200 group-hover:rotate-12" />
                )}
            </span>
        </span>
    </button>
);

export default CopyPromptPillButton;
