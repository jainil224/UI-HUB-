/**
 * AI Tool Guides content.
 *
 * One record per prompt system UI HUB ships. The copy is derived from the
 * actual builders in `src/utils/promptBuilders.ts` and the access rules in
 * `src/utils/promptCopyLimit.ts`, so the documentation cannot describe a
 * format the product does not produce.
 *
 * This module is data only. It is imported by both the React pages and the
 * SEO route builders, which keeps prerendered metadata and the live page on
 * the same source of truth.
 */

export type AiToolKey = 'advance' | 'antigravity' | 'claude' | 'codex' | 'cursor' | 'lovable';

export type AiToolSlug =
    | 'advance'
    | 'antigravity'
    | 'claude-code'
    | 'codex'
    | 'cursor'
    | 'lovable';

export interface AiToolPromptBlock {
    /** Short label shown as the card title. */
    label: string;
    /** Why the block exists. */
    purpose: string;
    /** What to actually write in that block. */
    include: string;
}

export interface AiToolStep {
    title: string;
    detail: string;
}

export interface AiToolCodeSample {
    title: string;
    language: string;
    note?: string;
    code: string;
}

export interface AiToolFaq {
    question: string;
    answer: string;
}

export interface AiToolMedia {
    /**
     * Optional looping hero video. Drop a muted file at
     * `/assets/ai-tool-guides/<slug>/<name>.webm` and set this to enable it.
     * `aspectRatio` and `heroBackground` let each video blend into its own
     * page palette. When unset the page renders the prompt-panel fallback.
     */
    videoSrc?: string;
    poster?: string;
    aspectRatio?: string;
    heroBackground?: string;
    alt: string;
    caption: string;
}

export interface AiToolGuide {
    key: AiToolKey;
    slug: AiToolSlug;
    name: string;
    /** Compact name for tables and chips. */
    shortName: string;
    tagline: string;
    summary: string;
    logo: string;
    /** Invert a monochrome logo so it stays visible on a dark tile. */
    logoInvert?: boolean;
    logoBg: string;
    accent: string;
    tier: 'Free' | 'Pro';
    promptName: string;
    promptSummary: string;
    bestFor: string[];
    blocks: AiToolPromptBlock[];
    add: string[];
    avoid: string[];
    workflow: AiToolStep[];
    mcp: {
        available: boolean;
        heading: string;
        body: string;
        sample: AiToolCodeSample;
    };
    examples: AiToolCodeSample[];
    faq: AiToolFaq[];
    media: AiToolMedia;
    seoTitle: string;
    seoDescription: string;
}

const ADVANCE_GUIDE: AiToolGuide = {
    key: 'advance',
    slug: 'advance',
    name: 'ADVANCE',
    shortName: 'Advance',
    tagline: 'The universal master blueprint',
    summary:
        'ADVANCE is the tool-agnostic master format. It is a complete component blueprint that assumes nothing about the assistant, so it produces the same result in Cursor, Claude, Codex, Antigravity, Copilot or a plain chat window. It is the most verbose of the six formats and the one to use when a component must survive a round trip through several tools.',
    logo: '/favicon.svg',
    logoBg: 'bg-[#0B0B0D]',
    accent: '#3D5CFF',
    tier: 'Pro',
    promptName: 'ADVANCE master blueprint',
    promptSummary:
        'A ten-block document: ASCII wordmark, overview, category, engine and techniques, triggers, dependencies, props, gotchas, the full reference implementation, and one closing task line.',
    bestFor: [
        'Moving a component between assistants without losing motion detail',
        'Handing a component to a teammate who uses a different tool',
        'Complex effects where timing, easing and spring values must survive',
    ],
    blocks: [
        {
            label: 'Blueprint header',
            purpose: 'Names the component and states that the prompt is tool-agnostic.',
            include: 'The component display name, its category, and one line explaining that the block works in any assistant.',
        },
        {
            label: 'Overview',
            purpose: 'Describes the component in plain language before any code appears.',
            include: 'One or two sentences about what the component is and what the user sees.',
        },
        {
            label: 'Category',
            purpose: 'Places the component inside the library taxonomy.',
            include: 'The category slug and label, for example Interactive Backgrounds or Buttons.',
        },
        {
            label: 'Animation engine and techniques',
            purpose: 'Pins the engine and every technique the reference relies on.',
            include: 'The engine name plus bullets for physics, canvas, WebGL, pointer tracking and spring maths that actually appear in the source.',
        },
        {
            label: 'Interaction triggers',
            purpose: 'Declares what starts the motion.',
            include: 'Concrete events: mount, hover, pointer move, scroll, click, state transition.',
        },
        {
            label: 'Dependencies',
            purpose: 'Prevents the model from inventing package names.',
            include: 'A single install line with the packages the reference imports.',
        },
        {
            label: 'Props',
            purpose: 'Freezes the public API.',
            include: 'Every prop with its TypeScript type and a required or optional flag.',
        },
        {
            label: 'Known gotchas',
            purpose: 'Carries the constraints that silently break the effect.',
            include: 'Bounding box, overflow handling, device pixel ratio, canvas sizing, cleanup and reduced-motion notes.',
        },
        {
            label: 'Reference implementation',
            purpose: 'Embeds the source as ground truth.',
            include: 'The complete TSX inside one fenced block, with the component file name in the fence comment.',
        },
        {
            label: 'Task',
            purpose: 'Closes with the single instruction that governs the output.',
            include: 'Recreate faithfully, adapt imports and tokens only, keep timing and easing, output a complete single-file component.',
        },
    ],
    add: [
        'The component name, category and engine in the first screen of the prompt',
        'The complete reference source, not a link and not a summary',
        'The exact dependency install line, including versions the reference pins',
        'Prop signatures with types and required flags',
        'Interaction triggers written as concrete events',
        'The known gotchas copied from the component page',
        'A closing instruction to preserve timing, easing and spring values',
    ],
    avoid: [
        'Similarity language such as make it look close enough, which invites drift',
        'Two or more components in a single message',
        'Instructions to delete or rewrite surrounding app files',
        'Letting the model pick its own animation library',
        'Placeholders such as the rest of the code follows the same pattern',
        'Screenshots without the reference source',
    ],
    workflow: [
        {
            title: 'Open the source component',
            detail: 'Pick the component in the library and open its Vibe Prompt menu. ADVANCE is the first option.',
        },
        {
            title: 'Paste the whole blueprint',
            detail: 'Send every block in one message. Trimming blocks is what produces generic output.',
        },
        {
            title: 'Name the destination file',
            detail: 'If your assistant edits files, add the target path so it writes instead of answering with a code block.',
        },
        {
            title: 'Diff against the reference',
            detail: 'Compare easing curves, durations, spring stiffness and cleanup logic, not just the visual result.',
        },
        {
            title: 'Run your build',
            detail: 'Fix import paths and design tokens first. Motion differences usually mean the reference block was truncated.',
        },
    ],
    mcp: {
        available: true,
        heading: 'MCP: authored prompts are Pro',
        body:
            'The MCP server exposes get_ai_prompts for the authored Claude, Antigravity and Lovable prompts on Pro keys. ADVANCE is generated in the browser from component metadata, so the component page is the fastest path. get_component and get_component_code still return the source and dependency data the blueprint is built from.',
        sample: {
            title: 'Read the component data behind the blueprint',
            language: 'json',
            code: 'tools/call\n{\n  "name": "get_component",\n  "arguments": { "componentId": "orbit-button" }\n}',
        },
    },
    examples: [
        {
            title: 'Opening blocks',
            language: 'markdown',
            note: 'The header, overview and engine blocks carry the context the rest of the blueprint depends on.',
            code: '# COMPONENT BLUEPRINT: Orbit Button\n\n## Overview\nA pill button whose border rotates a glowing segment on hover.\n\n## Category\nButtons\n\n## Animation Engine & Techniques Used\n- Engine: Framer Motion\n- Techniques Used:\n  - Spring-based border offset\n  - Pointer tracking with MotionValues\n  - AnimatePresence for the focus ring',
        },
        {
            title: 'Closing task block',
            language: 'markdown',
            note: 'One instruction, no options. This is the line that keeps timing and easing intact.',
            code: '## Task\nRecreate this component in the current project, matching the animation timing, easing and visual behaviour exactly. Adapt import paths and styling tokens to match this project conventions, but do not simplify or omit any part of the interaction. Output the complete working single-file React component.',
        },
    ],
    faq: [
        {
            question: 'Is ADVANCE tied to one assistant?',
            answer:
                'No. ADVANCE is deliberately tool-agnostic. It is the same blueprint in Cursor, Claude, Codex, Antigravity, Copilot or a plain chat window, and the only thing that changes is where you paste it.',
        },
        {
            question: 'Why is ADVANCE a Pro tool?',
            answer:
                'Free accounts can copy five prompts per day from Lovable, Cursor and Codex. ADVANCE, Antigravity and Claude are Pro tools because they carry the full reference implementation and are the formats used for production handoffs.',
        },
        {
            question: 'Can I shorten the blueprint before sending it?',
            answer:
                'You can, but every removed block costs fidelity. The reference implementation and the gotchas are the two blocks that most often prevent a plausible-looking but behaviourally wrong rebuild.',
        },
        {
            question: 'What should the assistant return?',
            answer:
                'A complete single-file React component with the original prop interface and no placeholders. If it returns a diff, a summary or a second component, the prompt was not followed.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/advance/uihub-typing-video.webm',
        poster: '/assets/ai-tool-guides/advance/advance-hero-poster.webp',
        aspectRatio: '832 / 768',
        heroBackground: 'linear-gradient(180deg,rgba(96,165,250,0.18) 0%,rgba(31,75,255,0.10) 55%,rgba(11,11,13,0.30) 100%),linear-gradient(90deg,#0B0B0D 0%,#0E1730 30%,#1A38A8 58%,#3D5CFF 80%,#5B82FF 100%)',
        alt: 'Animated ADVANCE hero character shown beside the universal prompt blueprint',
        caption: 'Ten blocks, one component. The blueprint stays tool-agnostic on purpose.',
    },
    seoTitle: 'ADVANCE Prompt Guide - Universal UI Blueprint | UI Hub',
    seoDescription:
        'How the ADVANCE prompt works: ten blocks that carry a component overview, engine, triggers, props, gotchas and full reference source into any AI assistant.',
};

const ANTIGRAVITY_GUIDE: AiToolGuide = {
    key: 'antigravity',
    slug: 'antigravity',
    name: 'Antigravity',
    shortName: 'Antigravity',
    tagline: 'Explicit do and do-not scoping',
    summary:
        'The Antigravity format is a scope fence. It states what to build, lists the techniques that must exist, embeds the reference, then separates the destructive shortcuts into a Do not block and the allowed adaptations into a Do block. It suits agents that happily refactor more than you asked for unless the boundaries are explicit.',
    logo: '/logos/antigravity-color.svg',
    logoBg: 'bg-black',
    accent: '#FFE432',
    tier: 'Pro',
    promptName: 'Antigravity build directive',
    promptSummary:
        'A seven-block directive: build statement, behaviour, techniques, reference code, requirements, an explicit Do not list, and an explicit Do list.',
    bestFor: [
        'Agents that rewrite adjacent code unless they are fenced in',
        'Preserving animation logic while allowing class-name adaptation',
        'Short prompts that still carry a complete reference implementation',
    ],
    blocks: [
        {
            label: 'Build statement',
            purpose: 'Opens in imperative form with the component name.',
            include: 'A single sentence: build a React component called the display name.',
        },
        {
            label: 'What it does',
            purpose: 'Defines behaviour before implementation.',
            include: 'One sentence describing what the user sees, not how the code is structured.',
        },
        {
            label: 'Animation techniques',
            purpose: 'Tells the agent which techniques must exist in the output.',
            include: 'Bullets for physics, canvas, WebGL, pointer tracking and spring behaviour that the reference uses.',
        },
        {
            label: 'Reference code',
            purpose: 'Provides ground truth and marks it as non-negotiable.',
            include: 'The full TSX in a fenced block, introduced with an instruction not to deviate from the animation logic.',
        },
        {
            label: 'Requirements',
            purpose: 'Collects the hard facts in one short list.',
            include: 'Engine, triggers, dependency install line and the prop list.',
        },
        {
            label: 'Do not',
            purpose: 'Blocks the shortcuts that destroy motion fidelity.',
            include: 'Do not simplify the animation, remove easing curves or change timing values.',
        },
        {
            label: 'Do',
            purpose: 'States the only adaptations that are allowed.',
            include: 'Adapt class names and imports to the host project, keep TypeScript types, output complete production code.',
        },
    ],
    add: [
        'The exact animation engine the reference uses',
        'A trigger list in product language: on mount, on hover, on pointer move',
        'The reference source marked as the animation authority',
        'A dependency line and a prop list',
        'An explicit Do not block for simplification, easing and timing',
        'An explicit Do block for imports, class names and TypeScript types',
    ],
    avoid: [
        'Open-ended instructions such as improve or optimise the animation',
        'Asking for a library swap in the same message',
        'Letting the agent choose new timing values',
        'Mood briefs such as make it pop without the reference',
        'Combining the component request with a page-level redesign',
    ],
    workflow: [
        {
            title: 'Choose Antigravity from the prompt menu',
            detail: 'The directive is generated from the component metadata and its source, so it already carries the reference.',
        },
        {
            title: 'Send it as one message',
            detail: 'The Do not block only works while the reference and the requirements are in the same context.',
        },
        {
            title: 'Review the diff for scope creep',
            detail: 'Any file outside the component and its preview route should be untouched.',
        },
        {
            title: 'Check the motion values',
            detail: 'Compare durations, easing curves and spring settings against the reference block.',
        },
    ],
    mcp: {
        available: true,
        heading: 'MCP: Antigravity prompt on Pro keys',
        body:
            'get_ai_prompts returns the authored Antigravity prompt when the system argument is antigravity, and requires a Pro key. Free keys can still read component metadata and source for free components through get_component.',
        sample: {
            title: 'Fetch the Antigravity prompt',
            language: 'json',
            code: 'tools/call\n{\n  "name": "get_ai_prompts",\n  "arguments": { "componentId": "orbit-button", "system": "antigravity" }\n}',
        },
    },
    examples: [
        {
            title: 'Directive skeleton',
            language: 'markdown',
            note: 'The Do not block is the part that keeps the animation intact.',
            code: 'Build a React component called "Orbit Button".\n\n**What it does:** A pill button whose border carries a rotating glow segment.\n\n**Reference code (do not deviate from the animation logic below):**\n```tsx\n// orbit-button.tsx\n```\n\n**Requirements:**\n- Animation engine: Framer Motion\n- Triggers on: mount, hover\n- Props: label, size, onClick\n\n**Do not:** simplify the animation, remove easing curves, or change timing values.\n**Do:** adapt class names and imports, keep TypeScript types, output complete production code.',
        },
    ],
    faq: [
        {
            question: 'How is Antigravity different from ADVANCE?',
            answer:
                'ADVANCE documents the component in ten blocks and is tool-agnostic. Antigravity is shorter and opinionated: it spends its words on an explicit Do not fence, which is what stops an agent from rewriting timing and easing.',
        },
        {
            question: 'Do I need Antigravity to use this prompt?',
            answer:
                'No. It is tuned for agents that over-edit, but it works in any assistant. The format is simply a build directive with explicit boundaries.',
        },
        {
            question: 'Why does the prompt repeat the reference code?',
            answer:
                'Because the Do not block only makes sense next to the code it protects. Removing the reference turns the boundaries into vague advice.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/antigravity/antigravity-typing-video.webm',
        poster: '/assets/ai-tool-guides/antigravity/antigravity-hero-poster.webp',
        aspectRatio: '800 / 800',
        heroBackground: 'linear-gradient(180deg,rgba(49,134,255,0.18) 0%,rgba(0,185,92,0.10) 55%,rgba(11,11,13,0.30) 100%),linear-gradient(90deg,#0B0B0D 0%,#0E182B 30%,#1D4ED8 58%,#3186FF 80%,#60A5FA 100%)',
        alt: 'Animated Antigravity hero character shown beside the Do and Do-not boundary guide',
        caption: 'Two short lists do most of the work: what must not change, and what may adapt.',
    },
    seoTitle: 'Antigravity Prompt Guide - Do and Do-Not Scoping | UI Hub',
    seoDescription:
        'How the Antigravity prompt works: a build directive with techniques, reference code, requirements, and explicit Do and Do not blocks that protect motion fidelity.',
};

const CLAUDE_GUIDE: AiToolGuide = {
    key: 'claude',
    slug: 'claude-code',
    name: 'Claude Code',
    shortName: 'Claude',
    tagline: 'Deconstruction first, single file second',
    summary:
        'The Claude format reads like a brief from a developer who already knows what they want: recreate this component exactly, then adapt it to my project. It front-loads the visual intent, states the motion facts, drops in the reference as ground truth, and closes with a numbered list that includes the single-file preference and the dependency list.',
    logo: '/logos/claude-color.svg',
    logoBg: 'bg-[#F5E6DC]',
    accent: '#D97757',
    tier: 'Pro',
    promptName: 'Claude reference brief',
    promptSummary:
        'A six-part brief: intent, what it should look and feel like, physics and techniques, the reference implementation, five numbered asks, and a complete-output contract.',
    bestFor: [
        'Claude Code sessions where you want one component file, not a redesign',
        'Explaining motion intent before showing code',
        'Components that must stay self-contained with zero placeholders',
    ],
    blocks: [
        {
            label: 'Intent',
            purpose: 'Sets the task in first person so the model treats it as a recreation, not an invention.',
            include: 'One sentence: recreate this React component exactly, then adapt it to drop into my project.',
        },
        {
            label: 'What it should look and feel like',
            purpose: 'Gives the model a visual target it can check itself against.',
            include: 'One or two sentences about the visual result, in product language.',
        },
        {
            label: 'Physics and techniques',
            purpose: 'Separates motion facts from styling detail.',
            include: 'Bullets for the spring, canvas, WebGL, pointer or scroll maths the effect depends on.',
        },
        {
            label: 'Ground truth',
            purpose: 'Makes the reference the authority for structure, animation values and easing.',
            include: 'The full TSX in a fenced block, introduced with an explicit ground-truth instruction.',
        },
        {
            label: 'Numbered asks',
            purpose: 'Turns the requirements into a checklist the reply can be graded against.',
            include: 'Reproduce the behaviour, keep it single-file, list npm packages, preserve the prop interface, output complete TSX.',
        },
        {
            label: 'Output contract',
            purpose: 'Removes the option of a partial answer.',
            include: 'A complete working single-file TSX component with zero placeholders.',
        },
    ],
    add: [
        'A first-person recreation instruction, not a build-from-nothing request',
        'A visual description the model can self-check against',
        'The motion facts listed before the code block',
        'The full reference implementation, labelled as ground truth',
        'The numbered asks, including the single-file preference',
        'The expected npm packages so the install step is not guessed',
        'A zero-placeholder output rule',
    ],
    avoid: [
        'Vague aesthetic words such as sleek or premium on their own',
        'Partial reference code with the rest is similar',
        'Asking for an explanation instead of the component',
        'Multi-file refactors hidden inside a component request',
        'Package names you have not verified against the reference imports',
    ],
    workflow: [
        {
            title: 'Copy the Claude prompt',
            detail: 'Open a component and choose Claude from the Vibe Prompt menu. The brief is generated from the component source.',
        },
        {
            title: 'Add your file target',
            detail: 'In Claude Code, add the destination path and any local conventions the brief cannot know.',
        },
        {
            title: 'Send it without edits',
            detail: 'The numbered asks are ordered on purpose. Reordering them changes what the model optimises for.',
        },
        {
            title: 'Grade the reply against the checklist',
            detail: 'Single file, dependency list, preserved props, complete code. Any miss is a failed run, not a stylistic choice.',
        },
        {
            title: 'Run your checks',
            detail: 'Type-check and build before reviewing the motion in the browser.',
        },
    ],
    mcp: {
        available: true,
        heading: 'MCP: Claude prompt on Pro keys',
        body:
            'get_ai_prompts returns the authored Claude prompt for a component when system is claude, and requires a Pro key. Claude Code is also the client that uses the UI HUB MCP server most directly: point it at the endpoint, authenticate with an API key, and it can search components and read free source before you paste a prompt.',
        sample: {
            title: 'Fetch the Claude prompt',
            language: 'json',
            code: 'tools/call\n{\n  "name": "get_ai_prompts",\n  "arguments": { "componentId": "orbit-button", "system": "claude" }\n}',
        },
    },
    examples: [
        {
            title: 'Opening and closing of the brief',
            language: 'markdown',
            note: 'The brief holds its shape because the asks are numbered and the output rule is explicit.',
            code: 'I want you to recreate the following React component exactly, then adapt it to drop into my project.\n\nComponent: Orbit Button\nWhat it should look/feel like: A pill button whose border carries a rotating glow segment on hover.\n\nHere is the exact reference implementation - use it as ground truth for structure, animation values, and easing:\n\n```tsx\n// orbit-button.tsx\n```\n\nPlease:\n1. Reproduce the same visual/motion behaviour (engine: Framer Motion, triggers: mount, hover).\n2. Keep it a single self-contained component if possible.\n3. List any npm packages needed.\n4. Preserve the prop interface: label: string, size: string, onClick: () => void.\n5. Output the complete working single-file TSX component with zero placeholders.',
        },
    ],
    faq: [
        {
            question: 'Is this prompt for Claude Code or the Claude chat?',
            answer:
                'Both. The brief works in a chat window because it is self-contained. In Claude Code, add the destination file path and your verification command so the reply becomes a real edit instead of a code block.',
        },
        {
            question: 'Does Claude Code need the UI HUB MCP server?',
            answer:
                'No, but it helps. The prompt already embeds the reference. MCP is the faster route when you want to search the catalog or pull free component source without leaving the session.',
        },
        {
            question: 'Why number the asks?',
            answer:
                'Numbered requirements are checkable. When a reply omits the dependency list or returns a partial file, the miss is obvious and you can point at the exact item instead of rewriting the prompt.',
        },
        {
            question: 'What if Claude returns two files?',
            answer:
                'Ask it to inline the second file. The format prefers a single self-contained component so it can be dropped into a project without a new folder structure.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/claude-code/claude-hero.webm',
        poster: '/assets/ai-tool-guides/claude-code/claude-hero-poster.webp',
        aspectRatio: '694 / 834',
        heroBackground: 'linear-gradient(180deg,rgba(221,102,75,0.20) 0%,rgba(203,132,105,0.10) 55%,rgba(11,11,13,0.30) 100%),linear-gradient(90deg,#0B0B0D 0%,#2A171B 30%,#7A3528 58%,#D97757 80%,#DD8469 100%)',
        alt: 'Animated Claude hero character shown beside the numbered prompt brief',
        caption: 'The numbered asks are the checklist. Grade the reply against them.',
    },
    seoTitle: 'Claude Code Prompt Guide - Structure & Examples | UI Hub',
    seoDescription:
        'How the Claude Code prompt works: visual intent, motion facts, a ground-truth reference, and five numbered asks that end in a complete single-file component.',
};

const CODEX_GUIDE: AiToolGuide = {
    key: 'codex',
    slug: 'codex',
    name: 'Codex',
    shortName: 'Codex',
    tagline: 'A build contract for repository work',
    summary:
        'Codex edits files and runs commands, so it does not need a chat answer. The Codex format is a build contract: it names the goal and target path, supplies the repository context, embeds the reference, lists deliverables and boundaries, then requires verification commands and a short report. The prompt asks for evidence, not for code in a message.',
    logo: '/logos/codex-color.svg',
    logoBg: 'bg-white',
    accent: '#7A9DFF',
    tier: 'Free',
    promptName: 'Codex build contract',
    promptSummary:
        'Seven blocks: Goal, Context, Reference implementation, Deliverables, Boundaries, Verification and Report. The contract asks for a real file, lint and build output, and a browser check at 1440px and 375px.',
    bestFor: [
        'Agent sessions that write files and run the build',
        'Component work that must stay inside a defined file scope',
        'Getting lint, build and viewport evidence in the reply',
    ],
    blocks: [
        {
            label: 'Goal',
            purpose: 'States the shipped outcome and the target file in one sentence.',
            include: 'The component name, its category, the destination path, and the one preview entry that must exist.',
        },
        {
            label: 'Context',
            purpose: 'Describes the repository the agent is editing.',
            include: 'Stack, path alias conventions, motion engine, behaviour, techniques that must survive, triggers, dependencies and the public prop contract.',
        },
        {
            label: 'Reference implementation',
            purpose: 'Provides the ground truth the agent copies from.',
            include: 'The full TSX, with the instruction to adapt imports, aliases and design tokens only.',
        },
        {
            label: 'Deliverables',
            purpose: 'Turns the goal into a short, ordered file list.',
            include: 'Write the component, create missing folders, wire exactly one visible preview, add a helper only if it does not already exist.',
        },
        {
            label: 'Boundaries',
            purpose: 'Protects the rest of the repository.',
            include: 'Never overwrite an existing file, do not change timings or shader maths, do not refactor unrelated code, do not install packages outside the list, do not silence errors, do not commit or push.',
        },
        {
            label: 'Verification',
            purpose: 'Requires evidence instead of a claim.',
            include: 'Each command with its outcome, then a 1440px and 375px browser check with no console errors, no blank canvas and no layout shift.',
        },
        {
            label: 'Report',
            purpose: 'Keeps the reply short and auditable.',
            include: 'Files created or changed, packages installed, commands with exit status, adaptations from the reference, anything unverified.',
        },
    ],
    add: [
        'The exact destination path for the component file',
        'The stack and the meaning of the path alias in your repository',
        'The dependencies that are allowed, with versions',
        'The full public prop contract, including defaults that must not change',
        'One visible preview target, not a new page hierarchy',
        'The verification commands your repository actually has',
        'The viewport sizes the preview must be checked at',
        'A report length cap so the reply stays auditable',
    ],
    avoid: [
        'Asking for a code block when you want a file edit',
        'Bundling several components into one contract',
        'Leaving the target path to the agent',
        'Saying clean up the code, which invites unrelated edits',
        'Allowing any, ts-ignore or eslint-disable as an escape hatch',
        'Skipping verification because the diff looks correct',
    ],
    workflow: [
        {
            title: 'Open the Codex contract',
            detail: 'Use the Codex option in the Vibe Prompt menu on a component, or the AI Prompt menu on a template or Build section.',
        },
        {
            title: 'Adjust the repository facts',
            detail: 'Change the target file, alias and verification commands to match the project you are actually in.',
        },
        {
            title: 'Run it as a task, not a chat',
            detail: 'Codex should write the file and execute the commands. If it answers with a snippet, the contract was treated as a question.',
        },
        {
            title: 'Audit the boundaries',
            detail: 'Check that no unrelated file changed and no package was installed outside the list.',
        },
        {
            title: 'Check the evidence',
            detail: 'Lint and build exit codes, then the two viewport checks. A clean diff without a build result is not verification.',
        },
    ],
    mcp: {
        available: true,
        heading: 'MCP: Codex prompt on every plan',
        body:
            'get_codex_prompt returns the generated build contract for a component from its verbatim source and is available on every plan, including free keys. It follows the same Goal to Report structure documented above, so an MCP client and the website produce the same contract.',
        sample: {
            title: 'Fetch the Codex contract over MCP',
            language: 'json',
            code: 'tools/call\n{\n  "name": "get_codex_prompt",\n  "arguments": { "componentId": "orbit-button" }\n}',
        },
    },
    examples: [
        {
            title: 'Goal and Context',
            language: 'markdown',
            note: 'The contract names the file and the constraints before the code appears.',
            code: '## Goal\nShip OrbitButton (category: buttons) as a production-ready component at\nsrc/components/ui/OrbitButton.tsx, plus one preview entry I can open in the browser.\n\n## Context\n- Stack: React + TypeScript + Vite + Tailwind CSS. The @/ alias maps to src/.\n- Motion engine: Framer Motion.\n- Public props (keep their names, types and defaults):\n  - label: string (required)\n  - size: "sm" | "md" | "lg" (optional)',
        },
        {
            title: 'Boundaries and Verification',
            language: 'markdown',
            note: 'Boundaries protect the repo; verification makes the agent prove the result.',
            code: '## Boundaries\n- Never overwrite an existing file: if the target exists, stop and report it.\n- Do not change animation timings, easings or spring stiffness.\n- Do not run git commit, git push, or create branches.\n\n## Verification (required)\n1. npm run lint\n2. npm run build\n3. Open the preview at 1440px and 375px and confirm the motion matches the reference.\nIf a command does not exist in this repository, say so explicitly. Never skip a step silently.',
        },
    ],
    faq: [
        {
            question: 'Why does the Codex prompt ask for a report?',
            answer:
                'Because a coding agent can claim success without evidence. A short report listing files, packages, commands and exit status makes the run auditable, and it surfaces anything the agent could not verify.',
        },
        {
            question: 'Is the Codex prompt free?',
            answer:
                'Yes. Codex is one of the three free prompt tools, together with Cursor and Lovable, and get_codex_prompt over MCP works on every plan. Free accounts still share the five-per-day copy limit on the website.',
        },
        {
            question: 'What if my repository has no lint script?',
            answer:
                'Change the verification block to the commands you actually run and say so. The contract already instructs the agent to name a missing command rather than skip it silently.',
        },
        {
            question: 'Can I use the contract in Cursor or Claude Code?',
            answer:
                'Yes. The structure is a task brief, not a vendor feature. It works in any agent that can edit files and run commands, which is exactly why the boundaries are written as plain instructions.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/codex/codeX-hero.webm',
        poster: '/assets/ai-tool-guides/codex/codeX-hero-poster.webp',
        aspectRatio: '686 / 780',
        heroBackground: 'linear-gradient(180deg,rgba(152,178,245,0.18) 0%,rgba(47,73,200,0.10) 55%,rgba(11,11,13,0.28) 100%),linear-gradient(90deg,#0B0B0D 0%,#101832 30%,#2F49C8 58%,#7E8CEE 80%,#98B2F5 100%)',
        alt: 'Animated Codex hero character shown beside the build contract guide',
        caption: 'A contract, not a chat prompt: file target, boundaries, then evidence.',
    },
    seoTitle: 'Codex Prompt Guide - Structure, Blocks & Examples | UI Hub',
    seoDescription:
        'How the Codex prompt works: a seven-block build contract with goal, context, reference code, deliverables, boundaries, verification commands and a short report.',
};

const CURSOR_GUIDE: AiToolGuide = {
    key: 'cursor',
    slug: 'cursor',
    name: 'Cursor',
    shortName: 'Cursor',
    tagline: 'Terse, typed, IDE-native',
    summary:
        'The Cursor format is built for an editor, not a conversation. It adds a component in a few lines, gives the reference, names the dependencies and props, and ends with one output rule: complete single-file TypeScript, no explanations. It assumes your project context is already open in the IDE.',
    logo: '/logos/cursor.svg',
    logoInvert: true,
    logoBg: 'bg-[#1A1A1A]',
    accent: '#B0B8C8',
    tier: 'Free',
    promptName: 'Cursor add-component prompt',
    promptSummary:
        'A compact seven-line prompt: add statement, behaviour, techniques, reference implementation, dependencies, props and an output rule that ends with no explanations.',
    bestFor: [
        'Inline edits where the file tree is already in context',
        'Small components that need a file and nothing else',
        'Fast iterations without a long brief',
    ],
    blocks: [
        {
            label: 'Add statement',
            purpose: 'Names the component and the action.',
            include: 'Add a new component, followed by the display name.',
        },
        {
            label: 'Behaviour',
            purpose: 'Explains the result in one short paragraph.',
            include: 'What the component does and what the pointer or scroll changes.',
        },
        {
            label: 'Techniques',
            purpose: 'Keeps the motion engine and effects explicit.',
            include: 'A short bullet list of the physics, canvas or spring techniques in the reference.',
        },
        {
            label: 'Reference',
            purpose: 'Gives the editor a source to match.',
            include: 'The full TSX, with the note to match animation values and adapt paths and imports.',
        },
        {
            label: 'Dependencies',
            purpose: 'Prevents package guessing.',
            include: 'One line listing the packages the reference imports.',
        },
        {
            label: 'Props',
            purpose: 'Freezes the interface in the smallest possible form.',
            include: 'Prop names with their types on one line.',
        },
        {
            label: 'Output rule',
            purpose: 'Ends the prompt with a format constraint.',
            include: 'Complete single-file TypeScript, no explanations.',
        },
    ],
    add: [
        'At-file references to the destination folder when possible',
        'The animation values that must be matched',
        'The dependency list and the prop names with types',
        'An explicit no-explanations rule if you want code only',
        'The reference implementation in the same message',
    ],
    avoid: [
        'Long product prose that buries the task',
        'Screenshots without the reference source',
        'Asking it to tidy or reorganise adjacent files',
        'Relying on context the editor does not actually have open',
        'Leaving the prop contract implicit',
    ],
    workflow: [
        {
            title: 'Open the component in the library',
            detail: 'Copy the Cursor prompt from the Vibe Prompt menu, or copy the source from the code panel.',
        },
        {
            title: 'Reference the target file',
            detail: 'Type at-sign and pick the folder or file so Cursor resolves the destination itself.',
        },
        {
            title: 'Send in agent or inline mode',
            detail: 'Inline mode is enough for a single component. Agent mode is only needed if you also want the preview wired.',
        },
        {
            title: 'Accept and type-check',
            detail: 'Run the build before judging the motion. Import and type errors hide visual regressions.',
        },
    ],
    mcp: {
        available: true,
        heading: 'MCP: Cursor is a first-class client',
        body:
            'Cursor can connect to the UI HUB MCP server directly. Free keys can search the catalog, read metadata and pull source for free components through get_component and get_component_code. The authored prompts stay a Pro capability, but the Cursor prompt is generated in the browser for free accounts.',
        sample: {
            title: 'Search the catalog from Cursor',
            language: 'json',
            code: 'tools/call\n{\n  "name": "search_components",\n  "arguments": { "query": "orbit", "isPremium": false }\n}',
        },
    },
    examples: [
        {
            title: 'Compact Cursor prompt',
            language: 'markdown',
            note: 'Every line carries a fact. Nothing explains the product.',
            code: 'Add a new component: Orbit Button\n\nA pill button whose border carries a rotating glow segment that follows hover.\n\nReference implementation (match animation values exactly, adapt paths/imports to this repo):\n```tsx\n// orbit-button.tsx\n```\n\nDeps needed: framer-motion, clsx, tailwind-merge\nProps: label (string), size ("sm" | "md" | "lg"), onClick (() => void)\n\nOutput complete single-file TypeScript. No explanations.',
        },
    ],
    faq: [
        {
            question: 'Is the Cursor prompt free?',
            answer:
                'Yes. Cursor is one of the three free prompt tools alongside Lovable and Codex. Free accounts share five prompt copies per UTC day across every surface.',
        },
        {
            question: 'Should I use Cursor agent mode or inline edit?',
            answer:
                'Inline edit is enough for a single component file. Use agent mode when you also want the preview route wired, because that requires a second file and a command run.',
        },
        {
            question: 'Why does the prompt end with no explanations?',
            answer:
                'Because the reply lands in an editor where prose is noise. If you want reasoning, ask for it in a second message instead of loosening the output rule.',
        },
        {
            question: 'Can I shorten the reference block?',
            answer:
                'Not without losing fidelity. The reference is the only part of the prompt that carries exact timings and easing, and Cursor will otherwise interpolate its own defaults.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/cursor/cursor-hero.webm',
        poster: '/assets/ai-tool-guides/cursor/cursor-hero-poster.webp',
        aspectRatio: '652 / 840',
        heroBackground: 'linear-gradient(180deg,rgba(226,228,233,0.18) 0%,rgba(148,153,168,0.10) 55%,rgba(11,11,13,0.32) 100%),linear-gradient(90deg,#0B0B0D 0%,#181A20 30%,#383C47 58%,#727784 80%,#9EA3B0 100%)',
        alt: 'Animated Cursor hero character shown beside the compact editor prompt guide',
        caption: 'Short by design. The editor already has the project context.',
    },
    seoTitle: 'Cursor Prompt Guide - Typed Prompts for IDE Edits | UI Hub',
    seoDescription:
        'How the Cursor prompt works: a compact add-component brief with behaviour, techniques, reference code, dependencies, typed props and a code-only output rule.',
};

const LOVABLE_GUIDE: AiToolGuide = {
    key: 'lovable',
    slug: 'lovable',
    name: 'Lovable',
    shortName: 'Lovable',
    tagline: 'Plain-language visual brief',
    summary:
        'Lovable is a visual builder, so its format leads with what the user should see. It describes the component in plain language, says what it reacts to, summarises the animation stack, embeds the reference for timing, lists the packages, and ends with a responsive requirement. No jargon is assumed.',
    logo: '/logos/lovable-color.svg',
    logoBg: 'bg-[#1A1020]',
    accent: '#FF529A',
    tier: 'Free',
    promptName: 'Lovable visual brief',
    promptSummary:
        'A seven-part brief: create statement, visual description, reaction list, animation stack, reference implementation, required packages and a mobile-first responsive rule.',
    bestFor: [
        'Visual builders where the first result is a rendered page',
        'Stakeholders who want to read the prompt before it runs',
        'Components that must be responsive on the first pass',
    ],
    blocks: [
        {
            label: 'Create statement',
            purpose: 'Names the component and the product context.',
            include: 'Create a component for my web app, followed by the display name.',
        },
        {
            label: 'Visual description',
            purpose: 'Leads with what the user sees.',
            include: 'Plain language about the shape, colours, layers and motion, without implementation detail.',
        },
        {
            label: 'Reaction',
            purpose: 'States what the component responds to.',
            include: 'Page load, hover, pointer movement, scroll or user interaction, in ordinary words.',
        },
        {
            label: 'Animation stack',
            purpose: 'Lists the techniques without turning into code.',
            include: 'Bullets for the engine and the effects the reference uses.',
        },
        {
            label: 'Reference',
            purpose: 'Carries exact timing even though the brief is plain language.',
            include: 'The full TSX, introduced as the guide for timing and structure.',
        },
        {
            label: 'Required packages',
            purpose: 'Makes the install step explicit.',
            include: 'A comma-separated list of the packages the component needs.',
        },
        {
            label: 'Responsive rule',
            purpose: 'Prevents a desktop-only result.',
            include: 'Require it to work on mobile and ask for the full single-file component.',
        },
    ],
    add: [
        'A visual description written for a non-developer reader',
        'The reaction list in plain words',
        'The reference implementation for timing and structure',
        'The package list on one line',
        'An explicit mobile requirement',
        'The full single-file component as the output',
    ],
    avoid: [
        'Jargon-only briefs that never describe the result',
        'Several pages or components in one message',
        'Generic aesthetic words with no visual anchor',
        'Skipping the responsive line and fixing it later',
        'A reference block without the package list',
    ],
    workflow: [
        {
            title: 'Start from the component page',
            detail: 'Choose Lovable in the Vibe Prompt menu. The brief is written from the component metadata and source.',
        },
        {
            title: 'Keep the visual paragraph',
            detail: 'It is what lets the builder make design decisions that still match the reference.',
        },
        {
            title: 'Send one component at a time',
            detail: 'Lovable handles a single visual target far better than a page containing five components.',
        },
        {
            title: 'Check mobile in the preview',
            detail: 'Resize the preview before refining style. Responsive fixes get expensive after layout decisions are baked in.',
        },
    ],
    mcp: {
        available: false,
        heading: 'MCP: not a native client',
        body:
            'Lovable is not a documented MCP client, so the brief is the integration path. The authored Lovable prompt is available through get_ai_prompts on a Pro key, and it is also generated in the browser for free accounts on the component page.',
        sample: {
            title: 'Lovable prompt source in the UI',
            language: 'text',
            code: 'Component page -> Vibe Prompt -> LOVABLE',
        },
    },
    examples: [
        {
            title: 'Visual brief',
            language: 'markdown',
            note: 'Plain language first, exact reference second.',
            code: 'Create a Orbit Button component for my web app.\n\nVisual description: A pill-shaped button with a soft neon ring that travels around the border when the pointer is near it. It should react to: page load, hover, pointer movement.\n\nAnimation Stack & Techniques Used:\n- Framer Motion springs for the ring offset\n- Pointer tracking with MotionValues\n\nUse this reference implementation as your guide for exact animation timing and structure:\n```tsx\n// orbit-button.tsx\n```\n\nRequired packages: framer-motion, clsx, tailwind-merge.\nMake sure it is responsive and works on mobile. Output the full single-file component code.',
        },
    ],
    faq: [
        {
            question: 'Is the Lovable prompt free?',
            answer:
                'Yes. Lovable is one of the three free prompt tools, with Cursor and Codex. The five-per-day copy limit is shared across all surfaces for free accounts.',
        },
        {
            question: 'Why is the brief written in plain language if it includes code?',
            answer:
                'Because a visual builder makes design decisions from the description first. The reference then pins the timing and structure so those decisions stay faithful to the original component.',
        },
        {
            question: 'Can I ask Lovable for a whole page?',
            answer:
                'You can, but not from a component prompt. Use one prompt per component, then assemble the page. Bundled asks are the most common reason the motion in the result is generic.',
        },
        {
            question: 'What if the result is not responsive?',
            answer:
                'Check that the responsive line survived. If it did, ask for a mobile pass with the exact viewport width rather than a general make it responsive request.',
        },
    ],
    media: {
        videoSrc: '/assets/ai-tool-guides/lovable/lovable-video.webm',
        poster: '/assets/ai-tool-guides/lovable/lovable-hero-poster.webp',
        aspectRatio: '688 / 832',
        heroBackground: 'linear-gradient(180deg,rgba(255,82,154,0.20) 0%,rgba(147,51,234,0.10) 55%,rgba(11,11,13,0.30) 100%),linear-gradient(90deg,#0B0B0D 0%,#261124 30%,#7A225A 58%,#D9468F 80%,#FF529A 100%)',
        alt: 'Animated Lovable hero character shown beside the visual brief guide',
        caption: 'Description first, reference second, mobile requirement last.',
    },
    seoTitle: 'Lovable Prompt Guide - Visual Briefs That Ship | UI Hub',
    seoDescription:
        'How the Lovable prompt works: a plain-language visual brief with reaction list, animation stack, reference code, packages and an explicit mobile requirement.',
};

/** Codex leads on purpose: it is the guide the section was requested around. */
export const AI_TOOL_GUIDES: AiToolGuide[] = [
    CODEX_GUIDE,
    CLAUDE_GUIDE,
    ANTIGRAVITY_GUIDE,
    CURSOR_GUIDE,
    LOVABLE_GUIDE,
    ADVANCE_GUIDE,
];

export const AI_TOOLS_PATH = '/ai-tools';

export function aiToolPath(slug: string): string {
    return `${AI_TOOLS_PATH}/${slug}`;
}

const GUIDE_BY_SLUG: Record<string, AiToolGuide> = AI_TOOL_GUIDES.reduce<Record<string, AiToolGuide>>(
    (index, guide) => {
        index[guide.slug] = guide;
        return index;
    },
    {},
);

export function aiToolGuideBySlug(slug: string | undefined): AiToolGuide | undefined {
    if (!slug) return undefined;
    return GUIDE_BY_SLUG[slug];
}

export const AI_TOOLS_INDEX_INTRO =
    '**AI Tool Guides** documents the six prompt formats UI HUB ships for Codex, Claude Code, Antigravity, Cursor, Lovable and ADVANCE. Each guide covers the exact block structure of that format, what to add, what to avoid, how the same prompt behaves over MCP and CLI, and a worked example.';

export const AI_TOOLS_COMPARE = [
    { key: 'codex', shape: 'Seven-block build contract', output: 'File edit plus verification report' },
    { key: 'claude', shape: 'Reference brief with numbered asks', output: 'Complete single-file component' },
    { key: 'antigravity', shape: 'Directive with Do and Do not fences', output: 'Production code with adapted imports' },
    { key: 'cursor', shape: 'Compact IDE add-component prompt', output: 'Single-file TypeScript, no prose' },
    { key: 'lovable', shape: 'Plain-language visual brief', output: 'Rendered component with mobile pass' },
    { key: 'advance', shape: 'Ten-block universal blueprint', output: 'Tool-agnostic component rebuild' },
] as const;

export interface AiToolCliNote {
    /** Value shown in the CLI fact chip on the detail page. */
    systemFlag: string;
    heading: string;
    body: string;
    sample: AiToolCodeSample;
}

/**
 * CLI coverage is intentionally narrower than the website: `ui-hub prompt`
 * supports claude, antigravity, lovable and codex only. The notes below say
 * that plainly instead of implying a --system cursor or --system advance flag.
 */
export const AI_TOOL_CLI_NOTES: Record<AiToolKey, AiToolCliNote> = {
    advance: {
        systemFlag: 'not exposed',
        heading: 'CLI: pull the raw blueprint inputs',
        body:
            'The CLI does not have an --system advance flag because ADVANCE is generated in the browser from component metadata. Use ui-hub show and ui-hub code to collect the metadata, props and verbatim source, then paste them into the ten-block ADVANCE format from this guide.',
        sample: {
            title: 'Read metadata and source for the blueprint',
            language: 'bash',
            code: 'ui-hub show orbit-button --json\nui-hub code orbit-button -o orbit-button.tsx',
        },
    },
    antigravity: {
        systemFlag: '--system antigravity',
        heading: 'CLI: authored prompt on Pro keys',
        body:
            'The CLI is a thin MCP client, so tiering is enforced by the server. Run ui-hub prompt with --system antigravity on a Pro key to receive the same directive the website generates.',
        sample: {
            title: 'Fetch the Antigravity directive',
            language: 'bash',
            code: 'ui-hub prompt orbit-button --system antigravity',
        },
    },
    claude: {
        systemFlag: '--system claude',
        heading: 'CLI: authored brief on Pro keys',
        body:
            'ui-hub prompt with --system claude returns the numbered reference brief over MCP. A Pro key is required. For a terminal-only workflow, add the target file path to the brief before sending it to Claude Code.',
        sample: {
            title: 'Fetch the Claude brief',
            language: 'bash',
            code: 'ui-hub prompt orbit-button --system claude',
        },
    },
    codex: {
        systemFlag: '--system codex',
        heading: 'CLI: build contract on every plan',
        body:
            'ui-hub prompt with --system codex is available on free and Pro keys. It returns the same Goal to Report contract as the website, generated from the verbatim component source.',
        sample: {
            title: 'Fetch the Codex contract',
            language: 'bash',
            code: 'ui-hub prompt orbit-button --system codex',
        },
    },
    cursor: {
        systemFlag: 'not exposed',
        heading: 'CLI: source first, prompt in IDE',
        body:
            'There is no --system cursor flag. Use the CLI to pull the component source and metadata into the project, then copy the compact Cursor prompt from the component page into the editor. This keeps the CLI as the data source and the IDE as the editing surface.',
        sample: {
            title: 'Pull source for an inline Cursor edit',
            language: 'bash',
            code: 'ui-hub code orbit-button -o src/components/ui/OrbitButton.tsx',
        },
    },
    lovable: {
        systemFlag: '--system lovable',
        heading: 'CLI: authored brief on Pro keys',
        body:
            'ui-hub prompt with --system lovable returns the authored visual brief over MCP and requires a Pro key. The website still generates the same format for free accounts, subject to the shared daily copy limit.',
        sample: {
            title: 'Fetch the Lovable brief',
            language: 'bash',
            code: 'ui-hub prompt orbit-button --system lovable',
        },
    },
};
