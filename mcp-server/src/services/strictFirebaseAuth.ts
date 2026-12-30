import { firebaseService } from './firebase.js';
import { getCollection } from './mongo.js';
import type { PlanTier } from '../types/index.js';

export interface StrictFirebaseIdentity {
  uid: string;
  email: string | null;
  name: string;
  picture?: string;
  emailVerified: boolean;
}

export class StrictAuthError extends Error {
  readonly code: string;
  readonly status: number;
  constructor(code: string, message: string, status = 401) {
    super(message);
    this.name = 'StrictAuthError';
    this.code = code;
    this.status = status;
  }
}

/**
 * Verifies a Firebase ID token using Firebase Admin SDK cryptographic
 * verification ONLY. There is deliberately NO JWT payload-decode fallback:
 * CLI authorization must never trust an unsigned or unverified token.
 */
export async function verifyStrictIdToken(token: string): Promise<StrictFirebaseIdentity> {
  if (!token || typeof token !== 'string' || token.length > 8192) {
    throw new StrictAuthError('MISSING_TOKEN', 'Missing Firebase ID token.', 401);
  }
  let decoded: any;
  try {
    const app = firebaseService.getAdmin();
    decoded = await app.auth().verifyIdToken(token);
  } catch {
    throw new StrictAuthError('INVALID_TOKEN', 'Firebase ID token verification failed.', 401);
  }
  const uid = decoded?.uid || decoded?.user_id;
  if (!uid || typeof uid !== 'string') {
    throw new StrictAuthError('INVALID_TOKEN', 'Token has no user id.', 401);
  }
  return {
    uid,
    email: typeof decoded.email === 'string' ? decoded.email.toLowerCase() : null,
    name: typeof decoded.name === 'string' ? decoded.name.slice(0, 120) : '',
    picture: typeof decoded.picture === 'string' ? decoded.picture.slice(0, 300) : undefined,
    emailVerified: decoded.email_verified === true,
  };
}

/** Rejects suspended/banned/disabled accounts (never bypasses account status). */
export async function assertAccountActive(identity: StrictFirebaseIdentity): Promise<void> {
  try {
    const users = await getCollection('users');
    const filter = identity.email
      ? { $or: [{ _id: identity.email }, { email: identity.email }, { uid: identity.uid }] }
      : { $or: [{ _id: identity.uid }, { uid: identity.uid }] };
    const doc: any = await users.findOne(filter as any);
    if (doc) {
      const status = String(doc.status || '').toUpperCase();
      if (
        doc.banned === true ||
        doc.suspended === true ||
        doc.disabled === true ||
        status === 'BANNED' ||
        status === 'SUSPENDED' ||
        status === 'DISABLED'
      ) {
        throw new StrictAuthError('ACCOUNT_SUSPENDED', 'This account is suspended and cannot authorize CLI access.', 403);
      }
    }
  } catch (err: any) {
    if (err instanceof StrictAuthError) throw err;
    // DB lookup failure: fail closed for approvals so suspended status cannot be bypassed silently.
    throw new StrictAuthError('ACCOUNT_STATUS_UNAVAILABLE', 'Could not verify account standing. Try again shortly.', 503);
  }
}

export async function resolveAccountTier(uid: string, email?: string | null): Promise<PlanTier> {
  return firebaseService.getUserTier(uid, email);
}
