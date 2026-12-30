import { NextFunction, Request, Response } from 'express';
import { firebaseService } from '../services/firebase.js';
import config from '../config/env.js';

const extractToken = (req: Request): string | null => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim();
};

const decodePayload = (token: string): any => {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    return JSON.parse(Buffer.from(parts[1], 'base64').toString());
  } catch {
    return null;
  }
};

export async function verifyFirebaseToken(req: Request, res: Response, next: NextFunction) {
  const token = extractToken(req);
  if (!token) {
    res.setHeader('WWW-Authenticate', 'Bearer');
    return res.status(401).json({ error: 'UNAUTHORIZED', message: 'Missing auth token' });
  }

  try {
    const app = firebaseService.getAdmin();
    let decoded: any;

    const hasCredentials = Boolean(config.firebase.clientEmail && config.firebase.privateKey);
    const isProductionRuntime =
      process.env.NODE_ENV === 'production' ||
      process.env.VERCEL === '1' ||
      Boolean(process.env.VERCEL) ||
      process.env.RENDER === 'true';

    if (hasCredentials) {
      // Cryptographic verification only; a failed signature NEVER falls back to decode.
      decoded = await app.auth().verifyIdToken(token);
    } else if (!isProductionRuntime) {
      // Local development convenience only when Firebase Admin credentials are absent.
      decoded = decodePayload(token);
      if (!decoded) {
        return res.status(401).json({ error: 'INVALID_TOKEN', message: 'Invalid token format' });
      }
    } else {
      console.error('[DashboardAuth] Firebase Admin credentials missing in production runtime');
      return res.status(503).json({ error: 'AUTH_NOT_CONFIGURED', message: 'Authentication service is not configured' });
    }

    (req as any).uid = decoded.uid || decoded.user_id || decoded.sub;
    (req as any).email = decoded.email || (decoded.user_id?.includes('@') ? decoded.user_id : null);
    next();
  } catch (error: any) {
    console.error('[DashboardAuth] Authentication failed:', error?.message);
    return res.status(401).json({ error: 'INVALID_TOKEN', message: 'Authentication failed' });
  }
}