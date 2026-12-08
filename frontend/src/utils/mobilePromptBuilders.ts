/**
 * Mobile AI prompt builders.
 *
 * Mirrors the web-side contract in `promptBuilders.ts`, but every prompt is
 * written for a mobile stack: Expo React Native first, Jetpack Compose for
 * parity, and a web recreation for tools that cannot emit native code.
 *
 * The two source strings come from `mobileSourceCode.ts` at call time, so a
 * prompt can never drift from the code shown in the UI. Builders are
 * deterministic: same manifest in, byte-identical prompt out.
 */

import type {
    MobileCategory,
    MobileCodeVariant,
    MobilePromptMeta,
} from '../data/mobileComponentsData';

export type MobileAiSystem =
    | 'antigravity'
    | 'claude'
    | 'cursor'
    | 'lovable'
    | 'codex'
    | 'advance';

export interface MobilePromptManifest {
    id: string;
    title: string;
    category: MobileCategory;
    description: string;
    brand: string;
    reactNativeFileName: string;
    reactNativeCode: string;
    kotlinFileName: string;
    kotlinCode: string;
    dependencies: string[];
    installCommand: string;
    designTokens: Array<{ label: string; value: string }>;
    behaviors: string[];
    props: Array<{ name: string; type: string; defaultValue: string; description: string }>;
    knownGotchas: string[];
    stateMachine: string[];
    accessibility: string[];
    webRecreation: string[];
    webBuild: string[];
    webNotes: string[];
    webAcceptance: string[];
    acceptanceCriteria: string[];
    hostCallbacks: string[];
}

const TRIPLE = '\u0060\u0060\u0060';
const SINGLE = '\u0060';

const fence = (language: string, fileName: string, code: string): string =>
    [TRIPLE + language, '// ' + fileName, code.trim(), TRIPLE].join('\n');

const inline = (text: string): string => SINGLE + text + SINGLE;

const bullets = (items: string[]): string => items.map((item) => '- ' + item).join('\n');

const numbered = (items: string[]): string =>
    items.map((item, index) => String(index + 1) + '. ' + item).join('\n');

const tokenTable = (m: MobilePromptManifest): string =>
    ['| Token | Value |', '| --- | --- |']
        .concat(m.designTokens.map((token) => '| ' + token.label + ' | ' + token.value + ' |'))
        .join('\n');

const propTable = (m: MobilePromptManifest): string =>
    ['| Prop | Type | Default | Description |', '| --- | --- | --- | --- |']
        .concat(
            m.props.map(
                (prop) =>
                    '| ' +
                    inline(prop.name) +
                    ' | ' +
                    inline(prop.type) +
                    ' | ' +
                    inline(prop.defaultValue) +
                    ' | ' +
                    prop.description +
                    ' |',
            ),
        )
        .join('\n');

const referenceBlocks = (m: MobilePromptManifest): string =>
    [
        '### Reference A - ' + m.reactNativeFileName + ' (Expo React Native, primary target)',
        fence('tsx', m.reactNativeFileName, m.reactNativeCode),
        '### Reference B - ' + m.kotlinFileName + ' (Jetpack Compose parity)',
        fence('kotlin', m.kotlinFileName, m.kotlinCode),
    ].join('\n\n');

export interface MobilePromptSource {
    id: string;
    title: string;
    category: MobileCategory;
    description: string;
    dependencies?: string[];
    codeVariants: MobileCodeVariant[];
    promptMeta: MobilePromptMeta;
    brand?: string;
}

export function toMobilePromptManifest(component: MobilePromptSource): MobilePromptManifest {
    const reactNative = component.codeVariants.find((variant) => variant.language === 'react-native');
    const kotlin = component.codeVariants.find((variant) => variant.language === 'kotlin');

    if (!reactNative || !kotlin) {
        throw new Error(
            'Mobile prompt manifest for "' + component.id + '" needs a react-native and a kotlin code variant.',
        );
    }

    const dependencies = component.dependencies ?? [];

    return {
        id: component.id,
        title: component.title,
        category: component.category,
        description: component.description,
        // Never inherit another component's brand: an entry without one reads as a generic app.
        brand: component.brand ?? 'App',
        reactNativeFileName: reactNative.fileName,
        reactNativeCode: reactNative.code,
        kotlinFileName: kotlin.fileName,
        kotlinCode: kotlin.code,
        dependencies,
        installCommand: dependencies.length
            ? 'npx expo install ' + dependencies.join(' ')
            : 'No extra dependencies.',
        designTokens: component.promptMeta.designTokens,
        behaviors: component.promptMeta.behaviors,
        props: component.promptMeta.props,
        knownGotchas: component.promptMeta.knownGotchas,
        stateMachine: component.promptMeta.stateMachine ?? [],
        accessibility: component.promptMeta.accessibility ?? [],
        webRecreation: component.promptMeta.webRecreation ?? [],
        webBuild: component.promptMeta.webBuild ?? [],
        webNotes: component.promptMeta.webNotes ?? [],
        webAcceptance: component.promptMeta.webAcceptance ?? [],
        acceptanceCriteria: component.promptMeta.acceptanceCriteria ?? [],
        hostCallbacks: component.promptMeta.hostCallbacks ?? [],
    };
}
export interface MobileAiToolMeta {
    key: MobileAiSystem;
    name: string;
    sublabel: string;
    tagline: string;
    logo?: string;
}

/** Display order for the AI prompt menu. Advance is the universal fallback. */
export const MOBILE_AI_TOOLS: MobileAiToolMeta[] = [
    { key: 'advance', name: 'Advance', sublabel: 'UNIVERSAL', tagline: 'One prompt that works in any agent', logo: '/logo.svg' },
    { key: 'antigravity', name: 'Antigravity', sublabel: 'VIBE ENGINE', tagline: 'Plan-first agentic IDE', logo: '/logos/antigravity-color.svg' },
    { key: 'claude', name: 'Claude Code', sublabel: 'INTELLIGENT MODEL', tagline: 'Structured deconstruction', logo: '/logos/claude-color.svg' },
    { key: 'cursor', name: 'Cursor', sublabel: 'SMART IDE', tagline: 'Context-aware Composer', logo: '/logos/cursor.svg' },
    { key: 'lovable', name: 'Lovable', sublabel: 'PLATFORM HUB', tagline: 'Web recreation target', logo: '/logos/lovable-color.svg' },
    { key: 'codex', name: 'Codex', sublabel: 'OPENAI AGENT', tagline: 'Build contract with gates', logo: '/logos/codex-color.svg' },
];

const HR = '=============================================================';

const heading = (m: MobilePromptManifest, title: string, tagline: string): string =>
    [
        HR,
        '  UI HUB MOBILE - ' + title,
        '  ' + tagline,
        HR,
        '',
        'Component : ' + m.title,
        'Slug      : ' + m.id,
        'Category  : ' + m.category,
        'Brand     : ' + m.brand,
    ].join('\n');

const brief = (m: MobilePromptManifest): string =>
    ['## WHAT YOU ARE BUILDING', m.description].join('\n\n');

const stackBlock = (m: MobilePromptManifest): string =>
    [
        '## STACK',
        '- Primary: Expo SDK 52+ (React Native 0.76+), TypeScript strict mode.',
        '- Parity: Jetpack Compose with Material 3 on Kotlin 2.0+.',
        '- Motion: the built-in React Native Animated API. No Reanimated, no Gesture Handler.',
        '- Dependencies: ' + (m.dependencies.length > 0 ? m.dependencies.join(', ') : 'none beyond Expo defaults') + '.',
        '- Install: ' + m.installCommand,
    ].join('\n');

const behaviourBlock = (m: MobilePromptManifest): string =>
    ['## BEHAVIOUR CONTRACT', numbered(m.behaviors)].join('\n\n');

const tokenBlock = (m: MobilePromptManifest): string =>
    ['## DESIGN TOKENS', tokenTable(m)].join('\n\n');

const propsBlock = (m: MobilePromptManifest): string =>
    ['## PUBLIC PROPS', propTable(m)].join('\n\n');

const gotchaBlock = (m: MobilePromptManifest): string =>
    ['## KNOWN GOTCHAS', bullets(m.knownGotchas)].join('\n\n');

const forbiddenBlock = (extra: string[] = []): string =>
    [
        '## DO NOT',
        bullets(
            [
                'Do not invent new visual styles, colours, copy, or screens.',
                'Do not rename, reorder, or remove the props listed above.',
                'Do not leave unfinished markers, placeholders, stub handlers, or truncated files.',
                'Do not swap the animation engine or add unlisted dependencies.',
                'Do not reformat the reference files. Keep them byte-identical unless a compiler error forces a change.',
            ].concat(extra),
        ),
    ].join('\n\n');

const referenceBlock = (m: MobilePromptManifest): string =>
    [
        '## REFERENCE IMPLEMENTATION',
        'Both files below are canonical. Reproduce them exactly.',
        referenceBlocks(m),
    ].join('\n\n');

const stateMachineBlock = (m: MobilePromptManifest): string =>
    m.stateMachine.length === 0
        ? ''
        : ['## SCREEN STATE MACHINE', bullets(m.stateMachine)].join('\n\n');

/** Host wiring suffix for the App.tsx deliverable, or an empty string. */
const hostWiring = (m: MobilePromptManifest): string =>
    m.hostCallbacks.length > 0 ? ' wiring ' + m.hostCallbacks.join(', ') : '';

const accessibilityBlock = (m: MobilePromptManifest): string =>
    m.accessibility.length === 0
        ? ''
        : ['## ACCESSIBILITY', bullets(m.accessibility)].join('\n\n');

const webRecreationBlock = (m: MobilePromptManifest): string =>
    m.webRecreation.length === 0
        ? ''
        : ['## WEB RECREATION SPEC', bullets(m.webRecreation)].join('\n\n');

const webBuildBlock = (m: MobilePromptManifest): string =>
    m.webBuild.length === 0 ? '' : ['## BUILD', bullets(m.webBuild)].join('\n\n');

const webNotesBlock = (m: MobilePromptManifest): string =>
    m.webNotes.length === 0
        ? ''
        : ['## IMPLEMENTATION NOTES', bullets(m.webNotes)].join('\n\n');

const webAcceptanceBlock = (m: MobilePromptManifest): string =>
    m.webAcceptance.length === 0 ? '' : ['## ACCEPTANCE', bullets(m.webAcceptance)].join('\n\n');

const deliveryBlock = (m: MobilePromptManifest): string =>
    [
        '## DELIVERABLES',
        bullets([
            m.reactNativeFileName + ' - the Expo React Native screen, copied from Reference A.',
            m.kotlinFileName + ' - the Jetpack Compose screen, copied from Reference B.',
            'App.tsx - a minimal host that wraps the screen in SafeAreaProvider and wires the callbacks.',
            'A short summary listing every file you created or changed.',
        ]),
    ].join('\n\n');

const acceptanceBlock = (m: MobilePromptManifest): string =>
    [
        '## ACCEPTANCE CHECKS',
        bullets(
            [
                'Renders on a 390 x 844 viewport with no clipping behind the Dynamic Island and no horizontal overflow.',
            ].concat(m.acceptanceCriteria, [
                'TypeScript passes with no any, no unused imports, and no ts-ignore.',
                'The two reference files are byte-identical to the prompts above.',
            ]),
        ),
    ].join('\n\n');

export function buildMobileAdvancePrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'UNIVERSAL BUILD PROMPT', 'One prompt. Any agent. Read the TARGET line, then execute.'),
        brief(m),
        [
            '## PICK EXACTLY ONE TARGET',
            bullets([
                'TARGET A - Expo React Native (primary). Copy Reference A into ' + m.reactNativeFileName + '.',
                'TARGET B - Jetpack Compose (parity). Copy Reference B into ' + m.kotlinFileName + '.',
                'TARGET C - Web recreation, for tools that only ship web apps. Build the visual spec below in React + Tailwind. Authentication stays mocked.',
            ]),
            'State the target you executed on the first line of your reply. Never mix targets inside one file.',
        ].join('\n\n'),
        stateMachineBlock(m),
        stackBlock(m),
        behaviourBlock(m),
        tokenBlock(m),
        propsBlock(m),
        accessibilityBlock(m),
        gotchaBlock(m),
        referenceBlock(m),
        webRecreationBlock(m),
        forbiddenBlock(),
        acceptanceBlock(m),
    ]
        .filter((block) => block.length > 0)
        .join('\n\n');
}

export function buildMobileAntigravityPrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'ANTIGRAVITY BUILD PROMPT', 'Plan first, then edit files. Fidelity over novelty.'),
        [
            '## ROLE',
            'You are a senior mobile engineer inside an existing Expo repository. You produce a short plan, then write production files, then verify.',
        ].join('\n'),
        brief(m),
        [
            '## OBJECTIVE',
            'Ship one screen: ' + m.title + ' (' + m.category + '). It must match the reference implementation exactly in layout, colour, motion, and copy.',
        ].join('\n'),
        behaviourBlock(m),
        [
            '## STACK LOCK',
            bullets([
                'Expo SDK 52+, React Native 0.76+, TypeScript strict. No other runtime.',
                'Motion uses the built-in Animated API only. Reanimated and Gesture Handler are not installed and must not be added.',
                'Install dependencies with: ' + m.installCommand,
                'Jetpack Compose output is a parity artefact, not the primary deliverable, unless the user asks for Android first.',
            ]),
        ].join('\n'),
        [
            '## FILES TO CREATE',
            bullets([
                'src/screens/' + m.reactNativeFileName + ' - the screen.',
                'src/screens/' + m.kotlinFileName + ' - Compose parity file.',
                'App.tsx - host with SafeAreaProvider' + hostWiring(m) + '.',
            ]),
        ].join('\n'),
        stateMachineBlock(m),
        tokenBlock(m),
        propsBlock(m),
        referenceBlock(m),
        forbiddenBlock(),
        gotchaBlock(m),
        acceptanceBlock(m),
        [
            '## DELIVERABLE',
            'Reply with: the executed target, a file tree of what you wrote, the dependency install output, and the result of tsc --noEmit.',
        ].join('\n'),
    ].join('\n\n');
}

export function buildMobileClaudePrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'CLAUDE CODE BUILD PROMPT', 'Deconstruct, then reconstruct one file at a time.'),
        [
            '## TASK',
            'Create the ' + m.title + ' mobile screen in ' + m.category + '. Two files: ' +
                m.reactNativeFileName + ' (Expo React Native, primary) and ' + m.kotlinFileName + ' (Jetpack Compose parity).',
        ].join('\n'),
        [
            '## CONTEXT',
            bullets([
                'Existing repository: Expo app with TypeScript strict mode and an App.tsx entry point.',
                'Dependencies: ' + (m.dependencies.length > 0 ? m.dependencies.join(', ') : 'none') + '. Install with: ' + m.installCommand,
                'The app is wrapped in SafeAreaProvider, so the screen may read insets from useSafeAreaInsets.',
                'Screens live in src/screens and are default-exported.',
            ]),
        ].join('\n'),
        brief(m),
        tokenBlock(m),
        propsBlock(m),
        behaviourBlock(m),
        stateMachineBlock(m),
        referenceBlock(m),
        [
            '## STEPS',
            numbered([
                'Read both reference files completely before writing anything.',
                'Create src/screens/' + m.reactNativeFileName + ' with the reference content unchanged.',
                'Create src/screens/' + m.kotlinFileName + ' with the Compose reference unchanged.',
                'Replace App.tsx with a host that renders the screen inside SafeAreaProvider and passes the callbacks.',
                'Run the verification commands and fix only real errors, never by stubbing behaviour.',
            ]),
        ].join('\n\n'),
        gotchaBlock(m),
        forbiddenBlock(),
        [
            '## VERIFY',
            numbered([
                'npx tsc --noEmit',
                'npx expo-doctor',
                'Confirm the screen fills the viewport with no overflow at 390 x 844.',
            ]),
        ].join('\n\n'),
        [
            '## REPORT',
            'List every file written, the exact commands you ran, and their exit status. Do not claim success without a clean typecheck.',
        ].join('\n'),
    ].join('\n\n');
}

export function buildMobileCursorPrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'CURSOR COMPOSER PROMPT', 'Terse, file-scoped, reference-driven.'),
        'Implement the ' + m.title + ' screen (' + m.category + ') exactly as referenced below. Copy, do not redesign.',
        [
            '## FILES TO TOUCH',
            bullets([
                'src/screens/' + m.reactNativeFileName + ' (new) - Expo React Native screen.',
                'src/screens/' + m.kotlinFileName + ' (new) - Jetpack Compose parity.',
                'App.tsx (edit) - mount inside SafeAreaProvider, wire callbacks.',
            ]),
        ].join('\n'),
        [
            '## DEPENDENCIES',
            '- ' + m.installCommand,
        ].join('\n'),
        tokenBlock(m),
        propsBlock(m),
        stateMachineBlock(m),
        referenceBlock(m),
        [
            '## DO NOT TOUCH',
            bullets([
                'babel.config.js, metro.config.js, tsconfig.json, or any global styling file.',
                'Any screen outside src/screens that is not ' + m.reactNativeFileName + ' or ' + m.kotlinFileName + '.',
                'Package versions of unrelated dependencies.',
            ]),
        ].join('\n\n'),
        forbiddenBlock(),
        gotchaBlock(m),
        acceptanceBlock(m),
    ].join('\n\n');
}

export function buildMobileLovablePrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'LOVABLE WEB RECREATION PROMPT', 'Lovable ships web apps only. This prompt asks for a faithful web mock, never native output.'),
        [
            '## IMPORTANT CONSTRAINT',
            'Lovable cannot generate React Native, Expo, or Kotlin. Do not attempt native code. Build a pixel-faithful React + Tailwind recreation of the mobile screen so it can be used as the visual specification.',
        ].join('\n'),
        brief(m),
        webBuildBlock(m),
        webRecreationBlock(m),
        tokenBlock(m),
        stateMachineBlock(m),
        webNotesBlock(m),
        referenceBlock(m),
        [
            '## OUT OF SCOPE',
            bullets([
                'Real authentication, routing to a dashboard, persistence, analytics.',
                'Backend code, environment secrets, or API calls.',
                'Native iOS or Android files of any kind.',
            ]),
        ].join('\n\n'),
        webAcceptanceBlock(m),
    ].join('\n\n');
}

export function buildMobileCodexPrompt(m: MobilePromptManifest): string {
    return [
        heading(m, 'CODEX BUILD CONTRACT', 'Agentic execution with explicit gates and a mandatory report.'),
        [
            '## GOAL',
            'Add the ' + m.title + ' screen to this Expo repository as a production-ready, self-contained component pair, using the reference implementation as the single source of truth.',
        ].join('\n'),
        brief(m),
        [
            '## CONTEXT',
            bullets([
                'Repository: Expo + TypeScript (strict). Entry point: App.tsx.',
                'Path target: src/screens/' + m.reactNativeFileName + ' and src/screens/' + m.kotlinFileName + '.',
                'Dependencies: ' + (m.dependencies.length > 0 ? m.dependencies.join(', ') : 'none') + '. Install with: ' + m.installCommand,
                'Do not modify build configuration or unrelated screens.',
            ]),
        ].join('\n\n'),
        [
            '## DELIVERABLES',
            bullets([
                'src/screens/' + m.reactNativeFileName + ' - exact copy of Reference A.',
                'src/screens/' + m.kotlinFileName + ' - exact copy of Reference B.',
                'App.tsx - SafeAreaProvider host' + hostWiring(m) + '.',
                'A 10-line report after the build.',
            ]),
        ].join('\n\n'),
        stateMachineBlock(m),
        tokenBlock(m),
        propsBlock(m),
        referenceBlock(m),
        [
            '## BOUNDARIES',
            bullets([
                'No new dependencies beyond ' + (m.dependencies.length > 0 ? m.dependencies.join(', ') : 'the existing ones') + '.',
                'No placeholder exports, no commented-out blocks, no shortened reference files.',
                'No refactors of unrelated files. No changes to lint, TS, or bundler config.',
                'Never report success when a gate failed.',
            ]),
        ].join('\n\n'),
        gotchaBlock(m),
        [
            '## VERIFICATION GATES',
            numbered([
                'npx tsc --noEmit - must exit 0.',
                'npm run lint - must exit 0.',
                'npx expo-doctor - must report no blocking issues.',
            ]),
        ].join('\n\n'),
        [
            '## REPORT FORMAT',
            bullets([
                'Files written, one per line.',
                'Each gate command with its exit code.',
                'Any deviation from the reference implementation and why.',
                'Remaining risks, maximum three bullets.',
            ]),
        ].join('\n\n'),
    ].join('\n\n');
}

const MOBILE_BUILDERS: Record<MobileAiSystem, (m: MobilePromptManifest) => string> = {
    advance: buildMobileAdvancePrompt,
    antigravity: buildMobileAntigravityPrompt,
    claude: buildMobileClaudePrompt,
    cursor: buildMobileCursorPrompt,
    lovable: buildMobileLovablePrompt,
    codex: buildMobileCodexPrompt,
};

/** Deterministic dispatcher: same manifest and system always produce the same prompt. */
export function buildMobilePrompt(system: MobileAiSystem, manifest: MobilePromptManifest): string {
    return MOBILE_BUILDERS[system](manifest);
}