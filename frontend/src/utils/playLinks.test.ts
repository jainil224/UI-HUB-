import { describe, expect, it } from 'vitest';
import {
    buildPlayUrl,
    isLocalHostname,
    isPlayPath,
    normalizeOrigin,
    parseOriginInput,
    parsePlaySlug,
    resolvePlayOrigin,
} from './playLinks';

describe('normalizeOrigin', () => {
    it('accepts http and https origins without a trailing slash', () => {
        expect(normalizeOrigin('https://www.uihub.codes/')).toBe('https://www.uihub.codes');
        expect(normalizeOrigin('http://192.168.1.5:3000')).toBe('http://192.168.1.5:3000');
    });

    it('keeps a non-default port', () => {
        expect(normalizeOrigin('http://localhost:3000')).toBe('http://localhost:3000');
    });

    it('rejects non-http schemes, paths, queries, and hashes', () => {
        expect(normalizeOrigin('ftp://example.com')).toBeNull();
        expect(normalizeOrigin('https://example.com/mobile')).toBeNull();
        expect(normalizeOrigin('https://example.com?a=1')).toBeNull();
        expect(normalizeOrigin('https://example.com#x')).toBeNull();
        expect(normalizeOrigin('not a url')).toBeNull();
        expect(normalizeOrigin('')).toBeNull();
        expect(normalizeOrigin(null)).toBeNull();
    });
});

describe('parseOriginInput', () => {
    it('assumes http when the scheme is missing', () => {
        expect(parseOriginInput('192.168.1.5:3000')).toBe('http://192.168.1.5:3000');
        expect(parseOriginInput(' my-tunnel.dev ')).toBe('http://my-tunnel.dev');
    });

    it('keeps an explicit scheme', () => {
        expect(parseOriginInput('https://abc.ngrok-free.app')).toBe('https://abc.ngrok-free.app');
    });

    it('rejects garbage', () => {
        expect(parseOriginInput('')).toBeNull();
        expect(parseOriginInput('https://example.com/path')).toBeNull();
    });
});

describe('isLocalHostname', () => {
    it('flags loopback spellings only', () => {
        expect(isLocalHostname('localhost')).toBe(true);
        expect(isLocalHostname('127.0.0.1')).toBe(true);
        expect(isLocalHostname('::1')).toBe(true);
        expect(isLocalHostname('192.168.1.5')).toBe(false);
        expect(isLocalHostname('www.uihub.codes')).toBe(false);
        expect(isLocalHostname(null)).toBe(false);
    });
});

describe('resolvePlayOrigin priority', () => {
    const currentOrigin = 'http://localhost:3000';

    it('prefers the env override', () => {
        const result = resolvePlayOrigin({
            envOrigin: 'https://play.uihub.codes',
            currentOrigin,
            lanOrigin: 'http://192.168.1.5:3000',
            manualOrigin: 'http://10.0.0.8:3000',
        });
        expect(result.resolution).toEqual({ origin: 'https://play.uihub.codes', source: 'env' });
        expect(result.isLocalhost).toBe(true);
        expect(result.reason).toBeNull();
    });

    it('uses a real deployed origin next', () => {
        const result = resolvePlayOrigin({
            currentOrigin: 'https://www.uihub.codes',
            lanOrigin: 'http://192.168.1.5:3000',
        });
        expect(result.resolution).toEqual({ origin: 'https://www.uihub.codes', source: 'network' });
        expect(result.isLocalhost).toBe(false);
    });

    it('falls back to the LAN probe on localhost', () => {
        const result = resolvePlayOrigin({
            currentOrigin,
            lanOrigin: 'http://192.168.1.5:3000',
            manualOrigin: 'http://10.0.0.8:3000',
        });
        expect(result.resolution).toEqual({ origin: 'http://192.168.1.5:3000', source: 'lan' });
    });

    it('falls back to a saved manual origin when the probe fails', () => {
        const result = resolvePlayOrigin({
            currentOrigin,
            lanOrigin: null,
            manualOrigin: 'http://10.0.0.8:3000',
        });
        expect(result.resolution).toEqual({ origin: 'http://10.0.0.8:3000', source: 'manual' });
    });

    it('reports a reason when nothing resolves on localhost', () => {
        const result = resolvePlayOrigin({ currentOrigin });
        expect(result.resolution).toBeNull();
        expect(result.isLocalhost).toBe(true);
        expect(result.reason).toMatch(/localhost/i);
    });
});

describe('play url helpers', () => {
    it('builds a canonical play url', () => {
        expect(buildPlayUrl('https://www.uihub.codes/', 'monea-onboarding')).toBe(
            'https://www.uihub.codes/mobile/monea-onboarding/play',
        );
    });

    it('rejects invalid slugs and origins', () => {
        expect(buildPlayUrl('https://www.uihub.codes', '../etc/passwd')).toBeNull();
        expect(buildPlayUrl('https://www.uihub.codes', 'Monea')).toBeNull();
        expect(buildPlayUrl('javascript:alert(1)', 'monea-onboarding')).toBeNull();
    });

    it('parses and recognises play paths', () => {
        expect(parsePlaySlug('/mobile/monea-onboarding/play')).toBe('monea-onboarding');
        expect(isPlayPath('/mobile/monea-onboarding/play')).toBe(true);
        expect(isPlayPath('/mobile/monea-onboarding/play/')).toBe(true);
        expect(isPlayPath('/mobile/monea-onboarding')).toBe(false);
        expect(parsePlaySlug('/mobile/monea-onboarding')).toBeNull();
    });
});