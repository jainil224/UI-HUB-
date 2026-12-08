import { describe, expect, it } from 'vitest';
import { buildQrSvg, toSvgDataUrl } from './qr';

const URL_FIXTURE = 'http://192.168.1.5:3000/mobile/monea-onboarding/play';

describe('buildQrSvg', () => {
    it('encodes the payload into a crisp module grid with a 4-module quiet zone', () => {
        const result = buildQrSvg(URL_FIXTURE);
        expect(result.modules).toBeGreaterThanOrEqual(21);
        expect(result.quietZone).toBe(4);
        expect(result.size).toBe(220);
        expect(result.svg).toContain('<svg');
        expect(result.svg).toContain('shape-rendering="crispEdges"');
        expect(result.svg).toContain('viewBox="0 0 ' + (result.modules + 8) + ' ' + (result.modules + 8) + '"');
        expect(result.svg).toContain('fill="#FFFFFF"');
        expect(result.svg).toContain('fill="#0B0C10"');
    });

    it('is deterministic for the same payload', () => {
        expect(buildQrSvg(URL_FIXTURE).svg).toBe(buildQrSvg(URL_FIXTURE).svg);
    });

    it('grows the matrix as the payload grows', () => {
        const short = buildQrSvg('https://a.co').modules;
        const long = buildQrSvg(
            'https://www.uihub.codes/mobile/monea-onboarding/play?utm_source=qr&utm_medium=scan-to-open',
        ).modules;
        expect(long).toBeGreaterThanOrEqual(short);
    });

    it('rejects an empty payload', () => {
        expect(() => buildQrSvg('   ')).toThrow(/empty/i);
    });

    it('refuses a quiet zone below the scanner minimum', () => {
        expect(() => buildQrSvg(URL_FIXTURE, { quietZone: 2 })).toThrow(/quiet zone/i);
    });

    it('rejects a non-integer size', () => {
        expect(() => buildQrSvg(URL_FIXTURE, { size: 0 })).toThrow(/size/i);
    });
});

describe('toSvgDataUrl', () => {
    it('produces an svg data url', () => {
        const { svg } = buildQrSvg(URL_FIXTURE);
        const dataUrl = toSvgDataUrl(svg);
        expect(dataUrl.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);
        expect(dataUrl).not.toContain('<');
    });
});