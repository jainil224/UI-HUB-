import admin from 'firebase-admin';
import dotenv from 'dotenv';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
dotenv.config();
dotenv.config({ path: join(__dirname, '../../.env') });

const isLocalE2E = String(process.env.LOCAL_E2E_MODE || '').toLowerCase() === 'true';
const projectId = process.env.VITE_FIREBASE_PROJECT_ID || process.env.FIREBASE_PROJECT_ID || process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

if (!projectId) {
  console.error('[FirebaseAdmin] CRITICAL: VITE_FIREBASE_PROJECT_ID is not defined in environment variables!');
}

let serviceAccountLoaded = false;

function assertSafeLocalE2EFirebaseConfig() {
  if (!isLocalE2E) return;
  const emulatorHost = String(process.env.FIREBASE_AUTH_EMULATOR_HOST || '').trim();
  const project = String(projectId || '').trim();
  const host = emulatorHost.split(':')[0].toLowerCase();
  const loopback = host === '127.0.0.1' || host === 'localhost' || host === '::1';
  if (!loopback) {
    throw new Error('[LOCAL_E2E_MODE] FIREBASE_AUTH_EMULATOR_HOST must point to localhost/127.0.0.1.');
  }
  if (project !== 'demo-uihub-local') {
    throw new Error(`[LOCAL_E2E_MODE] Refusing Firebase project "${project || '(unset)'}". Use demo-uihub-local.`);
  }
}

function initializeFirebaseAdmin() {
  if (admin.apps.length > 0) {
    return admin.app();
  }

  assertSafeLocalE2EFirebaseConfig();

  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  let serviceAccount;

  if (!isLocalE2E && raw) {
    try {
      const cleanRaw = raw.trim();
      serviceAccount = JSON.parse(
        cleanRaw.startsWith('{') ? cleanRaw : Buffer.from(cleanRaw, 'base64').toString('utf8')
      );
    } catch (parseErr) {
      console.error('[FirebaseAdmin] Failed to parse FIREBASE_SERVICE_ACCOUNT_JSON:', parseErr.message);
    }
  } else if (!isLocalE2E) {
    // Attempt to load from local service-account.json for local development
    try {
      const __dirname = fileURLToPath(new URL('.', import.meta.url));
      const filePath = join(__dirname, '../../service-account.json');
      const fileData = readFileSync(filePath, 'utf8');
      serviceAccount = JSON.parse(fileData);
      console.log('[FirebaseAdmin] Loaded credentials from local service-account.json');
    } catch (fileErr) {
      // Silently fail if file doesn't exist, as we might be in production
      if (fileErr.code !== 'ENOENT') {
        console.error('[FirebaseAdmin] Error reading local service-account.json:', fileErr.message);
      }
    }
  } else {
    console.log('[FirebaseAdmin] LOCAL_E2E_MODE enabled - production service account loading is disabled.');
  }

  if (serviceAccount && serviceAccount.private_key) {
    serviceAccount.private_key = serviceAccount.private_key.replace(/\\n/g, '\n');
  }

  if (!isLocalE2E && (!serviceAccount || !serviceAccount.project_id)) {
    console.warn('[FirebaseAdmin] No service account credentials found. Running in local fallback mode.');
    serviceAccount = null; 
  }

  try {
    if (isLocalE2E) {
      admin.initializeApp({ projectId: projectId || 'demo-uihub-local' });
      serviceAccountLoaded = false;
      console.log('[FirebaseAdmin] Initialized in LOCAL_E2E_MODE with Firebase Auth emulator project:', projectId || 'demo-uihub-local');
    } else if (serviceAccount) {
      admin.initializeApp({
        projectId: projectId || serviceAccount.project_id,
        credential: admin.credential.cert(serviceAccount)
      });
      serviceAccountLoaded = true;
      console.log('[FirebaseAdmin] Initialized successfully with project:', serviceAccount.project_id);
    } else {
      admin.initializeApp({ projectId: projectId || 'ui-hub-dev' });
      serviceAccountLoaded = false;
      console.log('[FirebaseAdmin] Initialized in local dev mode (without service account credentials) with project ID:', projectId || 'ui-hub-dev');
    }
  } catch (error) {
    console.error('[FirebaseAdmin] Initialization error:', error);
  }
}

initializeFirebaseAdmin();
export const hasCredentials = serviceAccountLoaded;
export default admin;
