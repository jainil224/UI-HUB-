import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { isMobile } from 'react-device-detect';
import { ArrowUpRight, Check, Copy, ExternalLink, QrCode } from 'lucide-react';
import {
    buildPlayUrl,
    normalizeOrigin,
    parseOriginInput,
    resolvePlayOrigin,
    type PlayOriginSource,
} from '../../utils/playLinks';
import { buildQrSvg, toSvgDataUrl } from '../../utils/qr';

const STORAGE_KEY = 'uihub:play-origin';

interface ScanToOpenCardProps {
    /** Component slug, e.g. `monea-onboarding`. */
    slug: string;
    /** Component title shown in the QR caption. */
    title: string;
}

type CardState =
    | { status: 'checking' }
    | { status: 'ready'; url: string; origin: string; source: PlayOriginSource }
    | { status: 'needs-origin'; reason: string };

const SOURCE_LABELS: Record<PlayOriginSource, string> = {
    env: 'VITE_PLAY_ORIGIN',
    network: 'this page origin',
    lan: 'this computer LAN address',
    manual: 'saved address',
};

function readStoredOrigin(): string | null {
    try {
        return normalizeOrigin(window.localStorage.getItem(STORAGE_KEY));
    } catch {
        return null;
    }
}

function storeOrigin(origin: string) {
    try {
        window.localStorage.setItem(STORAGE_KEY, origin);
    } catch {
        // Private browsing or blocked storage: the in-memory value still works.
    }
}

/** Asks the dev/preview server for the LAN origin. Production has no endpoint. */
async function probeLanOrigin(): Promise<string | null> {
    try {
        const response = await fetch('/__uihub/lan-origin', {
            headers: { accept: 'application/json' },
            cache: 'no-store',
        });
        if (!response.ok) return null;

        const payload: unknown = await response.json();
        if (payload === null || typeof payload !== 'object') return null;

        const origin = (payload as { origin?: unknown }).origin;
        return typeof origin === 'string' ? normalizeOrigin(origin) : null;
    } catch {
        return null;
    }
}

/**
 * Desktop "scan to open" card for a mobile component.
 *
 * The QR is only rendered once an origin has been proven reachable from a
 * phone: env override, the real page origin, a dev-server LAN probe, or a
 * saved manual address. Never `localhost`, because no phone can resolve it.
 */
export const ScanToOpenCard = ({ slug, title }: ScanToOpenCardProps) => {
    const [state, setState] = useState<CardState>({ status: 'checking' });
    const [copied, setCopied] = useState(false);
    const [draftOrigin, setDraftOrigin] = useState('');
    const [inputError, setInputError] = useState<string | null>(null);

    const envOrigin = (import.meta.env.VITE_PLAY_ORIGIN as string | undefined) ?? null;

    useEffect(() => {
        let cancelled = false;
        setState({ status: 'checking' });
        setInputError(null);

        const currentOrigin = window.location.origin;
        const storedOrigin = readStoredOrigin();

        const resolve = (lanOrigin: string | null) =>
            resolvePlayOrigin({
                envOrigin,
                currentOrigin,
                lanOrigin,
                manualOrigin: storedOrigin,
            });

        const direct = resolve(null);
        if (direct.resolution && direct.resolution.source !== 'manual') {
            const url = buildPlayUrl(direct.resolution.origin, slug);
            if (url) {
                setState({
                    status: 'ready',
                    url,
                    origin: direct.resolution.origin,
                    source: direct.resolution.source,
                });
                return () => {
                    cancelled = true;
                };
            }
        }

        if (!direct.isLocalhost) {
            setState({
                status: 'needs-origin',
                reason: direct.reason ?? 'No reachable origin is available for this page.',
            });
            return () => {
                cancelled = true;
            };
        }

        void probeLanOrigin().then((lanOrigin) => {
            if (cancelled) return;

            const result = resolve(lanOrigin);
            if (result.resolution) {
                const url = buildPlayUrl(result.resolution.origin, slug);
                if (url) {
                    setState({
                        status: 'ready',
                        url,
                        origin: result.resolution.origin,
                        source: result.resolution.source,
                    });
                    return;
                }
            }

            setState({
                status: 'needs-origin',
                reason: result.reason ?? 'Your phone cannot reach localhost.',
            });
        });

        return () => {
            cancelled = true;
        };
    }, [envOrigin, slug]);

    const qr = useMemo(() => {
        if (state.status !== 'ready') return null;
        try {
            return toSvgDataUrl(buildQrSvg(state.url).svg);
        } catch {
            return null;
        }
    }, [state]);

    const copyLink = useCallback(async () => {
        if (state.status !== 'ready') return;
        try {
            await navigator.clipboard.writeText(state.url);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setCopied(false);
        }
    }, [state]);

    const saveManualOrigin = () => {
        const parsed = parseOriginInput(draftOrigin);
        if (!parsed) {
            setInputError('Enter an address like 192.168.1.5:3000 or https://your-tunnel.dev');
            return;
        }

        const url = buildPlayUrl(parsed, slug);
        if (!url) {
            setInputError('That address cannot be turned into a play link.');
            return;
        }

        storeOrigin(parsed);
        setInputError(null);
        setState({ status: 'ready', url, origin: parsed, source: 'manual' });
    };

    const startOver = () => {
        if (state.status === 'ready') setDraftOrigin(state.origin.replace(/^https?:\/\//, ''));
        setState({ status: 'needs-origin', reason: 'Enter the address your phone can reach.' });
    };

    const header = (
        <div className="flex items-center gap-2">
            <QrCode size={14} className="text-brand-blue" />
            <p className="font-mono text-[9px] font-black uppercase tracking-widest text-neutral-400">
                Open on your phone
            </p>
        </div>
    );

    if (isMobile) {
        return (
            <div className="rounded-lg border-2 border-white bg-brand-surface p-4 shadow-[4px_4px_0px_0px_#000000]">
                {header}
                <p className="mt-2 text-[12px] leading-relaxed text-neutral-400">
                    You are already on a phone, so there is nothing to scan. Open the component
                    full screen and interact with it directly.
                </p>
                <a
                    href={'/mobile/' + slug + '/play'}
                    className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-brand-blue px-3 font-mono text-[11px] font-black uppercase tracking-wider text-white shadow-[2px_2px_0px_0px_#000000] transition-colors hover:bg-brand-blue-dark"
                >
                    <ExternalLink size={14} />
                    Open full screen
                </a>
            </div>
        );
    }

    return (
        <div className="rounded-lg border-2 border-white bg-brand-surface p-4 shadow-[4px_4px_0px_0px_#000000]">
            {header}

            {state.status === 'checking' && (
                <div className="mt-3 space-y-2">
                    <div className="h-[220px] w-full animate-pulse rounded-md bg-black/60" />
                    <p className="text-center text-[11px] text-neutral-500">
                        Checking for a phone-reachable address...
                    </p>
                </div>
            )}

            {state.status === 'ready' && (
                <div className="mt-3">
                    <div className="flex justify-center rounded-md bg-white p-3">
                        {qr ? (
                            <img
                                src={qr}
                                width={220}
                                height={220}
                                alt={'QR code that opens ' + title + ' full screen on a phone'}
                                className="h-[220px] w-[220px]"
                            />
                        ) : (
                            <p className="flex h-[220px] w-[220px] items-center justify-center text-center text-[12px] font-medium text-neutral-700">
                                This link is too long to encode.
                            </p>
                        )}
                    </div>

                    <p className="mt-3 text-center text-[12px] font-medium text-neutral-300">
                        Scan with your phone camera
                    </p>

                    <code className="mt-2 block select-all break-all rounded-sm border border-neutral-800 bg-black px-2.5 py-2 font-mono text-[10.5px] leading-relaxed text-neutral-300">
                        {state.url}
                    </code>

                    <p className="mt-1.5 text-[10px] text-neutral-600">
                        via {SOURCE_LABELS[state.source]}
                    </p>

                    <div className="mt-3 flex gap-2">
                        <button
                            type="button"
                            onClick={() => void copyLink()}
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md border-2 border-white/20 bg-black px-3 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-200 transition-colors hover:border-brand-blue hover:text-white cursor-pointer"
                        >
                            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                            {copied ? 'Copied' : 'Copy link'}
                        </button>
                        <a
                            href={state.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-md border-2 border-white/20 bg-black px-3 font-mono text-[10px] font-black uppercase tracking-wider text-neutral-200 transition-colors hover:border-brand-blue hover:text-white"
                        >
                            <ArrowUpRight size={13} />
                            Open
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={startOver}
                        className="mt-2 w-full text-center font-mono text-[10px] uppercase tracking-wider text-neutral-500 transition-colors hover:text-neutral-300 cursor-pointer"
                    >
                        Use a different address
                    </button>
                </div>
            )}

            {state.status === 'needs-origin' && (
                <div className="mt-3 rounded-md border border-amber-500/30 bg-amber-500/[0.07] p-3">
                    <p className="text-[12px] font-bold text-amber-300">Your phone cannot reach localhost</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-amber-200/70">{state.reason}</p>

                    <label
                        htmlFor={'play-origin-' + slug}
                        className="mt-3 block text-[10px] font-semibold uppercase tracking-wider text-amber-200/70"
                    >
                        Address your phone can reach
                    </label>
                    <div className="mt-1 flex gap-2">
                        <input
                            id={'play-origin-' + slug}
                            value={draftOrigin}
                            onChange={(event) => {
                                setDraftOrigin(event.target.value);
                                setInputError(null);
                            }}
                            onKeyDown={(event) => {
                                if (event.key === 'Enter') saveManualOrigin();
                            }}
                            placeholder="192.168.1.5:3000"
                            autoComplete="off"
                            spellCheck={false}
                            className="min-h-11 min-w-0 flex-1 rounded-md border-2 border-white/15 bg-black px-2.5 font-mono text-[12px] text-white outline-none placeholder:text-neutral-600 focus:border-brand-blue"
                        />
                        <button
                            type="button"
                            onClick={saveManualOrigin}
                            className="min-h-11 rounded-md bg-brand-blue px-3 font-mono text-[11px] font-black uppercase tracking-wider text-white transition-colors hover:bg-brand-blue-dark cursor-pointer"
                        >
                            Save
                        </button>
                    </div>
                    {inputError ? (
                        <p className="mt-1.5 text-[10.5px] font-medium text-amber-300">{inputError}</p>
                    ) : null}

                    <p className="mt-3 text-[10.5px] leading-relaxed text-amber-200/60">
                        Both devices must be on the same Wi-Fi. Guest networks often block
                        device-to-device traffic, and Windows Firewall may ask you to allow Node.js
                        the first time a phone connects.
                    </p>
                </div>
            )}

            <p role="status" aria-live="polite" className="sr-only">
                {copied ? 'Play link copied to clipboard' : ''}
            </p>
        </div>
    );
};

export default ScanToOpenCard;