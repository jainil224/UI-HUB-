import React, { useEffect, useRef } from 'react';
import { LiquidGlassTabBar } from '../ui/LiquidGlassTabBar';

/**
 * Phone-frame presentation for the Apple Liquid Glass Tab Bar.
 *
 * The bar shown in the iPhone preview is the supplied component itself - this
 * wrapper adds no markup inside it. The supplied source is a 1920x1080 demo
 * stage that scales itself to whatever container it lands in, so inside a
 * 300pt phone frame the pill would letterbox into a 181pt strip floating in
 * the middle of the screen.
 *
 * The wrapper therefore adjusts two things, both outside the component tree:
 *   1. the stage transform, so the same pill, lens, tabs and icons are drawn at
 *      phone scale and docked to the bottom edge like a real tab bar;
 *   2. the backdrop. The stage paints its own 1920x1080 "page" wash, which
 *      cannot cover a 9:19.5 screen, so the wrapper paints the same wash (the
 *      ramp the desktop card samples: #b1b8ba -> #99a1a5 -> #81888e) plus the
 *      same 2px grid at the scaled rhythm, and the stage's page layer is
 *      hidden. The lens keeps its own refraction bands and fresnel slivers.
 *
 * Everything inside the bar - pill, lens, glass, rim, icons, labels, spring
 * timing, hover/focus and clicks - runs the supplied code unchanged.
 */

/** Pill width in stage pixels (the supplied `.pill { width: 1267px }`). */
const PILL_W = 1267;
const PILL_H = 292;
const GRID_X = 290;
const GRID_Y = 255;

/** Pill width as a share of the screen, so the bar keeps iOS-like margins. */
const PILL_SHARE = 0.9;
/** Gap between the pill's bottom edge and the screen's bottom edge. */
const BOTTOM_GAP = 30;

const CSS = `
.aex{position:relative;width:100%;height:100%;overflow:hidden;
  background:linear-gradient(107deg,#b1b8ba 33.333%,#99a1a5 50%,#81888e 66.667%)}
.aex-grid{position:absolute;inset:0;pointer-events:none;
  background-image:linear-gradient(90deg,rgba(28,36,44,.05) 0 var(--aex-line,1px),transparent var(--aex-line,1px)),
    linear-gradient(rgba(28,36,44,.05) 0 var(--aex-line,1px),transparent var(--aex-line,1px));
  background-size:var(--aex-gx,58px) 100%,100% var(--aex-gy,51px)}
.aex .lgt{height:100%!important;min-height:0!important;background:transparent!important}
.aex .lgt .lgt-bg{display:none!important}
.aex .lgt .lgt-stage{left:50%!important;top:calc(100% - var(--aex-dock,60px))!important;
  transform:translate(-50%,-50%) scale(var(--aex-scale,.2))!important;
  transform-origin:50% 50%!important}
.aex-home{position:absolute;left:50%;bottom:7px;transform:translateX(-50%);width:34%;height:3px;
  border-radius:2px;background:rgba(16,20,26,.5);pointer-events:none}
`;

export interface AppleLiquidGlassTabBarMobilePreviewProps {
    /** `/mobile/:id/play` hides the home indicator so it is not doubled up. */
    showHomeIndicator?: boolean;
}

export const AppleLiquidGlassTabBarMobilePreview: React.FC<AppleLiquidGlassTabBarMobilePreviewProps> = ({
    showHomeIndicator = true,
}) => {
    const hostRef = useRef<HTMLDivElement>(null);

    // Size the stage from the frame itself, so the bar stays proportional on
    // the 300pt library frame and on the full-screen play route.
    useEffect(() => {
        const host = hostRef.current;
        if (!host) return;

        const apply = () => {
            const width = host.clientWidth;
            if (width <= 0) return;
            const scale = (width * PILL_SHARE) / PILL_W;
            const pillHeight = PILL_H * scale;
            const dock = pillHeight / 2 + BOTTOM_GAP;
            host.style.setProperty('--aex-scale', scale.toFixed(4));
            host.style.setProperty('--aex-dock', dock.toFixed(2) + 'px');
            host.style.setProperty('--aex-gx', (GRID_X * scale).toFixed(2) + 'px');
            host.style.setProperty('--aex-gy', (GRID_Y * scale).toFixed(2) + 'px');
            host.style.setProperty('--aex-line', Math.max(0.5, 2 * scale).toFixed(2) + 'px');
        };

        const observer = new ResizeObserver(apply);
        observer.observe(host);
        apply();
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={hostRef} className="aex">
            <style>{CSS}</style>
            <div className="aex-grid" aria-hidden="true" />
            <LiquidGlassTabBar />
            {showHomeIndicator ? <div className="aex-home" aria-hidden="true" /> : null}
        </div>
    );
};

export default AppleLiquidGlassTabBarMobilePreview;