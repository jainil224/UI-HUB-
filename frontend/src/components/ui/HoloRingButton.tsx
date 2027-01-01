/*
   ╔══════════════════════════════════════════════════════╗
   ║                      U I  H U B                      ║
   ║            Premium Web Component Library             ║
   ║                 • Holo Ring Button •                 ║
   ╚══════════════════════════════════════════════════════╝
*/

'use client';

import { type CSSProperties, type ReactNode } from 'react';

type RingMaskStyle = CSSProperties & {
  WebkitMask?: string;
  WebkitMaskComposite?: string;
  mask?: string;
  maskComposite?: string;
};

export interface HoloRingButtonProps {
  label?: string;
  icon?: ReactNode;
  image?: string;
  onClick?: () => void;
  title?: string;
  glare?: boolean;
  speed?: number;
  size?: number;
  paddingX?: number;
  borderRadius?: number;
  buttonColor?: string;
  textColor?: string;
  iconSize?: number;
  className?: string;
  style?: CSSProperties;
}

const CSS = `
@keyframes ui-hub-holo-ring-spin { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
.ui-hub-holo-ring-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: 0;
  cursor: pointer;
  flex-shrink: 0;
  box-sizing: border-box;
  overflow: visible;
  color: var(--ui-hub-holo-text);
  background: linear-gradient(180deg, color-mix(in srgb, var(--ui-hub-holo-btn), #FFFFFF 6%), var(--ui-hub-holo-btn) 65%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
  transition: transform .12s ease, filter .2s ease;
  -webkit-tap-highlight-color: transparent;
}
.ui-hub-holo-ring-btn:hover { filter: brightness(1.08); }
.ui-hub-holo-ring-btn:active { transform: scale(0.97); }
.ui-hub-holo-ring-btn:focus-visible { outline: 2px solid #8A8A8A; outline-offset: 4px; }
@media (prefers-reduced-motion: reduce) {
  .ui-hub-holo-ring-btn, .ui-hub-holo-ring-btn * { animation: none !important; transition: none !important; }
  .ui-hub-holo-ring-btn:active { transform: none; }
}
`;

function HoloRing({ glare, speed, width, radius }: { glare: boolean; speed: number; width: number; radius: number }) {
  const dark = '#0B0B0E';
  const hot = (at: number) => (glare ? `#FFFFFF ${at - 3}deg, #FFFFFF ${at + 3}deg` : `#9FD8FF ${at}deg`);
  const sweep = `conic-gradient(from 0deg,
    ${dark} 0deg, #2B3BFF 16deg, #29C8FF 26deg, ${hot(36)}, #FFA24A 44deg, #FF3B30 52deg, #C23BFF 62deg, ${dark} 76deg,
    ${dark} 98deg, #2EE59D 110deg, #2F6BFF 122deg, ${dark} 138deg,
    ${dark} 170deg, #B23BFF 188deg, #2F6BFF 198deg, #29D3FF 206deg, ${hot(216)}, #FFA24A 224deg, #FF4B2B 232deg, #FFD84A 240deg, #34E07F 248deg, ${dark} 262deg,
    ${dark} 290deg, #FF3B6B 304deg, #3B5BFF 316deg, ${dark} 332deg, ${dark} 360deg)`;
  const cutOut = 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)';
  const maskStyle: RingMaskStyle = {
    WebkitMask: cutOut,
    WebkitMaskComposite: 'xor',
    mask: cutOut,
    maskComposite: 'exclude',
  };

  return (
    <span
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: radius,
        padding: width,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...maskStyle,
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          width: '170%',
          aspectRatio: '1',
          transform: 'translate(-50%, -50%)',
          background: sweep,
          animation: `ui-hub-holo-ring-spin ${Math.max(1, speed)}s linear infinite`,
        }}
      />
    </span>
  );
}

export default function HoloRingButton({
  label = 'Get Started',
  icon,
  image,
  onClick,
  title,
  glare = true,
  speed = 10,
  size = 64,
  paddingX,
  borderRadius,
  buttonColor = '#1C1C1F',
  textColor = '#F4F4F5',
  iconSize = 0.36,
  className,
  style,
}: HoloRingButtonProps) {
  const S = Math.max(36, size);
  const px = Math.max(14, paddingX ?? Math.round(S * 0.75));
  const radius = borderRadius ?? Math.round(S * 0.3);
  const ring = Math.max(1.5, S * 0.034);
  const iconPx = S * Math.min(0.8, Math.max(0.1, iconSize));

  return (
    <>
      <style>{CSS}</style>
      <button
        type="button"
        onClick={onClick}
        title={title}
        className={['ui-hub-holo-ring-btn', className].filter(Boolean).join(' ')}
        style={{
          height: S,
          padding: `0 ${px}px`,
          borderRadius: radius,
          fontSize: Math.max(14, Math.round(S * 0.25)),
          fontWeight: 600,
          letterSpacing: '-0.01em',
          lineHeight: 1,
          whiteSpace: 'nowrap',
          ['--ui-hub-holo-btn' as string]: buttonColor,
          ['--ui-hub-holo-text' as string]: textColor,
          ...style,
        }}
      >
        <HoloRing glare={glare} speed={speed} width={ring} radius={radius} />
        {image ? (
          <img
            src={image}
            alt=""
            style={{ position: 'relative', width: iconPx, height: iconPx, display: 'block', objectFit: 'contain', flexShrink: 0 }}
          />
        ) : icon ? (
          <span style={{ position: 'relative', width: iconPx, height: iconPx, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {icon}
          </span>
        ) : null}
        <span style={{ position: 'relative' }}>{label}</span>
      </button>
    </>
  );
}
