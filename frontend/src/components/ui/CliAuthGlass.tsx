import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { cn } from '../../lib/utils';
import {
    GlassButton,
    LiquidGlassSurface,
    type LiquidGlassMaterial,
} from '../lightswind/liquid-glass-core';

const SURFACE_LOOK = {
    material: 'regular' as LiquidGlassMaterial,
    appearance: 'dark' as const,
    adaptive: false,
    specular: true,
};

const BUTTON_LOOK = {
    ...SURFACE_LOOK,
    material: 'regular' as const,
};

/** Apple-style glossy liquid glass surface: real WebGL refraction, no hard border box. */
export function CliAuthGlassSurface({
    className,
    children,
    ...props
}: React.HTMLAttributes<HTMLElement> & { as?: React.ElementType }) {
    return (
        <LiquidGlassSurface
            {...SURFACE_LOOK}
            className={cn('rounded-[28px] text-white', className)}
            {...props}
        >
            {children}
        </LiquidGlassSurface>
    );
}

interface CliAuthGlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    primary?: boolean;
}

/** Apple liquid glass button used for the auth actions on /cli/auth. */
export function CliAuthGlassButton({
    primary = true,
    className,
    children,
    ...props
}: CliAuthGlassButtonProps) {
    return (
        <GlassButton
            {...BUTTON_LOOK}
            tint={primary ? 'rgb(61 92 255 / 0.78)' : 'rgb(255 255 255 / 0.12)'}
            pressScale={0.97}
            className={cn(
                'min-h-12 w-full cursor-pointer rounded-full px-6 font-heading text-[14px] font-bold uppercase tracking-wider text-white',
                className
            )}
            {...props}
        >
            {children}
        </GlassButton>
    );
}

/** Single centered heading; the detail stack sits below it. */
export function CliAuthHeading({ title, subtitle }: { title: string; subtitle: string }) {
    const still = useReducedMotion();
    return (
        <motion.div
            initial={still ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
        >
            <h1 className="font-heading text-4xl font-bold uppercase leading-[1.02] tracking-[-0.04em] text-white drop-shadow-[0_2px_20px_rgba(0,0,0,0.55)] sm:text-5xl">
                {title}
            </h1>
            <p className="mx-auto mt-3 max-w-[400px] text-sm leading-snug text-white/80 drop-shadow-[0_1px_12px_rgba(0,0,0,0.6)] sm:text-base">
                {subtitle}
            </p>
        </motion.div>
    );
}

/** Subtle scroll-linked parallax for the centered glass content over the live background. */
export function CliAuthGlassStage({ children }: { children: React.ReactNode }) {
    const scrollTop = useMotionValue(0);
    const still = useReducedMotion();
    const y = useTransform(scrollTop, [0, 320], [0, -18]);
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div
            ref={ref}
            data-auth-scroll-region="true"
            onScroll={(event) => scrollTop.set(event.currentTarget.scrollTop)}
            className="relative z-10 flex h-full w-full flex-col items-center justify-center overflow-y-auto overscroll-contain auth-scrollbar px-5 py-10 sm:px-8"
        >
            <motion.div style={still ? undefined : { y }} className="my-auto w-full max-w-[440px]">
                {children}
            </motion.div>
        </div>
    );
}