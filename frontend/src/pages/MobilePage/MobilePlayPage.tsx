import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSeo } from '../../components/Seo';
import { mobileComponentList } from '../../data/mobileComponentsData';

const PLAY_THEME_COLOR = '#02070D';
const CHROME_VISIBLE_MS = 3000;

/**
 * Full-bleed interactive surface for a mobile component.
 *
 * Reached from the QR code on `/mobile/:id`. It renders the same `preview()`
 * tree the iPhone frame uses, but edge to edge with no docs chrome, so the
 * component can be tapped and swiped with a real finger.
 */
export const MobilePlayPage = () => {
    const { id } = useParams<{ id?: string }>();
    const navigate = useNavigate();

    const component = useMemo(
        () => mobileComponentList.find((item) => item.id === id) ?? null,
        [id],
    );

    const [chromeVisible, setChromeVisible] = useState(true);
    const hideTimer = useRef<number | null>(null);

    useSeo({
        title: component ? component.title + ' - Full screen | UI HUB' : 'Full screen | UI HUB',
        description: component
            ? 'Live full-screen preview of ' + component.title + ' on UI HUB Mobile.'
            : 'Live full-screen mobile component preview on UI HUB.',
        canonicalPath: '/mobile/' + (id ?? '') + '/play',
        robots: 'noindex, nofollow',
    });

    // Lock page scroll while the play surface is mounted.
    useEffect(() => {
        const body = document.body;
        const previousOverflow = body.style.overflow;
        const previousOverscroll = body.style.overscrollBehavior;
        body.style.overflow = 'hidden';
        body.style.overscrollBehavior = 'none';

        return () => {
            body.style.overflow = previousOverflow;
            body.style.overscrollBehavior = previousOverscroll;
        };
    }, []);

    // Paint the mobile browser chrome to match the stage.
    useEffect(() => {
        let meta = document.head.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
        const created = !meta;
        if (!meta) {
            meta = document.createElement('meta');
            meta.setAttribute('name', 'theme-color');
            document.head.appendChild(meta);
        }
        const previousContent = meta.getAttribute('content');
        meta.setAttribute('content', PLAY_THEME_COLOR);

        return () => {
            if (created) {
                meta?.remove();
                return;
            }
            if (previousContent === null) meta?.removeAttribute('content');
            else meta?.setAttribute('content', previousContent);
        };
    }, []);

    const revealChrome = useCallback(() => {
        setChromeVisible(true);
    }, []);

    // Auto-hide the pill, then bring it back on the next interaction.
    useEffect(() => {
        if (!chromeVisible) return;
        if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
        hideTimer.current = window.setTimeout(() => setChromeVisible(false), CHROME_VISIBLE_MS);
        return () => {
            if (hideTimer.current !== null) window.clearTimeout(hideTimer.current);
        };
    }, [chromeVisible]);

    const handleBack = () => {
        if (!chromeVisible) {
            revealChrome();
            return;
        }
        navigate('/mobile/' + (id ?? ''), { replace: true });
    };

    if (!component) {
        return <Navigate to="/mobile" replace />;
    }

    return (
        <div
            className="fixed inset-0 z-30 flex justify-center overflow-hidden bg-black"
            style={{ overscrollBehavior: 'none' }}
            onPointerDown={revealChrome}
        >
            <div
                className="relative h-full w-full max-w-[430px] overflow-hidden bg-[#02070D]"
                style={{ touchAction: 'manipulation' }}
            >
                <div className="absolute inset-0" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
                    {(component.playPreview ?? component.preview)()}
                </div>

                <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex justify-center px-3 pt-[max(12px,env(safe-area-inset-top))]">
                    <div
                        className={
                            'pointer-events-auto flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 py-1 pl-1 pr-3 backdrop-blur-md transition-opacity duration-500 ' +
                            (chromeVisible ? 'opacity-100' : 'opacity-25')
                        }
                    >
                        <button
                            type="button"
                            onClick={handleBack}
                            aria-label={chromeVisible ? 'Back to component docs' : 'Show controls'}
                            className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 cursor-pointer"
                        >
                            <ArrowLeft size={16} />
                        </button>
                        <span className="max-w-[190px] truncate text-[11px] font-semibold text-white/90">
                            {component.title}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                            UI HUB
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MobilePlayPage;