/**
 * Play-route link resolution.
 *
 * The mobile library shows a QR code that opens a component full-screen on a
 * phone. `localhost` is unreachable from another device, so the origin has to
 * be resolved in a defined order and validated before a QR is ever rendered.
 *
 * Every function here is pure so the priority table can be unit tested.
 */

export type PlayOriginSource = 'env' | 'network' | 'lan' | 'manual';

export interface PlayOrigin {
    origin: string;
    source: PlayOriginSource;
}

export interface PlayOriginResult {
    resolution: PlayOrigin | null;
    isLocalhost: boolean;
    reason: string | null;
}

const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '::1', '[::1]', '0.0.0.0']);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PLAY_PATH_PATTERN = /^\/mobile\/([a-z0-9-]+)\/play\/?$/;

export function isLocalHostname(hostname: string | null | undefined): boolean {
    if (!hostname) return false;
    return LOCAL_HOSTNAMES.has(hostname.toLowerCase());
}

/**
 * Accepts an absolute http(s) origin with no path, query, or hash.
 * Returns the canonical `protocol//host[:port]` form, or null.
 */
export function normalizeOrigin(value: string | null | undefined): string | null {
    if (!value) return null;
    const trimmed = value.trim();
    if (!trimmed) return null;

    let parsed: URL;
    try {
        parsed = new URL(trimmed);
    } catch {
        return null;
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    if (parsed.search || parsed.hash) return null;
    if (parsed.pathname.replace(/\/+$/, '') !== '') return null;
    if (!parsed.hostname) return null;

    return parsed.protocol + '//' + parsed.host;
}

/** Normalises a hand-typed address such as `192.168.1.5:3000` or `my-tunnel.dev`. */
export function parseOriginInput(raw: string): string | null {
    const trimmed = raw.trim();
    if (!trimmed) return null;
    const withScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : 'http://' + trimmed;
    return normalizeOrigin(withScheme);
}

function hostnameOf(origin: string | null): string | null {
    if (!origin) return null;
    try {
        return new URL(origin).hostname;
    } catch {
        return null;
    }
}

export interface ResolvePlayOriginInput {
    /** `VITE_PLAY_ORIGIN` - an explicit tunnel or staging host. */
    envOrigin?: string | null;
    /** `window.location.origin`. */
    currentOrigin?: string | null;
    /** Result of the dev-only `/__uihub/lan-origin` probe. */
    lanOrigin?: string | null;
    /** Value the user typed and saved on this machine. */
    manualOrigin?: string | null;
}

/**
 * Priority: env override -> real deployed origin -> dev LAN probe -> manual.
 * A QR is only produced when one of those resolves to a valid origin.
 */
export function resolvePlayOrigin(input: ResolvePlayOriginInput): PlayOriginResult {
    const currentOrigin = normalizeOrigin(input.currentOrigin ?? null);
    const isLocalhost = isLocalHostname(hostnameOf(currentOrigin));

    const envOrigin = normalizeOrigin(input.envOrigin ?? null);
    if (envOrigin) {
        return { resolution: { origin: envOrigin, source: 'env' }, isLocalhost, reason: null };
    }

    if (currentOrigin && !isLocalhost) {
        return { resolution: { origin: currentOrigin, source: 'network' }, isLocalhost: false, reason: null };
    }

    const lanOrigin = normalizeOrigin(input.lanOrigin ?? null);
    if (lanOrigin) {
        return { resolution: { origin: lanOrigin, source: 'lan' }, isLocalhost, reason: null };
    }

    const manualOrigin = normalizeOrigin(input.manualOrigin ?? null);
    if (manualOrigin) {
        return { resolution: { origin: manualOrigin, source: 'manual' }, isLocalhost, reason: null };
    }

    return {
        resolution: null,
        isLocalhost,
        reason: isLocalhost
            ? 'Your phone cannot reach localhost. Enter this computer network address to generate a scannable code.'
            : 'No public origin is available for this page.',
    };
}

/** Builds the full-screen play URL, or null when either argument is invalid. */
export function buildPlayUrl(origin: string, slug: string): string | null {
    const base = normalizeOrigin(origin);
    if (!base || !SLUG_PATTERN.test(slug)) return null;
    return base + '/mobile/' + slug + '/play';
}

export function parsePlaySlug(pathname: string): string | null {
    const match = PLAY_PATH_PATTERN.exec(pathname);
    return match ? match[1] : null;
}

export function isPlayPath(pathname: string): boolean {
    return PLAY_PATH_PATTERN.test(pathname);
}