import React, { useEffect, useId, useRef, useState } from 'react';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, Grid2X2, Loader2 } from 'lucide-react';
import AuthBrandPanel, { AuthGradient } from './AuthBrandPanel';
import { AuthAnimatedBackground } from './AuthAnimatedBackground';
import { CliAuthGlassStage } from './CliAuthGlass';
import { LiquidGlassScene, LiquidGlassSource } from '../lightswind/liquid-glass-core';

/**
 * Auth-only presentation layer.
 *
 * Visual language matches the UI HUB site design system: near-black canvas, a
 * 2px-bordered form card on the left, and an animated brand card on the right.
 * The left card scrolls at every breakpoint (never clipped on desktop).
 * `variant="immersive"` removes all side panels/boxes for /cli/auth: the full-bleed
 * animated WebGL background stays visible and a single centered glass stack holds
 * the heading and details above it.
 * Everything here is presentational - each auth page keeps its own state, validation,
 * Firebase calls and copy, so no auth behaviour lives in this file.
 */

const CARD_TONE = 'bg-brand-surface';
const CARD_SURFACE = 'bg-brand-surface/90 backdrop-blur-md lg:bg-brand-surface lg:backdrop-blur-none';

interface AuthShellProps {
    children: React.ReactNode;
    footer?: React.ReactNode;
    brandPanel?: React.ReactNode;
    variant?: 'split' | 'immersive';
}

/** Full-bleed /cli/auth shell: exact same animated background, no box, centered glass content. */
function ImmersiveAuthShell({ children }: { children: React.ReactNode }) {
    const stageRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [flowCanvas, setFlowCanvas] = useState<HTMLCanvasElement | null>(null);

    useEffect(() => {
        setFlowCanvas(stageRef.current?.querySelector('canvas') ?? null);
    }, []);
    canvasRef.current = flowCanvas;

    return (
        <LiquidGlassScene
            appearance="dark"
            frost={0.5}
            data-auth-shell="immersive"
            className="relative h-[100dvh] w-full overflow-hidden bg-black text-white antialiased [font-synthesis:none]"
        >
            <div ref={stageRef} className="absolute inset-0">
                <AuthAnimatedBackground className="h-full w-full min-h-0" />
            </div>
            {flowCanvas ? <LiquidGlassSource target={canvasRef} /> : null}
            <CliAuthGlassStage>{children}</CliAuthGlassStage>
        </LiquidGlassScene>
    );
}

export function AuthShell({ children, footer, brandPanel, variant = 'split' }: AuthShellProps) {
    const [isDesktop, setIsDesktop] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
    );

    useEffect(() => {
        const query = window.matchMedia('(min-width: 1024px)');
        const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

    if (variant === 'immersive') return <ImmersiveAuthShell>{children}</ImmersiveAuthShell>;

    return (
        <div
            data-auth-shell="true"
            className="relative h-[100dvh] w-full overflow-hidden bg-brand-bg px-3 pb-3 pt-[68px] text-white antialiased [font-synthesis:none] sm:px-4 sm:pb-4 sm:pt-[80px]"
        >
            {isDesktop ? null : (
                <div className="absolute inset-0 z-0 overflow-hidden bg-black" aria-hidden="true">
                    <AuthGradient className="absolute inset-0 h-full w-full" />
                    <div className="absolute inset-0 bg-black/35" />
                </div>
            )}
            <div className="relative z-10 grid h-full min-h-0 grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]">
                <section
                    data-auth-scroll-region="true"
                    className={`flex min-h-0 min-w-0 flex-col overflow-y-auto overscroll-contain auth-scrollbar rounded-sm border-2 border-white/20 ${CARD_SURFACE} px-5 py-6 sm:px-8 lg:px-10 lg:py-8 xl:px-12`}
                >
                    <div className="my-auto w-full min-w-0 max-w-[520px]">
                        {children}
                        {footer ? <div className="mt-2.5 border-t-2 border-white/10 pt-3 sm:mt-5 sm:pt-4">{footer}</div> : null}
                    </div>
                </section>
                {isDesktop ? (brandPanel ?? <AuthBrandPanel className="flex" />) : null}
            </div>
        </div>
    );
}

interface AuthHeaderProps {
    title: string;
    subtitle: string;
}

export function AuthExitLink({ className = '' }: { className?: string }) {
    return (
        <Link
            to="/"
            aria-label="Back to UI HUB home"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border-2 border-white/30 bg-brand-surface-alt px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase leading-none tracking-wider text-white/80 transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white sm:px-3 ${className}`}
        >
            <ArrowUpRight size={14} strokeWidth={2.5} />
            <span className="hidden sm:inline lg:hidden xl:inline">BACK TO SITE</span>
        </Link>
    );
}

export function AuthComponentsLink({ className = '' }: { className?: string }) {
    return (
        <Link
            to="/library"
            aria-label="Browse component library"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-sm border-2 border-white/30 bg-brand-surface-alt px-2.5 py-1.5 font-mono text-[10px] font-bold uppercase leading-none tracking-wider text-white/80 transition-colors hover:border-brand-blue hover:bg-brand-blue hover:text-white sm:px-3 ${className}`}
        >
            <Grid2X2 size={14} strokeWidth={2.5} />
            <span className="hidden sm:inline">COMPONENTS</span>
        </Link>
    );
}

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
    return (
        <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
                <span className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-brand-yellow">
                    UI HUB / AUTHORIZATION
                </span>
                <h1 className="font-heading text-[28px] font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white sm:text-4xl lg:text-[42px]">
                    {title}
                </h1>
                <p className="mt-2 text-sm leading-snug text-text-secondary sm:mt-2.5 sm:text-base lg:text-lg">
                    {subtitle}
                </p>
            </div>
            <div className="flex shrink-0 items-start gap-1.5">
                <AuthComponentsLink className="mt-1 lg:hidden" />
                <AuthExitLink className="mt-1 lg:mt-2" />
            </div>
        </div>
    );
}

export function AuthError({ message, className = '' }: { message: string; className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn('mt-5 overflow-hidden', className)}
        >
            <div className="flex items-start gap-2 rounded-2xl border border-red-300/40 bg-red-500/15 px-4 py-3 text-[13px] leading-5 text-red-50 backdrop-blur-xl">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{message}</span>
            </div>
        </motion.div>
    );
}

export function AuthDivider({ label, className = '' }: { label: string; className?: string }) {
    return (
        <div className="relative my-3 flex items-center justify-center sm:my-4">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t-2 border-white/10" />
            </div>
            <span className={cn('relative px-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white/85', CARD_TONE, className)}>
                {label}
            </span>
        </div>
    );
}

interface AuthSocialButtonProps {
    label: string;
    icon: React.ReactNode;
    onClick: () => void;
    loading?: boolean;
}

export function AuthSocialButton({ label, icon, onClick, loading = false }: AuthSocialButtonProps) {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={loading}
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-sm border-2 border-white/25 bg-brand-surface-alt px-4 font-heading text-sm font-bold uppercase tracking-wide text-white transition-all hover:border-brand-blue hover:bg-brand-blue disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5"
        >
            {loading ? (
                <Loader2 size={16} className="animate-spin" />
            ) : (
                <>
                    <span className="shrink-0">{icon}</span>
                    <span className="truncate whitespace-nowrap">{label}</span>
                </>
            )}
        </button>
    );
}

interface AuthFieldProps {
    id?: string;
    name?: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    type?: React.HTMLInputTypeAttribute;
    icon?: React.ReactNode;
    trailing?: React.ReactNode;
    required?: boolean;
    disabled?: boolean;
    autoComplete?: string;
    inputMode?: React.HTMLAttributes<HTMLInputElement>['inputMode'];
    className?: string;
}

/**
 * Field box from the supplied design: one rounded box, icon on the left, the field label
 * sitting inside the box on the right. The label fades out once the field is focused or
 * already holds a value, so long values never collide with it.
 */
export function AuthField({
    id,
    name,
    label,
    value,
    onChange,
    type = 'text',
    icon,
    trailing,
    required = false,
    disabled = false,
    autoComplete,
    inputMode,
    className,
}: AuthFieldProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [focused, setFocused] = useState(false);
    const hideLabel = focused || value.length > 0;

    return (
        <label
            htmlFor={inputId}
            className={cn(
                'group flex h-[54px] w-full min-w-0 items-center gap-2 rounded-sm border-2 border-white/25 bg-brand-surface-alt pl-3 pr-3 transition-colors focus-within:border-brand-blue hover:border-white/45 sm:h-14 sm:gap-3 sm:pl-4',
                disabled && 'cursor-not-allowed opacity-60',
                className
            )}
        >
            {icon ? <span className="shrink-0 text-brand-blue">{icon}</span> : null}
            <input
                id={inputId}
                name={name}
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                required={required}
                disabled={disabled}
                autoComplete={autoComplete}
                inputMode={inputMode}
                placeholder=" "
                aria-label={label}
                className="min-w-0 flex-1 bg-transparent text-[15px] leading-none text-white outline-none placeholder:text-transparent autofill:bg-transparent"
            />
            {hideLabel ? null : (
                <span
                    aria-hidden="true"
                    className="pointer-events-none min-w-0 shrink select-none truncate font-mono text-[11px] font-bold uppercase tracking-wider leading-none text-text-secondary sm:text-[12px]"
                >
                    {label}
                </span>
            )}
            {trailing}
        </label>
    );
}

interface AuthCheckboxProps {
    checked: boolean;
    onChange: () => void;
    children: React.ReactNode;
}

export function AuthCheckbox({ checked, onChange, children }: AuthCheckboxProps) {
    return (
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-5 text-white/60 transition-colors hover:text-white">
            <span className="relative mt-0.5 size-4 shrink-0">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    className="peer size-full cursor-pointer appearance-none rounded-sm border-2 border-white/40 bg-brand-surface-alt checked:border-brand-blue checked:bg-brand-blue"
                />
                <svg
                    viewBox="0 0 12 12"
                    className="pointer-events-none absolute inset-0 hidden size-full p-0.5 text-white peer-checked:block"
                    fill="none"
                    aria-hidden="true"
                >
                    <path d="M3 6.2 5 8.1 9 3.9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
            <span>{children}</span>
        </label>
    );
}

interface AuthSubmitProps {
    label: string;
    loading?: boolean;
    icon?: React.ReactNode;
}

export function AuthSubmit({ label, loading = false, icon }: AuthSubmitProps) {
    return (
        <button
            type="submit"
            disabled={loading}
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 sm:mt-4 rounded-sm border-2 border-black bg-brand-blue px-4 font-heading text-[14px] font-bold uppercase tracking-wider text-white shadow-brutal-black-sm transition-all hover:-translate-y-0.5 hover:bg-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60 disabled:transform-none"
        >
            {loading ? (
                <Loader2 size={16} className="animate-spin" />
            ) : (
                <>
                    <span>{label}</span>
                    {icon}
                </>
            )}
        </button>
    );
}

interface AuthSwitchLinkProps {
    prompt: string;
    to: string;
    label: string;
}

export function AuthSwitchLink({ prompt, to, label }: AuthSwitchLinkProps) {
    return (
        <p className="text-center font-mono text-[11px] font-bold uppercase tracking-wider leading-6 text-white/70">
            {prompt}{' '}
            <Link
                to={to}
                className="ml-1 inline-flex items-center justify-center rounded-sm border-2 border-brand-blue bg-brand-blue px-2.5 py-1 align-middle font-heading text-[12px] font-bold uppercase leading-5 text-white shadow-brutal-black-sm transition-all hover:-translate-y-0.5"
            >
                {label}
            </Link>
        </p>
    );
}