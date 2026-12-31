import { AnimatedFlow } from '../lightswind/animated-flow';

/** Brand-blue fluid gradient tuned to the /cli/auth palette. Kept identical across the page. */
const DIRECT_CONNECT_COLORS = ['#000000', '#031738', '#3D5CFF', '#8CA4FF', '#FFFFFF'];

/**
 * Full-bleed WebGL domain-warping fluid background used on /cli/auth.
 * The exact same shader, palette and parameters are preserved as the visible animation.
 */
export function AuthAnimatedBackground({ className = '' }: { className?: string }) {
    return (
        <AnimatedFlow
            theme="dark"
            variant="custom"
            colors={DIRECT_CONNECT_COLORS}
            flowSpeed={0.85}
            zoomScale={1.15}
            distortionWarp={2.6}
            colorContrast={1.35}
            filmGrain={0.35}
            vignetteStrength={0.45}
            rotationAngle={12}
            interactive
            className={className}
        />
    );
}

export default AuthAnimatedBackground;