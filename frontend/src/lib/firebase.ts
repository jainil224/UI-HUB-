import { initializeApp, FirebaseApp } from "firebase/app";
import { connectAuthEmulator, getAuth, Auth, setPersistence, browserLocalPersistence } from "firebase/auth";
import { getStorage, FirebaseStorage } from "firebase/storage";
import { getAnalytics, setAnalyticsCollectionEnabled, Analytics } from "firebase/analytics";
import { isAnalyticsAllowed } from "../utils/cookieUtils";

let app: FirebaseApp;
export let auth: Auth;
export let storage: FirebaseStorage;
export let analytics: Analytics;

/**
 * Initializes Firebase with a provided configuration.
 * @param config {object}
 */
export const initFirebase = (config: any) => {
    if (app) return; // Already initialized
    
    app = initializeApp(config);
    auth = getAuth(app);

    if (typeof window !== 'undefined') {
        const localE2E = String((import.meta as any).env?.VITE_LOCAL_E2E_MODE || '').toLowerCase() === 'true';
        const emulatorHost = String((import.meta as any).env?.VITE_FIREBASE_AUTH_EMULATOR_HOST || '').trim();
        if (localE2E && emulatorHost) {
            const url = emulatorHost.startsWith('http') ? emulatorHost : `http://${emulatorHost}`;
            connectAuthEmulator(auth, url, { disableWarnings: true });
            console.log('[Auth] Connected to Firebase Auth emulator:', url);
        }
    }
    
    // Set local persistence to ensure user session survives redirects and browser reloads
    if (typeof window !== 'undefined') {
        setPersistence(auth, browserLocalPersistence).catch(err => {
            console.error('[Auth] Failed to set persistence:', err);
        });
    }

    storage = getStorage(app);
    
    if (typeof window !== 'undefined') {
        const localE2EForAnalytics = String((import.meta as any).env?.VITE_LOCAL_E2E_MODE || '').toLowerCase() === 'true';
        // Skip Analytics on mobile and in local E2E mode to avoid external network calls
        const isMobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        if (!isMobile && !localE2EForAnalytics && isAnalyticsAllowed()) {
            try {
                analytics = getAnalytics(app);
            } catch (e) {
                console.warn('Analytics initialization failed:', e);
            }
        }
    }
};

// For backward compatibility while we refactor main.tsx
// It will be initialized correctly in main.tsx before rest of app runs

/**
 * Enables Firebase Analytics after the user grants cookie consent.
 * Safely no-ops if already initialized or if consent was revoked.
 */
export const enableAnalytics = (): void => {
    if (typeof window === 'undefined') return;

    const isMobile = /Android|iPhone|iPad|iPod|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile || !isAnalyticsAllowed()) return;

    if (analytics) {
        try {
            setAnalyticsCollectionEnabled(analytics, true);
            console.log('[Analytics] Firebase Analytics re-enabled after consent.');
        } catch (e) {
            console.warn('Analytics enable failed:', e);
        }
        return;
    }

    try {
        analytics = getAnalytics(app);
        setAnalyticsCollectionEnabled(analytics, true);
        console.log('[Analytics] Firebase Analytics enabled after consent.');
    } catch (e) {
        console.warn('Analytics initialization failed:', e);
    }
};

/**
 * Disables Firebase Analytics collection when consent is revoked or not granted.
 * Safely no-ops if analytics was never initialized.
 */
export const disableAnalytics = (): void => {
    if (typeof window === 'undefined' || !analytics) return;
    try {
        setAnalyticsCollectionEnabled(analytics, false);
        console.log('[Analytics] Firebase Analytics disabled after consent revoked.');
    } catch (e) {
        console.warn('Analytics disable failed:', e);
    }
};
