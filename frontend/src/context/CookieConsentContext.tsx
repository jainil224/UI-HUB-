import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
    getConsent,
    getPreferences,
    setConsent,
    resetConsent,
    savePreferences,
    type CookieConsentStatus,
    type CookiePreferences,
    ALLOW_ALL,
    ESSENTIAL_ONLY,
    buildConsentSignals,
} from '../utils/cookieUtils';
import { enableAnalytics, disableAnalytics } from '../lib/firebase';

declare global {
    interface Window {
        gtag?: (...args: any[]) => void;
        dataLayer?: any[];
    }
}

interface CookieConsentContextType {
    status: CookieConsentStatus;
    prefs: CookiePreferences;
    showBanner: boolean;
    acceptAll: () => void;
    rejectNonEssential: () => void;
    savePreference: (prefs: CookiePreferences) => void;
    resetPreference: () => void;
}

const CookieConsentContext = createContext<CookieConsentContextType>({
    status: 'unknown',
    prefs: { ...ESSENTIAL_ONLY },
    showBanner: false,
    acceptAll: () => {},
    rejectNonEssential: () => {},
    savePreference: () => {},
    resetPreference: () => {},
});

export const useCookieConsent = () => useContext(CookieConsentContext);

/**
 * Mirrors the cookie preferences onto Google's Consent Mode v2 signals.
 *
 * No advertising integration is active on UI HUB, so the three ad signals
 * always stay denied (including after a legacy `thirdParty: true` preference).
 * Only `analytics_storage` follows the visitor's analytics consent, and
 * withdrawal immediately sends `denied` back to Google.
 *
 * `buildConsentSignals` remains the single mapping so it stays unit tested.
 */
const updateGtagConsent = (analyticsAllowed: boolean): void => {
    if (typeof window === 'undefined') return;

    const consent = buildConsentSignals(analyticsAllowed, false);
    window.dataLayer = window.dataLayer || [];

    const gtag = window.gtag;
    if (typeof gtag === 'function') {
        gtag('consent', 'update', consent);
        return;
    }

    window.dataLayer.push({ event: 'consent_update', consent });
};

const applyConsent = (analyticsAllowed: boolean): void => {
    updateGtagConsent(analyticsAllowed);

    if (analyticsAllowed) {
        enableAnalytics();
    } else {
        disableAnalytics();
    }
};

/**
 * The visitor's remembered decision, read exactly once per document load.
 *
 * `getPreferences` / `getConsent` touch `document.cookie` and `localStorage`.
 * Reading them during render would run them on every re-render, so the first
 * result is captured in a module-scoped cache and reused as the state seed.
 */
interface StoredConsent {
    status: CookieConsentStatus;
    prefs: CookiePreferences;
    analytics: boolean;
}

let storedConsent: StoredConsent | null = null;

const readStoredConsent = (): StoredConsent => {
    if (storedConsent) return storedConsent;
    const prefs = getPreferences();
    storedConsent = {
        status: getConsent(),
        prefs,
        analytics: prefs.analytics,
    };
    return storedConsent;
};

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const initial = readStoredConsent();
    const [status, setStatus] = useState<CookieConsentStatus>(initial.status);
    const [prefs, setPrefs] = useState<CookiePreferences>(initial.prefs);
    const [showBanner, setShowBanner] = useState(false);

    useEffect(() => {
        /**
         * `index.html` sends Consent Mode v2 defaults with all signals denied.
         * Replay the saved analytics decision so a returning visitor who already
         * consented is not stuck at the default denied state.
         */
        applyConsent(initial.analytics);

        if (initial.status === 'unknown') {
            const timer = setTimeout(() => setShowBanner(true), 800);
            return () => clearTimeout(timer);
        }
    }, [initial]);

    const acceptAll = useCallback(() => {
        const next = savePreferences({ ...ALLOW_ALL });
        setConsent(next);
        setStatus(next);
        setPrefs({ ...ALLOW_ALL });
        setShowBanner(false);
        applyConsent(true);
    }, []);

    const rejectNonEssential = useCallback(() => {
        const next = savePreferences({ ...ESSENTIAL_ONLY });
        setConsent(next);
        setStatus(next);
        setPrefs({ ...ESSENTIAL_ONLY });
        setShowBanner(false);
        applyConsent(false);
    }, []);

    const savePreference = useCallback((nextPrefs: CookiePreferences) => {
        const next = savePreferences(nextPrefs);
        setConsent(next);
        setStatus(next);
        setPrefs({ ...nextPrefs });
        setShowBanner(false);
        applyConsent(nextPrefs.analytics);
    }, []);

    const resetPreference = useCallback(() => {
        resetConsent();
        setStatus('unknown');
        setPrefs({ ...ESSENTIAL_ONLY });
        setShowBanner(true);
        applyConsent(false);
    }, []);

    return (
        <CookieConsentContext.Provider value={{ status, prefs, showBanner, acceptAll, rejectNonEssential, savePreference, resetPreference }}>
            {children}
        </CookieConsentContext.Provider>
    );
};