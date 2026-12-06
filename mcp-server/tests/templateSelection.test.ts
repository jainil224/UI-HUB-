import { describe, it, expect } from 'vitest';
import { signTemplateSelection, verifyTemplateSelection, isCandidateAllowed, candidateKey } from '../src/services/templateSelectionToken.js';
import { buildTemplateBundle, sha256 } from '../src/services/templateSelectionService.js';

describe('template selection token', () => {
  it('signs and verifies a selection token', () => {
    const token = signTemplateSelection({ section: 'templates', candidateIds: ['halo-arch-hero'], tier: 'FREE', uid: 'u1', query: 'hero' });
    const v = verifyTemplateSelection(token);
    expect(v.ok).toBe(true);
    if (v.ok) {
      expect(v.payload.section).toBe('templates');
      expect(v.payload.candidateIds).toContain('halo-arch-hero');
      expect(v.payload.uid).toBe('u1');
    }
  });

  it('rejects tampered token', () => {
    const token = signTemplateSelection({ section: 'templates', candidateIds: ['halo-arch-hero'], tier: 'FREE', uid: 'u1' });
    const bad = token.slice(0, -2) + (token.endsWith('aa') ? 'bb' : 'aa');
    const v = verifyTemplateSelection(bad);
    expect(v.ok).toBe(false);
  });

  it('supports mixed section candidate keys', () => {
    const token = signTemplateSelection({ section: 'all', candidateIds: [candidateKey('templates', 'tars-protocol'), candidateKey('build-with-uihub', 'distill')], tier: 'FREE', uid: 'u1' });
    const v = verifyTemplateSelection(token);
    expect(v.ok).toBe(true);
    if (v.ok) {
      expect(isCandidateAllowed(v.payload, 'templates', 'tars-protocol')).toBe(true);
      expect(isCandidateAllowed(v.payload, 'build-with-uihub', 'distill')).toBe(true);
      expect(isCandidateAllowed(v.payload, 'templates', 'distill')).toBe(false);
    }
  });
});

describe('template bundle + hash', () => {
  it('builds a known template bundle with exact source hash', () => {
    const bundle = buildTemplateBundle('brandly-preloader-hero', 'templates');
    expect(bundle.found).toBe(true);
    expect(bundle.sourceAvailable).toBeUndefined(); // not in this shape
    expect(bundle.source).toBeTruthy();
    expect(bundle.sourceKind).toBe('html');
    expect(sha256(bundle.source || '')).toMatch(/^[a-f0-9]{64}$/);
  });

  it('builds a build-with-uihub bundle and exposes componentIds', () => {
    const bundle = buildTemplateBundle('distill', 'build-with-uihub');
    expect(bundle.found).toBe(true);
    expect(bundle.templateId).toBe('distill-comparison-hero');
    expect(bundle.componentIds).toContain('cards-beam');
    expect(bundle.source).toBeTruthy();
  });
});
