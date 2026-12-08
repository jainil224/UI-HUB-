import { describe, expect, it } from 'vitest';
import { mobileComponentList } from '../data/mobileComponentsData';
import {
    MOBILE_AI_TOOLS,
    buildMobilePrompt,
    toMobilePromptManifest,
} from './mobilePromptBuilders';

const component = mobileComponentList[0];
const manifest = toMobilePromptManifest(component);

const TOOL_HEADINGS: Record<string, string> = {
    advance: 'PICK EXACTLY ONE TARGET',
    antigravity: '## ROLE',
    claude: '## STEPS',
    cursor: '## FILES TO TOUCH',
    lovable: 'Lovable cannot generate React Native',
    codex: '## VERIFICATION GATES',
};

describe('mobile prompt builders', () => {
    it('derives a manifest with both language variants', () => {
        expect(manifest.reactNativeCode.length).toBeGreaterThan(1000);
        expect(manifest.kotlinCode.length).toBeGreaterThan(1000);
        expect(manifest.reactNativeFileName.endsWith('.tsx')).toBe(true);
        expect(manifest.kotlinFileName.endsWith('.kt')).toBe(true);
    });

    it('exposes one menu entry per supported AI tool', () => {
        expect(MOBILE_AI_TOOLS.map((tool) => tool.key)).toEqual([
            'advance',
            'antigravity',
            'claude',
            'cursor',
            'lovable',
            'codex',
        ]);
    });

    describe.each(MOBILE_AI_TOOLS.map((tool) => tool.key))('%s prompt', (tool) => {
        const prompt = buildMobilePrompt(tool, manifest);

        it('embeds both source files byte-exact', () => {
            expect(prompt).toContain(manifest.reactNativeFileName);
            expect(prompt).toContain(manifest.kotlinFileName);
            expect(prompt).toContain(manifest.reactNativeCode.trim());
            expect(prompt).toContain(manifest.kotlinCode.trim());
        });

        it('carries the component identity and dependencies', () => {
            expect(prompt).toContain(manifest.title);
            expect(prompt).toContain(manifest.id);
            // Lovable is a web-only target, so it intentionally has no Expo install step.
            if (tool !== 'lovable') {
                expect(prompt).toContain(manifest.installCommand);
            }
        });

        it('contains its tool-specific section', () => {
            expect(prompt).toContain(TOOL_HEADINGS[tool]);
        });

        it('has no placeholder markers', () => {
            expect(prompt).not.toContain('TODO');
            expect(prompt).not.toContain('FIXME');
            expect(prompt).not.toContain('<your');
        });

        it('is deterministic', () => {
            expect(buildMobilePrompt(tool, manifest)).toBe(prompt);
        });
    });

    describe('component-scoped prompt contract', () => {
        const BLOCK_KEYS = [
            'stateMachine',
            'accessibility',
            'webRecreation',
            'webBuild',
            'webNotes',
            'webAcceptance',
            'acceptanceCriteria',
        ] as const;

        const ONBOARDING_COPY = [
            'blue intro screen',
            'orange final screen',
            'fires onNext',
            'fires onSkip',
            'fires onLogin',
            'Step 1 of 2',
            'blob drift',
            'blue and orange states',
            'Authentication is mocked',
        ];

        it('gives every component its own prompt blocks', () => {
            for (const item of mobileComponentList) {
                for (const key of BLOCK_KEYS) {
                    const block = item.promptMeta[key];
                    expect(Array.isArray(block)).toBe(true);
                    expect(block !== undefined && block.length > 0).toBe(true);
                }
                expect((item.promptMeta.hostCallbacks ?? []).length).toBeGreaterThan(0);
            }
        });

        it('never stamps another component state machine into a prompt', () => {
            for (const item of mobileComponentList) {
                const itemManifest = toMobilePromptManifest(item);
                const foreign = mobileComponentList
                    .filter((other) => other.id !== item.id)
                    .flatMap((other) => other.promptMeta.stateMachine ?? []);

                for (const tool of MOBILE_AI_TOOLS) {
                    const prompt = buildMobilePrompt(tool.key, itemManifest);
                    for (const line of item.promptMeta.stateMachine ?? []) {
                        expect(prompt).toContain(line);
                    }
                    for (const line of foreign) {
                        expect(prompt).not.toContain(line);
                    }
                }
            }
        });

        it('keeps the Meniscus prompt free of onboarding copy', () => {
            const tabBar = mobileComponentList.find((item) => item.id === 'meniscus-tab-bar');
            expect(tabBar).toBeDefined();
            if (!tabBar) return;

            const tabBarManifest = toMobilePromptManifest(tabBar);
            for (const tool of MOBILE_AI_TOOLS) {
                const prompt = buildMobilePrompt(tool.key, tabBarManifest);
                for (const needle of ONBOARDING_COPY) {
                    expect(prompt).not.toContain(needle);
                }
                expect(prompt).toContain('SCREEN STATE MACHINE');
                expect(prompt).toContain('tablist');
            }
        });
    });
});