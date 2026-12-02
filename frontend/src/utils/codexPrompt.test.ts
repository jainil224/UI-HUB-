import { describe, it, expect } from 'vitest';
import { buildCodexPrompt, toPascalCaseIdentifier, type ComponentManifest } from './promptBuilders';
import { getFallbackVibePrompt } from './promptUtils';

const manifest: ComponentManifest = {
    componentId: 'cube-loader',
    displayName: 'Cube Loader',
    category: 'loader',
    description: 'Glass cube loader with refractive caustics.',
    sourceCode: 'export const CubeLoader = () => <div className="cube" />;',
    animationEngine: 'framer-motion',
    interactionTriggers: ['mount', 'hover'],
    dependencies: { npm: { 'framer-motion': '^11.0.0' } },
    props: [{ name: 'size', type: 'number' }],
    knownGotchas: ['Needs a square parent container.'],
};

describe('codex build contract', () => {
    it('converts slugs into valid PascalCase identifiers', () => {
        expect(toPascalCaseIdentifier('cube-loader')).toBe('CubeLoader');
        expect(toPascalCaseIdentifier('3d-orbit')).toBe('UI3dOrbit');
        expect(toPascalCaseIdentifier('---')).toBe('Component');
    });

    it('embeds the reference source verbatim inside a tsx fence', () => {
        const prompt = buildCodexPrompt(manifest);
        expect(prompt).toContain(manifest.sourceCode);
        expect(prompt).toContain('```tsx');
    });

    it('states the goal, the target file and the component name', () => {
        const prompt = buildCodexPrompt(manifest);
        expect(prompt).toContain('# CODEX BUILD TASK');
        expect(prompt).toContain('src/components/ui/CubeLoader.tsx');
        expect(prompt).toContain('category: loader');
    });

    it('carries props, dependencies and gotchas', () => {
        const prompt = buildCodexPrompt(manifest);
        expect(prompt).toContain('size');
        expect(prompt).toContain('framer-motion');
        expect(prompt).toContain('Needs a square parent container.');
    });

    it('requires lint and build verification with a report contract', () => {
        const prompt = buildCodexPrompt(manifest);
        expect(prompt).toContain('npm run lint');
        expect(prompt).toContain('npm run build');
        expect(prompt).toContain('## Report');
    });

    it('locks scope and forbids type suppression and git writes', () => {
        const prompt = buildCodexPrompt(manifest);
        expect(prompt).toContain('Never overwrite an existing file');
        expect(prompt).toContain('@ts-ignore');
        expect(prompt).toContain('git commit');
        expect(prompt).not.toContain('TODO');
        expect(prompt).not.toContain('FIXME');
    });

    it('honours repo overrides', () => {
        const prompt = buildCodexPrompt({
            ...manifest,
            repoTarget: 'app/ui/loader.tsx',
            repoStack: ['Next.js', 'Tailwind CSS'],
            verificationCommands: ['pnpm lint', 'pnpm build'],
        });
        expect(prompt).toContain('app/ui/loader.tsx');
        expect(prompt).toContain('Next.js + Tailwind CSS');
        expect(prompt).toContain('pnpm build');
        expect(prompt).not.toContain('npm run lint');
    });

    it('keeps the instruction wrapper small so the source stays dominant', () => {
        const prompt = buildCodexPrompt(manifest);
        const wrapper = prompt.replace(manifest.sourceCode, '');
        expect(wrapper.length).toBeLessThan(4000);
    });

    it('is wired into the local fallback generator', () => {
        const prompt = getFallbackVibePrompt('cube-loader', 'codex');
        expect(prompt.startsWith('# CODEX BUILD TASK')).toBe(true);
    });
});
