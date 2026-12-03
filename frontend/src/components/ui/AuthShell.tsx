import React, { useEffect, useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, Grid2X2, Loader2 } from 'lucide-react';
import AuthBrandPanel, { AuthGradient } from './AuthBrandPanel';

/**
 * Auth-only presentation layer.
 *
 * Visual language mirrors the supplied `auth-section-1` split card: a padded near-black
 * page, a bordered form card on the left, and a grain-gradient brand card on the right.
 * Everything here is presentational - each auth page keeps its own state, validation,
 * Firebase calls and copy, so no auth behaviour lives in this file.
 */

const CARD_TONE = 'bg-brand-surface';
const CARD_SURFACE = 'bg-brand-surface/80 backdrop-blur-md lg:bg-brand-surface lg:backdrop-blur-none';

interface AuthShellProps {
    children: React.ReactNode;
    footer?: React.ReactNode;
}

export function AuthShell({ children, footer }: AuthShellProps) {
    const [isDesktop, setIsDesktop] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
    );

    useEffect(() => {
        const query = window.matchMedia('(min-width: 1024px)');
        const onChange = (event: MediaQueryListEvent) => setIsDesktop(event.matches);
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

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
                    className={`flex min-h-0 min-w-0 overflow-y-auto overscroll-contain scrollbar-hide rounded-md border border-white/10 ${CARD_SURFACE} px-5 py-2.5 sm:px-8 sm:py-6 lg:overflow-hidden lg:px-10 lg:py-8 xl:px-12`}
                >
                    <div className="m-auto w-full min-w-0 max-w-[520px]">
                        {children}
                        {footer ? <div className="mt-2.5 border-t border-white/10 pt-2 sm:mt-5 sm:pt-4">{footer}</div> : null}
                    </div>
                </section>
                {isDesktop ? <AuthBrandPanel className="flex" /> : null}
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
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/20 bg-white/[0.06] px-2 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-white/70 transition-colors hover:border-white/45 hover:bg-white/10 hover:text-white sm:px-2.5 ${className}`}
        >
            <ArrowUpRight size={14} strokeWidth={2} />
            <span className="hidden sm:inline lg:hidden xl:inline">BACK TO SITE</span>
        </Link>
    );
}

export function AuthComponentsLink({ className = '' }: { className?: string }) {
    return (
        <Link
            to="/library"
            aria-label="Browse component library"
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/20 bg-white/[0.06] px-2 py-1.5 text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-white/70 transition-colors hover:border-white/45 hover:bg-white/10 hover:text-white sm:px-2.5 ${className}`}
        >
            <Grid2X2 size={14} strokeWidth={2} />
            <span className="hidden sm:inline">COMPONENTS</span>
        </Link>
    );
}

export function AuthHeader({ title, subtitle }: AuthHeaderProps) {
    return (
        <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
                <h1 className="text-[28px] font-medium leading-[1.05] tracking-[-0.04em] text-white sm:text-4xl lg:text-[42px]">
                    {title}
                </h1>
                <p className="mt-2 text-sm leading-snug text-white/60 sm:mt-2.5 sm:text-base lg:text-lg lg:text-white/55">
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

export function AuthError({ message }: { message: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-5 overflow-hidden"
        >
            <div className="flex items-start gap-2 rounded-[10px] border border-red-400/30 bg-red-500/10 px-4 py-3 text-[13px] leading-5 text-red-200">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{message}</span>
            </div>
        </motion.div>
    );
}

export function AuthDivider({ label }: { label: string }) {
    return (
        <div className="relative my-3 flex items-center justify-center sm:my-4">
            <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10" />
            </div>
            <span className={`relative ${CARD_SURFACE} px-3 text-[10px] font-medium uppercase tracking-[0.18em] text-white/45`}>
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
            className="mt-3 flex h-11 w-full items-center justify-center gap-2 sm:mt-5 rounded-[10px] border border-white/15 bg-white/[0.04] px-4 text-sm font-medium text-white/85 transition-colors hover:border-white/30 hover:bg-white/[0.08] disabled:cursor-not-allowed disabled:opacity-50"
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
}: AuthFieldProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const [focused, setFocused] = useState(false);
    const hideLabel = focused || value.length > 0;

    return (
        <label
            htmlFor={inputId}
            className={`group flex h-[54px] w-full min-w-0 items-center gap-2 sm:h-14 rounded-[10px] border border-white/15 bg-white/[0.04] pl-3 pr-3 sm:gap-3 sm:pl-4 transition-colors focus-within:border-white/40 focus-within:bg-white/[0.07] hover:border-white/25 ${disabled ? 'cursor-not-allowed opacity-60' : ''}`}
        >
            {icon ? <span className="shrink-0 text-white/35">{icon}</span> : null}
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
                    className="pointer-events-none min-w-0 shrink select-none truncate text-[13px] leading-none text-white/40 sm:text-[15px]"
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
        <label className="flex cursor-pointer items-start gap-3 text-[13px] leading-5 text-white/45 transition-colors hover:text-white/65">
            <span className="relative mt-1 size-3.5 shrink-0">
                <input
                    type="checkbox"
                    checked={checked}
                    onChange={onChange}
                    className="peer size-full cursor-pointer appearance-none rounded-[2px] border border-white/30 bg-white/5 checked:border-white checked:bg-white"
                />
                <svg
                    viewBox="0 0 12 12"
                    className="pointer-events-none absolute inset-0 hidden size-full p-0.5 text-black peer-checked:block"
                    fill="none"
                    aria-hidden="true"
                >
                    <path d="M3 6.2 5 8.1 9 3.9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
            className="mt-3 flex h-12 w-full items-center justify-center gap-2 sm:mt-4 rounded-[10px] border border-white/40 bg-white text-[15px] font-medium text-black transition-colors hover:bg-white/85 disabled:cursor-not-allowed disabled:opacity-60"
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
        <p className="text-center text-[13px] leading-6 text-white/75">
            {prompt}{' '}
            <Link
                to={to}
                className="ml-1 inline-flex items-center justify-center rounded-md border border-white/30 bg-white/[0.08] px-2.5 py-1 align-middle text-[13px] font-medium leading-5 text-white transition-colors hover:border-white/60 hover:bg-white/15"
            >
                {label}
            </Link>
        </p>
    );
}
