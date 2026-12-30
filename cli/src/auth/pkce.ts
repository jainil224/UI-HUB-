import { createHash, randomBytes } from 'node:crypto';

export interface PkcePair {
  verifier: string;
  challenge: string;
}

/** RFC 7636 code_verifier: 32 random bytes -> 43 base64url chars (256 bits entropy). */
export function createCodeVerifier(): string {
  return randomBytes(32).toString('base64url');
}

export function computeChallengeS256(verifier: string): string {
  return createHash('sha256').update(verifier, 'ascii').digest('base64url');
}

export function createPkcePair(): PkcePair {
  const verifier = createCodeVerifier();
  return { verifier, challenge: computeChallengeS256(verifier) };
}