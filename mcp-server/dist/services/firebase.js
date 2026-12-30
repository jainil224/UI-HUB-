import admin from 'firebase-admin';
import config from '../config/env.js';
import { getCollection } from './mongo.js';
const TIER_CACHE_TTL_MS = 30_000;
const tierCache = new Map();
function isLocalE2E() {
    return String(process.env.LOCAL_E2E_MODE || '').toLowerCase() === 'true';
}
function assertSafeLocalE2EFirebaseConfig() {
    if (!isLocalE2E())
        return;
    const host = String(process.env.FIREBASE_AUTH_EMULATOR_HOST || '').trim().split(':')[0].toLowerCase();
    const projectId = String(config.firebase.projectId || process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || '').trim();
    const loopback = host === '127.0.0.1' || host === 'localhost' || host === '::1';
    if (!loopback) {
        throw new Error('[LOCAL_E2E_MODE] FIREBASE_AUTH_EMULATOR_HOST must point to localhost/127.0.0.1.');
    }
    if (projectId !== 'demo-uihub-local') {
        throw new Error(`[LOCAL_E2E_MODE] Refusing Firebase project "${projectId || '(unset)'}". Use demo-uihub-local.`);
    }
    if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
        throw new Error('[LOCAL_E2E_MODE] FIREBASE_SERVICE_ACCOUNT_JSON must not be set.');
    }
}
export class FirebaseService {
    static instance;
    app = null;
    constructor() { }
    static getInstance() {
        if (!FirebaseService.instance) {
            FirebaseService.instance = new FirebaseService();
        }
        return FirebaseService.instance;
    }
    /**
     * Returns the Firebase Admin app, used solely for verifying Firebase ID tokens.
     */
    getAdmin() {
        if (this.app)
            return this.app;
        // Reuse existing initialized Firebase Admin app if available
        if (admin.apps && admin.apps.length > 0) {
            this.app = admin.app();
            return this.app;
        }
        assertSafeLocalE2EFirebaseConfig();
        if (isLocalE2E()) {
            const projectId = config.firebase.projectId || process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || 'demo-uihub-local';
            this.app = admin.initializeApp({ projectId });
            console.log('[MCP Firebase] Initialized in LOCAL_E2E_MODE with Auth emulator project:', projectId);
            return this.app;
        }
        // Support FIREBASE_SERVICE_ACCOUNT_JSON if present
        const rawJson = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
        if (rawJson) {
            try {
                const cleanRaw = rawJson.trim();
                const serviceAccount = JSON.parse(cleanRaw.startsWith('{') ? cleanRaw : Buffer.from(cleanRaw, 'base64').toString('utf8'));
                if (serviceAccount.private_key) {
                    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
                }
                this.app = admin.initializeApp({
                    credential: admin.credential.cert(serviceAccount),
                });
                return this.app;
            }
            catch (e) {
                console.warn('[MCP Firebase] Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON:', e.message);
            }
        }
        const { projectId, clientEmail, privateKey } = config.firebase;
        if (projectId && clientEmail && privateKey) {
            this.app = admin.initializeApp({
                credential: admin.credential.cert({
                    projectId,
                    clientEmail,
                    privateKey,
                }),
            });
        }
        else {
            // Fallback for local dev without credentials
            this.app = admin.initializeApp({ projectId: projectId || 'ui-hub' });
        }
        return this.app;
    }
    /**
     * Looks up a user document in MongoDB by email or uid.
     * Returns the plan tier / status.
     */
    async getUserTier(userId, email) {
        // Admin override first
        const normalizedEmail = (email || '').trim().toLowerCase();
        if (config.adminEmails.includes(normalizedEmail)) {
            return 'ADMIN';
        }
        const cacheKey = `${userId}__${normalizedEmail}`;
        const cached = tierCache.get(cacheKey);
        if (cached && Date.now() < cached.expiresAt) {
            return cached.tier;
        }
        try {
            const users = await getCollection('users');
            let userData;
            if (normalizedEmail) {
                userData = await users.findOne({ $or: [{ _id: normalizedEmail }, { email: normalizedEmail }] });
            }
            if (!userData && userId) {
                userData = await users.findOne({ $or: [{ _id: userId }, { uid: userId }] });
            }
            if (!userData) {
                tierCache.set(cacheKey, { tier: 'FREE', expiresAt: Date.now() + TIER_CACHE_TTL_MS });
                return 'FREE';
            }
            const status = String(userData.status || userData.planTier || '').toUpperCase();
            let tier = 'FREE';
            if (status === 'ELITE' || status === 'ADMIN')
                tier = 'ELITE';
            else if (status === 'PRO')
                tier = 'PRO';
            else if (userData.proExpiry) {
                const expiryDate = new Date(userData.proExpiry);
                if (expiryDate > new Date()) {
                    tier = 'PRO';
                }
            }
            tierCache.set(cacheKey, { tier, expiresAt: Date.now() + TIER_CACHE_TTL_MS });
            return tier;
        }
        catch (error) {
            console.error('[FirebaseService] Error fetching user tier:', error);
            return 'FREE';
        }
    }
}
export const firebaseService = FirebaseService.getInstance();
//# sourceMappingURL=firebase.js.map