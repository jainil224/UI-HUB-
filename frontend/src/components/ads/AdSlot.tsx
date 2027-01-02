import React, { useEffect, useRef } from 'react';
import { ADSENSE_CLIENT, AD_SLOTS, type AdSlotKey } from '../../lib/adsense';

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdSlotProps {
  slotKey: AdSlotKey;
  className?: string;
  format?: 'auto' | 'rectangle' | 'horizontal' | 'vertical';
  fullWidthResponsive?: boolean;
}

/**
 * Renders a single Google AdSense `<ins class="adsbygoogle">` unit safely in an SPA,
 * guarding against duplicate `push({})` calls under React StrictMode or re-renders.
 */
export const AdSlot: React.FC<AdSlotProps> = ({
  slotKey,
  className = '',
  format = 'auto',
  fullWidthResponsive = true,
}) => {
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const slotId = AD_SLOTS[slotKey];

  useEffect(() => {
    const el = insRef.current;
    if (!el || pushedRef.current) return;
    if (el.getAttribute('data-adsbygoogle-status')) {
      pushedRef.current = true;
      return;
    }

    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors (e.g. ad blocker or local dev).
    }
  }, [slotId]);

  return (
    <div
      className={`w-full overflow-hidden rounded-xl border border-white/10 bg-[#0d0d10]/80 px-3 py-2.5 ${className}`}
      aria-label="Advertisement"
    >
      <div className="mb-1.5 flex items-center justify-between text-[9px] font-mono uppercase tracking-widest text-neutral-500">
        <span>Sponsored</span>
      </div>
      <ins
        ref={insRef}
        className="adsbygoogle block w-full min-h-[90px]"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
      />
    </div>
  );
};

export default AdSlot;
