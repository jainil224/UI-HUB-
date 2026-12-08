import React from 'react';
import { MoneaOnboardingPreview } from '../components/mobile/MoneaOnboardingPreview';
import { MeniscusTabBarMobilePreview } from '../components/mobile/MeniscusTabBarMobilePreview';
import { AppleLiquidGlassTabBarMobilePreview } from '../components/mobile/AppleLiquidGlassTabBarMobilePreview';
import { EverydayDockMobilePreview } from '../components/mobile/EverydayDockMobilePreview';
import {
    APPLE_LIQUID_GLASS_TAB_BAR_KT,
    APPLE_LIQUID_GLASS_TAB_BAR_RN,
    APPLE_LIQUID_GLASS_TAB_BAR_USAGE,
    MENISCUS_TAB_BAR_KT,
    MENISCUS_TAB_BAR_RN,
    MENISCUS_TAB_BAR_USAGE,
    EVERYDAY_DOCK_KT,
    EVERYDAY_DOCK_RN,
    EVERYDAY_DOCK_USAGE,
    MONEA_ONBOARDING_KT,
    MONEA_ONBOARDING_RN,
    MONEA_ONBOARDING_USAGE,
} from './mobileSourceCode';

export type MobileCategory =
    | 'Buttons'
    | 'Cards'
    | 'Navigation'
    | 'Inputs'
    | 'Feedback'
    | 'Overlays'
    | 'Login Pages';

export type MobileCodeLanguage = 'react-native' | 'kotlin';

export interface MobileCodeVariant {
    language: MobileCodeLanguage;
    /** Tab label shown in the source panel. */
    label: string;
    /** File name used in the code box header and in the AI prompts. */
    fileName: string;
    /** Byte-exact source imported from mobileSourceCode.ts. */
    code: string;
}

export interface MobilePromptMeta {
    designTokens: Array<{ label: string; value: string }>;
    behaviors: string[];
    props: Array<{ name: string; type: string; defaultValue: string; description: string }>;
    knownGotchas: string[];
    /**
     * Screen states and transitions. Omit when the component has no page or
     * selection state, so the prompt never invents one.
     */
    stateMachine?: string[];
    /** Accessibility contract for this component only. */
    accessibility?: string[];
    /** Web-only recreation spec, consumed by tools that cannot emit native code. */
    webRecreation?: string[];
    /** Web-only build steps, same scope as webRecreation. */
    webBuild?: string[];
    /** Web-only implementation notes. */
    webNotes?: string[];
    /** Web-only acceptance checks. */
    webAcceptance?: string[];
    /** Component-specific acceptance checks appended to the generic ones. */
    acceptanceCriteria?: string[];
    /** Props the host App.tsx must wire into the screen. */
    hostCallbacks?: string[];
}

export interface MobileComponentItem {
    id: string;
    title: string;
    category: MobileCategory;
    description: string;
    /**
     * Product name the AI prompts write into the generated app. Each entry owns
     * its own; the manifest falls back to a neutral 'App', never to another
     * component's brand.
     */
    brand?: string;
    fileName: string;
    dependencies?: string[];
    /** Production sources. Every entry is rendered in the source panel tabs. */
    codeVariants: MobileCodeVariant[];
    usageCode: string;
    isPro?: boolean;
    /**
     * `full` renders the preview edge to edge (the component owns its own
     * safe-area padding). `inset` keeps the default 40px status-bar gutter.
     */
    previewMode?: 'inset' | 'full';
    /** Metadata consumed by the mobile AI prompt builders. */
    promptMeta: MobilePromptMeta;
    preview: () => React.ReactNode;
    /**
     * Optional device-true render used by `/mobile/:id/play`. Defaults to
     * `preview()` when a component needs no browser-chrome adjustments.
     */
    playPreview?: () => React.ReactNode;
}

export interface MobileDocSection {
    id: 'introduction' | 'installation';
    title: string;
    subtitle: string;
    description: string;
    steps: Array<{
        number: number;
        heading: string;
        description: string;
        fileName?: string;
        code?: string;
    }>;
}

export const MOBILE_CATEGORIES: MobileCategory[] = [
    'Buttons',
    'Cards',
    'Navigation',
    'Inputs',
    'Feedback',
    'Overlays',
    'Login Pages',
];

export const MOBILE_GET_STARTED_SECTIONS: MobileDocSection[] = [
    {
        id: 'introduction',
        title: 'Introduction',
        subtitle: 'UI HUB Mobile',
        description:
            'Copy-paste React Native & Expo UI components with smooth 60fps Reanimated motion, TypeScript support, and live iPhone device previews.',
        steps: [
            {
                number: 1,
                heading: 'Pick a component from the sidebar',
                description:
                    'Browse mobile-first components on the left, inspect the live interactive iPhone preview on the right, and copy the source code straight into your Expo or React Native project.',
            },
            {
                number: 2,
                heading: 'Scan or open full screen on your phone',
                description:
                    'Every component page shows a QR code under the iPhone frame. Scan it with your phone camera to open the component edge to edge at real size, with no docs chrome, then tap and swipe it with a real finger. On a phone already, use the Open full screen button instead.',
            },
            {
                number: 3,
                heading: 'Zero lock-in, full ownership',
                description:
                    'Every component is self-contained TypeScript. No black-box npm UI library - customize styles, haptics, spring configs, and props directly in your codebase.',
            },
        ],
    },
    {
        id: 'installation',
        title: 'Installation',
        subtitle: 'Expo & React Native Setup',
        description:
            'Install the core animation and styling primitives used across UI HUB Mobile components.',
        steps: [
            {
                number: 1,
                heading: 'Install core dependencies',
                description:
                    'Run this inside your Expo project to install Reanimated, Linear Gradient, and Blur support.',
                fileName: 'terminal',
                code: `npx expo install react-native-reanimated expo-linear-gradient expo-blur`,
            },
            {
                number: 2,
                heading: 'Enable Reanimated Babel plugin',
                description:
                    'Add react-native-reanimated/plugin as the last item in your babel.config.js plugins array.',
                fileName: 'babel.config.js',
                code: `module.exports = function (api) {\n  api.cache(true);\n  return {\n    presets: ['babel-preset-expo'],\n    plugins: ['react-native-reanimated/plugin'],\n  };\n};`,
            },
        ],
    },
];

/**
 * Mobile component registry.
 * Each entry automatically appears in the left sidebar, the center source
 * viewer with language tabs + AI prompts, and the right iPhone preview frame.
 */
export const mobileComponentList: MobileComponentItem[] = [
    {
        id: 'monea-onboarding',
        title: 'Monea Onboarding',
        category: 'Login Pages',
        description:
            'A fintech onboarding-to-login screen with drifting gradient fields, a two-step flow (intro then final CTA), a sheen-swept primary button, and a deep-black scrim that keeps the headline readable. Ships as an Expo React Native screen and a Jetpack Compose parity file.',
        brand: 'Monea',
        fileName: 'MoneaOnboarding.tsx',
        dependencies: [
            'expo-linear-gradient',
            'react-native-svg',
            'react-native-safe-area-context',
        ],
        codeVariants: [
            {
                language: 'react-native',
                label: 'React Native (TSX)',
                fileName: 'MoneaOnboarding.tsx',
                code: MONEA_ONBOARDING_RN,
            },
            {
                language: 'kotlin',
                label: 'Kotlin (Compose)',
                fileName: 'MoneaOnboarding.kt',
                code: MONEA_ONBOARDING_KT,
            },
        ],
        usageCode: MONEA_ONBOARDING_USAGE,
        previewMode: 'full',
        promptMeta: {
            designTokens: [
                { label: 'Stage background', value: '#02070D' },
                { label: 'Blue accent', value: '#2F86FF' },
                { label: 'Blue primary', value: '#1F7BFF' },
                { label: 'Blue glow field', value: '#DBE6FF / #1D57FF / #0B2FC4' },
                { label: 'Orange accent', value: '#FF4A2C' },
                { label: 'Orange primary', value: '#FF4A2F' },
                { label: 'Orange glow field', value: '#FFA21F / #FF4326 / #FF8A00' },
                { label: 'Muted body copy', value: 'rgba(255,255,255,0.62)' },
                { label: 'Headline size', value: '31px / line-height 1.18 / letter-spacing -0.03em' },
                { label: 'Button', value: '48px height, 18px radius, 15px label' },
            ],
            behaviors: [
                'Three radial blobs per theme drift on a 11s / 14s / 17s loop with 0s / 0.7s / 1.4s stagger.',
                'Pointer or swipe adjusts the glow field by up to 16px, then springs back on release.',
                'Swipe left advances to the orange screen; swipe right returns to the blue screen.',
                'Primary button sweeps a radial sheen every 5 seconds.',
                'Step 1 shows a 4-bar progress indicator; step 2 removes it (final screen).',
                'Reduce-motion disables every loop and freezes the glow field.',
            ],
            props: [
                { name: 'brand', type: 'string', defaultValue: "'Monea'", description: 'Brand wordmark rendered above the headline.' },
                { name: 'initialPage', type: '0 | 1', defaultValue: '0', description: 'Page shown on mount: 0 blue intro, 1 orange final.' },
                { name: 'animate', type: 'boolean', defaultValue: 'true', description: 'Disable the drifting field; reduce-motion is always respected.' },
                { name: 'onNext', type: '() => void', defaultValue: 'undefined', description: 'Fired when step 1 advances to step 2.' },
                { name: 'onSkip', type: '() => void', defaultValue: 'undefined', description: 'Fired when Skip is pressed.' },
                { name: 'onLogin', type: '() => void', defaultValue: 'undefined', description: 'Fired when Log in is pressed on the final screen.' },
                { name: 'onStart', type: '() => void', defaultValue: 'undefined', description: 'Fired when Start Planning is pressed.' },
            ],
            knownGotchas: [
                'Wrap the app in SafeAreaProvider; the screen reads insets for its bottom padding.',
                'Never mock the status bar inside the component - iOS/Android own that chrome. Use StatusBar / WindowInsets instead.',
                'react-native-svg is required for the radial blob gradients and the brand mark.',
                'Blob ids must stay unique per instance if you render two screens on one surface.',
                'Do not add a fourth blob: the scrim is tuned for three overlapping layers.',
            ],
            stateMachine: [
                'page: 0 = blue intro screen, 1 = orange final screen. Default 0.',
                'Primary action on page 0 advances to page 1 and fires onNext.',
                'Primary action on page 1 fires onStart and stays on page 1.',
                'Skip renders only on page 0. It fires onSkip, then advances to page 1.',
                'Log in renders only on page 1 and fires onLogin.',
                'Horizontal drag past 48 px (JS) or 120 px (Compose) switches pages in that direction.',
                'A pointer or swipe offset of up to 16 px nudges the glow field, then springs back.',
            ],
            accessibility: [
                'Headline text uses the header accessibility role.',
                'Every button exposes an accessibilityLabel equal to its visible label.',
                'The step indicator announces "Step 1 of 2" and is removed on page 1.',
                'Respect reduce-motion: freeze every animation loop and the parallax offset.',
                'Keep every tap target at least 44 x 44 px.',
            ],
            webRecreation: [
                'Stage: single full-viewport surface, 390 x 844 content column centred, dark stage #02070D with a soft teal radial glow.',
                'Screen surface: 330 px wide, 9:19 aspect ratio, 46 px outer radius, 6 px bezel, 40 px inner radius, pure black interior.',
                'Layer order: glow blobs, then a bottom-up black scrim, then content anchored to the bottom edge.',
                'Content stack, bottom up: brand row, 31 px headline with an accent-coloured second line, 13.5 px muted subtitle, step dots (page 1 only), 48 px primary button, footer link.',
                'Typography: Inter, weights 400-700, tight negative tracking on the headline.',
                'Motion: three blurred radial blobs drifting on 11 s / 14 s / 17 s loops with 0 s / 0.7 s / 1.4 s stagger, plus a 5 s sheen sweep across the primary button.',
                'Mock authentication locally with component state only. No network calls, no keys, no storage.',
                'Document the target viewport inside the page so the recreation can be reviewed at Monea scale.',
            ],
            webBuild: [
                'One route at /, full-height dark stage, no navbar, no footer, no extra sections.',
                'Mobile-first layout locked to a 390 x 844 stage, centred, letterboxed on larger screens.',
                'Two adjacent screens are not required: implement page 0 as the default state and page 1 as the state after the primary action.',
                'All text, spacing, radii, and colours come from the tokens below.',
            ],
            webNotes: [
                'Use React function components with TypeScript and Tailwind utility classes.',
                'Use component state for the page index and for the paused/running animation flag.',
                'Use CSS keyframes for the blob drift and the button sheen. Respect prefers-reduced-motion.',
                'Authentication is mocked: the primary button only changes local state.',
            ],
            webAcceptance: [
                'At 390 x 844 the recreation matches the reference screenshots within a few pixels.',
                'The primary action transitions between the blue and orange states.',
                'No console errors, no layout overflow, motion respects reduce-motion.',
            ],
            acceptanceCriteria: [
                'Page 1 to page 2 navigation, Skip, and Log in all fire the matching callback.',
                'Reduce-motion freezes every loop.',
            ],
            hostCallbacks: ['onNext', 'onSkip', 'onLogin', 'onStart'],
        },
        preview: () => React.createElement(MoneaOnboardingPreview),
        playPreview: () => React.createElement(MoneaOnboardingPreview, { showHomeIndicator: false }),
    },
    {
        id: 'meniscus-tab-bar',
        title: 'Meniscus Tab Bar',
        category: 'Navigation',
        description:
            'A liquid bottom tab bar: the selected tab is a bead and the bar\'s top edge dips beneath it through one parametric socket cut into a single SVG path. The surface leans into the direction of travel, stretches with speed, and settles on one critically damped spring. Tapping, swiping, or dragging the bead all drive the same liquid surface.',
        brand: 'Meniscus',
        fileName: 'MeniscusTabBar.tsx',
        dependencies: ['expo-linear-gradient', 'react-native-svg'],
        codeVariants: [
            {
                language: 'react-native',
                label: 'React Native (TSX)',
                fileName: 'MeniscusTabBar.tsx',
                code: MENISCUS_TAB_BAR_RN,
            },
            {
                language: 'kotlin',
                label: 'Kotlin (Compose)',
                fileName: 'MeniscusTabBar.kt',
                code: MENISCUS_TAB_BAR_KT,
            },
        ],
        usageCode: MENISCUS_TAB_BAR_USAGE,
        previewMode: 'full',
        promptMeta: {
            designTokens: [
                { label: 'Stage background', value: '#0B0713' },
                { label: 'Plate gradient (dark)', value: '#1B1529 to #0C0814' },
                { label: 'Plate gradient (light)', value: '#FFFFFF to #F1EDF6' },
                { label: 'Rim stroke', value: 'white at 60% to 6% (dark) / 100% to 40% (light)' },
                { label: 'Bead diameter', value: '0.68 x bar height, clamped to the slot span' },
                { label: 'Bead rise', value: 'half the bar height above the top edge' },
                { label: 'Bar radius', value: '0.2 x height, clamped 13-20px' },
                { label: 'Tab label', value: '11px / 600 / 0.66px tracking' },
                { label: 'Icon', value: '24px box, stroke 1.8, round caps and joins' },
                { label: 'Default accents', value: '#C9F24A / #FFD23F / #FFA02E / #FF6A45 / #FF4D7D' },
            ],
            behaviors: [
                'Tapping a tab moves the bead to that slot on a critically damped spring (zeta = 1): no overshoot, no wobble.',
                'The socket is one SVG path of three tangent arcs: a convex shoulder, a concave bowl that wraps the bead, and a second shoulder.',
                'The two shoulder radii diverge with signed speed, so the surface smears behind the bead and tightens ahead of it.',
                'A horizontal drag scrubs the bead across the slot range 1:1 and snaps to the nearest tab on release; taps still belong to the tab buttons.',
                'The bead squashes along travel by up to 6% and the socket stretches with it, while each icon rises half the bar height into the bead.',
                'Icons cross-fade from the off colour to the on colour as the bead passes; the bead gradient blends the accents of the two nearest tabs.',
                'Reduce-motion snaps the bead instead of springing and freezes the shoulder smear.',
            ],
            props: [
                { name: 'items', type: 'MeniscusItem[]', defaultValue: 'DEFAULT_ITEMS', description: 'Five tabs of label, accent colour, and a 24x24 stroke icon.' },
                { name: 'value', type: 'number', defaultValue: 'undefined', description: 'Controlled selected index. Leave out to let the bar manage it.' },
                { name: 'defaultValue', type: 'number', defaultValue: '0', description: 'Initial index when uncontrolled.' },
                { name: 'onChange', type: '(index: number) => void', defaultValue: 'undefined', description: 'Fired on tap, keyboard, or drag release.' },
                { name: 'theme', type: "'dark' | 'light'", defaultValue: "'light'", description: 'Plate, rim, and icon palette.' },
                { name: 'stiffness', type: 'number', defaultValue: '140', description: 'Spring stiffness for a tap. Lower is slower.' },
                { name: 'liquid', type: 'number', defaultValue: '1', description: 'How much the surface leans and stretches with speed, 0-1.5.' },
                { name: 'height', type: 'number', defaultValue: '78', description: 'Bar height in points. Every other dimension derives from it.' },
                { name: 'accessibilityLabel', type: 'string', defaultValue: "'Sections'", description: 'Screen-reader name for the tab list.' },
                { name: 'style', type: 'StyleProp<ViewStyle>', defaultValue: 'undefined', description: 'Style override for the bar container.' },
            ],
            knownGotchas: [
                'Keep the bar above the bottom safe-area inset and leave at least half the bar height of room above it, or the bead and socket clip.',
                'react-native-svg implements setNativeProps on every Shape, so the plate path animates without a React render. Do not replace it with a state-driven d or the bar re-renders every frame.',
                'Do not enable the native driver for the bead: the plate path and the colour blend read the animated value in JS on every frame.',
                'Icons must be 24x24 path primitives. A nested Svg or a fixed width/height icon will not inherit the stroke and will not rise with the tab.',
                'Keep one set of gradient ids per mounted bar. Two bars on one screen need unique mnPlate and mnRim ids.',
                'Compose spring stiffness is a different unit from the web value: 1400f is the parity default for a web stiffness of 140.',
            ],
            stateMachine: [
                'Selection is one index across five tabs. Passing value makes it controlled; leaving value out seeds internal state from defaultValue (0).',
                'The current index is clamped to 0 .. items.length - 1 on every render.',
                'Tapping a tab moves the bead to that slot on a critically damped spring and fires onChange(index).',
                'A horizontal drag past 7 px starts a scrub; the bead then tracks the finger 1:1 from the grab point.',
                'Releasing the drag snaps the bead to the nearest slot and selects it, with a 60 ms tap-suppression window so the release never double-fires.',
                'Reduce-motion snaps the bead to the target instead of animating it, while a live drag still paints.',
            ],
            accessibility: [
                'The bar is a single tablist: accessibilityRole="tablist" with accessibilityLabel, default "Sections".',
                'Each tab is accessibilityRole="tab" with accessibilityState selected and a label equal to the tab label.',
                'Keep every tab tap target at least 44 x 44 px; the bar height alone must not be the only hit area.',
                'Reduce-motion snaps the bead and freezes the shoulder smear instead of removing the control feedback.',
            ],
            webRecreation: [
                'Stage: full-viewport dark stage #0B0713, no page chrome, no navbar, no footer, no extra sections.',
                'The bar sits centred at the bottom edge: 251 px wide, 62 px tall, 20 px radius, one SVG plate path.',
                'The plate path is three tangent arcs: a convex left shoulder, a concave bowl that wraps the bead, and a convex right shoulder.',
                'The bead is 31 px, half-risen above the plate top edge, filled with a gradient blending the two nearest tab accent colours.',
                'Five tabs: 24 x 24 stroke icons (stroke 1.8, round caps and joins) above 11 px / 600 labels with 0.66 px tracking.',
                'Motion: one critically damped spring drives bead position; the socket shoulders diverge with signed speed and settle back.',
                'Theme light is the default plate #FFFFFF to #F1EDF6; theme dark uses #1B1529 to #0C0814.',
            ],
            webBuild: [
                'One route at /, full-viewport stage, no navbar, no footer, no extra sections.',
                'Mobile-first layout locked to a 390 x 844 stage, centred, letterboxed on larger screens.',
                'One screen only: the bar, its five tabs, and the bead. No onboarding, no page navigation, no authentication.',
                'All text, spacing, radii, and colours come from the tokens below.',
            ],
            webNotes: [
                'Use React function components with TypeScript and Tailwind utility classes.',
                'Use component state for the selected index only; the bead is a single animated element, not one per tab.',
                'Drive the bead with one requestAnimationFrame spring, and keep the plate path imperative so it never re-renders per frame.',
                'Copy, icons, labels, and accent colours must match the reference exactly.',
            ],
            webAcceptance: [
                'At 390 x 844 the bar matches the reference within a few pixels: bead size, socket depth, icon weight, label size.',
                'Tapping a tab moves the bead to that slot and the socket follows with no overshoot.',
                'No console errors, no layout overflow, motion respects reduce-motion.',
            ],
            acceptanceCriteria: [
                'Tapping each of the five tabs moves the bead to that slot and fires onChange with the matching index.',
                'A horizontal drag scrubs the bead, and release selects the nearest tab.',
                'The selected tab is exposed with accessibilityState selected and the bar keeps a tablist label.',
                'Reduce-motion snaps the bead instead of springing it.',
            ],
            hostCallbacks: ['value', 'defaultValue', 'onChange'],
        },
        preview: () => React.createElement(MeniscusTabBarMobilePreview),
        playPreview: () => React.createElement(MeniscusTabBarMobilePreview, { showHomeIndicator: false }),
    },
    {
        id: 'apple-liquid-glass-tab-bar',
        title: 'Apple Liquid Glass Tab Bar',
        category: 'Navigation',
        description:
            'An Apple-style liquid glass navigation: three icons sit on a black pill and one glass lens springs between them, refracting the grey wash behind it while the tab row re-balances so the lens always lands under its own label. The lens spans 0.39 of the plate and stands 0.4 plate-heights proud, with fresnel slivers on the trailing and leading edges.',
        brand: 'App',
        fileName: 'AppleLiquidGlassTabBar.tsx',
        dependencies: ['expo-linear-gradient', 'react-native-svg'],
        codeVariants: [
            {
                language: 'react-native',
                label: 'React Native (TSX)',
                fileName: 'AppleLiquidGlassTabBar.tsx',
                code: APPLE_LIQUID_GLASS_TAB_BAR_RN,
            },
            {
                language: 'kotlin',
                label: 'Kotlin (Compose)',
                fileName: 'AppleLiquidGlassTabBar.kt',
                code: APPLE_LIQUID_GLASS_TAB_BAR_KT,
            },
        ],
        usageCode: APPLE_LIQUID_GLASS_TAB_BAR_USAGE,
        previewMode: 'full',
        promptMeta: {
            designTokens: [
                { label: 'Stage wash', value: '107deg #C1CACC 33.3%, #99A1A5 50%, #71787F 66.7%' },
                { label: 'Stage grid', value: '2 px rgba(28,36,44,0.05) lines at 72 px / 64 px rhythm' },
                { label: 'Plate', value: '#0A0A0A, radius = height / 2' },
                { label: 'Plate ratio', value: '4.34 : 1 (1267 x 292 on the web stage)' },
                { label: 'Lens width', value: '0.387 x plate width (490 / 1267)' },
                { label: 'Lens height', value: '1.405 x plate height (410 / 292), centred on the plate' },
                { label: 'Lens fill', value: 'white 50% -> 14% -> 34% vertical, 1.5 px rim rgba(236,240,242,0.62)' },
                { label: 'Fresnel', value: 'rgba(70,120,255,0.55), 2.5 px, 8 px inset from each lens end' },
                { label: 'Icon size', value: '24 pt box, viewBox 0 0 72 72, stroke 8 / 6' },
                { label: 'Label', value: '8 pt / 500 / 0.4 px tracking, only under the active tab' },
                { label: 'Icon colours', value: 'off #4F4F4F, on #FFFFFF with a white glow' },
            ],
            behaviors: [
                'Tapping a tab springs the lens to that slot and lifts the tab 9 pt so its icon clears the pill and its label fades in.',
                'The three tab centres re-balance around the lens: 0.164 / 0.511 / 0.848 for tab 0 active, 0.128 / 0.497 / 0.869 for tab 1, 0.138 / 0.470 / 0.838 for tab 2.',
                'The lens centre tracks 0.150 / 0.496 / 0.844 of the plate, so it never sits exactly on a tab; the offset is what makes the travel read as liquid.',
                'One damped spring drives everything: damping ratio 0.53 at 140 stiffness, about 14% overshoot peaking near 0.33 s.',
                'The lens is glass, not a coloured chip: a translucent white wash, a bright rim and two blue fresnel slivers that face the direction of travel.',
                'Rows of unselected tabs stay at #4F4F4F with no label, so the pill reads as one lit lens on black.',
                'Reduce-motion snaps the lens and the tab lift instead of springing them.',
            ],
            props: [
                { name: 'tabs', type: 'GlassTab[]', defaultValue: 'GLASS_TABS', description: 'Three tabs of label plus a 24 pt react-native-svg icon.' },
                { name: 'value', type: 'number', defaultValue: 'undefined', description: 'Controlled selected index. Leave out to let the bar manage it.' },
                { name: 'defaultValue', type: 'number', defaultValue: '0', description: 'Initial index when uncontrolled.' },
                { name: 'onChange', type: '(index: number) => void', defaultValue: 'undefined', description: 'Fired on tab press with the new index.' },
                { name: 'height', type: 'number', defaultValue: '74', description: 'Plate height in points. Width follows at 4.34:1 and is capped by the container.' },
                { name: 'style', type: 'StyleProp<ViewStyle>', defaultValue: 'undefined', description: 'Style override for the stage container.' },
            ],
            knownGotchas: [
                'The lens is drawn as a translucent wash, not a real backdrop blur: expo-blur is not a dependency, so keep the white alphas if you want the frosted read.',
                'Do not enable the native driver on the shared spring: each tab interpolates its own translateX from the same Animated.Value, and lift plus label opacity ride on it too.',
                'The stage must be at least plate height + 48 pt tall, or the lens clips at the top: it stands 0.4 plate-heights above the pill.',
                'Tab hit areas are 56 pt wide with 8 pt hitSlop; shrinking them breaks the 44 x 44 touch minimum on small phones.',
                'Keep one bar per screen. Two bars in one tree share the GLASS_TABS default array, so pass explicit tabs if you need different labels.',
                'Compose spring stiffness is a different unit from the React Native value: 140f keeps the same feel as stiffness 140 in Animated.',
            ],
            stateMachine: [
                'Selection is one index across three tabs. Passing value makes the bar controlled; leaving value out seeds internal state from defaultValue (0).',
                'The index is clamped to 0 .. tabs.length - 1 on every render, so a stale controlled value can never point past the last tab.',
                'Pressing a tab sets the index, reports it through onChange, and springs the lens from its current position to the new slot.',
                'A press during an in-flight spring retargets from the live position instead of restarting, because the spring animates one shared value.',
                'The active tab lifts 9 pt and fades its label in as the lens arrives; the two inactive tabs drop back to the pill baseline.',
                'Reduce-motion sets the lens to the target immediately, with no spring and no overshoot.',
            ],
            accessibility: [
                'The pill is a tablist: role="tablist" with the label "Sections".',
                'Each tab is a Pressable with accessibilityRole="tab", accessibilityLabel equal to its label, and accessibilityState selected.',
                'Every tab keeps at least a 44 x 44 pt touch target through its 56 pt width plus 8 pt hitSlop.',
                'The active label is real text, not an image, so screen readers and Dynamic Type still read it.',
                'Reduce-motion snaps the lens but keeps the selected state and the lift, so the control never loses its feedback.',
            ],
            webRecreation: [
                'Stage: full-viewport grey wash at 107deg (#C1CACC -> #99A1A5 -> #71787F) with a 2 px rgba(28,36,44,0.05) grid, no page chrome and no extra sections.',
                'The bar is centred on the stage: a black pill at 4.34:1 carrying three icons and one glass lens.',
                'The lens is 0.387 of the plate width and 1.405 plate heights tall, centred vertically, with a white rim and two blue fresnel slivers.',
                'Three tabs sit at 0.164 / 0.511 / 0.848 of the plate when tab 0 is active and re-balance per state; only the active tab shows a label.',
                'Icons: 24 px box, viewBox 0 0 72 72, a filled house, an outlined chart card with a polyline, and a filled account pair.',
                'Motion: one damped spring (damping ratio 0.53, ~14% overshoot) drives the lens and the tab centres together.',
                'Reduced motion snaps the lens to the target and keeps the active lift.',
            ],
            webBuild: [
                'One route at /, a full-viewport stage, no navbar, no footer, no extra sections.',
                'Mobile-first layout locked to a 390 x 844 stage, centred and letterboxed on larger screens.',
                'One screen only: the wash, the grid, the pill, the lens, three tabs. No onboarding, no routing, no authentication.',
                'All spacing, radii and colours come from the tokens above; the plate height is the single size input.',
            ],
            webNotes: [
                'Use React function components with TypeScript and Tailwind utility classes.',
                'Keep the selected index in one state value and derive the lens and tab positions from it; never position the lens by hand.',
                'Draw the lens as a separate absolutely positioned element with its own translucent gradient, rim and fresnel slivers.',
                'Animate one shared value for the slot and interpolate lens and tab offsets from it, so a mid-flight tap retargets instead of restarting.',
                'Icons, labels and colours must match the reference exactly.',
            ],
            webAcceptance: [
                'At 390 x 844 the pill, lens and icons match the reference within a few pixels.',
                'Tapping each tab moves the lens under it, lifts that tab, and shows only its label.',
                'No console errors, no overflow, and reduced motion snaps instead of springing.',
            ],
            acceptanceCriteria: [
                'Pressing each of the three tabs spring the lens to its slot and fires onChange with that index.',
                'Only the active tab lifts and shows a label; the other two sit at #4F4F4F with no label.',
                'The bar exposes a tablist label and marks the selected tab with accessibilityState selected.',
                'A press mid-spring retargets without a jump, and reduce-motion snaps instead of springing.',
            ],
            hostCallbacks: ['tabs', 'value', 'defaultValue', 'onChange'],
        },
        preview: () => React.createElement(AppleLiquidGlassTabBarMobilePreview),
        playPreview: () => React.createElement(AppleLiquidGlassTabBarMobilePreview, { showHomeIndicator: false }),
    },
    {
        id: 'everyday-dock',
        title: 'Everyday Dock',
        category: 'Navigation',
        description:
            'The dock for a day-in-the-life app: Today, Saved, Create, You, Settings. One white hairline slides under the selected slot while a soft spotlight lifts above each icon and dims by 40% per slot of distance - 48px targets, a 16px gap and a 400ms slide, with the bloom arriving a beat late so the eye follows the hairline first.',
        brand: 'Everyday',
        fileName: 'EverydayDock.tsx',
        dependencies: ['react-native-svg'],
        codeVariants: [
            {
                language: 'react-native',
                label: 'React Native (TSX)',
                fileName: 'EverydayDock.tsx',
                code: EVERYDAY_DOCK_RN,
            },
            {
                language: 'kotlin',
                label: 'Kotlin (Compose)',
                fileName: 'EverydayDock.kt',
                code: EVERYDAY_DOCK_KT,
            },
        ],
        usageCode: EVERYDAY_DOCK_USAGE,
        previewMode: 'full',
        promptMeta: {
            designTokens: [
                { label: 'Plate', value: '#0A0A0A at 90% alpha, radius 6, 1px rgba(255,255,255,0.10) border' },
                { label: 'Plate padding', value: '12 vertical / 8 horizontal' },
                { label: 'Slot pitch', value: '64 (48px target + 16px gap, 8px of gap on each side)' },
                { label: 'Hairline', value: '2px #FFFFFF, radius 0, sits 1px above the plate edge' },
                { label: 'Hairline offset', value: 'left = index x 64 + 16' },
                { label: 'Bloom', value: '48 x 96, linear white 40% -> transparent, blur 16, centred on the slot top edge' },
                { label: 'Bloom falloff', value: 'opacity = 1 on the active slot, otherwise max(0, 1 - distance x 0.6)' },
                { label: 'Icon', value: '24px, stroke 2.5 active / 2 idle' },
                { label: 'Icon colours', value: 'active #FFFFFF, idle #6B7280, hover #D1D5DB' },
                { label: 'Motion', value: 'hairline 400ms cubic-bezier(0.4, 0, 0.2, 1); bloom 400ms with a 100ms delay on arrival' },
            ],
            behaviors: [
                'Pressing a slot slides the hairline from its current position to that slot in 400ms and marks the slot selected.',
                'The active slot shows a white spotlight bloom at full opacity; neighbours fade by 40% per slot of distance and reach zero two slots away.',
                'The bloom on the slot that just became active is delayed 100ms, so the hairline lands first and the light follows.',
                'The active icon switches to #FFFFFF at stroke 2.5 while idle icons stay #6B7280 at stroke 2 and lighten to #D1D5DB on hover.',
                'Every slot is a 48px square target with an 8px margin on each side, so the touch area never drops below the 44px minimum.',
                'The plate is a translucent graphite bar: it reads as a floating surface over the screen content without any colour accent.',
                'Reduce-motion removes the slide and the bloom transition, so the hairline and the light snap to the new slot.',
            ],
            props: [
                { name: 'items', type: 'EverydayItem[]', defaultValue: 'the five reference slots', description: 'Slots left to right, each an icon component plus an accessible label.' },
                { name: 'value', type: 'number', defaultValue: 'undefined', description: 'Controlled selected index. Leave it out to let the dock own the selection.' },
                { name: 'defaultValue', type: 'number', defaultValue: '0', description: 'Initial index when uncontrolled.' },
                { name: 'onChange', type: '(index: number) => void', defaultValue: 'undefined', description: 'Fired with the new index after a press.' },
                { name: 'itemSize', type: 'number', defaultValue: '48', description: 'Square target in points; the pitch is itemSize + gap.' },
                { name: 'gap', type: 'number', defaultValue: '16', description: 'Space between two targets, split as 8 on each side.' },
                { name: 'ariaLabel', type: 'string', defaultValue: '"Sections"', description: 'Accessible label on the navigation and its tab list.' },
            ],
            knownGotchas: [
                'The hairline offset is index x (itemSize + gap) + gap, not index x pitch: the 8px of the leading gap is part of the plate padding, and dropping it shifts every slot 8px left.',
                'The bloom is a blurred gradient, not a glow filter: keep the 16px blur and the 48 x 96 box, or it reads as a hard white box above the icon.',
                'Do not clip the plate: the bloom starts 48px above the bar, so the container needs a top gutter (the phone preview reserves 40px).',
                'Keep the 48px target even when the bar is scaled down; scale the whole plate with a transform instead of shrinking the targets, or taps fall under the 44px minimum.',
                'Only the active slot gets the 100ms bloom delay; delaying the neighbours makes the falloff read as a stutter.',
                'The dock is monochrome by design. Adding an accent colour per tab breaks the single-hairline read that makes the spotlight legible.',
            ],
            stateMachine: [
                'Selection is one index across five slots. Passing value makes the dock controlled; leaving value out seeds internal state from defaultValue (0).',
                'The index is clamped to 0 .. items.length - 1 on every render, so a stale controlled value can never point past the last slot.',
                'Pressing a slot sets the index, reports it through onChange, slides the hairline and re-weights every bloom around the new index.',
                'Pressing the already-selected slot keeps the index, fires onChange again and leaves the hairline where it is.',
                'Reduce-motion sets the hairline to the target with no interpolation and shows the new bloom immediately.',
            ],
            accessibility: [
                'The plate is a navigation landmark labelled by ariaLabel, and the slot row is a tablist with the same label.',
                'Each slot is a tab with aria-selected reflecting the current index, so screen readers announce the active section.',
                'Every slot keeps a 48px square target and a 2px focus-visible ring at 70% white for keyboard users.',
                'Icons are decorative; the accessible name comes from the item label, never from the glyph.',
                'Selection also changes icon weight and the hairline position, so the state is not conveyed by colour alone.',
            ],
            webRecreation: [
                'Render a single black/90 plate with backdrop blur, a 1px white/10 border, radius 6 and 12/8 padding.',
                'Draw one absolutely positioned 2px white hairline at the top edge and move its left offset with a 400ms cubic-bezier(0.4, 0, 0.2, 1) transition.',
                'Give every slot a blurred white gradient bloom above the icon and drive its opacity from the distance to the selected index.',
                'Keep the dock monochrome: white icons for the active slot, gray-500 for idle, gray-300 on hover, with stroke 2.5 versus 2.',
                'Add a focus-visible ring per slot and remove both transitions under prefers-reduced-motion.',
            ],
            webBuild: [
                'Create a EverydayDock component that takes items, value, defaultValue, onChange, itemSize and gap.',
                'Derive the hairline offset from index x (itemSize + gap) + gap so padding changes cannot skew the indicator.',
                'Render the bloom inside each slot, behind the icon, and compute opacity as max(0, 1 - distance x 0.6) off the selected index.',
                'Wire keyboard focus to the slot buttons and expose the tablist and tab roles with aria-selected.',
            ],
            webNotes: [
                'Keep the geometry in props rather than in the markup: the reference hardcoded 64px in an inline style, which breaks the moment the target size changes.',
                'Use the plate as the positioning context for the hairline, and keep the hairline outside the slot row so transitions never fight layout.',
                'The bloom must sit above the plate edge; reserve a top gutter in the surrounding layout instead of clipping with overflow-hidden.',
                'Remove the demo global html/body reset from the original file: a library component must never style the document.',
                'Inline transitions cannot be reached by a media query: give the hairline, the bloom and the icon one data attribute and carry a single scoped stylesheet that zeroes their transition under prefers-reduced-motion.',
            ],
            webAcceptance: [
                'At 390 x 844 the plate, the hairline and the icons match the reference within a few pixels.',
                'Pressing each of the five slots slides the hairline under it and the spotlight follows with the 40% falloff.',
                'No console errors, no horizontal overflow, and reduced motion snaps instead of sliding.',
            ],
            acceptanceCriteria: [
                'Pressing each slot moves the hairline to index x 64 + 16 and fires onChange with that index.',
                'The active slot shows a full-opacity bloom, its neighbours 40% and 20%, and the two end slots 0 at distance 2.',
                'The active icon is white at stroke 2.5 and idle icons are gray at stroke 2.',
                'Reduce-motion lands the hairline on the new slot in the same frame as the press.',
            ],
            hostCallbacks: ['items', 'value', 'defaultValue', 'onChange'],
        },
        preview: () => React.createElement(EverydayDockMobilePreview),
        playPreview: () => React.createElement(EverydayDockMobilePreview, { showHomeIndicator: false }),
    },
];