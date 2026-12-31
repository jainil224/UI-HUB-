import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Grid2X2 } from 'lucide-react';
import { GrainGradient } from '@paper-design/shaders-react';
import Logo from './Logo';
import WaveBackground from './WaveBackground';

interface AuthBrandPanelProps {
    tagline?: string;
    bullets?: string[];
    useWave?: boolean;
    className?: string;
}

const DEFAULT_BULLETS = ['60+ Animated Components', 'Drop-in React + Tailwind', '6 AI Vibe Prompts'];

/** Shared Paper shader configuration for the standard auth brand surfaces. */
export function AuthGradient({ className = '' }: { className?: string }) {
    return (
        <GrainGradient
            speed={1}
            scale={1}
            rotation={0}
            offsetX={0}
            offsetY={0}
            softness={0.5}
            intensity={0.5}
            noise={0.25}
            shape="corners"
            colors={['#FFFFFF', '#3D5CFF', '#3D5CFF', '#FFFFFF']}
            colorBack="#00000000"
            className={className}
        />
    );
}

/**
 * Right-hand brand card of the auth split layout (mirrors the supplied `auth-section-1`).
 * The grain gradient is the shipped Paper shader; `useWave` is kept as an opt-in fallback
 * for callers that prefer the previous wave canvas.
 */
const AuthBrandPanel = ({
    tagline = 'Premium Component Library',
    bullets = DEFAULT_BULLETS,
    useWave = false,
    className = '',
}: AuthBrandPanelProps) => {
    return (
        <div className={`relative flex h-full min-h-0 overflow-hidden rounded-sm border-2 border-white/20 bg-black p-8 text-white lg:p-10 xl:p-12 ${className}`}>
            {useWave ? (
                <>
                    <WaveBackground />
                    <div className="absolute inset-0 z-[1] bg-black/40" />
                </>
            ) : (
                <AuthGradient className="absolute inset-0 h-full w-full bg-black" />
            )}

            <div className="relative z-10 flex h-full w-full flex-col justify-between gap-8">
                <Link
                    to="/"
                    className="inline-flex w-fit items-center gap-3 transition-opacity hover:opacity-80"
                    aria-label="UI HUB home"
                >
                    <Logo className="h-8 w-8" showText={false} color="#FFFFFF" />
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.3em] text-white/90">UI HUB</span>
                </Link>

                <h2 className="max-w-[620px] font-heading text-4xl font-black uppercase leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl lg:pt-4 lg:text-[52px] xl:text-[64px]">
                    {tagline}
                </h2>

                <div className="flex flex-col gap-5">
                    <ul className="flex flex-col gap-3">
                        {bullets.map((feature) => (
                            <li key={feature} className="flex items-center gap-3 font-mono text-[12px] font-bold uppercase tracking-wider leading-5 text-white/85 sm:text-[13px]">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm border-2 border-white bg-brand-blue">
                                    <Check size={12} strokeWidth={3} />
                                </span>
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <Link
                        to="/library"
                        aria-label="Browse component library"
                        className="group flex w-full max-w-[360px] items-center gap-3 rounded-sm border-2 border-white bg-brand-surface p-2.5 shadow-brutal-black transition-all hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-brutal-blue"
                    >
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-sm border-2 border-black bg-brand-blue text-white">
                            <Grid2X2 size={17} strokeWidth={2.2} />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-brand-yellow">
                                Component library
                            </span>
                            <span className="block font-heading text-sm font-bold uppercase tracking-wide text-white">
                                Browse all components
                            </span>
                        </span>
                        <ArrowUpRight
                            size={16}
                            className="shrink-0 text-white/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                        />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AuthBrandPanel;