import { DISTILL_PROMPT } from './distillPrompt';
import { SEA_RING_PROMPT } from './seaRingPrompt';
import { HALO_ARCH_HERO_PROMPT } from './haloArchHeroPrompt';

export interface TemplateItem {
  id: string;
  title: string;
  description: string;
  category: 'All' | 'SaaS & AI' | 'Agency & Portfolio' | 'E-Commerce' | 'Web3 & FinTech';
  badge?: string;
  framework: string;
  styling: string;
  animation: string;
  isPro: boolean;
  thumbnailUrl?: string;
  /** Static preview image shown in the grid card (e.g. '/assets/template-previews/tars-protocol.webp').
   *  When set, replaces the live component render for performance.
   *  Live component is still used on the full detail/preview page. */
  previewImage?: string;
  /** Animated video preview (e.g. '/assets/template-previews/template-name.webm').
   *  When set, replaces the static preview image in the grid card and detail
   *  fallback with an autoplaying muted loop. */
  previewVideo?: string;
  liveDemoUrl?: string;
  githubUrl?: string;
  /** When set, the preview toolbar's Code button opens this external source
   *  (e.g. an AI Studio app) in a new tab instead of the in-page source
   *  viewer. Templates without it keep the built-in code tab. */
  codeUrl?: string;
  previewGradient: string;
  accentColor: string;
  stats: {
    pages: number;
    rating: number;
    downloads: string;
  };
  features: string[];
  promptPreview: string;
  toolPrompts?: {
    advance?: string;
    antigravity?: string;
    claude?: string;
    cursor?: string;
    lovable?: string;
    codex?: string;
  };
}

export const templateCategories = [
  'All',
  'SaaS & AI',
  'Agency & Portfolio',
  'E-Commerce',
  'Web3 & FinTech',
] as const;

export type TemplateCategory = (typeof templateCategories)[number];

export const websiteTemplates: TemplateItem[] = [
  {
    id: 'brandly-preloader-hero',
    title: 'Brandly Preloader Hero',
    previewImage: '/assets/template-previews/brandly-preloader-hero.png',
    previewVideo: '/assets/template-previews/Brandly Preloader Hero.webm',
    description: 'Brandly Preloader Hero - single-file premium designer portfolio hero with a glowing orange Brandly curtain loader, eased percentage counter, animated logo draw, staggered white nav and serif-sans headline reveal, circuit frame pulses and an ember-gradient bottom glow.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'Plain HTML + Vanilla JavaScript',
    styling: 'Scoped CSS + Google Fonts',
    animation: 'Curtain preloader + staggered CSS reveals + SVG pulse',
    isPro: false,
    liveDemoUrl: '/assets/build-sections/brandly-preloader-hero/index.html',
    previewGradient: 'from-[#050505] via-[#1a0a04] to-[#ff8a2b]',
    accentColor: '#F2540B',
    stats: { pages: 1, rating: 5, downloads: '0' },
    features: [
      'Single self-contained HTML file with inline CSS, SVG decor and a requestAnimationFrame percentage loader held to a 2.6s minimum.',
      'Top and bottom charcoal curtains split open on a glowing orange hairline once the page and fonts are ready.',
      'Brand mark draws stroke-by-stroke, fills, pops an orange dot and letters rise into the centered Brandly wordmark.',
      'Large corner percentage counter eases to 100 with tabular numerals and an 8s safety timeout that never traps the visitor.',
      'White floating navigation drops in with brand glyph, services links, My templates shortcut and Figma-style View Works button.',
      'Two-line premium headline reveals with Instrument Serif italics, availability pill shimmer, description and Book a call CTA.',
      'Animated circuit traces, dotted ticks, side frame diagonals and a breathing ember glow complete the full-viewport hero.',
    ],
    promptPreview: `Recreate the supplied Brandly Preloader Hero as one self-contained HTML file with inline CSS, SVG decoration and vanilla JavaScript. Build a full-viewport rounded hero on #050505 with a black-to-ember gradient, a fixed Brandly preloader that eases a large corner percentage to 100 over at least 2.6s, draws and fills a custom brand glyph, rises the Brandly letters, then splits top and bottom 50.5% charcoal curtains apart on a glowing orange hairline. Hold all hero animations paused until the curtains open, then drop in a centered white navigation with brand mark, Services/Pricings/Reviews/About Us links, My templates shortcut and a View Works button. Reveal a New availability badge with shimmer, a two-line premium design headline using Instrument Serif italics, supporting designer copy, a Book a call CTA and a bottom-right social cluster. Add SVG frame diagonals, dotted ticks, circuit traces with traveling white pulses, a breathing bottom glow, responsive nav collapsing at 720px and a reduced-motion fallback. Preserve the exact markup, styles and script provided in the template source.`,
  },
  {
    id: 'magusd',
    title: 'MagUSD',
    previewImage: '/assets/template-previews/magusd.png',
    previewVideo: '/assets/template-previews/MagUSD.webm',
    description: 'MagUSD - Beyond Stablecoin: production-grade developer landing page with a full-viewport animated cobalt atmospheric background, centered glass navigation, announcement pill, SDK terminal with staged typing animation, hover-only replay/copy controls, and a monochrome partner logo strip. Live Demo Reference: https://ai.studio/apps/3ccdb49b-8cd6-460a-81ea-07ae324058eb',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS v4',
    animation: 'Staged Terminal Typing + Pointer Parallax',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/3ccdb49b-8cd6-460a-81ea-07ae324058eb',
    previewGradient: 'from-[#020711] via-[#10295A] to-[#167BFF]',
    accentColor: '#167BFF',
    stats: { pages: 1, rating: 5, downloads: '2.4k' },
    features: [
      'Full-viewport #020711 canvas with 7 layered cobalt radial glows, GPU-only transform/opacity animation and reduced-motion fallback',
      'Centered 840px transparent navigation with yellow-green geometric MagUSD emblem and dark glass mobile drawer',
      'Hero stack with New pill, Beyond Stablecoin heading, SDK description and two pill CTAs',
      'Developer terminal with 14 numbered rows, character-by-character npm install typing and blinking cursor',
      'Hover-only replay and copy controls plus mask-image bottom fade into the atmospheric background',
      'Eight monochrome partner logos with hidden-scrollbar mobile strip and desktop single-row layout',
      'Contextual dark-glass action modal with email validation, quickstart command copy and architecture metrics',
    ],
    promptPreview: `Part 1: Detailed Prompt to Rebuild the Exact Website\n\nBuild a responsive, production-grade React + TypeScript + Tailwind CSS v4 landing page for MagUSD ("Beyond Stablecoin"). Follow every visual, typographic, color, motion and structural specification below without adding extra sections, pricing cards, dashboards or unrelated elements.\n\nLive Demo Reference: https://ai.studio/apps/3ccdb49b-8cd6-460a-81ea-07ae324058eb\n\n1. TYPOGRAPHY & THEME FOUNDATION\n- Google Fonts: DM Sans (300/400/500/600/700) for UI and display, JetBrains Mono (400/500) for terminal code.\n- Base background #020711, foreground #FFFFFF, overflow-x hidden.\n- Selection highlight rgba(22, 123, 255, 0.30).\n\n2. FULL-VIEWPORT ANIMATED ATMOSPHERIC BACKGROUND\n- Fixed full-screen #020711 container with inset-[-24px] parallax wrapper (transition-transform duration-300 ease-out), desktop pointer max +/-10px X and +/-8px Y.\n- Seven overlapping layers, animating transform and opacity only, never blur radius:\n  1) Top midnight shadow h-[260px], linear-gradient(180deg, #01040B 0%, #020814 48%, rgba(2,10,26,0) 100%).\n  2) Primary central cobalt radial glow left-1/2 top-[13%] w-[1120px] h-[560px] blur(36px), radial-gradient(ellipse 56% 52% at 50% 44%, rgba(16,106,240,0.44) 0%, rgba(8,72,185,0.34) 38%, rgba(5,45,113,0.18) 66%, rgba(2,7,17,0) 100%), 15s pulse scale 1 -> 1.06, translateY -8px, opacity 0.92 -> 1.\n  3) Secondary inner luminous blue glow w-[760px] h-[360px] blur(42px), rgba(22,123,255,0.32) fading out, 12s pulse.\n  4) Lower-left blue-white bloom -left-[6%] bottom-[-6%] w-[680px] h-[520px] blur(54px), 18s drift translate3d(26px,-10px,0).\n  5) Lower-right blue-white bloom -right-[6%] bottom-[-6%] w-[680px] h-[520px] blur(54px), 21s drift translate3d(-26px,-12px,0).\n  6) Lower-center electric-blue terminal glow bottom-[-8%] left-1/2 w-[960px] h-[440px] blur(46px), rgba(14,108,246,0.56) -> rgba(8,72,185,0.34) -> transparent.\n  7) Edge vignette to #01040A at 88% opacity plus 150px bottom haze rgba(4,15,38,0.78).\n\n3. TOP NAVIGATION\n- Centered transparent bar pt-[12px] max-w-[840px] h-[42px], no full-width background.\n- Left: 15x15 SVG with two vertically offset slanted #E8F54A bars + "MagUSD" at 12.5px font-semibold tracking-[-0.01em].\n- Center links in exact order Product, Docs, Customers, Resources, Partners, Pricing at 11px #E6ECF6/90, hover white, gap-[26px] lg:gap-[28px], hidden on mobile behind hamburger.\n- Right: Sign in link, Request Demo white pill w-[95px] h-[31px], Try for Free dark translucent pill w-[86px] h-[31px], both hover:scale-[1.02].\n- Mobile: compact Try for Free button plus dark glass grid drawer.\n\n4. HERO STACK (1200x786 desktop baseline)\n- Main pt-[64px] sm:pt-[84px] md:pt-[101px] below the 54px header.\n- Announcement pill h-[23px] min-w-[160px] rounded-full border-[#75AEFF]/[0.22] bg-[#10295A]/55 with New mini-pill and text Earn with MagUSD Portal! and 0 0 22px rgba(22,123,255,0.2) glow.\n- h1 "Beyond Stablecoin" mt-[13px] text-[38px] sm:text-[52px] md:text-[66px] font-light leading-[1.0] tracking-[-0.028em].\n- Description mt-[22px] max-w-[590px] text-[12.5px] sm:text-[13px] leading-[19px] text-[#B1B8C6].\n- CTA mt-[27px] gap-[10px]: Try MagUSD white pill w-[98px] h-[31px], How it works blue translucent pill w-[92px] h-[31px].\n- Hero text parallax +/-1.4px X and +/-1px Y, terminal parallax +/-2.5px X and +/-2px Y.\n\n5. DEVELOPER TERMINAL WINDOW\n- Centered mt-[30px] max-w-[552px] with three blurred radial blue halos behind it.\n- Outer bezel h-[410px] sm:h-[435px] md:h-[max(435px,calc(100vh-360px))] rounded-[23px] p-[6px], gradient border rgba(42,130,255,0.56) fading to 0.02, blue box-shadow, mask-image fade from 1 at 52% to 0 at 100%.\n- Inner panel #0B0C0F rounded-[18px] px-[22px] pt-[30px] sm:px-[30px] sm:pt-[34px] with 1px radial top sheen rgba(117,174,255,0.45).\n- Hover-only Replay and Copy controls, opacity-0 at rest.\n- JetBrains Mono 11.5px sm:12px leading-[22px], 22px rows, line numbers 1-14 with two blank spacers.\n- Rows: Last login: Fri May 23, 2025 22:15:47 on console; * npm install @magsadfi/core (typed at 38ms/char); + @magsadfi/core@1.1.15.5; added 23 packages, and audited 25 packages; const magsdfAccount = await magsdfAccount.fromPrivateKey({ privateKey, chainId, config }); blank; const principal = "500"; // 500 magUSD; const txHash = await magsdfAccount.lend({ principal }); blinking cursor; // recipient,.\n- Staged sequence: 0-800ms terminal enters, 450ms line 1, 950ms typed command, 2250/2600ms lines 3-4, 3000ms+ lines 5-14 every 145ms, cursor stays on line 13.\n- prefers-reduced-motion: disable all animations and parallax, render final state immediately.\n\n6. BOTTOM PARTNER LOGO STRIP\n- md:absolute inset-x-0 bottom-[14px] z-30 max-w-[1128px] text-white/90, monochrome inline SVGs in exact order: git, npm, Lucidchart, wrike, jQuery, openstack, servicenow, Paysafe:.\n- Horizontal scroll with hidden scrollbar on mobile, evenly spaced single row on desktop.\n\n7. INTERACTIVE CLICK HANDLING\n- Clicking any nav link, Sign in, Request Demo, Try for Free, announcement pill, Try MagUSD or How it works opens a dark-glass modal bg-[#080D18]/95 border-[#75AEFF]/25 rounded-[20px].\n- Contextual copy: email form with validation and confirmation state, install-command quickstart with copy button, or architecture metrics.\n- Closable via Escape key, backdrop click or close button.\n\nPart 2: Exact Source Code\nUse the exact production TSX source embedded in this template. Do not add extra sections, do not remove existing functionality, and preserve all class strings, colours, timings and interaction logic byte for byte.`,
  },
  {
    id: 'plasmaone',
    title: 'PlasmaOne',
    previewImage: '/assets/template-previews/plasmaone.png',
    previewVideo: '/assets/template-previews/PlasmaOne.webm',
    description: 'PlasmaOne - The One app for your money: minimalist Web3 fintech landing page with a matte black interactive payment card, Cloudinary rocky coastal image backdrop, dual validated waitlist forms, card edition switcher, and subtle editorial motion.',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS v4 + Scoped CSS',
    animation: 'Card Tilt + Scoped Keyframe Loops + Pointer Parallax',
    isPro: false,
    previewGradient: 'from-[#EAEAE7] via-[#D8D8D4] to-[#8C918D]',
    accentColor: '#7CC9B0',
    stats: { pages: 1, rating: 5, downloads: '0' },
    features: [
      'Warm #EAEAE7 editorial canvas with a breathing 15s radial atmosphere, scoped #top styles, and a 735x462 desktop unit capped at --u 2.2px',
      'Metallic radial PlasmaOne logo with 18 spokes, split Plasma/One wordmark, and header CTA that scrolls to and focuses the hero email input',
      'First-fold hero with exact headline, validated waitlist form with mint security badge, and 4% / 150+ / 10%+ benefits row',
      'Interactive matte black payment card with pointer tilt, EMV chip sweep, 30-stroke radial emblem, inside-card sheen and wave, concentric arcs, orbiting 1px rim, ground shadow, and click-lock preview',
      'Bottom panoramic Cloudinary rocky coastal image (object-[center_72%]) with a 0/14/30 top gradient mask, 6.5s water shimmer, and +/-3px mouse parallax',
      'max-w-[920px] capabilities and card edition sections with a 3-column hairline grid, 300px metal/virtual card switcher, second validated form, and minimal footer',
      'Reduced-motion support, aria labels, aria-live status messages, visible focus outlines, and no live link button',
    ],
    promptPreview: `Part 1: Full Detailed Prompt to Rebuild the Exact Website

Recreate the exact PlasmaOne fintech landing page using React, TypeScript, and Tailwind CSS v4. Follow every visual, structural, typographic, spacing, layer, and interactive detail below without modernizing or redesigning.

1. COLOR PALETTE & ATMOSPHERE
- Page canvas: #EAEAE7 (warm-neutral off-white). Primary ink: #111111. Highlighted "One" and muted indices: #767E85. Secondary/footer text: #686C70 / #5E6266. Solid black buttons: #080808 (hover #1D1D1D, active #000000).
- Matte card gradient: linear-gradient(138deg, #212122 0%, #131314 38%, #0c0c0d 72%, #151516 100%). Hairline borders: 1px solid rgba(0,0,0,0.08). Mint security badge: #E6F6F0 fill, #9EDCC7 stroke, #3DA885 arc, #7CC9B0 accent.
- Atmospheric layer (z-0): full-bleed radial gradient radial-gradient(75% 55% at 50% 34%, rgba(255,255,255,0.32) 0%, rgba(234,234,231,0) 72%), breathing in opacity over 15s.

2. TYPOGRAPHY & PROPORTIONAL VIEWPORT SCALING
- Fonts: DM Sans and Plus Jakarta Sans (300..600) via Google Fonts, then Helvetica Neue/Arial/sans-serif.
- Desktop/tablet unit based on a 735x462 reference: --u: clamp(0.86px, min(calc(100vw / 735), calc(100vh / 462)), 2.2px). Mobile (<640px) uses fixed legible sizes.
- Clean unbolded light/regular display weights (400/300), tracking -0.03em, tabular-nums for all metrics.

3. LAYER STRUCTURE & FIRST-FOLD HERO (100vh)
- Relative min-h-screen flex-col overflow-hidden hero. Layer 2 z-0 atmosphere, Layer 3 z-10 bottom landscape, Layer 6 z-30 header, Layers 4/5/6 z-20 centered column.

4. TOP NAVIGATION
- Transparent full-width header with 1px rgba(0,0,0,0.08) bottom border. Desktop height calc(35*--u), px calc(40*--u)/calc(38*--u); mobile 52px px-5.
- Left metallic radial silver disc with dark crescent and 18 spokes + split Plasma (#141414, 400) / One (#383B3E, 300) wordmark. Right sharp "Join the waitlist" button that smooth-scrolls to and focuses the hero email input. No extra nav links.

5. HERO TEXT, WAITLIST FORM & BENEFITS
- H1 "The One app for / your money" centered at calc(40*--u), max-w calc(340*--u), weight 400.
- Inline form w calc(205*--u) h calc(26*--u), white input with mint circular badge, flush black submit calc(66*--u), quiet inline validation (#9e3330 error / #206b53 success).
- Supporting text "Secure early access and unlock unique rewards." and benefits row "4% Cash back | 150+ Countries covered | 10%+ Yield" with 1px hairline dividers.

6. FLOATING INTERACTIVE MATTE-BLACK PAYMENT CARD
- Centered w calc(219*--u) h calc(138*--u), radius calc(8*--u); mobile 260x164px rounded-[10px]. Ground shadow pill pulsing with a 7.5s idle float (-3px Y, 0.55deg Z).
- Matte gradient, top-right sheen, feTurbulence micro-grain at 3.5%, silver EMV chip, 30-stroke radial emblem.
- Hover/pointer/tap: 3D tilt rotateX +/-4.5deg rotateY +/-5.5deg, inside-card cursor sheen, diagonal wave sweep, concentric arcs around the emblem, emblem rotate 24deg scale 1.04, two 1px border mask overlays (cursor rim + 4.5s conic gleam). All effects clipped strictly inside the card border. Click/Enter/Space locks the preview.

7. BOTTOM ROCKY LANDSCAPE
- Absolute bottom-0 inset-x-0 z-10. Height max(calc(142*--u), 22vh) desktop; mobile 155px.
- Cloudinary URL: https://res.cloudinary.com/dgqd54pbl/image/upload/v1795585901/be227430-cfc2-44eb-89c5-dc2ffaf0a1ae_hbgoyn.jpg
- w-full h-full object-cover object-[center_72%] with top-edge mask linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.55) 14%, #000000 30%). Water shimmer overlay 6.5s and +/-3px mouse parallax.

8. SECTION 2: MINIMAL CAPABILITIES STRIP
- Full-width #EAEAE7 with border-t, max-w-[920px] centered, py-20 sm:py-28. H2 "Built for borderless money" (28/38px, weight 400, -0.03em). 3-column grid with 1px vertical hairlines: 01/4% Cash back, 02/150+ Countries, 03/10%+ Yield.

9. SECTION 3: CARD EDITION SWITCHER, SECOND WAITLIST & FOOTER
- max-w-[920px] centered 2-column grid. Left: interactive card preview max-w-[300px] aspect-[219/138] with chip, emblem, sheen, wave, tilt and 1px rim; square-corner Metal/Virtual toggle. Right: "One card everywhere" H2, one-line copy, matching waitlist form h-[38px] max-w-[300px].
- Minimal footer with Plasma/One lockup and "© 2026 PlasmaOne".

10. ACCESSIBILITY
- Respect prefers-reduced-motion: reduce (disable float, shimmer, orbit, tilt). Accessible labels, aria-live status messages, visible keyboard focus outlines.

Part 2: Complete exact TSX source code is embedded as this template's production source.`,
  },
  {
    "id": "2586-labs",
    "previewImage": "/assets/template-previews/2586 Labs.png",
    "previewVideo": "/assets/template-previews/2586 Labs.webm",
    "title": "2586 Labs",
    "description": "Minimalist editorial landing page for 2586 Labs featuring an isometric 3D extruded gold slab, blueprint technical guides, floating announcement note, split builder cards, and kinetic curved text.",
    "category": "Agency & Portfolio",
    "badge": "NEW",
    "framework": "React 19 (TypeScript)",
    "styling": "Tailwind CSS",
    "animation": "Isometric 3D Parallax & Kinetic SVG Arc",
    "isPro": false,
    "liveDemoUrl": "https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3",
    "githubUrl": "https://github.com/ui-hub/2586-labs",
    "previewGradient": "from-[#F8F3E5] via-[#FED536] to-[#111111]",
    "accentColor": "#F6D238",
    "stats": {
      "pages": 1,
      "rating": 5,
      "downloads": "3.9k"
    },
    "features": [
      "Warm editorial cream canvas (#F8F3E5) with subtle 24px radial dot grid paper texture",
      "Top technical navbar with 30x30 black badge, pulsing hiring indicator, and status ping",
      "Isometric 3D extruded gold & yellow slab with 28 micro-sliced bevel layers and layered numerals",
      "Blueprint technical guides with 30° dashed lines, crosshair vertices, and millimeter callouts",
      "Floating yellow announcement note ($2.5M fundraise) with dismissal and restore button",
      "Two-column black split information panel for Devfolio (01) and Fold (02) with custom line art",
      "Bottom kinetic SVG textPath curved typography scrolling along a mathematical bezier arc"
    ],
    "promptPreview": "# Minimalist Editorial Landing Page for 2586 Labs\nLive Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3\n\nYou are an expert design technologist and senior frontend engineer. Your task is to build an exact, pixel-accurate recreation of the minimalist editorial website landing page and footer for \"2586 Labs\" using React, TypeScript, Tailwind CSS, and Motion (Framer Motion).\n\nThe page must strictly adhere to the following visual design system, mathematical proportions, SVG geometry, animations, and typography specifications:\n\n================================================================================\n1. DESIGN SYSTEM & TOKENS\n================================================================================\n- Background: #F8F3E5 (warm editorial cream paper)\n- Paper Texture: Radial grid pattern radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0) with 24px × 24px grid size.\n- Primary Black: #111111 (deep neutral charcoal-black)\n- Card Surface Black: #111111 with border #262626 (1px)\n- Contrast White: #FAFAF8 / #FFFFFF\n- Yellow Accent: #F6D238 / #FED536 (canary gold)\n- Shaded Yellow: #D49C0A to #9C6F00 (for 3D bevels and extrusions)\n- Technical Hairlines: #6A665D / #8A8478 / #2A2A2A\n- Blueprint Dashed Lines: #262626 (0.8px width, dasharray 4 4)\n- Fonts: Primary Sans ('Inter'), Display Sans ('Plus Jakarta Sans'), Technical Monospace ('JetBrains Mono')\n\n================================================================================\n2. COMPONENT ARCHITECTURE & EXACT PRODUCTION CODE\n================================================================================\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n",
    "toolPrompts": {
      "advance": "MATHEMATICAL & TECHNICAL SPECIFICATION: 2586 LABS MINIMALIST EDITORIAL HERO & FOOTER\nLive Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3\n\n1. Isometric Slab & Numerals Extrusion Matrix:\n   - Matrix: matrix(0.866 0.5 -0.866 0.5 0 0) [30° Isometric Transformation].\n   - Bevel Slices: 28 discrete rounded rectangles (304x304, rx=32) stacked with dy: 1.35px from deep gold #9C6F00 to canary gold #FED736.\n   - Numerals Slices: 8 depth layers for stacked \"25\" and \"86\" with dy: -1.0px to -11.5px, capped with pure white #FFFFFF surface and feDropShadow.\n2. Blueprint Geometries:\n   - SVG ViewBox: 0 0 760 520, outer dashed bounding box (165,135) to (595,365), crosshair cardinal points with #F9C71D vertex dots.\n   - Ambient Floor Shadow: Dual radial ellipses at cy=424 and cy=410 with stops from rgba(30, 25, 15, 0.28) down to 0.\n3. Kinetic Curved Text:\n   - Quadratic Bezier textPath: M -300 240 Q 720 -30 1740 240, 56px Plus Jakarta Sans bold uppercase at 0.08 opacity.\n\nProduction Implementation:\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n",
      "antigravity": "[Antigravity Agent Blueprint]\nTask: Deploy production 2586 Labs minimalist editorial hero and footer section.\nTech Stack: React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion.\nLive Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3\n\nExact Production Implementation:\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n",
      "claude": "You are an expert React, TypeScript, Tailwind CSS, and Framer Motion engineer.\nBuild the complete minimalist editorial landing page and footer for \"2586 Labs\" matching:\n- Live Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3\n- Features: Top technical navbar, isometric 3D extruded hero block, editorial heading and copy, floating yellow announcement note, two-column black split information panel for Devfolio & Fold, and bottom kinetic curved typography.\n\nExact Component Implementation:\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n",
      "cursor": "/* Cursor AI Rules: 2586 Labs Minimalist Editorial Landing Page */\n/* Live Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3 */\n/* Stack: React 19, TypeScript, Tailwind CSS, Lucide Icons, Framer Motion */\n\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n",
      "lovable": "Create an exact recreation of the 2586 Labs minimalist editorial landing page with:\n1. Warm editorial cream background (#F8F3E5) with subtle 24px radial dot grid.\n2. Top technical navbar with 30x30 logo badge, pulsing hiring indicator, and email button.\n3. Isometric 3D extruded slab with 28 micro-sliced gold bevel layers and 3D numerals (\"25\" over \"86\").\n4. Editorial heading \"Definitely not a cult\" and description copy.\n5. Floating yellow announcement card with dismiss and restore controls.\n6. Two-column black split information panel for 01. Devfolio and 02. Fold.\n7. Bottom kinetic curved SVG textPath watermark arc.\nLive Demo Reference: https://ai.studio/apps/ac55e8ee-727b-472f-8e8c-cb0549ef2de3\n\nExact Code:\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { motion, AnimatePresence, useReducedMotion } from 'framer-motion';\nimport { ArrowUpRight, X, RotateCcw } from 'lucide-react';\n\n// ============================================================================\n// 1. BOTTOM CURVED TYPOGRAPHY (Kinetic SVG TextPath Arc)\n// ============================================================================\ninterface BottomCurvedTextProps {\n  parallaxX: number;\n}\n\nexport const BottomCurvedText: React.FC<BottomCurvedTextProps> = ({ parallaxX }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [offset, setOffset] = useState(0);\n\n  useEffect(() => {\n    if (shouldReduceMotion) return;\n\n    let animId: number;\n    let start: number | null = null;\n    const speed = 0.015;\n\n    const animate = (timestamp: number) => {\n      if (!start) start = timestamp;\n      const elapsed = timestamp - start;\n      setOffset((elapsed * speed) % 1000);\n      animId = requestAnimationFrame(animate);\n    };\n\n    animId = requestAnimationFrame(animate);\n    return () => cancelAnimationFrame(animId);\n  }, [shouldReduceMotion]);\n\n  return (\n    <div\n      className=\"w-full overflow-hidden pointer-events-none select-none relative -mt-4 sm:-mt-6 pb-2\"\n      style={{\n        transform: `translate3d(${parallaxX * 1.5}px, 0, 0)`,\n      }}\n      aria-hidden=\"true\"\n    >\n      <svg\n        viewBox=\"0 0 1440 220\"\n        className=\"w-full h-[120px] sm:h-[160px] md:h-[190px] overflow-visible\"\n        fill=\"none\"\n        xmlns=\"http://www.w3.org/2000/svg\"\n      >\n        <defs>\n          <path id=\"textArcCurve\" d=\"M -300 240 Q 720 -30 1740 240\" />\n        </defs>\n\n        <text\n          fill=\"#111111\"\n          opacity=\"0.08\"\n          style={{\n            fontFamily: \"'Plus Jakarta Sans', 'Inter', sans-serif\",\n            fontWeight: 800,\n            fontSize: '56px',\n            letterSpacing: '0.14em',\n            textTransform: 'uppercase',\n          }}\n        >\n          <textPath\n            href=\"#textArcCurve\"\n            startOffset={shouldReduceMotion ? '10%' : `${15 - (offset % 800) / 16}%`}\n          >\n            PUT BACK GIVING BACK TO THE BUILDERS • 2586 LABS • DEFINITELY NOT A CULT • GO BACK AGAIN • PUT BACK GIVING\n          </textPath>\n        </text>\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 2. TWO-COLUMN BLACK SPLIT PANEL\n// ============================================================================\ninterface SplitPanelProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const SplitPanel: React.FC<SplitPanelProps> = ({ parallaxX, parallaxY }) => {\n  return (\n    <div\n      className=\"relative z-10 w-full max-w-[690px] mx-auto bg-[#111111] rounded-[10px] sm:rounded-[12px] border border-[#262626] shadow-[0_18px_40px_-15px_rgba(0,0,0,0.35)] overflow-hidden transition-transform duration-200\"\n      style={{\n        transform: `translate3d(${parallaxX * 2}px, ${parallaxY * 1.5}px, 0)`,\n      }}\n    >\n      <div className=\"absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#ffffff_0.6px,transparent_0.6px)] [background-size:16px_16px]\" />\n\n      <div className=\"grid grid-cols-1 md:grid-cols-2 relative\">\n        {/* Column 01: Devfolio */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative border-b md:border-b-0 md:border-r border-[#2A2A2A]\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              01.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are creating a vibrant builder ecosystem with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Devfolio.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://devfolio.co\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">devfolio.co</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <path d=\"M 52 24 C 86 16, 120 40, 124 74 C 126 94, 110 106, 88 106 C 64 106, 44 94, 42 74 Z\" stroke=\"#404040\" />\n              <path d=\"M 52 24 C 66 40, 70 70, 48 98\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 48 98 C 76 102, 110 96, 116 78 C 120 54, 94 32, 64 28\" stroke=\"#4C4C4C\" />\n              <path d=\"M 54 36 C 80 40, 102 56, 106 76\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 56 46 C 78 50, 96 64, 100 80\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 58 56 C 76 60, 90 72, 94 84\" stroke=\"#383838\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 98 L 48 102 L 56 104\" stroke=\"#606060\" />\n              <ellipse cx=\"80\" cy=\"108\" rx=\"42\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n\n        {/* Column 02: Fold */}\n        <div className=\"p-6 sm:p-8 flex flex-col justify-between min-h-[330px] sm:min-h-[360px] relative\">\n          <div>\n            <span className=\"font-mono text-[10.5px] text-[#6A6A6A] font-semibold tracking-wider\">\n              02.\n            </span>\n            <h2 className=\"mt-3.5 text-[#FAFAF8] text-[17.5px] sm:text-[19px] font-semibold leading-[1.3] tracking-tight max-w-[270px]\">\n              We are making personal finance delightful, simple and easy with{' '}\n              <span className=\"text-white font-bold underline decoration-[#444444] underline-offset-4\">\n                Fold.\n              </span>\n            </h2>\n\n            <div className=\"mt-4.5\">\n              <a\n                href=\"https://fold.money\"\n                target=\"_blank\"\n                rel=\"noreferrer\"\n                className=\"inline-flex items-center gap-1 bg-[#FAFAF8] hover:bg-neutral-200 active:bg-neutral-300 text-[#111111] text-[10.5px] font-semibold px-3.5 py-1 rounded-full transition-all duration-150 shadow-xs hover:shadow-sm group cursor-pointer\"\n              >\n                <span className=\"tracking-tight\">fold.money</span>\n                <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n              </a>\n            </div>\n          </div>\n\n          <div className=\"mt-4 flex justify-center items-center w-full h-[120px] sm:h-[135px] select-none pointer-events-none opacity-75 hover:opacity-100 transition-opacity\">\n            <svg\n              viewBox=\"0 0 160 120\"\n              className=\"w-[140px] h-[105px] overflow-visible\"\n              fill=\"none\"\n              stroke=\"#555555\"\n              strokeWidth=\"0.9\"\n              strokeLinecap=\"round\"\n              strokeLinejoin=\"round\"\n            >\n              <circle cx=\"80\" cy=\"62\" r=\"44\" stroke=\"#4C4C4C\" strokeWidth=\"1\" />\n              <path d=\"M 80 18 C 102 18, 118 36, 118 58 C 118 78, 102 96, 88 102 C 76 96, 68 76, 76 54 C 80 42, 88 32, 80 18 Z\" stroke=\"#666666\" strokeWidth=\"1.1\" />\n              <path d=\"M 84 32 C 96 42, 104 56, 104 70 C 104 82, 94 94, 84 98\" stroke=\"#444444\" strokeWidth=\"0.75\" />\n              <path d=\"M 44 48 C 50 42, 60 40, 70 42\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <path d=\"M 40 58 C 48 52, 58 50, 68 52\" stroke=\"#363636\" strokeWidth=\"0.6\" />\n              <ellipse cx=\"80\" cy=\"110\" rx=\"38\" ry=\"4\" fill=\"#0A0A0A\" opacity=\"0.6\" />\n            </svg>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. FLOATING YELLOW ANNOUNCEMENT NOTE\n// ============================================================================\ninterface YellowCardProps {\n  parallaxX: number;\n  parallaxY: number;\n}\n\nexport const YellowCard: React.FC<YellowCardProps> = ({ parallaxX, parallaxY }) => {\n  const [isVisible, setIsVisible] = useState(true);\n\n  if (!isVisible) {\n    return (\n      <div className=\"relative z-20 flex justify-center -mb-3\">\n        <button\n          type=\"button\"\n          onClick={() => setIsVisible(true)}\n          className=\"flex items-center gap-1.5 bg-[#F6D238] hover:bg-[#ebcb35] text-[#111111] text-[9.5px] font-semibold px-2.5 py-1 rounded-full shadow-sm cursor-pointer transition-transform hover:scale-105\"\n        >\n          <RotateCcw className=\"w-2.5 h-2.5\" />\n          <span>Show announcement ($2.5M note)</span>\n        </button>\n      </div>\n    );\n  }\n\n  return (\n    <AnimatePresence>\n      <motion.div\n        initial={{ opacity: 0, y: 8, scale: 0.98 }}\n        animate={{ opacity: 1, y: 0, scale: 1 }}\n        exit={{ opacity: 0, y: -8, scale: 0.95 }}\n        style={{\n          transform: `translate3d(${parallaxX * 4}px, ${parallaxY * 3}px, 0)`,\n        }}\n        transition={{ type: 'spring', stiffness: 200, damping: 25 }}\n        className=\"relative z-20 w-full max-w-[325px] sm:max-w-[340px] mx-auto bg-[#F6D238] rounded-[7px] p-3 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.18)] select-none border border-[#E5BE22]/60\"\n      >\n        <div className=\"flex items-center justify-between text-[#111111] pb-1 mb-1.5 border-b border-[#111111]/10\">\n          <div className=\"flex items-center gap-1.5 text-[8.5px] font-semibold tracking-wide\">\n            <span className=\"inline-flex items-center gap-1 bg-[#111111] text-white px-1.5 py-[1px] rounded-[3px] text-[7.5px] font-mono uppercase tracking-wider\">\n              <span className=\"w-1 h-1 rounded-full bg-[#F6D238] animate-pulse\" />\n              NOTE\n            </span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"font-mono text-[8px] opacity-75\">MAY '23</span>\n            <span className=\"opacity-40\">•</span>\n            <span className=\"uppercase text-[8px] tracking-wider opacity-85 font-mono\">ANNOUNCEMENT</span>\n          </div>\n\n          <button\n            type=\"button\"\n            onClick={() => setIsVisible(false)}\n            className=\"w-4 h-4 rounded-full flex items-center justify-center hover:bg-[#111111]/15 active:bg-[#111111]/25 text-[#111111] transition-colors cursor-pointer\"\n            aria-label=\"Dismiss note\"\n          >\n            <X className=\"w-2.5 h-2.5 stroke-[2.5]\" />\n          </button>\n        </div>\n\n        <p className=\"text-[#111111] text-[11px] leading-[1.35] font-medium tracking-tight\">\n          We have raised $2.5M to build stellar personal finance products for India\n        </p>\n      </motion.div>\n    </AnimatePresence>\n  );\n};\n\n// ============================================================================\n// 4. CENTER ISOMETRIC 3D OBJECT (THE HERO PIECE - 100% PRESERVED)\n// ============================================================================\nexport interface IsometricBlockProps {\n  mouseX?: number;\n  mouseY?: number;\n}\n\nexport const IsometricBlock: React.FC<IsometricBlockProps> = ({ mouseX = 0, mouseY = 0 }) => {\n  const shouldReduceMotion = useReducedMotion();\n  const [isHovered, setIsHovered] = useState(false);\n\n  // Parallax offsets (enhanced response on hover)\n  const tiltX = shouldReduceMotion ? 0 : mouseY * -8 + (isHovered ? -4 : 0);\n  const tiltY = shouldReduceMotion ? 0 : mouseX * 9 + (isHovered ? 3 : 0);\n  const liftY = isHovered ? -8 : 0;\n\n  // Generate smooth 3D yellow slab extrusion slices\n  // Extruding 36px in depth from base to top\n  const slabSlicesCount = 28;\n  const slabSlices = Array.from({ length: slabSlicesCount }, (_, i) => {\n    const progress = i / (slabSlicesCount - 1); // 0 at bottom, 1 at top\n    const yOffset = (1 - progress) * 38; // 38px down at bottom, 0 at top\n    return {\n      index: i,\n      yOffset,\n      progress,\n    };\n  });\n\n  // Numerals 3D extrusion slices (from base on plate up by 12px normal to surface)\n  const numeralExtrusionLevels = [\n    { dy: -1.0, color: '#525250', stroke: '#525250', width: 3.5 },\n    { dy: -2.5, color: '#686865', stroke: '#686865', width: 3.2 },\n    { dy: -4.0, color: '#7E7E7B', stroke: '#7E7E7B', width: 3.0 },\n    { dy: -5.5, color: '#959592', stroke: '#959592', width: 2.8 },\n    { dy: -7.0, color: '#ACACA9', stroke: '#ACACA9', width: 2.5 },\n    { dy: -8.5, color: '#C3C3C0', stroke: '#C3C3C0', width: 2.2 },\n    { dy: -10.0, color: '#D9D9D7', stroke: '#D9D9D7', width: 1.8 },\n    { dy: -11.5, color: '#EEEEEC', stroke: '#EEEEEC', width: 1.5 },\n  ];\n\n  return (\n    <div className=\"relative w-full max-w-[620px] sm:max-w-[700px] md:max-w-[760px] h-[340px] sm:h-[400px] md:h-[450px] mx-auto flex items-center justify-center select-none py-1\">\n      <motion.div\n        className=\"relative w-full h-full flex items-center justify-center cursor-pointer\"\n        onMouseEnter={() => setIsHovered(true)}\n        onMouseLeave={() => setIsHovered(false)}\n        animate={{\n          y: shouldReduceMotion ? 0 : [0, -10, 0],\n          rotateX: tiltX,\n          rotateY: tiltY,\n        }}\n        transition={{\n          y: {\n            repeat: Infinity,\n            duration: 5.8,\n            ease: 'easeInOut',\n          },\n          rotateX: { type: 'spring', stiffness: 140, damping: 22 },\n          rotateY: { type: 'spring', stiffness: 140, damping: 22 },\n        }}\n        style={{\n          transformStyle: 'preserve-3d',\n          perspective: 1400,\n        }}\n      >\n        <svg\n          viewBox=\"0 0 760 520\"\n          className=\"w-full h-full overflow-visible drop-shadow-sm transition-transform duration-300\"\n          fill=\"none\"\n          xmlns=\"http://www.w3.org/2000/svg\"\n        >\n          <defs>\n            {/* Ambient diffuse floor shadow */}\n            <radialGradient id=\"floorShadowWide\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#1E190F\" stopOpacity=\"0.28\" />\n              <stop offset=\"45%\" stopColor=\"#1E190F\" stopOpacity=\"0.14\" />\n              <stop offset=\"85%\" stopColor=\"#1E190F\" stopOpacity=\"0.03\" />\n              <stop offset=\"100%\" stopColor=\"#1E190F\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Dense contact shadow under the slab */}\n            <radialGradient id=\"floorShadowCore\" cx=\"50%\" cy=\"50%\" r=\"50%\">\n              <stop offset=\"0%\" stopColor=\"#0F0C07\" stopOpacity=\"0.4\" />\n              <stop offset=\"60%\" stopColor=\"#0F0C07\" stopOpacity=\"0.18\" />\n              <stop offset=\"100%\" stopColor=\"#0F0C07\" stopOpacity=\"0\" />\n            </radialGradient>\n\n            {/* Yellow slab left lit face gradient */}\n            <linearGradient id=\"yellowLeftLit\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#FED736\" />\n              <stop offset=\"50%\" stopColor=\"#F9C71D\" />\n              <stop offset=\"100%\" stopColor=\"#E5B20B\" />\n            </linearGradient>\n\n            {/* Yellow slab right shaded face gradient */}\n            <linearGradient id=\"yellowRightShaded\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#E2AE11\" />\n              <stop offset=\"50%\" stopColor=\"#C99405\" />\n              <stop offset=\"100%\" stopColor=\"#A87900\" />\n            </linearGradient>\n\n            {/* Top black face matte sheen */}\n            <linearGradient id=\"matteBlackPlate\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n              <stop offset=\"0%\" stopColor=\"#222222\" />\n              <stop offset=\"40%\" stopColor=\"#191919\" />\n              <stop offset=\"100%\" stopColor=\"#101010\" />\n            </linearGradient>\n\n            {/* Drop shadow filter for numerals */}\n            <filter id=\"numeralShadow\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\">\n              <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"4.5\" />\n              <feOffset dx=\"3\" dy=\"5\" result=\"offsetblur\" />\n              <feComponentTransfer>\n                <feFuncA type=\"linear\" slope=\"0.65\" />\n              </feComponentTransfer>\n              <feMerge>\n                <feMergeNode />\n                <feMergeNode in=\"SourceGraphic\" />\n              </feMerge>\n            </filter>\n\n            {/* Arrow marker for blueprint drafting */}\n            <marker\n              id=\"draftArrowBig\"\n              viewBox=\"0 0 6 6\"\n              refX=\"3\"\n              refY=\"3\"\n              markerWidth=\"4\"\n              markerHeight=\"4\"\n              orient=\"auto-start-reverse\"\n            >\n              <path d=\"M 0 1.5 L 4.5 3 L 0 4.5 z\" fill=\"#757065\" />\n            </marker>\n          </defs>\n\n          {/* ====================================================\n              1. CONTACT FLOOR SHADOW\n          ==================================================== */}\n          <ellipse\n            cx=\"380\"\n            cy=\"424\"\n            rx=\"250\"\n            ry=\"74\"\n            fill=\"url(#floorShadowWide)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.8 : 1}\n          />\n          <ellipse\n            cx=\"380\"\n            cy=\"410\"\n            rx=\"180\"\n            ry=\"48\"\n            fill=\"url(#floorShadowCore)\"\n            className=\"transition-all duration-300\"\n            opacity={isHovered ? 0.75 : 0.95}\n          />\n\n          {/* ====================================================\n              2. ARCHITECTURAL / TECHNICAL BLUEPRINT LINES\n          ==================================================== */}\n          <g className=\"blueprint-markup text-[#7E786B] font-mono text-[9px]\">\n            {/* Outer dashed boundary lines along isometric axes */}\n            <line x1=\"165\" y1=\"135\" x2=\"380\" y2=\"260\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"260\" x2=\"595\" y2=\"135\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"165\" y1=\"365\" x2=\"380\" y2=\"490\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n            <line x1=\"380\" y1=\"490\" x2=\"595\" y2=\"365\" stroke=\"#262626\" strokeWidth=\"0.8\" strokeDasharray=\"4 4\" />\n\n            {/* Corner extension projection lines */}\n            {/* Top corner vertical extension */}\n            <line x1=\"380\" y1=\"40\" x2=\"380\" y2=\"85\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"65\" x2=\"386\" y2=\"65\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"65\" r=\"3\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Left corner extension */}\n            <line x1=\"90\" y1=\"240\" x2=\"135\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"110\" y1=\"234\" x2=\"110\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"110\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Right corner extension */}\n            <line x1=\"625\" y1=\"240\" x2=\"670\" y2=\"240\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"650\" y1=\"234\" x2=\"650\" y2=\"246\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"650\" cy=\"240\" r=\"3.5\" fill=\"#F9C71D\" stroke=\"#111111\" strokeWidth=\"0.75\" />\n\n            {/* Bottom corner vertical extension */}\n            <line x1=\"380\" y1=\"440\" x2=\"380\" y2=\"480\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <line x1=\"374\" y1=\"460\" x2=\"386\" y2=\"460\" stroke=\"#222222\" strokeWidth=\"0.9\" />\n            <circle cx=\"380\" cy=\"460\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Corner crosshairs (+) */}\n            <g stroke=\"#2B2B2B\" strokeWidth=\"0.9\">\n              <line x1=\"200\" y1=\"135\" x2=\"212\" y2=\"135\" />\n              <line x1=\"206\" y1=\"129\" x2=\"206\" y2=\"141\" />\n              <line x1=\"548\" y1=\"135\" x2=\"560\" y2=\"135\" />\n              <line x1=\"554\" y1=\"129\" x2=\"554\" y2=\"141\" />\n              <line x1=\"200\" y1=\"365\" x2=\"212\" y2=\"365\" />\n              <line x1=\"206\" y1=\"359\" x2=\"206\" y2=\"371\" />\n              <line x1=\"548\" y1=\"365\" x2=\"560\" y2=\"365\" />\n              <line x1=\"554\" y1=\"359\" x2=\"554\" y2=\"371\" />\n            </g>\n\n            {/* Small black dots at guideline reference points */}\n            <circle cx=\"270\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"198\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"270\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n            <circle cx=\"490\" cy=\"428\" r=\"2.5\" fill=\"#111111\" />\n\n            {/* Technical Dimension Marks */}\n            <line\n              x1=\"180\"\n              y1=\"195\"\n              x2=\"270\"\n              y2=\"143\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"220\" y=\"162\" fill=\"#757065\" transform=\"rotate(-30 220 162)\" textAnchor=\"middle\">\n              25.86 mm\n            </text>\n\n            <line\n              x1=\"490\"\n              y1=\"143\"\n              x2=\"580\"\n              y2=\"195\"\n              stroke=\"#857F72\"\n              strokeWidth=\"0.75\"\n              markerStart=\"url(#draftArrowBig)\"\n              markerEnd=\"url(#draftArrowBig)\"\n            />\n            <text x=\"540\" y=\"162\" fill=\"#757065\" transform=\"rotate(30 540 162)\" textAnchor=\"middle\">\n              ISO 30°\n            </text>\n\n            {/* Blueprint corner labels */}\n            <text x=\"145\" y=\"90\" fill=\"#888274\" fontSize=\"8px\">\n              SEC 01 // LABS-CORE\n            </text>\n            <text x=\"540\" y=\"440\" fill=\"#888274\" fontSize=\"8px\">\n              TOL ±0.02\n            </text>\n          </g>\n\n          {/* ====================================================\n              3. ISOMETRIC 3D SLAB & TYPOGRAPHY\n          ==================================================== */}\n          <g transform={`translate(0, ${liftY})`} className=\"transition-transform duration-300\">\n            {/* 3A. Extruded Yellow Slab Base and Sides */}\n            {slabSlices.map((slice) => {\n              const isBase = slice.index === 0;\n              const isTop = slice.index === slabSlicesCount - 1;\n              const fillColor = isBase\n                ? '#9C6F00'\n                : slice.progress < 0.4\n                ? '#D49C0A'\n                : slice.progress < 0.8\n                ? '#F5C21B'\n                : '#FED736';\n              const strokeColor = isBase\n                ? '#7A5700'\n                : slice.progress > 0.8\n                ? '#FFECA2'\n                : '#B88506';\n\n              return (\n                <g\n                  key={slice.index}\n                  transform={`translate(380, ${240 + slice.yOffset}) matrix(0.866 0.5 -0.866 0.5 0 0)`}\n                >\n                  <rect\n                    x=\"-152\"\n                    y=\"-152\"\n                    width=\"304\"\n                    height=\"304\"\n                    rx=\"32\"\n                    ry=\"32\"\n                    fill={fillColor}\n                    stroke={strokeColor}\n                    strokeWidth={isTop ? '1.5' : '0.5'}\n                  />\n                </g>\n              );\n            })}\n\n            {/* 3B. High-definition side highlight on front corner */}\n            <g transform=\"translate(380, 240)\">\n              <line\n                x1=\"0\"\n                y1=\"152\"\n                x2=\"0\"\n                y2=\"190\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"2.5\"\n                strokeLinecap=\"round\"\n                opacity=\"0.65\"\n              />\n              <line\n                x1=\"-1\"\n                y1=\"152\"\n                x2=\"-1\"\n                y2=\"190\"\n                stroke=\"#FFEBA3\"\n                strokeWidth=\"1.2\"\n                strokeLinecap=\"round\"\n                opacity=\"0.85\"\n              />\n            </g>\n\n            {/* 3C. Top Isometric Face with Matte Black Plate & Numerals */}\n            <g transform=\"translate(380, 240) matrix(0.866 0.5 -0.866 0.5 0 0)\">\n              {/* Outer yellow border rim */}\n              <rect\n                x=\"-148\"\n                y=\"-148\"\n                width=\"296\"\n                height=\"296\"\n                rx=\"30\"\n                ry=\"30\"\n                fill=\"#FED536\"\n                stroke=\"#FFFFFF\"\n                strokeWidth=\"1\"\n              />\n\n              {/* Matte Black Face Plate */}\n              <rect\n                x=\"-143\"\n                y=\"-143\"\n                width=\"286\"\n                height=\"286\"\n                rx=\"26\"\n                ry=\"26\"\n                fill=\"url(#matteBlackPlate)\"\n                stroke=\"#1A1A1A\"\n                strokeWidth=\"1.5\"\n              />\n\n              {/* Subtle inner bevel edge */}\n              <rect\n                x=\"-140\"\n                y=\"-140\"\n                width=\"280\"\n                height=\"280\"\n                rx=\"24\"\n                ry=\"24\"\n                fill=\"none\"\n                stroke=\"rgba(255, 255, 255, 0.08)\"\n                strokeWidth=\"1.2\"\n              />\n\n              {/* 3D Numerals: Layer 1 - Drop Shadow */}\n              <g transform=\"translate(4, 7)\" opacity=\"0.65\" filter=\"url(#numeralShadow)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#000000\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* 3D Numerals: Layer 2 - Side Wall Extrusions */}\n              {numeralExtrusionLevels.map((lvl, index) => (\n                <g key={index} transform={`translate(${lvl.dy}, ${lvl.dy})`}>\n                  <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                  <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                  <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                  <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill={lvl.color} stroke={lvl.stroke} strokeWidth={lvl.width} strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n                </g>\n              ))}\n\n              {/* 3D Numerals: Layer 3 - Pure White Top Face */}\n              <g transform=\"translate(-13, -13)\">\n                <text x=\"-48\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>2</text>\n                <text x=\"56\" y=\"-22\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>5</text>\n                <text x=\"-48\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>8</text>\n                <text x=\"56\" y=\"86\" textAnchor=\"middle\" fill=\"#FFFFFF\" stroke=\"#FFFFFF\" strokeWidth=\"1.2\" strokeLinejoin=\"round\" style={{ fontFamily: \"'Plus Jakarta Sans', sans-serif\", fontWeight: 800, fontSize: '94px', letterSpacing: '-2px' }}>6</text>\n              </g>\n\n              {/* Technical Registration Dots inside Top Plate */}\n              <circle cx=\"-120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"-120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"-120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n              <circle cx=\"120\" cy=\"120\" r=\"1.5\" fill=\"#444444\" />\n            </g>\n          </g>\n        </svg>\n      </motion.div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. TOP TECHNICAL NAVBAR\n// ============================================================================\nexport const Navbar: React.FC = () => {\n  return (\n    <header className=\"w-full max-w-5xl mx-auto px-6 sm:px-10 pt-6 pb-2 flex items-center justify-between z-20\">\n      {/* Left Logo Mark */}\n      <div className=\"flex items-center gap-2.5\">\n        <div className=\"w-[30px] h-[30px] rounded-[3px] bg-[#111111] flex flex-col items-center justify-center text-white select-none shadow-sm\">\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">25</span>\n          <span className=\"text-[11px] font-bold leading-none tracking-tight\">86</span>\n        </div>\n        <div className=\"flex flex-col\">\n          <span className=\"font-mono text-[6.5px] uppercase font-semibold tracking-[0.2em] text-[#6A665D]\">\n            LABS, INC.\n          </span>\n        </div>\n      </div>\n\n      {/* Right Controls */}\n      <div className=\"flex items-center gap-2.5 sm:gap-3.5\">\n        {/* Hiring Pill */}\n        <div className=\"inline-flex items-center gap-1.5 bg-[#F6D238] text-[#111111] text-[9.5px] font-semibold px-2.5 py-0.5 rounded-full shadow-xs\">\n          <span className=\"w-1.5 h-1.5 rounded-full bg-[#111111] animate-ping\" />\n          <span>we're hiring</span>\n        </div>\n\n        {/* Status */}\n        <div className=\"hidden sm:inline-flex items-center gap-1.5 text-[9px] font-mono text-[#7A756C]\">\n          <span className=\"w-1 h-1 rounded-full bg-emerald-500\" />\n          <span>status: ok</span>\n        </div>\n\n        {/* Email Pill Button */}\n        <a\n          href=\"mailto:hello@2586labs.com\"\n          className=\"inline-flex items-center gap-1 bg-[#111111] hover:bg-neutral-800 text-white text-[9.5px] font-medium px-3 py-1 rounded-full transition-colors group cursor-pointer\"\n        >\n          <span>hello@2586labs.com</span>\n          <ArrowUpRight className=\"w-2.5 h-2.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5\" />\n        </a>\n      </div>\n    </header>\n  );\n};\n\n// ============================================================================\n// 6. MAIN 2586 LABS LANDING PAGE COMPONENT\n// ============================================================================\nexport interface Labs2586Props {\n  className?: string;\n}\n\nexport default function Labs2586({ className = '' }: Labs2586Props) {\n  const shouldReduceMotion = useReducedMotion();\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (shouldReduceMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full bg-[#F8F3E5] text-[#111111] flex flex-col justify-between overflow-x-hidden font-['Inter',sans-serif] selection:bg-[#F6D238] selection:text-[#111111] ${className}`}\n      id=\"labs-2586-root\"\n      style={{\n        backgroundImage: 'radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 0)',\n        backgroundSize: '24px 24px',\n      }}\n    >\n      {/* Top Technical Navbar */}\n      <Navbar />\n\n      {/* Main Content Area */}\n      <main className=\"relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center pt-2 sm:pt-4\">\n        {/* Isometric 3D Hero Piece (100% untouched) */}\n        <IsometricBlock mouseX={mousePos.x} mouseY={mousePos.y} />\n\n        {/* Editorial Heading & Description */}\n        <div className=\"text-center max-w-md mx-auto px-4 mt-2 mb-6 sm:mb-8\">\n          <h1 className=\"text-2xl sm:text-[29px] font-bold text-[#111111] tracking-tight leading-tight\">\n            Definitely not a cult\n          </h1>\n          <p className=\"mt-2 text-[11px] sm:text-[11.5px] leading-[1.6] text-[#6B665C] font-normal\">\n            2586 Labs, Inc. is the umbrella under which beautiful software &amp; thriving communities are built and encouraged. Scroll to learn more about everything that we are working on.\n          </p>\n\n          <div className=\"mt-4 flex justify-center\">\n            <a\n              href=\"mailto:hello@2586labs.com\"\n              className=\"inline-flex items-center gap-1.5 bg-[#111111] hover:bg-neutral-800 text-white text-[10px] font-medium px-4 py-1.5 rounded-full transition-all hover:scale-105 cursor-pointer shadow-xs\"\n            >\n              <span>hello@2586labs.com</span>\n              <ArrowUpRight className=\"w-2.5 h-2.5\" />\n            </a>\n          </div>\n        </div>\n\n        {/* Floating Yellow Announcement Note */}\n        <div className=\"w-full relative z-20 mb-[-14px]\">\n          <YellowCard parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n\n        {/* Two-Column Black Split Panel */}\n        <div className=\"w-full relative z-10\">\n          <SplitPanel parallaxX={mousePos.x} parallaxY={mousePos.y} />\n        </div>\n      </main>\n\n      {/* Bottom Kinetic Curved Typography */}\n      <footer className=\"relative w-full mt-4 sm:mt-6\">\n        <BottomCurvedText parallaxX={mousePos.x} />\n      </footer>\n    </div>\n  );\n}\n\n```\n"
    }
  },
  {
    id: 'mood-hero',
    previewImage: '/assets/template-previews/Mood Hero.png',
    previewVideo: '/assets/template-previews/Mood Hero.webm',
    title: 'Mood Hero',
    description: 'Playful wellness editorial hero section featuring warm amber sun crest, organic shadow foliage, 3D perspective floor grid, and trio of illustrated cards (Sun, Peace Hand, Sunflower).',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Web Audio Synth + Interactive Mouse Parallax',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2',
    githubUrl: 'https://github.com/ui-hub/mood-hero',
    previewGradient: 'from-[#EDE8DE] via-[#FFFDF4] to-[#E7A635]',
    accentColor: '#E7A635',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.8k',
    },
    features: [
      'Warm ambient canvas (#EDE8DE) with massive glowing amber sun crest and animated foliage shadows',
      'Floating pill navigation with minimalist zen-timer dial icon and smooth backdrop blur',
      'Social proof badge with overlapping user avatars and hand-drawn celebratory burst marks',
      'Editorial typography ("Regulate your mood with our videos") with hand-drawn sparkle & telephone coil doodles',
      'Mathematically foreshortened 3D perspective floor grid receding to a vanishing point',
      'Trio of illustrated character cards: Happy Sun, White Glove Peace Hand, and Glance Sunflower',
      'Interactive video session drawer modal with calming breathing animation, audio toggle, and mood tabs'
    ],
    promptPreview: "Recreate an exact, pixel-accurate, interactive React + Tailwind CSS + TypeScript hero section matching this high-end playful wellness editorial aesthetic.\n\n### 1. CORE VISUAL SPECIFICATIONS & PALETTE\n- **Outer Canvas Background**: `#EDE8DE` with a warm subtle gradient `linear-gradient(to bottom, #F2EEE4, #ECE7DD, #E6E0D4)`.\n- **Top Golden Sun Crest**: An enormous circular warm amber glow element positioned behind the main panel:\n  - Width: `w-[600px] sm:w-[850px] md:w-[1100px]`, Height: `h-[550px] sm:h-[750px] md:h-[900px]`.\n  - Position: `left: 50%; transform: translateX(-50%); top: -180px` (peaking out from behind the top center of the main panel).\n  - Background: `linear-gradient(to bottom, #E7A635, #E29A28, #D98E1F)`.\n  - Shadow: `box-shadow: 0 0 120px 40px rgba(231, 166, 53, 0.35)`.\n- **Dappled Foliage Shadows**: Organic botanical shadow shapes drifting slowly with low opacity (`22% - 28%`) and soft Gaussian blur (`blur-[28px]` to `blur-[36px]`) in the top-left, top-right, and side margins.\n- **Main Website Container Panel**:\n  - Max Width: `1180px`, Width: `90% - 94%` of viewport.\n  - Min Height: `780px - 850px`.\n  - Background: Crisp ivory cream `#FFFDF4`.\n  - Border Radius: `rounded-[28px] sm:rounded-[32px] md:rounded-[36px]`.\n  - Border: `1px solid rgba(120, 110, 90, 0.14)`.\n  - Shadow: `box-shadow: 0 24px 70px -15px rgba(80, 70, 50, 0.14), 0 0 1px rgba(0, 0, 0, 0.06)`.\n  - Inner Sheen: 1px subtle white inset border overlay.\n  - Overflow: `overflow: hidden` (ensures the three cards are clipped naturally across their lower edges).\n\n---\n\n### 2. TOP FLOATING NAVBAR SPECIFICATION\n- **Container**: Centered floating pill navbar (`top: 20px;`).\n  - Styling: `rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)] px-3 py-1.5`.\n- **Logo Mark (Left)**:\n  - 24px × 24px circular dark badge (`bg-neutral-900`) containing a 14px minimalist zen-timer dial icon (dark circle with a crisp white quarter-circle wedge cutout).\n- **Navigation Links (Center)**:\n  - Items: `Projects`, `Solutions`, `Pricing`, `Company`, `Support`.\n  - Font: Plus Jakarta Sans / Inter, `11.5px` (`text-[11.5px]`), `font-medium`, color `#4B5563`, hover `#111111`, gap `18px - 20px`.\n- **CTA Button (Right)**:\n  - \"Try for free\": Rounded black pill (`bg-[#111111] text-white text-[11px] font-medium px-3 py-1 rounded-full`).\n\n---\n\n### 3. HERO CONTENT SPECIFICATION\n- **Social Proof Stack**:\n  - Placed centered above the heading with `pt-9 sm:pt-11 mb-3.5`.\n  - Top: Hand-drawn 3-ray celebration burst marks (\\|/) in black line stroke (`stroke-width: 2.2px; stroke-linecap: round;`).\n  - Stack: 4 overlapping circular portrait avatars (`22px` diameter, `1.5px` white border, `-space-x-2`).\n  - Label: `\"Over 1k happy users\"` in `11.5px`, regular weight, color `#6B7280`.\n- **Hero Main Heading**:\n  - Exact Text (2 lines):\n    Regulate your mood\n    with our videos\n  - Typography: Plus Jakarta Sans / Inter Bold, `text-3xl sm:text-4xl md:text-5xl lg:text-[54px]`, color `#111111`, line-height `1.02 - 1.04`, tracking `tracking-[-0.035em]`.\n  - **Left Framing Doodle**: Hand-drawn 4-pointed sparkle star with a smaller companion sparkle star to its lower-left (`stroke: #111111; stroke-width: 2.2px;`).\n  - **Right Framing Doodle**: Hand-drawn spiral/curly loop telephone coil doodle with a downward tail (`stroke: #111111; stroke-width: 2.2px;`).\n- **Description**:\n  - Text:\n    Our pre recorded sessions contain all the essentials\n    to help you fix your mood in few sessions\n  - Typography: `13px - 13.5px`, regular, color `#6B7280`, max-width `440px`, centered, line-height `1.45`.\n- **Action Buttons**:\n  - Button 1 (\"Play Video\"): Black pill (`bg-[#111111] text-white px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center gap-1.5`) featuring a small white lightning bolt icon (⚡ / Zap).\n  - Button 2 (\"Learn More\"): White pill (`bg-white border border-neutral-200/90 text-neutral-800 px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_1px_4px_rgba(0,0,0,0.04)]`).\n  - Spacing: `gap-3`, centered, `mt-5 sm:mt-6`.\n\n---\n\n### 4. 3D PERSPECTIVE FLOOR GRID\n- Positioned directly below the CTA buttons (starting around `top: 310px`) and receding towards the bottom.\n- Radiating perspective lines emanating from a central vanishing point `(600, 30)` to the bottom width.\n- Transverse horizontal lines calculated via power curve `y = vpY + (height - vpY) * Math.pow(i / total, 1.7)` to create authentic 3D spatial perspective foreshortening.\n- Line Color: Warm sandy cream `#E2D8C6`, stroke-width `1.15px`.\n- Gradient Fade: Masked with `linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)` so it fades smoothly into the cream panel background below the CTA buttons.\n\n---\n\n### 5. THE THREE ILLUSTRATED VIDEO CARDS\nArranged in an overlapping horizontal row, emerging from the bottom edge and translated downward (`translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20`) so their lower bodies are cropped:\n\n1. **Left Blue Card (`#24B9E7`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Golden Sun Character (`#FFC74A`) with bold black outlines (`stroke-width: 3.4px`).\n     - Radiating triangular zigzag rays around the circular body.\n     - Facial features: Closed happy smiling eyes (`^ ^`) with eyelash ticks, button pink nose (`#FF8595`), joyful mouth with dimples, cheek freckles.\n     - Puffy white cloud at the bottom in front of the sun with bubbly curves and inner crease lines.\n     - Floating confetti: Purple pill capsule (`#A47AE8`) at top right, green 4-petal clover cross (`#67C85A`) at top left, magenta blossom (`#F43F5E`), and scattered dots.\n\n2. **Center Pink Card (`#F59CC7`)**:\n   - Width: `260px sm:310px md:360px lg:390px`, Height: `370px sm:430px md:500px`.\n   - Top Radius: `rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px]`.\n   - Dominant foreground layer (`z-index: 20`, overlapping both left and right cards with negative margins `-space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22` and elevated `-translate-y-3 sm:-translate-y-5 md:-translate-y-7`).\n   - Artwork:\n     - Large white glove Peace Hand (✌️) with thick black outlines (`stroke-width: 3.8px`).\n     - Index and middle fingers pointing up, ring and pinky curled down, thumb folded across.\n     - Detailed knuckle and palm crease lines.\n     - White glove wrist cuff band, green wrist sleeve (`#56B864`) below the cuff.\n     - Bright cyan blue label (`#24B9E7`) with white bold text `\"IT'S\"` extending into the lower crop.\n     - Floating elements: Two green daisies with yellow centers on either side, yellow 4-pointed sparkle stars, and scattered dots.\n\n3. **Right Coral Card (`#F87162`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Sunflower character with an emerald/mint green circular face (`#67C85A`) and rounded golden-yellow petals (`#FFD147`) all around.\n     - Big cartoon eyes glancing toward the upper-left with cyan iris, black pupils, white reflection glints, eyelids, and arched black eyebrows.\n     - Pink button nose and side smirk smile with dimple.\n     - Top right accent: Electric cyan 8-pointed star burst (`#15C0F6`) with bold black outline.\n\n---\n\n### 6. INTERACTIVITY, AUDIO & PARALLAX\n- **Desktop Mouse Parallax**: Soft mouse movement interpolation shifting the background sun by 2px, floor grid by 3px, and cards by 5-7px.\n- **Web Audio Synthesizer**: Organic synthesized bubble pop sound on button clicks / card hover (`440Hz - 600Hz`), and a soothing 4-note chime for \"Play Video\" and featured card interactions.\n- **Interactive Video Modal**: Opens an editorial session preview drawer with calming breathing animation, audio toggle, play/pause controls, and mood selector tabs (\"Sunny Morning Routine\", \"Peace & Inner Calm\", \"Mood Bloom Harmony\").\n- **Accessibility**: Complete keyboard navigation and full `prefers-reduced-motion` compliance.\n\n---\n\nLive Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2",
    toolPrompts: {
      advance: "MATHEMATICAL & TECHNICAL SPECIFICATION: MOOD HERO\n1. Canvas Geometry: Outer canvas (#EDE8DE) with background gradient linear-gradient(to bottom, #F2EEE4, #ECE7DD, #E6E0D4).\n2. Amber Sun Crest: Positioned top center left:50% -translate-x-1/2 top: -180px, w: 600px-1100px, h: 550px-900px, radial glow 0 0 120px 40px rgba(231,166,53,0.35).\n3. 3D Perspective Floor Grid: Radiating lines from vanishing point (600, 30) and power curve transverse lines: y = vpY + (height - vpY) * Math.pow(i/total, 1.7).\n4. Illustrated Video Cards: Left Cyan Sun (#24B9E7), Center Pink Peace Hand (#F59CC7), Right Coral Sunflower (#F87162).\n5. Audio Synthesizer: SoundManager with custom Web Audio Oscillator bubble pop and 4-note arpeggio chime.\n6. Live Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { Zap, Play, Pause, Volume2, VolumeX, X, Sparkles, Heart } from 'lucide-react';\n\n// ============================================================================\n// 1. WEB AUDIO SYNTHESIZER\n// ============================================================================\nclass SoundManager {\n  private ctx: AudioContext | null = null;\n  public enabled: boolean = true;\n\n  private getContext(): AudioContext | null {\n    if (typeof window === 'undefined') return null;\n    if (!this.ctx) {\n      const AudioCtx =\n        window.AudioContext ||\n        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;\n      if (AudioCtx) this.ctx = new AudioCtx();\n    }\n    if (this.ctx && this.ctx.state === 'suspended') {\n      this.ctx.resume().catch(() => {});\n    }\n    return this.ctx;\n  }\n\n  public playBubble(freq: number = 440, duration: number = 0.08) {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const osc = ctx.createOscillator();\n      const gain = ctx.createGain();\n      osc.type = 'sine';\n      const now = ctx.currentTime;\n      osc.frequency.setValueAtTime(freq, now);\n      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);\n      gain.gain.setValueAtTime(0.04, now);\n      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);\n      osc.connect(gain);\n      gain.connect(ctx.destination);\n      osc.start(now);\n      osc.stop(now + duration);\n    } catch {}\n  }\n\n  public playChime() {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const now = ctx.currentTime;\n      const notes = [523.25, 659.25, 783.99, 1046.5];\n      notes.forEach((freq, idx) => {\n        const osc = ctx.createOscillator();\n        const gain = ctx.createGain();\n        osc.type = 'triangle';\n        const startTime = now + idx * 0.06;\n        osc.frequency.setValueAtTime(freq, startTime);\n        gain.gain.setValueAtTime(0.03, startTime);\n        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);\n        osc.connect(gain);\n        gain.connect(ctx.destination);\n        osc.start(startTime);\n        osc.stop(startTime + 0.65);\n      });\n    } catch {}\n  }\n}\n\nexport const soundManager = new SoundManager();\n\n// ============================================================================\n// 2. BACKGROUND ATMOSPHERE & ORGANIC FOLIAGE SHADOWS\n// ============================================================================\nexport const BackgroundAtmosphere: React.FC = () => {\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#EDE8DE]\"\n    >\n      <div className=\"absolute inset-0 bg-gradient-to-b from-[#F2EEE4] via-[#ECE7DD] to-[#E6E0D4] opacity-90\" />\n\n      {/* Top Golden Sun Crest */}\n      <div\n        className=\"absolute left-1/2 -translate-x-1/2 top-[-140px] sm:top-[-180px] md:top-[-220px] w-[600px] sm:w-[850px] md:w-[1100px] h-[550px] sm:h-[750px] md:h-[900px] rounded-full bg-gradient-to-b from-[#E7A635] via-[#E29A28] to-[#D98E1F] opacity-95 blur-[1px] shadow-2xl transition-transform duration-1000\"\n        style={{ boxShadow: '0 0 120px 40px rgba(231, 166, 53, 0.35)' }}\n      />\n      <div className=\"absolute top-[10%] left-[20%] w-[500px] h-[400px] rounded-full bg-white/25 blur-[120px]\" />\n      <div className=\"absolute top-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#FFE4A0]/20 blur-[130px]\" />\n\n      {/* Top Left Leaf Shadow */}\n      <div className=\"absolute -top-12 -left-16 w-[480px] h-[480px] opacity-[0.28] blur-[28px] animate-[pulse_14s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 60 40 Q 120 70 170 140 Q 120 180 80 150 Q 50 110 60 40 Z\" />\n          <path d=\"M 140 30 Q 230 50 260 120 Q 200 160 160 110 Q 130 70 140 30 Z\" />\n          <path d=\"M 90 150 Q 160 210 200 300 Q 140 310 110 240 Q 80 190 90 150 Z\" />\n          <path d=\"M 190 130 Q 280 190 320 270 Q 270 300 220 230 Q 180 170 190 130 Z\" />\n          <circle cx=\"110\" cy=\"90\" r=\"45\" />\n          <circle cx=\"200\" cy=\"110\" r=\"55\" />\n        </svg>\n      </div>\n\n      {/* Top Right Leaf Shadow */}\n      <div className=\"absolute -top-16 -right-16 w-[560px] h-[560px] opacity-[0.25] blur-[32px] animate-[pulse_16s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 340 30 Q 280 70 230 140 Q 280 180 320 150 Q 350 110 340 30 Z\" />\n          <path d=\"M 260 20 Q 170 50 140 120 Q 200 160 240 110 Q 270 70 260 20 Z\" />\n          <circle cx=\"280\" cy=\"80\" r=\"50\" />\n          <circle cx=\"190\" cy=\"100\" r=\"60\" />\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. TOP FLOATING NAVBAR\n// ============================================================================\ninterface NavbarProps {\n  onActionClick?: (action: string) => void;\n}\n\nexport const Navbar: React.FC<NavbarProps> = ({ onActionClick }) => {\n  const links = ['Projects', 'Solutions', 'Pricing', 'Company', 'Support'];\n\n  const handleLinkClick = (e: React.MouseEvent, link: string) => {\n    e.preventDefault();\n    soundManager.playBubble(520, 0.05);\n    onActionClick?.(link);\n  };\n\n  const handleTryClick = (e: React.MouseEvent) => {\n    e.preventDefault();\n    soundManager.playBubble(620, 0.08);\n    onActionClick?.('Try for free');\n  };\n\n  return (\n    <header className=\"relative w-full pt-4 sm:pt-6 flex justify-center items-center z-30 px-4\">\n      <nav\n        aria-label=\"Main Navigation\"\n        className=\"inline-flex items-center gap-2 sm:gap-4 md:gap-5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)]\"\n      >\n        <button\n          type=\"button\"\n          onClick={(e) => handleLinkClick(e, 'Home')}\n          className=\"flex items-center justify-center w-6 h-6 rounded-full bg-neutral-900 text-white cursor-pointer focus:outline-hidden\"\n          title=\"Mood Hero\"\n        >\n          <svg viewBox=\"0 0 24 24\" className=\"w-3.5 h-3.5 fill-current\">\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1C1C1E\" />\n            <path d=\"M 12 4 A 8 8 0 0 1 20 12 L 12 12 Z\" fill=\"#FFFFFF\" />\n            <circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#1C1C1E\" />\n          </svg>\n        </button>\n\n        <div className=\"hidden sm:flex items-center gap-3.5 md:gap-5 text-[11px] md:text-[12px] font-medium text-neutral-600\">\n          {links.map((link) => (\n            <a\n              key={link}\n              href={`#${link.toLowerCase()}`}\n              onClick={(e) => handleLinkClick(e, link)}\n              className=\"transition-colors hover:text-neutral-950 focus:outline-hidden\"\n            >\n              {link}\n            </a>\n          ))}\n        </div>\n\n        <button\n          type=\"button\"\n          onClick={handleTryClick}\n          className=\"inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#111111] text-white text-[10.5px] sm:text-[11px] font-medium tracking-tight hover:bg-neutral-800 transition-all cursor-pointer\"\n        >\n          Try for free\n        </button>\n      </nav>\n    </header>\n  );\n};\n\n// ============================================================================\n// 4. SOCIAL PROOF STACK\n// ============================================================================\nexport const SocialProof: React.FC = () => {\n  const avatars = [\n    { id: '1', name: 'Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },\n    { id: '2', name: 'Marcus', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },\n    { id: '3', name: 'Aisha', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },\n    { id: '4', name: 'Kai', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },\n  ];\n\n  return (\n    <div className=\"flex flex-col items-center justify-center select-none pt-7 sm:pt-9 md:pt-11 mb-3 sm:mb-4\">\n      <div className=\"mb-1 w-6 h-4 text-neutral-900 flex justify-center\">\n        <svg viewBox=\"0 0 24 16\" className=\"w-5 h-3.5 fill-none stroke-current stroke-[2.2] stroke-linecap-round\">\n          <path d=\"M 6 13 L 2 3\" />\n          <path d=\"M 12 14 L 12 1\" />\n          <path d=\"M 18 13 L 22 3\" />\n        </svg>\n      </div>\n\n      <div className=\"inline-flex items-center gap-2\">\n        <div className=\"flex items-center -space-x-2\">\n          {avatars.map((avatar, idx) => (\n            <div\n              key={avatar.id}\n              className=\"relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full overflow-hidden border-[1.5px] border-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-neutral-200\"\n              style={{ zIndex: avatars.length - idx }}\n            >\n              <img src={avatar.url} alt={avatar.name} className=\"w-full h-full object-cover\" />\n            </div>\n          ))}\n        </div>\n        <span className=\"text-[11px] sm:text-[11.5px] font-normal text-neutral-500 tracking-tight\">\n          Over 1k happy users\n        </span>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. HERO DOODLES\n// ============================================================================\nexport const SparkleDoodleLeft: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -left-8 sm:-left-11 md:-left-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 44 48\"\n      className=\"w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 24 4 C 24.5 14 26 18 36 19 C 26 20 24.5 24 24 34 C 23.5 24 22 20 12 19 C 22 18 23.5 14 24 4 Z\" />\n      <path d=\"M 10 32 C 10.3 36.5 11 38 16 38.5 C 11 39 10.3 40.5 10 45 C 9.7 40.5 9 39 4 38.5 C 9 38 9.7 36.5 10 32 Z\" />\n    </svg>\n  </div>\n);\n\nexport const CurlyDoodleRight: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -right-8 sm:-right-11 md:-right-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 36 48\"\n      className=\"w-6 h-8 sm:w-7 sm:h-9 md:w-8 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 12 6 C 18 4, 25 7, 26 12 C 27 18, 17 21, 14 23 C 10 25, 12 31, 18 32 C 24 33, 27 29, 28 36 C 29 41, 23 44, 20 44\" />\n    </svg>\n  </div>\n);\n\n// ============================================================================\n// 6. 3D PERSPECTIVE FLOOR GRID\n// ============================================================================\nexport const PerspectiveFloorGrid: React.FC = () => {\n  const width = 1200;\n  const height = 500;\n  const vpX = 600;\n  const vpY = 30;\n\n  const rays: { x1: number; y1: number; x2: number; y2: number }[] = [];\n  for (let i = -16; i <= 16; i++) {\n    rays.push({ x1: vpX, y1: vpY, x2: vpX + i * 58, y2: height });\n  }\n\n  const horizLines: number[] = [];\n  const totalHoriz = 22;\n  for (let i = 1; i <= totalHoriz; i++) {\n    const progress = Math.pow(i / totalHoriz, 1.7);\n    horizLines.push(vpY + (height - vpY) * progress);\n  }\n\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"absolute inset-x-0 bottom-0 top-[285px] sm:top-[305px] md:top-[320px] pointer-events-none select-none z-10 overflow-hidden\"\n      style={{\n        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n      }}\n    >\n      <svg\n        viewBox={`0 0 ${width} ${height}`}\n        preserveAspectRatio=\"none\"\n        className=\"w-full h-full stroke-[#E2D8C6] opacity-85\"\n        strokeWidth=\"1.15\"\n      >\n        {rays.map((ray, i) => (\n          <line key={`ray-${i}`} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />\n        ))}\n        {horizLines.map((y, i) => (\n          <line key={`horiz-${i}`} x1={0} y1={y} x2={width} y2={y} />\n        ))}\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 7. THE THREE ILLUSTRATED VIDEO CARDS\n// ============================================================================\n\n// Left Blue Card: Golden Sun Character\nexport const SunCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(480, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(440, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(-1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(36,185,231,0.22)]\"\n        style={{ backgroundColor: '#24B9E7' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Purple Pill (Top Right) */}\n          <g transform=\"translate(245, 110) rotate(35)\">\n            <rect x=\"-16\" y=\"-8\" width=\"32\" height=\"16\" rx=\"8\" fill=\"#A47AE8\" stroke=\"#111111\" strokeWidth=\"2.8\" />\n          </g>\n          {/* Green Cross (Top Left) */}\n          <g transform=\"translate(68, 140) rotate(15)\">\n            <path\n              d=\"M -3 -12 L 3 -12 L 3 -3 L 12 -3 L 12 3 L 3 3 L 3 12 L -3 12 L -3 3 L -12 3 L -12 -3 L -3 -3 Z\"\n              fill=\"#67C85A\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.4\"\n            />\n          </g>\n          {/* Sun Body & Face */}\n          <g transform=\"translate(195, 335)\">\n            {[-135, -115, -95, -75, -55, -35, -15, 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -16 -88 L 0 -124 L 16 -88 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFC74A\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n                strokeLinejoin=\"round\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"92\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Happy eyes & smile */}\n            <path d=\"M -44 -14 Q -32 -26 -20 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <path d=\"M 20 -14 Q 32 -26 44 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -30 18 Q 0 46 30 18\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n          {/* Fluffy Cloud */}\n          <g transform=\"translate(180, 420)\">\n            <path\n              d=\"M -110 30 C -125 15, -120 -10, -95 -15 C -90 -45, -50 -55, -25 -35 C -5 -65, 45 -65, 65 -35 C 95 -45, 125 -15, 120 15 C 135 30, 120 60, 95 65 L -95 65 C -115 60, -125 45, -110 30 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.6\"\n            />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Center Pink Card: Peace Hand Character\nexport const PeaceHandCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playChime();\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(520, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative z-20 cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-16px) scale(1.025)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[260px] sm:w-[310px] md:w-[360px] lg:w-[390px] h-[370px] sm:h-[430px] md:h-[500px] rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px] overflow-hidden shadow-[0_20px_50px_rgba(245,156,199,0.35)]\"\n        style={{ backgroundColor: '#F59CC7' }}\n      >\n        <svg viewBox=\"0 0 380 500\" className=\"w-full h-full pointer-events-none\">\n          {/* Sparkles */}\n          <g transform=\"translate(268, 120)\">\n            <path\n              d=\"M 0 -22 C 1 -8, 8 -1, 22 0 C 8 1, 1 8, 0 22 C -1 8, -8 1, -22 0 C -8 -1, -1 -8, 0 -22 Z\"\n              fill=\"#FFD242\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Green Daisy Flower */}\n          <g transform=\"translate(280, 185) scale(1.15)\">\n            {[0, 72, 144, 216, 288].map((angle, i) => (\n              <ellipse\n                key={i}\n                cx=\"0\"\n                cy=\"-16\"\n                rx=\"8\"\n                ry=\"12\"\n                transform={`rotate(${angle})`}\n                fill=\"#94DC78\"\n                stroke=\"#111111\"\n                strokeWidth=\"2.6\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"2.6\" />\n          </g>\n          {/* White Peace Hand Glove */}\n          <g transform=\"translate(190, 290)\">\n            {/* Index Finger */}\n            <path\n              d=\"M -24 -15 L -22 -145 C -22 -162, 2 -162, 2 -145 L 2 -40\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Middle Finger */}\n            <path\n              d=\"M 2 -40 L 4 -148 C 4 -165, 28 -165, 28 -148 L 28 -15\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Ring & Palm */}\n            <path\n              d=\"M 27 -20 C 38 -25, 48 -15, 46 8 C 44 26, 30 35, 12 35\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            <path\n              d=\"M -42 10 C -48 35, -42 65, -30 82 L 30 82 C 42 65, 46 35, 42 10 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Thumb */}\n            <path\n              d=\"M -42 12 C -45 -10, -32 -25, -12 -18 C 4 -12, 10 2, 4 20 C -2 36, -20 40, -38 35 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Glove Cuff & Sleeve */}\n            <g transform=\"translate(0, 84)\">\n              <rect x=\"-36\" y=\"0\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            <g transform=\"translate(0, 100)\">\n              <path d=\"M -32 0 L 32 0 L 30 35 L -30 35 Z\" fill=\"#56B864\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            {/* \"IT'S\" Banner */}\n            <g transform=\"translate(0, 135)\">\n              <rect x=\"-42\" y=\"0\" width=\"84\" height=\"45\" rx=\"10\" fill=\"#24B9E7\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n              <text x=\"0\" y=\"26\" fill=\"#FFFFFF\" fontSize=\"20\" fontWeight=\"800\" textAnchor=\"middle\">\n                IT'S\n              </text>\n            </g>\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Right Coral Card: Sunflower Character\nexport const FlowerCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(640, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(600, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(248,113,98,0.22)]\"\n        style={{ backgroundColor: '#F87162' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Cyan Star Burst (Top Right) */}\n          <g transform=\"translate(262, 105)\">\n            <path\n              d=\"M 0 -24 L 6 -8 L 22 -15 L 14 0 L 28 8 L 11 12 L 16 28 L 2 17 L -6 30 L -8 14 L -24 18 L -14 3 L -28 -6 L -12 -11 L -15 -26 L -2 -14 Z\"\n              fill=\"#15C0F6\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Flower Body */}\n          <g transform=\"translate(160, 345)\">\n            {[-130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -18 -85 C -22 -115, -15 -138, 0 -140 C 15 -138, 22 -115, 18 -85 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFD147\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"88\" fill=\"#67C85A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Side-Glance Eyes */}\n            <g transform=\"translate(-32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            <g transform=\"translate(32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            {/* Nose & Smirk */}\n            <circle cx=\"0\" cy=\"10\" r=\"7.5\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -16 28 Q 0 42 22 26\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Video Cards Row\nexport const VideoCards: React.FC<{ onCardClick: (cardName: string) => void }> = ({ onCardClick }) => {\n  return (\n    <div className=\"relative w-full flex justify-center items-end select-none pointer-events-auto z-20\">\n      <div className=\"relative flex items-end justify-center -space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20\">\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <SunCard onClick={() => onCardClick('Sunny Morning Routine')} />\n        </div>\n        <div className=\"z-20 transition-transform duration-500 hover:z-30 -translate-y-3 sm:-translate-y-5 md:-translate-y-7\">\n          <PeaceHandCard onClick={() => onCardClick('Peace & Calm Essentials')} />\n        </div>\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <FlowerCard onClick={() => onCardClick('Mood Bloom Focus')} />\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 8. INTERACTIVE VIDEO MODAL (EDITORIAL SESSION DRAWER)\n// ============================================================================\ninterface VideoModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  initialSession: string;\n}\n\nexport const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, initialSession }) => {\n  const [activeSession, setActiveSession] = useState(initialSession);\n  const [isPlaying, setIsPlaying] = useState(true);\n  const [audioEnabled, setAudioEnabled] = useState(true);\n  const [progress, setProgress] = useState(38);\n\n  useEffect(() => {\n    setActiveSession(initialSession);\n    setIsPlaying(true);\n  }, [initialSession, isOpen]);\n\n  useEffect(() => {\n    if (!isPlaying || !isOpen) return;\n    const interval = setInterval(() => {\n      setProgress((p) => (p >= 100 ? 0 : p + 0.4));\n    }, 100);\n    return () => clearInterval(interval);\n  }, [isPlaying, isOpen]);\n\n  if (!isOpen) return null;\n\n  const sessions = [\n    { name: 'Sunny Morning Routine', time: '12 min', mood: 'Vibrant & Energized', color: '#24B9E7' },\n    { name: 'Peace & Calm Essentials', time: '18 min', mood: 'Deep Serenity & Focus', color: '#F59CC7' },\n    { name: 'Mood Bloom Focus', time: '15 min', mood: 'Joyful Growth & Bloom', color: '#F87162' },\n  ];\n\n  return (\n    <div\n      role=\"dialog\"\n      aria-modal=\"true\"\n      className=\"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn\"\n      onClick={onClose}\n    >\n      <div\n        className=\"relative w-full max-w-2xl rounded-[32px] bg-[#FFFDF4] border border-[#111111]/10 shadow-[0_32px_80px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col p-6 sm:p-8\"\n        onClick={(e) => e.stopPropagation()}\n      >\n        {/* Header bar */}\n        <div className=\"flex items-center justify-between pb-5 border-b border-neutral-200\">\n          <div className=\"flex items-center gap-2\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-[#56B864] animate-ping\" />\n            <span className=\"text-xs font-semibold uppercase tracking-wider text-neutral-500\">\n              Editorial Mood Session\n            </span>\n          </div>\n          <button\n            type=\"button\"\n            onClick={onClose}\n            className=\"p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer\"\n          >\n            <X size={16} />\n          </button>\n        </div>\n\n        {/* Video simulation screen */}\n        <div className=\"relative mt-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1A1A1E] to-[#2C2D35] flex items-center justify-center text-white shadow-inner\">\n          {/* Calming animated breathing aura */}\n          <div\n            className=\"absolute w-48 h-48 rounded-full opacity-40 blur-2xl animate-[pulse_6s_ease-in-out_infinite]\"\n            style={{\n              backgroundColor: sessions.find((s) => s.name === activeSession)?.color || '#F59CC7',\n            }}\n          />\n\n          {/* Calming center illustration */}\n          <div className=\"relative z-10 flex flex-col items-center text-center px-4\">\n            <div className=\"w-16 h-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3\">\n              <Sparkles className=\"w-8 h-8 text-[#FFD242] animate-bounce\" />\n            </div>\n            <h3 className=\"text-xl sm:text-2xl font-bold tracking-tight text-white mb-1\">\n              {activeSession}\n            </h3>\n            <p className=\"text-xs sm:text-sm text-neutral-300 font-normal\">\n              Breathing Inhale (4s) • Hold (4s) • Exhale (6s)\n            </p>\n          </div>\n\n          {/* Progress bar */}\n          <div className=\"absolute bottom-0 inset-x-0 h-1.5 bg-white/20\">\n            <div\n              className=\"h-full bg-[#24B9E7] transition-all duration-100 ease-linear\"\n              style={{ width: `${progress}%` }}\n            />\n          </div>\n        </div>\n\n        {/* Media Controls */}\n        <div className=\"flex items-center justify-between mt-4 px-1\">\n          <div className=\"flex items-center gap-3\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(isPlaying ? 380 : 540, 0.05);\n                setIsPlaying(!isPlaying);\n              }}\n              className=\"w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer\"\n            >\n              {isPlaying ? <Pause size={16} /> : <Play size={16} className=\"ml-0.5\" />}\n            </button>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setAudioEnabled(!audioEnabled);\n                soundManager.enabled = !audioEnabled;\n                soundManager.playBubble(500, 0.05);\n              }}\n              className=\"w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center hover:bg-neutral-50 transition-colors cursor-pointer\"\n            >\n              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}\n            </button>\n          </div>\n\n          <div className=\"inline-flex items-center gap-1.5 text-xs text-neutral-500\">\n            <Heart size={14} className=\"text-rose-500 fill-rose-500\" />\n            <span>Guided Session Active</span>\n          </div>\n        </div>\n\n        {/* Mood Selector Tabs */}\n        <div className=\"mt-5 pt-4 border-t border-neutral-200\">\n          <span className=\"text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2.5\">\n            Switch Guided Routine\n          </span>\n          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n            {sessions.map((sess) => (\n              <button\n                type=\"button\"\n                key={sess.name}\n                onClick={() => {\n                  soundManager.playChime();\n                  setActiveSession(sess.name);\n                }}\n                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${\n                  activeSession === sess.name\n                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'\n                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200'\n                }`}\n              >\n                <div className=\"text-xs font-bold truncate\">{sess.name}</div>\n                <div\n                  className={`text-[10px] ${\n                    activeSession === sess.name ? 'text-neutral-300' : 'text-neutral-400'\n                  }`}\n                >\n                  {sess.time} • {sess.mood}\n                </div>\n              </button>\n            ))}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 9. MAIN MOOD HERO COMPONENT\n// ============================================================================\nexport interface MoodHeroProps {\n  className?: string;\n}\n\nexport default function MoodHero({ className = '' }: MoodHeroProps) {\n  const [isModalOpen, setIsModalOpen] = useState(false);\n  const [selectedSession, setSelectedSession] = useState('Peace & Calm Essentials');\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);\n\n  useEffect(() => {\n    if (typeof window !== 'undefined') {\n      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');\n      setPrefersReducedMotion(mediaQuery.matches);\n    }\n  }, []);\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (prefersReducedMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 lg:p-12 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] ${className}`}\n      id=\"mood-hero-root\"\n    >\n      <BackgroundAtmosphere />\n\n      {/* Main Website Container Panel */}\n      <main\n        className=\"relative w-full max-w-[1180px] min-h-[720px] sm:min-h-[780px] md:min-h-[820px] lg:min-h-[850px] rounded-[24px] sm:rounded-[30px] md:rounded-[36px] bg-[#FFFDF4] border border-[rgba(120,110,90,0.14)] shadow-[0_24px_70px_-15px_rgba(80,70,50,0.14),0_0_1px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden z-10 transition-transform duration-300 ease-out\"\n        style={{\n          transform: prefersReducedMotion ? 'none' : `translate3d(${mousePos.x * 2}px, ${mousePos.y * 2}px, 0)`,\n        }}\n      >\n        {/* Subtle white inner sheen */}\n        <div className=\"absolute inset-0 rounded-[inherit] pointer-events-none border border-white/60 z-30\" />\n\n        {/* Top Navbar */}\n        <Navbar\n          onActionClick={(action) => {\n            if (action === 'Try for free') {\n              soundManager.playChime();\n              setIsModalOpen(true);\n            }\n          }}\n        />\n\n        {/* Center Hero Content */}\n        <div className=\"relative z-20 flex flex-col items-center text-center px-4 sm:px-6\">\n          <SocialProof />\n\n          <div className=\"relative inline-block mt-1 sm:mt-2\">\n            <SparkleDoodleLeft />\n            <h1 className=\"text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.035em] leading-[1.04] sm:leading-[1.02] max-w-[680px] mx-auto select-none\">\n              Regulate your mood\n              <br />\n              with our videos\n            </h1>\n            <CurlyDoodleRight />\n          </div>\n\n          <p className=\"mt-3.5 sm:mt-4 text-[12px] sm:text-[13px] md:text-[13.5px] text-neutral-500 font-normal leading-[1.45] max-w-sm sm:max-w-md mx-auto select-none tracking-tight\">\n            Our pre recorded sessions contain all the essentials\n            <br className=\"hidden sm:inline\" /> to help you fix your mood in few sessions\n          </p>\n\n          <div className=\"mt-5 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3 z-30\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playChime();\n                setIsModalOpen(true);\n              }}\n              className=\"group inline-flex items-center justify-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all cursor-pointer\"\n            >\n              <span>Play Video</span>\n              <Zap className=\"w-3.5 h-3.5 fill-white text-white group-hover:scale-110 transition-transform\" />\n            </button>\n\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(460, 0.06);\n                setIsModalOpen(true);\n              }}\n              className=\"inline-flex items-center justify-center px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-800 text-[12px] sm:text-[12.5px] font-medium tracking-tight border border-neutral-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-neutral-50 transition-all cursor-pointer\"\n            >\n              Learn More\n            </button>\n          </div>\n        </div>\n\n        {/* 3D Perspective Floor Grid */}\n        <PerspectiveFloorGrid />\n\n        {/* Lower cropped illustrated character cards */}\n        <div className=\"relative mt-auto w-full\">\n          <VideoCards\n            onCardClick={(name) => {\n              soundManager.playChime();\n              setSelectedSession(name);\n              setIsModalOpen(true);\n            }}\n          />\n        </div>\n      </main>\n\n      {/* Video Modal Drawer */}\n      <VideoModal\n        isOpen={isModalOpen}\n        onClose={() => setIsModalOpen(false)}\n        initialSession={selectedSession}\n      />\n    </div>\n  );\n}\n\n```",
      antigravity: "[Antigravity Agent Blueprint]\nTask: Deploy production Mood Hero playful wellness editorial hero section.\nTech Stack: React 19, TypeScript, Tailwind CSS, Lucide Icons, Web Audio API.\nLive Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\nProduction Implementation:\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { Zap, Play, Pause, Volume2, VolumeX, X, Sparkles, Heart } from 'lucide-react';\n\n// ============================================================================\n// 1. WEB AUDIO SYNTHESIZER\n// ============================================================================\nclass SoundManager {\n  private ctx: AudioContext | null = null;\n  public enabled: boolean = true;\n\n  private getContext(): AudioContext | null {\n    if (typeof window === 'undefined') return null;\n    if (!this.ctx) {\n      const AudioCtx =\n        window.AudioContext ||\n        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;\n      if (AudioCtx) this.ctx = new AudioCtx();\n    }\n    if (this.ctx && this.ctx.state === 'suspended') {\n      this.ctx.resume().catch(() => {});\n    }\n    return this.ctx;\n  }\n\n  public playBubble(freq: number = 440, duration: number = 0.08) {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const osc = ctx.createOscillator();\n      const gain = ctx.createGain();\n      osc.type = 'sine';\n      const now = ctx.currentTime;\n      osc.frequency.setValueAtTime(freq, now);\n      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);\n      gain.gain.setValueAtTime(0.04, now);\n      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);\n      osc.connect(gain);\n      gain.connect(ctx.destination);\n      osc.start(now);\n      osc.stop(now + duration);\n    } catch {}\n  }\n\n  public playChime() {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const now = ctx.currentTime;\n      const notes = [523.25, 659.25, 783.99, 1046.5];\n      notes.forEach((freq, idx) => {\n        const osc = ctx.createOscillator();\n        const gain = ctx.createGain();\n        osc.type = 'triangle';\n        const startTime = now + idx * 0.06;\n        osc.frequency.setValueAtTime(freq, startTime);\n        gain.gain.setValueAtTime(0.03, startTime);\n        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);\n        osc.connect(gain);\n        gain.connect(ctx.destination);\n        osc.start(startTime);\n        osc.stop(startTime + 0.65);\n      });\n    } catch {}\n  }\n}\n\nexport const soundManager = new SoundManager();\n\n// ============================================================================\n// 2. BACKGROUND ATMOSPHERE & ORGANIC FOLIAGE SHADOWS\n// ============================================================================\nexport const BackgroundAtmosphere: React.FC = () => {\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#EDE8DE]\"\n    >\n      <div className=\"absolute inset-0 bg-gradient-to-b from-[#F2EEE4] via-[#ECE7DD] to-[#E6E0D4] opacity-90\" />\n\n      {/* Top Golden Sun Crest */}\n      <div\n        className=\"absolute left-1/2 -translate-x-1/2 top-[-140px] sm:top-[-180px] md:top-[-220px] w-[600px] sm:w-[850px] md:w-[1100px] h-[550px] sm:h-[750px] md:h-[900px] rounded-full bg-gradient-to-b from-[#E7A635] via-[#E29A28] to-[#D98E1F] opacity-95 blur-[1px] shadow-2xl transition-transform duration-1000\"\n        style={{ boxShadow: '0 0 120px 40px rgba(231, 166, 53, 0.35)' }}\n      />\n      <div className=\"absolute top-[10%] left-[20%] w-[500px] h-[400px] rounded-full bg-white/25 blur-[120px]\" />\n      <div className=\"absolute top-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#FFE4A0]/20 blur-[130px]\" />\n\n      {/* Top Left Leaf Shadow */}\n      <div className=\"absolute -top-12 -left-16 w-[480px] h-[480px] opacity-[0.28] blur-[28px] animate-[pulse_14s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 60 40 Q 120 70 170 140 Q 120 180 80 150 Q 50 110 60 40 Z\" />\n          <path d=\"M 140 30 Q 230 50 260 120 Q 200 160 160 110 Q 130 70 140 30 Z\" />\n          <path d=\"M 90 150 Q 160 210 200 300 Q 140 310 110 240 Q 80 190 90 150 Z\" />\n          <path d=\"M 190 130 Q 280 190 320 270 Q 270 300 220 230 Q 180 170 190 130 Z\" />\n          <circle cx=\"110\" cy=\"90\" r=\"45\" />\n          <circle cx=\"200\" cy=\"110\" r=\"55\" />\n        </svg>\n      </div>\n\n      {/* Top Right Leaf Shadow */}\n      <div className=\"absolute -top-16 -right-16 w-[560px] h-[560px] opacity-[0.25] blur-[32px] animate-[pulse_16s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 340 30 Q 280 70 230 140 Q 280 180 320 150 Q 350 110 340 30 Z\" />\n          <path d=\"M 260 20 Q 170 50 140 120 Q 200 160 240 110 Q 270 70 260 20 Z\" />\n          <circle cx=\"280\" cy=\"80\" r=\"50\" />\n          <circle cx=\"190\" cy=\"100\" r=\"60\" />\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. TOP FLOATING NAVBAR\n// ============================================================================\ninterface NavbarProps {\n  onActionClick?: (action: string) => void;\n}\n\nexport const Navbar: React.FC<NavbarProps> = ({ onActionClick }) => {\n  const links = ['Projects', 'Solutions', 'Pricing', 'Company', 'Support'];\n\n  const handleLinkClick = (e: React.MouseEvent, link: string) => {\n    e.preventDefault();\n    soundManager.playBubble(520, 0.05);\n    onActionClick?.(link);\n  };\n\n  const handleTryClick = (e: React.MouseEvent) => {\n    e.preventDefault();\n    soundManager.playBubble(620, 0.08);\n    onActionClick?.('Try for free');\n  };\n\n  return (\n    <header className=\"relative w-full pt-4 sm:pt-6 flex justify-center items-center z-30 px-4\">\n      <nav\n        aria-label=\"Main Navigation\"\n        className=\"inline-flex items-center gap-2 sm:gap-4 md:gap-5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)]\"\n      >\n        <button\n          type=\"button\"\n          onClick={(e) => handleLinkClick(e, 'Home')}\n          className=\"flex items-center justify-center w-6 h-6 rounded-full bg-neutral-900 text-white cursor-pointer focus:outline-hidden\"\n          title=\"Mood Hero\"\n        >\n          <svg viewBox=\"0 0 24 24\" className=\"w-3.5 h-3.5 fill-current\">\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1C1C1E\" />\n            <path d=\"M 12 4 A 8 8 0 0 1 20 12 L 12 12 Z\" fill=\"#FFFFFF\" />\n            <circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#1C1C1E\" />\n          </svg>\n        </button>\n\n        <div className=\"hidden sm:flex items-center gap-3.5 md:gap-5 text-[11px] md:text-[12px] font-medium text-neutral-600\">\n          {links.map((link) => (\n            <a\n              key={link}\n              href={`#${link.toLowerCase()}`}\n              onClick={(e) => handleLinkClick(e, link)}\n              className=\"transition-colors hover:text-neutral-950 focus:outline-hidden\"\n            >\n              {link}\n            </a>\n          ))}\n        </div>\n\n        <button\n          type=\"button\"\n          onClick={handleTryClick}\n          className=\"inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#111111] text-white text-[10.5px] sm:text-[11px] font-medium tracking-tight hover:bg-neutral-800 transition-all cursor-pointer\"\n        >\n          Try for free\n        </button>\n      </nav>\n    </header>\n  );\n};\n\n// ============================================================================\n// 4. SOCIAL PROOF STACK\n// ============================================================================\nexport const SocialProof: React.FC = () => {\n  const avatars = [\n    { id: '1', name: 'Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },\n    { id: '2', name: 'Marcus', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },\n    { id: '3', name: 'Aisha', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },\n    { id: '4', name: 'Kai', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },\n  ];\n\n  return (\n    <div className=\"flex flex-col items-center justify-center select-none pt-7 sm:pt-9 md:pt-11 mb-3 sm:mb-4\">\n      <div className=\"mb-1 w-6 h-4 text-neutral-900 flex justify-center\">\n        <svg viewBox=\"0 0 24 16\" className=\"w-5 h-3.5 fill-none stroke-current stroke-[2.2] stroke-linecap-round\">\n          <path d=\"M 6 13 L 2 3\" />\n          <path d=\"M 12 14 L 12 1\" />\n          <path d=\"M 18 13 L 22 3\" />\n        </svg>\n      </div>\n\n      <div className=\"inline-flex items-center gap-2\">\n        <div className=\"flex items-center -space-x-2\">\n          {avatars.map((avatar, idx) => (\n            <div\n              key={avatar.id}\n              className=\"relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full overflow-hidden border-[1.5px] border-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-neutral-200\"\n              style={{ zIndex: avatars.length - idx }}\n            >\n              <img src={avatar.url} alt={avatar.name} className=\"w-full h-full object-cover\" />\n            </div>\n          ))}\n        </div>\n        <span className=\"text-[11px] sm:text-[11.5px] font-normal text-neutral-500 tracking-tight\">\n          Over 1k happy users\n        </span>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. HERO DOODLES\n// ============================================================================\nexport const SparkleDoodleLeft: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -left-8 sm:-left-11 md:-left-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 44 48\"\n      className=\"w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 24 4 C 24.5 14 26 18 36 19 C 26 20 24.5 24 24 34 C 23.5 24 22 20 12 19 C 22 18 23.5 14 24 4 Z\" />\n      <path d=\"M 10 32 C 10.3 36.5 11 38 16 38.5 C 11 39 10.3 40.5 10 45 C 9.7 40.5 9 39 4 38.5 C 9 38 9.7 36.5 10 32 Z\" />\n    </svg>\n  </div>\n);\n\nexport const CurlyDoodleRight: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -right-8 sm:-right-11 md:-right-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 36 48\"\n      className=\"w-6 h-8 sm:w-7 sm:h-9 md:w-8 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 12 6 C 18 4, 25 7, 26 12 C 27 18, 17 21, 14 23 C 10 25, 12 31, 18 32 C 24 33, 27 29, 28 36 C 29 41, 23 44, 20 44\" />\n    </svg>\n  </div>\n);\n\n// ============================================================================\n// 6. 3D PERSPECTIVE FLOOR GRID\n// ============================================================================\nexport const PerspectiveFloorGrid: React.FC = () => {\n  const width = 1200;\n  const height = 500;\n  const vpX = 600;\n  const vpY = 30;\n\n  const rays: { x1: number; y1: number; x2: number; y2: number }[] = [];\n  for (let i = -16; i <= 16; i++) {\n    rays.push({ x1: vpX, y1: vpY, x2: vpX + i * 58, y2: height });\n  }\n\n  const horizLines: number[] = [];\n  const totalHoriz = 22;\n  for (let i = 1; i <= totalHoriz; i++) {\n    const progress = Math.pow(i / totalHoriz, 1.7);\n    horizLines.push(vpY + (height - vpY) * progress);\n  }\n\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"absolute inset-x-0 bottom-0 top-[285px] sm:top-[305px] md:top-[320px] pointer-events-none select-none z-10 overflow-hidden\"\n      style={{\n        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n      }}\n    >\n      <svg\n        viewBox={`0 0 ${width} ${height}`}\n        preserveAspectRatio=\"none\"\n        className=\"w-full h-full stroke-[#E2D8C6] opacity-85\"\n        strokeWidth=\"1.15\"\n      >\n        {rays.map((ray, i) => (\n          <line key={`ray-${i}`} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />\n        ))}\n        {horizLines.map((y, i) => (\n          <line key={`horiz-${i}`} x1={0} y1={y} x2={width} y2={y} />\n        ))}\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 7. THE THREE ILLUSTRATED VIDEO CARDS\n// ============================================================================\n\n// Left Blue Card: Golden Sun Character\nexport const SunCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(480, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(440, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(-1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(36,185,231,0.22)]\"\n        style={{ backgroundColor: '#24B9E7' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Purple Pill (Top Right) */}\n          <g transform=\"translate(245, 110) rotate(35)\">\n            <rect x=\"-16\" y=\"-8\" width=\"32\" height=\"16\" rx=\"8\" fill=\"#A47AE8\" stroke=\"#111111\" strokeWidth=\"2.8\" />\n          </g>\n          {/* Green Cross (Top Left) */}\n          <g transform=\"translate(68, 140) rotate(15)\">\n            <path\n              d=\"M -3 -12 L 3 -12 L 3 -3 L 12 -3 L 12 3 L 3 3 L 3 12 L -3 12 L -3 3 L -12 3 L -12 -3 L -3 -3 Z\"\n              fill=\"#67C85A\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.4\"\n            />\n          </g>\n          {/* Sun Body & Face */}\n          <g transform=\"translate(195, 335)\">\n            {[-135, -115, -95, -75, -55, -35, -15, 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -16 -88 L 0 -124 L 16 -88 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFC74A\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n                strokeLinejoin=\"round\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"92\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Happy eyes & smile */}\n            <path d=\"M -44 -14 Q -32 -26 -20 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <path d=\"M 20 -14 Q 32 -26 44 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -30 18 Q 0 46 30 18\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n          {/* Fluffy Cloud */}\n          <g transform=\"translate(180, 420)\">\n            <path\n              d=\"M -110 30 C -125 15, -120 -10, -95 -15 C -90 -45, -50 -55, -25 -35 C -5 -65, 45 -65, 65 -35 C 95 -45, 125 -15, 120 15 C 135 30, 120 60, 95 65 L -95 65 C -115 60, -125 45, -110 30 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.6\"\n            />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Center Pink Card: Peace Hand Character\nexport const PeaceHandCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playChime();\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(520, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative z-20 cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-16px) scale(1.025)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[260px] sm:w-[310px] md:w-[360px] lg:w-[390px] h-[370px] sm:h-[430px] md:h-[500px] rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px] overflow-hidden shadow-[0_20px_50px_rgba(245,156,199,0.35)]\"\n        style={{ backgroundColor: '#F59CC7' }}\n      >\n        <svg viewBox=\"0 0 380 500\" className=\"w-full h-full pointer-events-none\">\n          {/* Sparkles */}\n          <g transform=\"translate(268, 120)\">\n            <path\n              d=\"M 0 -22 C 1 -8, 8 -1, 22 0 C 8 1, 1 8, 0 22 C -1 8, -8 1, -22 0 C -8 -1, -1 -8, 0 -22 Z\"\n              fill=\"#FFD242\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Green Daisy Flower */}\n          <g transform=\"translate(280, 185) scale(1.15)\">\n            {[0, 72, 144, 216, 288].map((angle, i) => (\n              <ellipse\n                key={i}\n                cx=\"0\"\n                cy=\"-16\"\n                rx=\"8\"\n                ry=\"12\"\n                transform={`rotate(${angle})`}\n                fill=\"#94DC78\"\n                stroke=\"#111111\"\n                strokeWidth=\"2.6\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"2.6\" />\n          </g>\n          {/* White Peace Hand Glove */}\n          <g transform=\"translate(190, 290)\">\n            {/* Index Finger */}\n            <path\n              d=\"M -24 -15 L -22 -145 C -22 -162, 2 -162, 2 -145 L 2 -40\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Middle Finger */}\n            <path\n              d=\"M 2 -40 L 4 -148 C 4 -165, 28 -165, 28 -148 L 28 -15\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Ring & Palm */}\n            <path\n              d=\"M 27 -20 C 38 -25, 48 -15, 46 8 C 44 26, 30 35, 12 35\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            <path\n              d=\"M -42 10 C -48 35, -42 65, -30 82 L 30 82 C 42 65, 46 35, 42 10 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Thumb */}\n            <path\n              d=\"M -42 12 C -45 -10, -32 -25, -12 -18 C 4 -12, 10 2, 4 20 C -2 36, -20 40, -38 35 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Glove Cuff & Sleeve */}\n            <g transform=\"translate(0, 84)\">\n              <rect x=\"-36\" y=\"0\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            <g transform=\"translate(0, 100)\">\n              <path d=\"M -32 0 L 32 0 L 30 35 L -30 35 Z\" fill=\"#56B864\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            {/* \"IT'S\" Banner */}\n            <g transform=\"translate(0, 135)\">\n              <rect x=\"-42\" y=\"0\" width=\"84\" height=\"45\" rx=\"10\" fill=\"#24B9E7\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n              <text x=\"0\" y=\"26\" fill=\"#FFFFFF\" fontSize=\"20\" fontWeight=\"800\" textAnchor=\"middle\">\n                IT'S\n              </text>\n            </g>\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Right Coral Card: Sunflower Character\nexport const FlowerCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(640, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(600, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(248,113,98,0.22)]\"\n        style={{ backgroundColor: '#F87162' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Cyan Star Burst (Top Right) */}\n          <g transform=\"translate(262, 105)\">\n            <path\n              d=\"M 0 -24 L 6 -8 L 22 -15 L 14 0 L 28 8 L 11 12 L 16 28 L 2 17 L -6 30 L -8 14 L -24 18 L -14 3 L -28 -6 L -12 -11 L -15 -26 L -2 -14 Z\"\n              fill=\"#15C0F6\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Flower Body */}\n          <g transform=\"translate(160, 345)\">\n            {[-130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -18 -85 C -22 -115, -15 -138, 0 -140 C 15 -138, 22 -115, 18 -85 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFD147\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"88\" fill=\"#67C85A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Side-Glance Eyes */}\n            <g transform=\"translate(-32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            <g transform=\"translate(32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            {/* Nose & Smirk */}\n            <circle cx=\"0\" cy=\"10\" r=\"7.5\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -16 28 Q 0 42 22 26\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Video Cards Row\nexport const VideoCards: React.FC<{ onCardClick: (cardName: string) => void }> = ({ onCardClick }) => {\n  return (\n    <div className=\"relative w-full flex justify-center items-end select-none pointer-events-auto z-20\">\n      <div className=\"relative flex items-end justify-center -space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20\">\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <SunCard onClick={() => onCardClick('Sunny Morning Routine')} />\n        </div>\n        <div className=\"z-20 transition-transform duration-500 hover:z-30 -translate-y-3 sm:-translate-y-5 md:-translate-y-7\">\n          <PeaceHandCard onClick={() => onCardClick('Peace & Calm Essentials')} />\n        </div>\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <FlowerCard onClick={() => onCardClick('Mood Bloom Focus')} />\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 8. INTERACTIVE VIDEO MODAL (EDITORIAL SESSION DRAWER)\n// ============================================================================\ninterface VideoModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  initialSession: string;\n}\n\nexport const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, initialSession }) => {\n  const [activeSession, setActiveSession] = useState(initialSession);\n  const [isPlaying, setIsPlaying] = useState(true);\n  const [audioEnabled, setAudioEnabled] = useState(true);\n  const [progress, setProgress] = useState(38);\n\n  useEffect(() => {\n    setActiveSession(initialSession);\n    setIsPlaying(true);\n  }, [initialSession, isOpen]);\n\n  useEffect(() => {\n    if (!isPlaying || !isOpen) return;\n    const interval = setInterval(() => {\n      setProgress((p) => (p >= 100 ? 0 : p + 0.4));\n    }, 100);\n    return () => clearInterval(interval);\n  }, [isPlaying, isOpen]);\n\n  if (!isOpen) return null;\n\n  const sessions = [\n    { name: 'Sunny Morning Routine', time: '12 min', mood: 'Vibrant & Energized', color: '#24B9E7' },\n    { name: 'Peace & Calm Essentials', time: '18 min', mood: 'Deep Serenity & Focus', color: '#F59CC7' },\n    { name: 'Mood Bloom Focus', time: '15 min', mood: 'Joyful Growth & Bloom', color: '#F87162' },\n  ];\n\n  return (\n    <div\n      role=\"dialog\"\n      aria-modal=\"true\"\n      className=\"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn\"\n      onClick={onClose}\n    >\n      <div\n        className=\"relative w-full max-w-2xl rounded-[32px] bg-[#FFFDF4] border border-[#111111]/10 shadow-[0_32px_80px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col p-6 sm:p-8\"\n        onClick={(e) => e.stopPropagation()}\n      >\n        {/* Header bar */}\n        <div className=\"flex items-center justify-between pb-5 border-b border-neutral-200\">\n          <div className=\"flex items-center gap-2\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-[#56B864] animate-ping\" />\n            <span className=\"text-xs font-semibold uppercase tracking-wider text-neutral-500\">\n              Editorial Mood Session\n            </span>\n          </div>\n          <button\n            type=\"button\"\n            onClick={onClose}\n            className=\"p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer\"\n          >\n            <X size={16} />\n          </button>\n        </div>\n\n        {/* Video simulation screen */}\n        <div className=\"relative mt-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1A1A1E] to-[#2C2D35] flex items-center justify-center text-white shadow-inner\">\n          {/* Calming animated breathing aura */}\n          <div\n            className=\"absolute w-48 h-48 rounded-full opacity-40 blur-2xl animate-[pulse_6s_ease-in-out_infinite]\"\n            style={{\n              backgroundColor: sessions.find((s) => s.name === activeSession)?.color || '#F59CC7',\n            }}\n          />\n\n          {/* Calming center illustration */}\n          <div className=\"relative z-10 flex flex-col items-center text-center px-4\">\n            <div className=\"w-16 h-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3\">\n              <Sparkles className=\"w-8 h-8 text-[#FFD242] animate-bounce\" />\n            </div>\n            <h3 className=\"text-xl sm:text-2xl font-bold tracking-tight text-white mb-1\">\n              {activeSession}\n            </h3>\n            <p className=\"text-xs sm:text-sm text-neutral-300 font-normal\">\n              Breathing Inhale (4s) • Hold (4s) • Exhale (6s)\n            </p>\n          </div>\n\n          {/* Progress bar */}\n          <div className=\"absolute bottom-0 inset-x-0 h-1.5 bg-white/20\">\n            <div\n              className=\"h-full bg-[#24B9E7] transition-all duration-100 ease-linear\"\n              style={{ width: `${progress}%` }}\n            />\n          </div>\n        </div>\n\n        {/* Media Controls */}\n        <div className=\"flex items-center justify-between mt-4 px-1\">\n          <div className=\"flex items-center gap-3\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(isPlaying ? 380 : 540, 0.05);\n                setIsPlaying(!isPlaying);\n              }}\n              className=\"w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer\"\n            >\n              {isPlaying ? <Pause size={16} /> : <Play size={16} className=\"ml-0.5\" />}\n            </button>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setAudioEnabled(!audioEnabled);\n                soundManager.enabled = !audioEnabled;\n                soundManager.playBubble(500, 0.05);\n              }}\n              className=\"w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center hover:bg-neutral-50 transition-colors cursor-pointer\"\n            >\n              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}\n            </button>\n          </div>\n\n          <div className=\"inline-flex items-center gap-1.5 text-xs text-neutral-500\">\n            <Heart size={14} className=\"text-rose-500 fill-rose-500\" />\n            <span>Guided Session Active</span>\n          </div>\n        </div>\n\n        {/* Mood Selector Tabs */}\n        <div className=\"mt-5 pt-4 border-t border-neutral-200\">\n          <span className=\"text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2.5\">\n            Switch Guided Routine\n          </span>\n          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n            {sessions.map((sess) => (\n              <button\n                type=\"button\"\n                key={sess.name}\n                onClick={() => {\n                  soundManager.playChime();\n                  setActiveSession(sess.name);\n                }}\n                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${\n                  activeSession === sess.name\n                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'\n                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200'\n                }`}\n              >\n                <div className=\"text-xs font-bold truncate\">{sess.name}</div>\n                <div\n                  className={`text-[10px] ${\n                    activeSession === sess.name ? 'text-neutral-300' : 'text-neutral-400'\n                  }`}\n                >\n                  {sess.time} • {sess.mood}\n                </div>\n              </button>\n            ))}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 9. MAIN MOOD HERO COMPONENT\n// ============================================================================\nexport interface MoodHeroProps {\n  className?: string;\n}\n\nexport default function MoodHero({ className = '' }: MoodHeroProps) {\n  const [isModalOpen, setIsModalOpen] = useState(false);\n  const [selectedSession, setSelectedSession] = useState('Peace & Calm Essentials');\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);\n\n  useEffect(() => {\n    if (typeof window !== 'undefined') {\n      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');\n      setPrefersReducedMotion(mediaQuery.matches);\n    }\n  }, []);\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (prefersReducedMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 lg:p-12 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] ${className}`}\n      id=\"mood-hero-root\"\n    >\n      <BackgroundAtmosphere />\n\n      {/* Main Website Container Panel */}\n      <main\n        className=\"relative w-full max-w-[1180px] min-h-[720px] sm:min-h-[780px] md:min-h-[820px] lg:min-h-[850px] rounded-[24px] sm:rounded-[30px] md:rounded-[36px] bg-[#FFFDF4] border border-[rgba(120,110,90,0.14)] shadow-[0_24px_70px_-15px_rgba(80,70,50,0.14),0_0_1px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden z-10 transition-transform duration-300 ease-out\"\n        style={{\n          transform: prefersReducedMotion ? 'none' : `translate3d(${mousePos.x * 2}px, ${mousePos.y * 2}px, 0)`,\n        }}\n      >\n        {/* Subtle white inner sheen */}\n        <div className=\"absolute inset-0 rounded-[inherit] pointer-events-none border border-white/60 z-30\" />\n\n        {/* Top Navbar */}\n        <Navbar\n          onActionClick={(action) => {\n            if (action === 'Try for free') {\n              soundManager.playChime();\n              setIsModalOpen(true);\n            }\n          }}\n        />\n\n        {/* Center Hero Content */}\n        <div className=\"relative z-20 flex flex-col items-center text-center px-4 sm:px-6\">\n          <SocialProof />\n\n          <div className=\"relative inline-block mt-1 sm:mt-2\">\n            <SparkleDoodleLeft />\n            <h1 className=\"text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.035em] leading-[1.04] sm:leading-[1.02] max-w-[680px] mx-auto select-none\">\n              Regulate your mood\n              <br />\n              with our videos\n            </h1>\n            <CurlyDoodleRight />\n          </div>\n\n          <p className=\"mt-3.5 sm:mt-4 text-[12px] sm:text-[13px] md:text-[13.5px] text-neutral-500 font-normal leading-[1.45] max-w-sm sm:max-w-md mx-auto select-none tracking-tight\">\n            Our pre recorded sessions contain all the essentials\n            <br className=\"hidden sm:inline\" /> to help you fix your mood in few sessions\n          </p>\n\n          <div className=\"mt-5 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3 z-30\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playChime();\n                setIsModalOpen(true);\n              }}\n              className=\"group inline-flex items-center justify-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all cursor-pointer\"\n            >\n              <span>Play Video</span>\n              <Zap className=\"w-3.5 h-3.5 fill-white text-white group-hover:scale-110 transition-transform\" />\n            </button>\n\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(460, 0.06);\n                setIsModalOpen(true);\n              }}\n              className=\"inline-flex items-center justify-center px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-800 text-[12px] sm:text-[12.5px] font-medium tracking-tight border border-neutral-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-neutral-50 transition-all cursor-pointer\"\n            >\n              Learn More\n            </button>\n          </div>\n        </div>\n\n        {/* 3D Perspective Floor Grid */}\n        <PerspectiveFloorGrid />\n\n        {/* Lower cropped illustrated character cards */}\n        <div className=\"relative mt-auto w-full\">\n          <VideoCards\n            onCardClick={(name) => {\n              soundManager.playChime();\n              setSelectedSession(name);\n              setIsModalOpen(true);\n            }}\n          />\n        </div>\n      </main>\n\n      {/* Video Modal Drawer */}\n      <VideoModal\n        isOpen={isModalOpen}\n        onClose={() => setIsModalOpen(false)}\n        initialSession={selectedSession}\n      />\n    </div>\n  );\n}\n\n```",
      claude: "Build an exact, pixel-accurate, interactive React + Tailwind CSS + TypeScript hero section matching this high-end playful wellness editorial aesthetic.\n\nLive Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\nRecreate an exact, pixel-accurate, interactive React + Tailwind CSS + TypeScript hero section matching this high-end playful wellness editorial aesthetic.\n\n### 1. CORE VISUAL SPECIFICATIONS & PALETTE\n- **Outer Canvas Background**: `#EDE8DE` with a warm subtle gradient `linear-gradient(to bottom, #F2EEE4, #ECE7DD, #E6E0D4)`.\n- **Top Golden Sun Crest**: An enormous circular warm amber glow element positioned behind the main panel:\n  - Width: `w-[600px] sm:w-[850px] md:w-[1100px]`, Height: `h-[550px] sm:h-[750px] md:h-[900px]`.\n  - Position: `left: 50%; transform: translateX(-50%); top: -180px` (peaking out from behind the top center of the main panel).\n  - Background: `linear-gradient(to bottom, #E7A635, #E29A28, #D98E1F)`.\n  - Shadow: `box-shadow: 0 0 120px 40px rgba(231, 166, 53, 0.35)`.\n- **Dappled Foliage Shadows**: Organic botanical shadow shapes drifting slowly with low opacity (`22% - 28%`) and soft Gaussian blur (`blur-[28px]` to `blur-[36px]`) in the top-left, top-right, and side margins.\n- **Main Website Container Panel**:\n  - Max Width: `1180px`, Width: `90% - 94%` of viewport.\n  - Min Height: `780px - 850px`.\n  - Background: Crisp ivory cream `#FFFDF4`.\n  - Border Radius: `rounded-[28px] sm:rounded-[32px] md:rounded-[36px]`.\n  - Border: `1px solid rgba(120, 110, 90, 0.14)`.\n  - Shadow: `box-shadow: 0 24px 70px -15px rgba(80, 70, 50, 0.14), 0 0 1px rgba(0, 0, 0, 0.06)`.\n  - Inner Sheen: 1px subtle white inset border overlay.\n  - Overflow: `overflow: hidden` (ensures the three cards are clipped naturally across their lower edges).\n\n---\n\n### 2. TOP FLOATING NAVBAR SPECIFICATION\n- **Container**: Centered floating pill navbar (`top: 20px;`).\n  - Styling: `rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)] px-3 py-1.5`.\n- **Logo Mark (Left)**:\n  - 24px × 24px circular dark badge (`bg-neutral-900`) containing a 14px minimalist zen-timer dial icon (dark circle with a crisp white quarter-circle wedge cutout).\n- **Navigation Links (Center)**:\n  - Items: `Projects`, `Solutions`, `Pricing`, `Company`, `Support`.\n  - Font: Plus Jakarta Sans / Inter, `11.5px` (`text-[11.5px]`), `font-medium`, color `#4B5563`, hover `#111111`, gap `18px - 20px`.\n- **CTA Button (Right)**:\n  - \"Try for free\": Rounded black pill (`bg-[#111111] text-white text-[11px] font-medium px-3 py-1 rounded-full`).\n\n---\n\n### 3. HERO CONTENT SPECIFICATION\n- **Social Proof Stack**:\n  - Placed centered above the heading with `pt-9 sm:pt-11 mb-3.5`.\n  - Top: Hand-drawn 3-ray celebration burst marks (\\|/) in black line stroke (`stroke-width: 2.2px; stroke-linecap: round;`).\n  - Stack: 4 overlapping circular portrait avatars (`22px` diameter, `1.5px` white border, `-space-x-2`).\n  - Label: `\"Over 1k happy users\"` in `11.5px`, regular weight, color `#6B7280`.\n- **Hero Main Heading**:\n  - Exact Text (2 lines):\n    Regulate your mood\n    with our videos\n  - Typography: Plus Jakarta Sans / Inter Bold, `text-3xl sm:text-4xl md:text-5xl lg:text-[54px]`, color `#111111`, line-height `1.02 - 1.04`, tracking `tracking-[-0.035em]`.\n  - **Left Framing Doodle**: Hand-drawn 4-pointed sparkle star with a smaller companion sparkle star to its lower-left (`stroke: #111111; stroke-width: 2.2px;`).\n  - **Right Framing Doodle**: Hand-drawn spiral/curly loop telephone coil doodle with a downward tail (`stroke: #111111; stroke-width: 2.2px;`).\n- **Description**:\n  - Text:\n    Our pre recorded sessions contain all the essentials\n    to help you fix your mood in few sessions\n  - Typography: `13px - 13.5px`, regular, color `#6B7280`, max-width `440px`, centered, line-height `1.45`.\n- **Action Buttons**:\n  - Button 1 (\"Play Video\"): Black pill (`bg-[#111111] text-white px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center gap-1.5`) featuring a small white lightning bolt icon (⚡ / Zap).\n  - Button 2 (\"Learn More\"): White pill (`bg-white border border-neutral-200/90 text-neutral-800 px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_1px_4px_rgba(0,0,0,0.04)]`).\n  - Spacing: `gap-3`, centered, `mt-5 sm:mt-6`.\n\n---\n\n### 4. 3D PERSPECTIVE FLOOR GRID\n- Positioned directly below the CTA buttons (starting around `top: 310px`) and receding towards the bottom.\n- Radiating perspective lines emanating from a central vanishing point `(600, 30)` to the bottom width.\n- Transverse horizontal lines calculated via power curve `y = vpY + (height - vpY) * Math.pow(i / total, 1.7)` to create authentic 3D spatial perspective foreshortening.\n- Line Color: Warm sandy cream `#E2D8C6`, stroke-width `1.15px`.\n- Gradient Fade: Masked with `linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)` so it fades smoothly into the cream panel background below the CTA buttons.\n\n---\n\n### 5. THE THREE ILLUSTRATED VIDEO CARDS\nArranged in an overlapping horizontal row, emerging from the bottom edge and translated downward (`translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20`) so their lower bodies are cropped:\n\n1. **Left Blue Card (`#24B9E7`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Golden Sun Character (`#FFC74A`) with bold black outlines (`stroke-width: 3.4px`).\n     - Radiating triangular zigzag rays around the circular body.\n     - Facial features: Closed happy smiling eyes (`^ ^`) with eyelash ticks, button pink nose (`#FF8595`), joyful mouth with dimples, cheek freckles.\n     - Puffy white cloud at the bottom in front of the sun with bubbly curves and inner crease lines.\n     - Floating confetti: Purple pill capsule (`#A47AE8`) at top right, green 4-petal clover cross (`#67C85A`) at top left, magenta blossom (`#F43F5E`), and scattered dots.\n\n2. **Center Pink Card (`#F59CC7`)**:\n   - Width: `260px sm:310px md:360px lg:390px`, Height: `370px sm:430px md:500px`.\n   - Top Radius: `rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px]`.\n   - Dominant foreground layer (`z-index: 20`, overlapping both left and right cards with negative margins `-space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22` and elevated `-translate-y-3 sm:-translate-y-5 md:-translate-y-7`).\n   - Artwork:\n     - Large white glove Peace Hand (✌️) with thick black outlines (`stroke-width: 3.8px`).\n     - Index and middle fingers pointing up, ring and pinky curled down, thumb folded across.\n     - Detailed knuckle and palm crease lines.\n     - White glove wrist cuff band, green wrist sleeve (`#56B864`) below the cuff.\n     - Bright cyan blue label (`#24B9E7`) with white bold text `\"IT'S\"` extending into the lower crop.\n     - Floating elements: Two green daisies with yellow centers on either side, yellow 4-pointed sparkle stars, and scattered dots.\n\n3. **Right Coral Card (`#F87162`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Sunflower character with an emerald/mint green circular face (`#67C85A`) and rounded golden-yellow petals (`#FFD147`) all around.\n     - Big cartoon eyes glancing toward the upper-left with cyan iris, black pupils, white reflection glints, eyelids, and arched black eyebrows.\n     - Pink button nose and side smirk smile with dimple.\n     - Top right accent: Electric cyan 8-pointed star burst (`#15C0F6`) with bold black outline.\n\n---\n\n### 6. INTERACTIVITY, AUDIO & PARALLAX\n- **Desktop Mouse Parallax**: Soft mouse movement interpolation shifting the background sun by 2px, floor grid by 3px, and cards by 5-7px.\n- **Web Audio Synthesizer**: Organic synthesized bubble pop sound on button clicks / card hover (`440Hz - 600Hz`), and a soothing 4-note chime for \"Play Video\" and featured card interactions.\n- **Interactive Video Modal**: Opens an editorial session preview drawer with calming breathing animation, audio toggle, play/pause controls, and mood selector tabs (\"Sunny Morning Routine\", \"Peace & Inner Calm\", \"Mood Bloom Harmony\").\n- **Accessibility**: Complete keyboard navigation and full `prefers-reduced-motion` compliance.\n\n---\n\nLive Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { Zap, Play, Pause, Volume2, VolumeX, X, Sparkles, Heart } from 'lucide-react';\n\n// ============================================================================\n// 1. WEB AUDIO SYNTHESIZER\n// ============================================================================\nclass SoundManager {\n  private ctx: AudioContext | null = null;\n  public enabled: boolean = true;\n\n  private getContext(): AudioContext | null {\n    if (typeof window === 'undefined') return null;\n    if (!this.ctx) {\n      const AudioCtx =\n        window.AudioContext ||\n        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;\n      if (AudioCtx) this.ctx = new AudioCtx();\n    }\n    if (this.ctx && this.ctx.state === 'suspended') {\n      this.ctx.resume().catch(() => {});\n    }\n    return this.ctx;\n  }\n\n  public playBubble(freq: number = 440, duration: number = 0.08) {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const osc = ctx.createOscillator();\n      const gain = ctx.createGain();\n      osc.type = 'sine';\n      const now = ctx.currentTime;\n      osc.frequency.setValueAtTime(freq, now);\n      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);\n      gain.gain.setValueAtTime(0.04, now);\n      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);\n      osc.connect(gain);\n      gain.connect(ctx.destination);\n      osc.start(now);\n      osc.stop(now + duration);\n    } catch {}\n  }\n\n  public playChime() {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const now = ctx.currentTime;\n      const notes = [523.25, 659.25, 783.99, 1046.5];\n      notes.forEach((freq, idx) => {\n        const osc = ctx.createOscillator();\n        const gain = ctx.createGain();\n        osc.type = 'triangle';\n        const startTime = now + idx * 0.06;\n        osc.frequency.setValueAtTime(freq, startTime);\n        gain.gain.setValueAtTime(0.03, startTime);\n        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);\n        osc.connect(gain);\n        gain.connect(ctx.destination);\n        osc.start(startTime);\n        osc.stop(startTime + 0.65);\n      });\n    } catch {}\n  }\n}\n\nexport const soundManager = new SoundManager();\n\n// ============================================================================\n// 2. BACKGROUND ATMOSPHERE & ORGANIC FOLIAGE SHADOWS\n// ============================================================================\nexport const BackgroundAtmosphere: React.FC = () => {\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#EDE8DE]\"\n    >\n      <div className=\"absolute inset-0 bg-gradient-to-b from-[#F2EEE4] via-[#ECE7DD] to-[#E6E0D4] opacity-90\" />\n\n      {/* Top Golden Sun Crest */}\n      <div\n        className=\"absolute left-1/2 -translate-x-1/2 top-[-140px] sm:top-[-180px] md:top-[-220px] w-[600px] sm:w-[850px] md:w-[1100px] h-[550px] sm:h-[750px] md:h-[900px] rounded-full bg-gradient-to-b from-[#E7A635] via-[#E29A28] to-[#D98E1F] opacity-95 blur-[1px] shadow-2xl transition-transform duration-1000\"\n        style={{ boxShadow: '0 0 120px 40px rgba(231, 166, 53, 0.35)' }}\n      />\n      <div className=\"absolute top-[10%] left-[20%] w-[500px] h-[400px] rounded-full bg-white/25 blur-[120px]\" />\n      <div className=\"absolute top-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#FFE4A0]/20 blur-[130px]\" />\n\n      {/* Top Left Leaf Shadow */}\n      <div className=\"absolute -top-12 -left-16 w-[480px] h-[480px] opacity-[0.28] blur-[28px] animate-[pulse_14s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 60 40 Q 120 70 170 140 Q 120 180 80 150 Q 50 110 60 40 Z\" />\n          <path d=\"M 140 30 Q 230 50 260 120 Q 200 160 160 110 Q 130 70 140 30 Z\" />\n          <path d=\"M 90 150 Q 160 210 200 300 Q 140 310 110 240 Q 80 190 90 150 Z\" />\n          <path d=\"M 190 130 Q 280 190 320 270 Q 270 300 220 230 Q 180 170 190 130 Z\" />\n          <circle cx=\"110\" cy=\"90\" r=\"45\" />\n          <circle cx=\"200\" cy=\"110\" r=\"55\" />\n        </svg>\n      </div>\n\n      {/* Top Right Leaf Shadow */}\n      <div className=\"absolute -top-16 -right-16 w-[560px] h-[560px] opacity-[0.25] blur-[32px] animate-[pulse_16s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 340 30 Q 280 70 230 140 Q 280 180 320 150 Q 350 110 340 30 Z\" />\n          <path d=\"M 260 20 Q 170 50 140 120 Q 200 160 240 110 Q 270 70 260 20 Z\" />\n          <circle cx=\"280\" cy=\"80\" r=\"50\" />\n          <circle cx=\"190\" cy=\"100\" r=\"60\" />\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. TOP FLOATING NAVBAR\n// ============================================================================\ninterface NavbarProps {\n  onActionClick?: (action: string) => void;\n}\n\nexport const Navbar: React.FC<NavbarProps> = ({ onActionClick }) => {\n  const links = ['Projects', 'Solutions', 'Pricing', 'Company', 'Support'];\n\n  const handleLinkClick = (e: React.MouseEvent, link: string) => {\n    e.preventDefault();\n    soundManager.playBubble(520, 0.05);\n    onActionClick?.(link);\n  };\n\n  const handleTryClick = (e: React.MouseEvent) => {\n    e.preventDefault();\n    soundManager.playBubble(620, 0.08);\n    onActionClick?.('Try for free');\n  };\n\n  return (\n    <header className=\"relative w-full pt-4 sm:pt-6 flex justify-center items-center z-30 px-4\">\n      <nav\n        aria-label=\"Main Navigation\"\n        className=\"inline-flex items-center gap-2 sm:gap-4 md:gap-5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)]\"\n      >\n        <button\n          type=\"button\"\n          onClick={(e) => handleLinkClick(e, 'Home')}\n          className=\"flex items-center justify-center w-6 h-6 rounded-full bg-neutral-900 text-white cursor-pointer focus:outline-hidden\"\n          title=\"Mood Hero\"\n        >\n          <svg viewBox=\"0 0 24 24\" className=\"w-3.5 h-3.5 fill-current\">\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1C1C1E\" />\n            <path d=\"M 12 4 A 8 8 0 0 1 20 12 L 12 12 Z\" fill=\"#FFFFFF\" />\n            <circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#1C1C1E\" />\n          </svg>\n        </button>\n\n        <div className=\"hidden sm:flex items-center gap-3.5 md:gap-5 text-[11px] md:text-[12px] font-medium text-neutral-600\">\n          {links.map((link) => (\n            <a\n              key={link}\n              href={`#${link.toLowerCase()}`}\n              onClick={(e) => handleLinkClick(e, link)}\n              className=\"transition-colors hover:text-neutral-950 focus:outline-hidden\"\n            >\n              {link}\n            </a>\n          ))}\n        </div>\n\n        <button\n          type=\"button\"\n          onClick={handleTryClick}\n          className=\"inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#111111] text-white text-[10.5px] sm:text-[11px] font-medium tracking-tight hover:bg-neutral-800 transition-all cursor-pointer\"\n        >\n          Try for free\n        </button>\n      </nav>\n    </header>\n  );\n};\n\n// ============================================================================\n// 4. SOCIAL PROOF STACK\n// ============================================================================\nexport const SocialProof: React.FC = () => {\n  const avatars = [\n    { id: '1', name: 'Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },\n    { id: '2', name: 'Marcus', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },\n    { id: '3', name: 'Aisha', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },\n    { id: '4', name: 'Kai', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },\n  ];\n\n  return (\n    <div className=\"flex flex-col items-center justify-center select-none pt-7 sm:pt-9 md:pt-11 mb-3 sm:mb-4\">\n      <div className=\"mb-1 w-6 h-4 text-neutral-900 flex justify-center\">\n        <svg viewBox=\"0 0 24 16\" className=\"w-5 h-3.5 fill-none stroke-current stroke-[2.2] stroke-linecap-round\">\n          <path d=\"M 6 13 L 2 3\" />\n          <path d=\"M 12 14 L 12 1\" />\n          <path d=\"M 18 13 L 22 3\" />\n        </svg>\n      </div>\n\n      <div className=\"inline-flex items-center gap-2\">\n        <div className=\"flex items-center -space-x-2\">\n          {avatars.map((avatar, idx) => (\n            <div\n              key={avatar.id}\n              className=\"relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full overflow-hidden border-[1.5px] border-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-neutral-200\"\n              style={{ zIndex: avatars.length - idx }}\n            >\n              <img src={avatar.url} alt={avatar.name} className=\"w-full h-full object-cover\" />\n            </div>\n          ))}\n        </div>\n        <span className=\"text-[11px] sm:text-[11.5px] font-normal text-neutral-500 tracking-tight\">\n          Over 1k happy users\n        </span>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. HERO DOODLES\n// ============================================================================\nexport const SparkleDoodleLeft: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -left-8 sm:-left-11 md:-left-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 44 48\"\n      className=\"w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 24 4 C 24.5 14 26 18 36 19 C 26 20 24.5 24 24 34 C 23.5 24 22 20 12 19 C 22 18 23.5 14 24 4 Z\" />\n      <path d=\"M 10 32 C 10.3 36.5 11 38 16 38.5 C 11 39 10.3 40.5 10 45 C 9.7 40.5 9 39 4 38.5 C 9 38 9.7 36.5 10 32 Z\" />\n    </svg>\n  </div>\n);\n\nexport const CurlyDoodleRight: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -right-8 sm:-right-11 md:-right-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 36 48\"\n      className=\"w-6 h-8 sm:w-7 sm:h-9 md:w-8 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 12 6 C 18 4, 25 7, 26 12 C 27 18, 17 21, 14 23 C 10 25, 12 31, 18 32 C 24 33, 27 29, 28 36 C 29 41, 23 44, 20 44\" />\n    </svg>\n  </div>\n);\n\n// ============================================================================\n// 6. 3D PERSPECTIVE FLOOR GRID\n// ============================================================================\nexport const PerspectiveFloorGrid: React.FC = () => {\n  const width = 1200;\n  const height = 500;\n  const vpX = 600;\n  const vpY = 30;\n\n  const rays: { x1: number; y1: number; x2: number; y2: number }[] = [];\n  for (let i = -16; i <= 16; i++) {\n    rays.push({ x1: vpX, y1: vpY, x2: vpX + i * 58, y2: height });\n  }\n\n  const horizLines: number[] = [];\n  const totalHoriz = 22;\n  for (let i = 1; i <= totalHoriz; i++) {\n    const progress = Math.pow(i / totalHoriz, 1.7);\n    horizLines.push(vpY + (height - vpY) * progress);\n  }\n\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"absolute inset-x-0 bottom-0 top-[285px] sm:top-[305px] md:top-[320px] pointer-events-none select-none z-10 overflow-hidden\"\n      style={{\n        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n      }}\n    >\n      <svg\n        viewBox={`0 0 ${width} ${height}`}\n        preserveAspectRatio=\"none\"\n        className=\"w-full h-full stroke-[#E2D8C6] opacity-85\"\n        strokeWidth=\"1.15\"\n      >\n        {rays.map((ray, i) => (\n          <line key={`ray-${i}`} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />\n        ))}\n        {horizLines.map((y, i) => (\n          <line key={`horiz-${i}`} x1={0} y1={y} x2={width} y2={y} />\n        ))}\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 7. THE THREE ILLUSTRATED VIDEO CARDS\n// ============================================================================\n\n// Left Blue Card: Golden Sun Character\nexport const SunCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(480, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(440, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(-1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(36,185,231,0.22)]\"\n        style={{ backgroundColor: '#24B9E7' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Purple Pill (Top Right) */}\n          <g transform=\"translate(245, 110) rotate(35)\">\n            <rect x=\"-16\" y=\"-8\" width=\"32\" height=\"16\" rx=\"8\" fill=\"#A47AE8\" stroke=\"#111111\" strokeWidth=\"2.8\" />\n          </g>\n          {/* Green Cross (Top Left) */}\n          <g transform=\"translate(68, 140) rotate(15)\">\n            <path\n              d=\"M -3 -12 L 3 -12 L 3 -3 L 12 -3 L 12 3 L 3 3 L 3 12 L -3 12 L -3 3 L -12 3 L -12 -3 L -3 -3 Z\"\n              fill=\"#67C85A\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.4\"\n            />\n          </g>\n          {/* Sun Body & Face */}\n          <g transform=\"translate(195, 335)\">\n            {[-135, -115, -95, -75, -55, -35, -15, 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -16 -88 L 0 -124 L 16 -88 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFC74A\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n                strokeLinejoin=\"round\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"92\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Happy eyes & smile */}\n            <path d=\"M -44 -14 Q -32 -26 -20 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <path d=\"M 20 -14 Q 32 -26 44 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -30 18 Q 0 46 30 18\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n          {/* Fluffy Cloud */}\n          <g transform=\"translate(180, 420)\">\n            <path\n              d=\"M -110 30 C -125 15, -120 -10, -95 -15 C -90 -45, -50 -55, -25 -35 C -5 -65, 45 -65, 65 -35 C 95 -45, 125 -15, 120 15 C 135 30, 120 60, 95 65 L -95 65 C -115 60, -125 45, -110 30 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.6\"\n            />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Center Pink Card: Peace Hand Character\nexport const PeaceHandCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playChime();\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(520, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative z-20 cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-16px) scale(1.025)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[260px] sm:w-[310px] md:w-[360px] lg:w-[390px] h-[370px] sm:h-[430px] md:h-[500px] rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px] overflow-hidden shadow-[0_20px_50px_rgba(245,156,199,0.35)]\"\n        style={{ backgroundColor: '#F59CC7' }}\n      >\n        <svg viewBox=\"0 0 380 500\" className=\"w-full h-full pointer-events-none\">\n          {/* Sparkles */}\n          <g transform=\"translate(268, 120)\">\n            <path\n              d=\"M 0 -22 C 1 -8, 8 -1, 22 0 C 8 1, 1 8, 0 22 C -1 8, -8 1, -22 0 C -8 -1, -1 -8, 0 -22 Z\"\n              fill=\"#FFD242\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Green Daisy Flower */}\n          <g transform=\"translate(280, 185) scale(1.15)\">\n            {[0, 72, 144, 216, 288].map((angle, i) => (\n              <ellipse\n                key={i}\n                cx=\"0\"\n                cy=\"-16\"\n                rx=\"8\"\n                ry=\"12\"\n                transform={`rotate(${angle})`}\n                fill=\"#94DC78\"\n                stroke=\"#111111\"\n                strokeWidth=\"2.6\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"2.6\" />\n          </g>\n          {/* White Peace Hand Glove */}\n          <g transform=\"translate(190, 290)\">\n            {/* Index Finger */}\n            <path\n              d=\"M -24 -15 L -22 -145 C -22 -162, 2 -162, 2 -145 L 2 -40\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Middle Finger */}\n            <path\n              d=\"M 2 -40 L 4 -148 C 4 -165, 28 -165, 28 -148 L 28 -15\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Ring & Palm */}\n            <path\n              d=\"M 27 -20 C 38 -25, 48 -15, 46 8 C 44 26, 30 35, 12 35\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            <path\n              d=\"M -42 10 C -48 35, -42 65, -30 82 L 30 82 C 42 65, 46 35, 42 10 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Thumb */}\n            <path\n              d=\"M -42 12 C -45 -10, -32 -25, -12 -18 C 4 -12, 10 2, 4 20 C -2 36, -20 40, -38 35 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Glove Cuff & Sleeve */}\n            <g transform=\"translate(0, 84)\">\n              <rect x=\"-36\" y=\"0\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            <g transform=\"translate(0, 100)\">\n              <path d=\"M -32 0 L 32 0 L 30 35 L -30 35 Z\" fill=\"#56B864\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            {/* \"IT'S\" Banner */}\n            <g transform=\"translate(0, 135)\">\n              <rect x=\"-42\" y=\"0\" width=\"84\" height=\"45\" rx=\"10\" fill=\"#24B9E7\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n              <text x=\"0\" y=\"26\" fill=\"#FFFFFF\" fontSize=\"20\" fontWeight=\"800\" textAnchor=\"middle\">\n                IT'S\n              </text>\n            </g>\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Right Coral Card: Sunflower Character\nexport const FlowerCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(640, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(600, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(248,113,98,0.22)]\"\n        style={{ backgroundColor: '#F87162' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Cyan Star Burst (Top Right) */}\n          <g transform=\"translate(262, 105)\">\n            <path\n              d=\"M 0 -24 L 6 -8 L 22 -15 L 14 0 L 28 8 L 11 12 L 16 28 L 2 17 L -6 30 L -8 14 L -24 18 L -14 3 L -28 -6 L -12 -11 L -15 -26 L -2 -14 Z\"\n              fill=\"#15C0F6\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Flower Body */}\n          <g transform=\"translate(160, 345)\">\n            {[-130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -18 -85 C -22 -115, -15 -138, 0 -140 C 15 -138, 22 -115, 18 -85 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFD147\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"88\" fill=\"#67C85A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Side-Glance Eyes */}\n            <g transform=\"translate(-32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            <g transform=\"translate(32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            {/* Nose & Smirk */}\n            <circle cx=\"0\" cy=\"10\" r=\"7.5\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -16 28 Q 0 42 22 26\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Video Cards Row\nexport const VideoCards: React.FC<{ onCardClick: (cardName: string) => void }> = ({ onCardClick }) => {\n  return (\n    <div className=\"relative w-full flex justify-center items-end select-none pointer-events-auto z-20\">\n      <div className=\"relative flex items-end justify-center -space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20\">\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <SunCard onClick={() => onCardClick('Sunny Morning Routine')} />\n        </div>\n        <div className=\"z-20 transition-transform duration-500 hover:z-30 -translate-y-3 sm:-translate-y-5 md:-translate-y-7\">\n          <PeaceHandCard onClick={() => onCardClick('Peace & Calm Essentials')} />\n        </div>\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <FlowerCard onClick={() => onCardClick('Mood Bloom Focus')} />\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 8. INTERACTIVE VIDEO MODAL (EDITORIAL SESSION DRAWER)\n// ============================================================================\ninterface VideoModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  initialSession: string;\n}\n\nexport const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, initialSession }) => {\n  const [activeSession, setActiveSession] = useState(initialSession);\n  const [isPlaying, setIsPlaying] = useState(true);\n  const [audioEnabled, setAudioEnabled] = useState(true);\n  const [progress, setProgress] = useState(38);\n\n  useEffect(() => {\n    setActiveSession(initialSession);\n    setIsPlaying(true);\n  }, [initialSession, isOpen]);\n\n  useEffect(() => {\n    if (!isPlaying || !isOpen) return;\n    const interval = setInterval(() => {\n      setProgress((p) => (p >= 100 ? 0 : p + 0.4));\n    }, 100);\n    return () => clearInterval(interval);\n  }, [isPlaying, isOpen]);\n\n  if (!isOpen) return null;\n\n  const sessions = [\n    { name: 'Sunny Morning Routine', time: '12 min', mood: 'Vibrant & Energized', color: '#24B9E7' },\n    { name: 'Peace & Calm Essentials', time: '18 min', mood: 'Deep Serenity & Focus', color: '#F59CC7' },\n    { name: 'Mood Bloom Focus', time: '15 min', mood: 'Joyful Growth & Bloom', color: '#F87162' },\n  ];\n\n  return (\n    <div\n      role=\"dialog\"\n      aria-modal=\"true\"\n      className=\"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn\"\n      onClick={onClose}\n    >\n      <div\n        className=\"relative w-full max-w-2xl rounded-[32px] bg-[#FFFDF4] border border-[#111111]/10 shadow-[0_32px_80px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col p-6 sm:p-8\"\n        onClick={(e) => e.stopPropagation()}\n      >\n        {/* Header bar */}\n        <div className=\"flex items-center justify-between pb-5 border-b border-neutral-200\">\n          <div className=\"flex items-center gap-2\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-[#56B864] animate-ping\" />\n            <span className=\"text-xs font-semibold uppercase tracking-wider text-neutral-500\">\n              Editorial Mood Session\n            </span>\n          </div>\n          <button\n            type=\"button\"\n            onClick={onClose}\n            className=\"p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer\"\n          >\n            <X size={16} />\n          </button>\n        </div>\n\n        {/* Video simulation screen */}\n        <div className=\"relative mt-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1A1A1E] to-[#2C2D35] flex items-center justify-center text-white shadow-inner\">\n          {/* Calming animated breathing aura */}\n          <div\n            className=\"absolute w-48 h-48 rounded-full opacity-40 blur-2xl animate-[pulse_6s_ease-in-out_infinite]\"\n            style={{\n              backgroundColor: sessions.find((s) => s.name === activeSession)?.color || '#F59CC7',\n            }}\n          />\n\n          {/* Calming center illustration */}\n          <div className=\"relative z-10 flex flex-col items-center text-center px-4\">\n            <div className=\"w-16 h-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3\">\n              <Sparkles className=\"w-8 h-8 text-[#FFD242] animate-bounce\" />\n            </div>\n            <h3 className=\"text-xl sm:text-2xl font-bold tracking-tight text-white mb-1\">\n              {activeSession}\n            </h3>\n            <p className=\"text-xs sm:text-sm text-neutral-300 font-normal\">\n              Breathing Inhale (4s) • Hold (4s) • Exhale (6s)\n            </p>\n          </div>\n\n          {/* Progress bar */}\n          <div className=\"absolute bottom-0 inset-x-0 h-1.5 bg-white/20\">\n            <div\n              className=\"h-full bg-[#24B9E7] transition-all duration-100 ease-linear\"\n              style={{ width: `${progress}%` }}\n            />\n          </div>\n        </div>\n\n        {/* Media Controls */}\n        <div className=\"flex items-center justify-between mt-4 px-1\">\n          <div className=\"flex items-center gap-3\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(isPlaying ? 380 : 540, 0.05);\n                setIsPlaying(!isPlaying);\n              }}\n              className=\"w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer\"\n            >\n              {isPlaying ? <Pause size={16} /> : <Play size={16} className=\"ml-0.5\" />}\n            </button>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setAudioEnabled(!audioEnabled);\n                soundManager.enabled = !audioEnabled;\n                soundManager.playBubble(500, 0.05);\n              }}\n              className=\"w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center hover:bg-neutral-50 transition-colors cursor-pointer\"\n            >\n              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}\n            </button>\n          </div>\n\n          <div className=\"inline-flex items-center gap-1.5 text-xs text-neutral-500\">\n            <Heart size={14} className=\"text-rose-500 fill-rose-500\" />\n            <span>Guided Session Active</span>\n          </div>\n        </div>\n\n        {/* Mood Selector Tabs */}\n        <div className=\"mt-5 pt-4 border-t border-neutral-200\">\n          <span className=\"text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2.5\">\n            Switch Guided Routine\n          </span>\n          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n            {sessions.map((sess) => (\n              <button\n                type=\"button\"\n                key={sess.name}\n                onClick={() => {\n                  soundManager.playChime();\n                  setActiveSession(sess.name);\n                }}\n                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${\n                  activeSession === sess.name\n                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'\n                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200'\n                }`}\n              >\n                <div className=\"text-xs font-bold truncate\">{sess.name}</div>\n                <div\n                  className={`text-[10px] ${\n                    activeSession === sess.name ? 'text-neutral-300' : 'text-neutral-400'\n                  }`}\n                >\n                  {sess.time} • {sess.mood}\n                </div>\n              </button>\n            ))}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 9. MAIN MOOD HERO COMPONENT\n// ============================================================================\nexport interface MoodHeroProps {\n  className?: string;\n}\n\nexport default function MoodHero({ className = '' }: MoodHeroProps) {\n  const [isModalOpen, setIsModalOpen] = useState(false);\n  const [selectedSession, setSelectedSession] = useState('Peace & Calm Essentials');\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);\n\n  useEffect(() => {\n    if (typeof window !== 'undefined') {\n      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');\n      setPrefersReducedMotion(mediaQuery.matches);\n    }\n  }, []);\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (prefersReducedMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 lg:p-12 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] ${className}`}\n      id=\"mood-hero-root\"\n    >\n      <BackgroundAtmosphere />\n\n      {/* Main Website Container Panel */}\n      <main\n        className=\"relative w-full max-w-[1180px] min-h-[720px] sm:min-h-[780px] md:min-h-[820px] lg:min-h-[850px] rounded-[24px] sm:rounded-[30px] md:rounded-[36px] bg-[#FFFDF4] border border-[rgba(120,110,90,0.14)] shadow-[0_24px_70px_-15px_rgba(80,70,50,0.14),0_0_1px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden z-10 transition-transform duration-300 ease-out\"\n        style={{\n          transform: prefersReducedMotion ? 'none' : `translate3d(${mousePos.x * 2}px, ${mousePos.y * 2}px, 0)`,\n        }}\n      >\n        {/* Subtle white inner sheen */}\n        <div className=\"absolute inset-0 rounded-[inherit] pointer-events-none border border-white/60 z-30\" />\n\n        {/* Top Navbar */}\n        <Navbar\n          onActionClick={(action) => {\n            if (action === 'Try for free') {\n              soundManager.playChime();\n              setIsModalOpen(true);\n            }\n          }}\n        />\n\n        {/* Center Hero Content */}\n        <div className=\"relative z-20 flex flex-col items-center text-center px-4 sm:px-6\">\n          <SocialProof />\n\n          <div className=\"relative inline-block mt-1 sm:mt-2\">\n            <SparkleDoodleLeft />\n            <h1 className=\"text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.035em] leading-[1.04] sm:leading-[1.02] max-w-[680px] mx-auto select-none\">\n              Regulate your mood\n              <br />\n              with our videos\n            </h1>\n            <CurlyDoodleRight />\n          </div>\n\n          <p className=\"mt-3.5 sm:mt-4 text-[12px] sm:text-[13px] md:text-[13.5px] text-neutral-500 font-normal leading-[1.45] max-w-sm sm:max-w-md mx-auto select-none tracking-tight\">\n            Our pre recorded sessions contain all the essentials\n            <br className=\"hidden sm:inline\" /> to help you fix your mood in few sessions\n          </p>\n\n          <div className=\"mt-5 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3 z-30\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playChime();\n                setIsModalOpen(true);\n              }}\n              className=\"group inline-flex items-center justify-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all cursor-pointer\"\n            >\n              <span>Play Video</span>\n              <Zap className=\"w-3.5 h-3.5 fill-white text-white group-hover:scale-110 transition-transform\" />\n            </button>\n\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(460, 0.06);\n                setIsModalOpen(true);\n              }}\n              className=\"inline-flex items-center justify-center px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-800 text-[12px] sm:text-[12.5px] font-medium tracking-tight border border-neutral-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-neutral-50 transition-all cursor-pointer\"\n            >\n              Learn More\n            </button>\n          </div>\n        </div>\n\n        {/* 3D Perspective Floor Grid */}\n        <PerspectiveFloorGrid />\n\n        {/* Lower cropped illustrated character cards */}\n        <div className=\"relative mt-auto w-full\">\n          <VideoCards\n            onCardClick={(name) => {\n              soundManager.playChime();\n              setSelectedSession(name);\n              setIsModalOpen(true);\n            }}\n          />\n        </div>\n      </main>\n\n      {/* Video Modal Drawer */}\n      <VideoModal\n        isOpen={isModalOpen}\n        onClose={() => setIsModalOpen(false)}\n        initialSession={selectedSession}\n      />\n    </div>\n  );\n}\n\n```",
      lovable: "[Lovable Component Generator]\nCreate an exact, pixel-accurate playful wellness editorial hero section in React, TypeScript, and Tailwind CSS.\nLive Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { Zap, Play, Pause, Volume2, VolumeX, X, Sparkles, Heart } from 'lucide-react';\n\n// ============================================================================\n// 1. WEB AUDIO SYNTHESIZER\n// ============================================================================\nclass SoundManager {\n  private ctx: AudioContext | null = null;\n  public enabled: boolean = true;\n\n  private getContext(): AudioContext | null {\n    if (typeof window === 'undefined') return null;\n    if (!this.ctx) {\n      const AudioCtx =\n        window.AudioContext ||\n        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;\n      if (AudioCtx) this.ctx = new AudioCtx();\n    }\n    if (this.ctx && this.ctx.state === 'suspended') {\n      this.ctx.resume().catch(() => {});\n    }\n    return this.ctx;\n  }\n\n  public playBubble(freq: number = 440, duration: number = 0.08) {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const osc = ctx.createOscillator();\n      const gain = ctx.createGain();\n      osc.type = 'sine';\n      const now = ctx.currentTime;\n      osc.frequency.setValueAtTime(freq, now);\n      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);\n      gain.gain.setValueAtTime(0.04, now);\n      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);\n      osc.connect(gain);\n      gain.connect(ctx.destination);\n      osc.start(now);\n      osc.stop(now + duration);\n    } catch {}\n  }\n\n  public playChime() {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const now = ctx.currentTime;\n      const notes = [523.25, 659.25, 783.99, 1046.5];\n      notes.forEach((freq, idx) => {\n        const osc = ctx.createOscillator();\n        const gain = ctx.createGain();\n        osc.type = 'triangle';\n        const startTime = now + idx * 0.06;\n        osc.frequency.setValueAtTime(freq, startTime);\n        gain.gain.setValueAtTime(0.03, startTime);\n        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);\n        osc.connect(gain);\n        gain.connect(ctx.destination);\n        osc.start(startTime);\n        osc.stop(startTime + 0.65);\n      });\n    } catch {}\n  }\n}\n\nexport const soundManager = new SoundManager();\n\n// ============================================================================\n// 2. BACKGROUND ATMOSPHERE & ORGANIC FOLIAGE SHADOWS\n// ============================================================================\nexport const BackgroundAtmosphere: React.FC = () => {\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#EDE8DE]\"\n    >\n      <div className=\"absolute inset-0 bg-gradient-to-b from-[#F2EEE4] via-[#ECE7DD] to-[#E6E0D4] opacity-90\" />\n\n      {/* Top Golden Sun Crest */}\n      <div\n        className=\"absolute left-1/2 -translate-x-1/2 top-[-140px] sm:top-[-180px] md:top-[-220px] w-[600px] sm:w-[850px] md:w-[1100px] h-[550px] sm:h-[750px] md:h-[900px] rounded-full bg-gradient-to-b from-[#E7A635] via-[#E29A28] to-[#D98E1F] opacity-95 blur-[1px] shadow-2xl transition-transform duration-1000\"\n        style={{ boxShadow: '0 0 120px 40px rgba(231, 166, 53, 0.35)' }}\n      />\n      <div className=\"absolute top-[10%] left-[20%] w-[500px] h-[400px] rounded-full bg-white/25 blur-[120px]\" />\n      <div className=\"absolute top-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#FFE4A0]/20 blur-[130px]\" />\n\n      {/* Top Left Leaf Shadow */}\n      <div className=\"absolute -top-12 -left-16 w-[480px] h-[480px] opacity-[0.28] blur-[28px] animate-[pulse_14s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 60 40 Q 120 70 170 140 Q 120 180 80 150 Q 50 110 60 40 Z\" />\n          <path d=\"M 140 30 Q 230 50 260 120 Q 200 160 160 110 Q 130 70 140 30 Z\" />\n          <path d=\"M 90 150 Q 160 210 200 300 Q 140 310 110 240 Q 80 190 90 150 Z\" />\n          <path d=\"M 190 130 Q 280 190 320 270 Q 270 300 220 230 Q 180 170 190 130 Z\" />\n          <circle cx=\"110\" cy=\"90\" r=\"45\" />\n          <circle cx=\"200\" cy=\"110\" r=\"55\" />\n        </svg>\n      </div>\n\n      {/* Top Right Leaf Shadow */}\n      <div className=\"absolute -top-16 -right-16 w-[560px] h-[560px] opacity-[0.25] blur-[32px] animate-[pulse_16s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 340 30 Q 280 70 230 140 Q 280 180 320 150 Q 350 110 340 30 Z\" />\n          <path d=\"M 260 20 Q 170 50 140 120 Q 200 160 240 110 Q 270 70 260 20 Z\" />\n          <circle cx=\"280\" cy=\"80\" r=\"50\" />\n          <circle cx=\"190\" cy=\"100\" r=\"60\" />\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. TOP FLOATING NAVBAR\n// ============================================================================\ninterface NavbarProps {\n  onActionClick?: (action: string) => void;\n}\n\nexport const Navbar: React.FC<NavbarProps> = ({ onActionClick }) => {\n  const links = ['Projects', 'Solutions', 'Pricing', 'Company', 'Support'];\n\n  const handleLinkClick = (e: React.MouseEvent, link: string) => {\n    e.preventDefault();\n    soundManager.playBubble(520, 0.05);\n    onActionClick?.(link);\n  };\n\n  const handleTryClick = (e: React.MouseEvent) => {\n    e.preventDefault();\n    soundManager.playBubble(620, 0.08);\n    onActionClick?.('Try for free');\n  };\n\n  return (\n    <header className=\"relative w-full pt-4 sm:pt-6 flex justify-center items-center z-30 px-4\">\n      <nav\n        aria-label=\"Main Navigation\"\n        className=\"inline-flex items-center gap-2 sm:gap-4 md:gap-5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)]\"\n      >\n        <button\n          type=\"button\"\n          onClick={(e) => handleLinkClick(e, 'Home')}\n          className=\"flex items-center justify-center w-6 h-6 rounded-full bg-neutral-900 text-white cursor-pointer focus:outline-hidden\"\n          title=\"Mood Hero\"\n        >\n          <svg viewBox=\"0 0 24 24\" className=\"w-3.5 h-3.5 fill-current\">\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1C1C1E\" />\n            <path d=\"M 12 4 A 8 8 0 0 1 20 12 L 12 12 Z\" fill=\"#FFFFFF\" />\n            <circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#1C1C1E\" />\n          </svg>\n        </button>\n\n        <div className=\"hidden sm:flex items-center gap-3.5 md:gap-5 text-[11px] md:text-[12px] font-medium text-neutral-600\">\n          {links.map((link) => (\n            <a\n              key={link}\n              href={`#${link.toLowerCase()}`}\n              onClick={(e) => handleLinkClick(e, link)}\n              className=\"transition-colors hover:text-neutral-950 focus:outline-hidden\"\n            >\n              {link}\n            </a>\n          ))}\n        </div>\n\n        <button\n          type=\"button\"\n          onClick={handleTryClick}\n          className=\"inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#111111] text-white text-[10.5px] sm:text-[11px] font-medium tracking-tight hover:bg-neutral-800 transition-all cursor-pointer\"\n        >\n          Try for free\n        </button>\n      </nav>\n    </header>\n  );\n};\n\n// ============================================================================\n// 4. SOCIAL PROOF STACK\n// ============================================================================\nexport const SocialProof: React.FC = () => {\n  const avatars = [\n    { id: '1', name: 'Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },\n    { id: '2', name: 'Marcus', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },\n    { id: '3', name: 'Aisha', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },\n    { id: '4', name: 'Kai', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },\n  ];\n\n  return (\n    <div className=\"flex flex-col items-center justify-center select-none pt-7 sm:pt-9 md:pt-11 mb-3 sm:mb-4\">\n      <div className=\"mb-1 w-6 h-4 text-neutral-900 flex justify-center\">\n        <svg viewBox=\"0 0 24 16\" className=\"w-5 h-3.5 fill-none stroke-current stroke-[2.2] stroke-linecap-round\">\n          <path d=\"M 6 13 L 2 3\" />\n          <path d=\"M 12 14 L 12 1\" />\n          <path d=\"M 18 13 L 22 3\" />\n        </svg>\n      </div>\n\n      <div className=\"inline-flex items-center gap-2\">\n        <div className=\"flex items-center -space-x-2\">\n          {avatars.map((avatar, idx) => (\n            <div\n              key={avatar.id}\n              className=\"relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full overflow-hidden border-[1.5px] border-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-neutral-200\"\n              style={{ zIndex: avatars.length - idx }}\n            >\n              <img src={avatar.url} alt={avatar.name} className=\"w-full h-full object-cover\" />\n            </div>\n          ))}\n        </div>\n        <span className=\"text-[11px] sm:text-[11.5px] font-normal text-neutral-500 tracking-tight\">\n          Over 1k happy users\n        </span>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. HERO DOODLES\n// ============================================================================\nexport const SparkleDoodleLeft: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -left-8 sm:-left-11 md:-left-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 44 48\"\n      className=\"w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 24 4 C 24.5 14 26 18 36 19 C 26 20 24.5 24 24 34 C 23.5 24 22 20 12 19 C 22 18 23.5 14 24 4 Z\" />\n      <path d=\"M 10 32 C 10.3 36.5 11 38 16 38.5 C 11 39 10.3 40.5 10 45 C 9.7 40.5 9 39 4 38.5 C 9 38 9.7 36.5 10 32 Z\" />\n    </svg>\n  </div>\n);\n\nexport const CurlyDoodleRight: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -right-8 sm:-right-11 md:-right-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 36 48\"\n      className=\"w-6 h-8 sm:w-7 sm:h-9 md:w-8 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 12 6 C 18 4, 25 7, 26 12 C 27 18, 17 21, 14 23 C 10 25, 12 31, 18 32 C 24 33, 27 29, 28 36 C 29 41, 23 44, 20 44\" />\n    </svg>\n  </div>\n);\n\n// ============================================================================\n// 6. 3D PERSPECTIVE FLOOR GRID\n// ============================================================================\nexport const PerspectiveFloorGrid: React.FC = () => {\n  const width = 1200;\n  const height = 500;\n  const vpX = 600;\n  const vpY = 30;\n\n  const rays: { x1: number; y1: number; x2: number; y2: number }[] = [];\n  for (let i = -16; i <= 16; i++) {\n    rays.push({ x1: vpX, y1: vpY, x2: vpX + i * 58, y2: height });\n  }\n\n  const horizLines: number[] = [];\n  const totalHoriz = 22;\n  for (let i = 1; i <= totalHoriz; i++) {\n    const progress = Math.pow(i / totalHoriz, 1.7);\n    horizLines.push(vpY + (height - vpY) * progress);\n  }\n\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"absolute inset-x-0 bottom-0 top-[285px] sm:top-[305px] md:top-[320px] pointer-events-none select-none z-10 overflow-hidden\"\n      style={{\n        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n      }}\n    >\n      <svg\n        viewBox={`0 0 ${width} ${height}`}\n        preserveAspectRatio=\"none\"\n        className=\"w-full h-full stroke-[#E2D8C6] opacity-85\"\n        strokeWidth=\"1.15\"\n      >\n        {rays.map((ray, i) => (\n          <line key={`ray-${i}`} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />\n        ))}\n        {horizLines.map((y, i) => (\n          <line key={`horiz-${i}`} x1={0} y1={y} x2={width} y2={y} />\n        ))}\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 7. THE THREE ILLUSTRATED VIDEO CARDS\n// ============================================================================\n\n// Left Blue Card: Golden Sun Character\nexport const SunCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(480, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(440, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(-1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(36,185,231,0.22)]\"\n        style={{ backgroundColor: '#24B9E7' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Purple Pill (Top Right) */}\n          <g transform=\"translate(245, 110) rotate(35)\">\n            <rect x=\"-16\" y=\"-8\" width=\"32\" height=\"16\" rx=\"8\" fill=\"#A47AE8\" stroke=\"#111111\" strokeWidth=\"2.8\" />\n          </g>\n          {/* Green Cross (Top Left) */}\n          <g transform=\"translate(68, 140) rotate(15)\">\n            <path\n              d=\"M -3 -12 L 3 -12 L 3 -3 L 12 -3 L 12 3 L 3 3 L 3 12 L -3 12 L -3 3 L -12 3 L -12 -3 L -3 -3 Z\"\n              fill=\"#67C85A\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.4\"\n            />\n          </g>\n          {/* Sun Body & Face */}\n          <g transform=\"translate(195, 335)\">\n            {[-135, -115, -95, -75, -55, -35, -15, 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -16 -88 L 0 -124 L 16 -88 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFC74A\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n                strokeLinejoin=\"round\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"92\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Happy eyes & smile */}\n            <path d=\"M -44 -14 Q -32 -26 -20 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <path d=\"M 20 -14 Q 32 -26 44 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -30 18 Q 0 46 30 18\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n          {/* Fluffy Cloud */}\n          <g transform=\"translate(180, 420)\">\n            <path\n              d=\"M -110 30 C -125 15, -120 -10, -95 -15 C -90 -45, -50 -55, -25 -35 C -5 -65, 45 -65, 65 -35 C 95 -45, 125 -15, 120 15 C 135 30, 120 60, 95 65 L -95 65 C -115 60, -125 45, -110 30 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.6\"\n            />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Center Pink Card: Peace Hand Character\nexport const PeaceHandCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playChime();\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(520, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative z-20 cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-16px) scale(1.025)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[260px] sm:w-[310px] md:w-[360px] lg:w-[390px] h-[370px] sm:h-[430px] md:h-[500px] rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px] overflow-hidden shadow-[0_20px_50px_rgba(245,156,199,0.35)]\"\n        style={{ backgroundColor: '#F59CC7' }}\n      >\n        <svg viewBox=\"0 0 380 500\" className=\"w-full h-full pointer-events-none\">\n          {/* Sparkles */}\n          <g transform=\"translate(268, 120)\">\n            <path\n              d=\"M 0 -22 C 1 -8, 8 -1, 22 0 C 8 1, 1 8, 0 22 C -1 8, -8 1, -22 0 C -8 -1, -1 -8, 0 -22 Z\"\n              fill=\"#FFD242\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Green Daisy Flower */}\n          <g transform=\"translate(280, 185) scale(1.15)\">\n            {[0, 72, 144, 216, 288].map((angle, i) => (\n              <ellipse\n                key={i}\n                cx=\"0\"\n                cy=\"-16\"\n                rx=\"8\"\n                ry=\"12\"\n                transform={`rotate(${angle})`}\n                fill=\"#94DC78\"\n                stroke=\"#111111\"\n                strokeWidth=\"2.6\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"2.6\" />\n          </g>\n          {/* White Peace Hand Glove */}\n          <g transform=\"translate(190, 290)\">\n            {/* Index Finger */}\n            <path\n              d=\"M -24 -15 L -22 -145 C -22 -162, 2 -162, 2 -145 L 2 -40\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Middle Finger */}\n            <path\n              d=\"M 2 -40 L 4 -148 C 4 -165, 28 -165, 28 -148 L 28 -15\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Ring & Palm */}\n            <path\n              d=\"M 27 -20 C 38 -25, 48 -15, 46 8 C 44 26, 30 35, 12 35\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            <path\n              d=\"M -42 10 C -48 35, -42 65, -30 82 L 30 82 C 42 65, 46 35, 42 10 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Thumb */}\n            <path\n              d=\"M -42 12 C -45 -10, -32 -25, -12 -18 C 4 -12, 10 2, 4 20 C -2 36, -20 40, -38 35 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Glove Cuff & Sleeve */}\n            <g transform=\"translate(0, 84)\">\n              <rect x=\"-36\" y=\"0\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            <g transform=\"translate(0, 100)\">\n              <path d=\"M -32 0 L 32 0 L 30 35 L -30 35 Z\" fill=\"#56B864\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            {/* \"IT'S\" Banner */}\n            <g transform=\"translate(0, 135)\">\n              <rect x=\"-42\" y=\"0\" width=\"84\" height=\"45\" rx=\"10\" fill=\"#24B9E7\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n              <text x=\"0\" y=\"26\" fill=\"#FFFFFF\" fontSize=\"20\" fontWeight=\"800\" textAnchor=\"middle\">\n                IT'S\n              </text>\n            </g>\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Right Coral Card: Sunflower Character\nexport const FlowerCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(640, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(600, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(248,113,98,0.22)]\"\n        style={{ backgroundColor: '#F87162' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Cyan Star Burst (Top Right) */}\n          <g transform=\"translate(262, 105)\">\n            <path\n              d=\"M 0 -24 L 6 -8 L 22 -15 L 14 0 L 28 8 L 11 12 L 16 28 L 2 17 L -6 30 L -8 14 L -24 18 L -14 3 L -28 -6 L -12 -11 L -15 -26 L -2 -14 Z\"\n              fill=\"#15C0F6\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Flower Body */}\n          <g transform=\"translate(160, 345)\">\n            {[-130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -18 -85 C -22 -115, -15 -138, 0 -140 C 15 -138, 22 -115, 18 -85 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFD147\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"88\" fill=\"#67C85A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Side-Glance Eyes */}\n            <g transform=\"translate(-32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            <g transform=\"translate(32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            {/* Nose & Smirk */}\n            <circle cx=\"0\" cy=\"10\" r=\"7.5\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -16 28 Q 0 42 22 26\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Video Cards Row\nexport const VideoCards: React.FC<{ onCardClick: (cardName: string) => void }> = ({ onCardClick }) => {\n  return (\n    <div className=\"relative w-full flex justify-center items-end select-none pointer-events-auto z-20\">\n      <div className=\"relative flex items-end justify-center -space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20\">\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <SunCard onClick={() => onCardClick('Sunny Morning Routine')} />\n        </div>\n        <div className=\"z-20 transition-transform duration-500 hover:z-30 -translate-y-3 sm:-translate-y-5 md:-translate-y-7\">\n          <PeaceHandCard onClick={() => onCardClick('Peace & Calm Essentials')} />\n        </div>\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <FlowerCard onClick={() => onCardClick('Mood Bloom Focus')} />\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 8. INTERACTIVE VIDEO MODAL (EDITORIAL SESSION DRAWER)\n// ============================================================================\ninterface VideoModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  initialSession: string;\n}\n\nexport const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, initialSession }) => {\n  const [activeSession, setActiveSession] = useState(initialSession);\n  const [isPlaying, setIsPlaying] = useState(true);\n  const [audioEnabled, setAudioEnabled] = useState(true);\n  const [progress, setProgress] = useState(38);\n\n  useEffect(() => {\n    setActiveSession(initialSession);\n    setIsPlaying(true);\n  }, [initialSession, isOpen]);\n\n  useEffect(() => {\n    if (!isPlaying || !isOpen) return;\n    const interval = setInterval(() => {\n      setProgress((p) => (p >= 100 ? 0 : p + 0.4));\n    }, 100);\n    return () => clearInterval(interval);\n  }, [isPlaying, isOpen]);\n\n  if (!isOpen) return null;\n\n  const sessions = [\n    { name: 'Sunny Morning Routine', time: '12 min', mood: 'Vibrant & Energized', color: '#24B9E7' },\n    { name: 'Peace & Calm Essentials', time: '18 min', mood: 'Deep Serenity & Focus', color: '#F59CC7' },\n    { name: 'Mood Bloom Focus', time: '15 min', mood: 'Joyful Growth & Bloom', color: '#F87162' },\n  ];\n\n  return (\n    <div\n      role=\"dialog\"\n      aria-modal=\"true\"\n      className=\"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn\"\n      onClick={onClose}\n    >\n      <div\n        className=\"relative w-full max-w-2xl rounded-[32px] bg-[#FFFDF4] border border-[#111111]/10 shadow-[0_32px_80px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col p-6 sm:p-8\"\n        onClick={(e) => e.stopPropagation()}\n      >\n        {/* Header bar */}\n        <div className=\"flex items-center justify-between pb-5 border-b border-neutral-200\">\n          <div className=\"flex items-center gap-2\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-[#56B864] animate-ping\" />\n            <span className=\"text-xs font-semibold uppercase tracking-wider text-neutral-500\">\n              Editorial Mood Session\n            </span>\n          </div>\n          <button\n            type=\"button\"\n            onClick={onClose}\n            className=\"p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer\"\n          >\n            <X size={16} />\n          </button>\n        </div>\n\n        {/* Video simulation screen */}\n        <div className=\"relative mt-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1A1A1E] to-[#2C2D35] flex items-center justify-center text-white shadow-inner\">\n          {/* Calming animated breathing aura */}\n          <div\n            className=\"absolute w-48 h-48 rounded-full opacity-40 blur-2xl animate-[pulse_6s_ease-in-out_infinite]\"\n            style={{\n              backgroundColor: sessions.find((s) => s.name === activeSession)?.color || '#F59CC7',\n            }}\n          />\n\n          {/* Calming center illustration */}\n          <div className=\"relative z-10 flex flex-col items-center text-center px-4\">\n            <div className=\"w-16 h-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3\">\n              <Sparkles className=\"w-8 h-8 text-[#FFD242] animate-bounce\" />\n            </div>\n            <h3 className=\"text-xl sm:text-2xl font-bold tracking-tight text-white mb-1\">\n              {activeSession}\n            </h3>\n            <p className=\"text-xs sm:text-sm text-neutral-300 font-normal\">\n              Breathing Inhale (4s) • Hold (4s) • Exhale (6s)\n            </p>\n          </div>\n\n          {/* Progress bar */}\n          <div className=\"absolute bottom-0 inset-x-0 h-1.5 bg-white/20\">\n            <div\n              className=\"h-full bg-[#24B9E7] transition-all duration-100 ease-linear\"\n              style={{ width: `${progress}%` }}\n            />\n          </div>\n        </div>\n\n        {/* Media Controls */}\n        <div className=\"flex items-center justify-between mt-4 px-1\">\n          <div className=\"flex items-center gap-3\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(isPlaying ? 380 : 540, 0.05);\n                setIsPlaying(!isPlaying);\n              }}\n              className=\"w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer\"\n            >\n              {isPlaying ? <Pause size={16} /> : <Play size={16} className=\"ml-0.5\" />}\n            </button>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setAudioEnabled(!audioEnabled);\n                soundManager.enabled = !audioEnabled;\n                soundManager.playBubble(500, 0.05);\n              }}\n              className=\"w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center hover:bg-neutral-50 transition-colors cursor-pointer\"\n            >\n              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}\n            </button>\n          </div>\n\n          <div className=\"inline-flex items-center gap-1.5 text-xs text-neutral-500\">\n            <Heart size={14} className=\"text-rose-500 fill-rose-500\" />\n            <span>Guided Session Active</span>\n          </div>\n        </div>\n\n        {/* Mood Selector Tabs */}\n        <div className=\"mt-5 pt-4 border-t border-neutral-200\">\n          <span className=\"text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2.5\">\n            Switch Guided Routine\n          </span>\n          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n            {sessions.map((sess) => (\n              <button\n                type=\"button\"\n                key={sess.name}\n                onClick={() => {\n                  soundManager.playChime();\n                  setActiveSession(sess.name);\n                }}\n                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${\n                  activeSession === sess.name\n                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'\n                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200'\n                }`}\n              >\n                <div className=\"text-xs font-bold truncate\">{sess.name}</div>\n                <div\n                  className={`text-[10px] ${\n                    activeSession === sess.name ? 'text-neutral-300' : 'text-neutral-400'\n                  }`}\n                >\n                  {sess.time} • {sess.mood}\n                </div>\n              </button>\n            ))}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 9. MAIN MOOD HERO COMPONENT\n// ============================================================================\nexport interface MoodHeroProps {\n  className?: string;\n}\n\nexport default function MoodHero({ className = '' }: MoodHeroProps) {\n  const [isModalOpen, setIsModalOpen] = useState(false);\n  const [selectedSession, setSelectedSession] = useState('Peace & Calm Essentials');\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);\n\n  useEffect(() => {\n    if (typeof window !== 'undefined') {\n      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');\n      setPrefersReducedMotion(mediaQuery.matches);\n    }\n  }, []);\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (prefersReducedMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 lg:p-12 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] ${className}`}\n      id=\"mood-hero-root\"\n    >\n      <BackgroundAtmosphere />\n\n      {/* Main Website Container Panel */}\n      <main\n        className=\"relative w-full max-w-[1180px] min-h-[720px] sm:min-h-[780px] md:min-h-[820px] lg:min-h-[850px] rounded-[24px] sm:rounded-[30px] md:rounded-[36px] bg-[#FFFDF4] border border-[rgba(120,110,90,0.14)] shadow-[0_24px_70px_-15px_rgba(80,70,50,0.14),0_0_1px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden z-10 transition-transform duration-300 ease-out\"\n        style={{\n          transform: prefersReducedMotion ? 'none' : `translate3d(${mousePos.x * 2}px, ${mousePos.y * 2}px, 0)`,\n        }}\n      >\n        {/* Subtle white inner sheen */}\n        <div className=\"absolute inset-0 rounded-[inherit] pointer-events-none border border-white/60 z-30\" />\n\n        {/* Top Navbar */}\n        <Navbar\n          onActionClick={(action) => {\n            if (action === 'Try for free') {\n              soundManager.playChime();\n              setIsModalOpen(true);\n            }\n          }}\n        />\n\n        {/* Center Hero Content */}\n        <div className=\"relative z-20 flex flex-col items-center text-center px-4 sm:px-6\">\n          <SocialProof />\n\n          <div className=\"relative inline-block mt-1 sm:mt-2\">\n            <SparkleDoodleLeft />\n            <h1 className=\"text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.035em] leading-[1.04] sm:leading-[1.02] max-w-[680px] mx-auto select-none\">\n              Regulate your mood\n              <br />\n              with our videos\n            </h1>\n            <CurlyDoodleRight />\n          </div>\n\n          <p className=\"mt-3.5 sm:mt-4 text-[12px] sm:text-[13px] md:text-[13.5px] text-neutral-500 font-normal leading-[1.45] max-w-sm sm:max-w-md mx-auto select-none tracking-tight\">\n            Our pre recorded sessions contain all the essentials\n            <br className=\"hidden sm:inline\" /> to help you fix your mood in few sessions\n          </p>\n\n          <div className=\"mt-5 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3 z-30\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playChime();\n                setIsModalOpen(true);\n              }}\n              className=\"group inline-flex items-center justify-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all cursor-pointer\"\n            >\n              <span>Play Video</span>\n              <Zap className=\"w-3.5 h-3.5 fill-white text-white group-hover:scale-110 transition-transform\" />\n            </button>\n\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(460, 0.06);\n                setIsModalOpen(true);\n              }}\n              className=\"inline-flex items-center justify-center px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-800 text-[12px] sm:text-[12.5px] font-medium tracking-tight border border-neutral-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-neutral-50 transition-all cursor-pointer\"\n            >\n              Learn More\n            </button>\n          </div>\n        </div>\n\n        {/* 3D Perspective Floor Grid */}\n        <PerspectiveFloorGrid />\n\n        {/* Lower cropped illustrated character cards */}\n        <div className=\"relative mt-auto w-full\">\n          <VideoCards\n            onCardClick={(name) => {\n              soundManager.playChime();\n              setSelectedSession(name);\n              setIsModalOpen(true);\n            }}\n          />\n        </div>\n      </main>\n\n      {/* Video Modal Drawer */}\n      <VideoModal\n        isOpen={isModalOpen}\n        onClose={() => setIsModalOpen(false)}\n        initialSession={selectedSession}\n      />\n    </div>\n  );\n}\n\n```",
      cursor: "# Mood Hero Playful Wellness Editorial Section\nExact pixel-accurate React 19, TypeScript, and Tailwind CSS hero component.\nLive Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\nRecreate an exact, pixel-accurate, interactive React + Tailwind CSS + TypeScript hero section matching this high-end playful wellness editorial aesthetic.\n\n### 1. CORE VISUAL SPECIFICATIONS & PALETTE\n- **Outer Canvas Background**: `#EDE8DE` with a warm subtle gradient `linear-gradient(to bottom, #F2EEE4, #ECE7DD, #E6E0D4)`.\n- **Top Golden Sun Crest**: An enormous circular warm amber glow element positioned behind the main panel:\n  - Width: `w-[600px] sm:w-[850px] md:w-[1100px]`, Height: `h-[550px] sm:h-[750px] md:h-[900px]`.\n  - Position: `left: 50%; transform: translateX(-50%); top: -180px` (peaking out from behind the top center of the main panel).\n  - Background: `linear-gradient(to bottom, #E7A635, #E29A28, #D98E1F)`.\n  - Shadow: `box-shadow: 0 0 120px 40px rgba(231, 166, 53, 0.35)`.\n- **Dappled Foliage Shadows**: Organic botanical shadow shapes drifting slowly with low opacity (`22% - 28%`) and soft Gaussian blur (`blur-[28px]` to `blur-[36px]`) in the top-left, top-right, and side margins.\n- **Main Website Container Panel**:\n  - Max Width: `1180px`, Width: `90% - 94%` of viewport.\n  - Min Height: `780px - 850px`.\n  - Background: Crisp ivory cream `#FFFDF4`.\n  - Border Radius: `rounded-[28px] sm:rounded-[32px] md:rounded-[36px]`.\n  - Border: `1px solid rgba(120, 110, 90, 0.14)`.\n  - Shadow: `box-shadow: 0 24px 70px -15px rgba(80, 70, 50, 0.14), 0 0 1px rgba(0, 0, 0, 0.06)`.\n  - Inner Sheen: 1px subtle white inset border overlay.\n  - Overflow: `overflow: hidden` (ensures the three cards are clipped naturally across their lower edges).\n\n---\n\n### 2. TOP FLOATING NAVBAR SPECIFICATION\n- **Container**: Centered floating pill navbar (`top: 20px;`).\n  - Styling: `rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)] px-3 py-1.5`.\n- **Logo Mark (Left)**:\n  - 24px × 24px circular dark badge (`bg-neutral-900`) containing a 14px minimalist zen-timer dial icon (dark circle with a crisp white quarter-circle wedge cutout).\n- **Navigation Links (Center)**:\n  - Items: `Projects`, `Solutions`, `Pricing`, `Company`, `Support`.\n  - Font: Plus Jakarta Sans / Inter, `11.5px` (`text-[11.5px]`), `font-medium`, color `#4B5563`, hover `#111111`, gap `18px - 20px`.\n- **CTA Button (Right)**:\n  - \"Try for free\": Rounded black pill (`bg-[#111111] text-white text-[11px] font-medium px-3 py-1 rounded-full`).\n\n---\n\n### 3. HERO CONTENT SPECIFICATION\n- **Social Proof Stack**:\n  - Placed centered above the heading with `pt-9 sm:pt-11 mb-3.5`.\n  - Top: Hand-drawn 3-ray celebration burst marks (\\|/) in black line stroke (`stroke-width: 2.2px; stroke-linecap: round;`).\n  - Stack: 4 overlapping circular portrait avatars (`22px` diameter, `1.5px` white border, `-space-x-2`).\n  - Label: `\"Over 1k happy users\"` in `11.5px`, regular weight, color `#6B7280`.\n- **Hero Main Heading**:\n  - Exact Text (2 lines):\n    Regulate your mood\n    with our videos\n  - Typography: Plus Jakarta Sans / Inter Bold, `text-3xl sm:text-4xl md:text-5xl lg:text-[54px]`, color `#111111`, line-height `1.02 - 1.04`, tracking `tracking-[-0.035em]`.\n  - **Left Framing Doodle**: Hand-drawn 4-pointed sparkle star with a smaller companion sparkle star to its lower-left (`stroke: #111111; stroke-width: 2.2px;`).\n  - **Right Framing Doodle**: Hand-drawn spiral/curly loop telephone coil doodle with a downward tail (`stroke: #111111; stroke-width: 2.2px;`).\n- **Description**:\n  - Text:\n    Our pre recorded sessions contain all the essentials\n    to help you fix your mood in few sessions\n  - Typography: `13px - 13.5px`, regular, color `#6B7280`, max-width `440px`, centered, line-height `1.45`.\n- **Action Buttons**:\n  - Button 1 (\"Play Video\"): Black pill (`bg-[#111111] text-white px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] flex items-center gap-1.5`) featuring a small white lightning bolt icon (⚡ / Zap).\n  - Button 2 (\"Learn More\"): White pill (`bg-white border border-neutral-200/90 text-neutral-800 px-5 py-2.5 rounded-full text-[12.5px] font-medium tracking-tight shadow-[0_1px_4px_rgba(0,0,0,0.04)]`).\n  - Spacing: `gap-3`, centered, `mt-5 sm:mt-6`.\n\n---\n\n### 4. 3D PERSPECTIVE FLOOR GRID\n- Positioned directly below the CTA buttons (starting around `top: 310px`) and receding towards the bottom.\n- Radiating perspective lines emanating from a central vanishing point `(600, 30)` to the bottom width.\n- Transverse horizontal lines calculated via power curve `y = vpY + (height - vpY) * Math.pow(i / total, 1.7)` to create authentic 3D spatial perspective foreshortening.\n- Line Color: Warm sandy cream `#E2D8C6`, stroke-width `1.15px`.\n- Gradient Fade: Masked with `linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)` so it fades smoothly into the cream panel background below the CTA buttons.\n\n---\n\n### 5. THE THREE ILLUSTRATED VIDEO CARDS\nArranged in an overlapping horizontal row, emerging from the bottom edge and translated downward (`translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20`) so their lower bodies are cropped:\n\n1. **Left Blue Card (`#24B9E7`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Golden Sun Character (`#FFC74A`) with bold black outlines (`stroke-width: 3.4px`).\n     - Radiating triangular zigzag rays around the circular body.\n     - Facial features: Closed happy smiling eyes (`^ ^`) with eyelash ticks, button pink nose (`#FF8595`), joyful mouth with dimples, cheek freckles.\n     - Puffy white cloud at the bottom in front of the sun with bubbly curves and inner crease lines.\n     - Floating confetti: Purple pill capsule (`#A47AE8`) at top right, green 4-petal clover cross (`#67C85A`) at top left, magenta blossom (`#F43F5E`), and scattered dots.\n\n2. **Center Pink Card (`#F59CC7`)**:\n   - Width: `260px sm:310px md:360px lg:390px`, Height: `370px sm:430px md:500px`.\n   - Top Radius: `rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px]`.\n   - Dominant foreground layer (`z-index: 20`, overlapping both left and right cards with negative margins `-space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22` and elevated `-translate-y-3 sm:-translate-y-5 md:-translate-y-7`).\n   - Artwork:\n     - Large white glove Peace Hand (✌️) with thick black outlines (`stroke-width: 3.8px`).\n     - Index and middle fingers pointing up, ring and pinky curled down, thumb folded across.\n     - Detailed knuckle and palm crease lines.\n     - White glove wrist cuff band, green wrist sleeve (`#56B864`) below the cuff.\n     - Bright cyan blue label (`#24B9E7`) with white bold text `\"IT'S\"` extending into the lower crop.\n     - Floating elements: Two green daisies with yellow centers on either side, yellow 4-pointed sparkle stars, and scattered dots.\n\n3. **Right Coral Card (`#F87162`)**:\n   - Width: `240px sm:280px md:320px lg:350px`, Height: `340px sm:400px md:460px`.\n   - Top Radius: `rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px]`.\n   - Artwork:\n     - Sunflower character with an emerald/mint green circular face (`#67C85A`) and rounded golden-yellow petals (`#FFD147`) all around.\n     - Big cartoon eyes glancing toward the upper-left with cyan iris, black pupils, white reflection glints, eyelids, and arched black eyebrows.\n     - Pink button nose and side smirk smile with dimple.\n     - Top right accent: Electric cyan 8-pointed star burst (`#15C0F6`) with bold black outline.\n\n---\n\n### 6. INTERACTIVITY, AUDIO & PARALLAX\n- **Desktop Mouse Parallax**: Soft mouse movement interpolation shifting the background sun by 2px, floor grid by 3px, and cards by 5-7px.\n- **Web Audio Synthesizer**: Organic synthesized bubble pop sound on button clicks / card hover (`440Hz - 600Hz`), and a soothing 4-note chime for \"Play Video\" and featured card interactions.\n- **Interactive Video Modal**: Opens an editorial session preview drawer with calming breathing animation, audio toggle, play/pause controls, and mood selector tabs (\"Sunny Morning Routine\", \"Peace & Inner Calm\", \"Mood Bloom Harmony\").\n- **Accessibility**: Complete keyboard navigation and full `prefers-reduced-motion` compliance.\n\n---\n\nLive Demo Reference: https://ai.studio/apps/5d941797-a035-4c39-9b8b-81af51fccef2\n\n```tsx\nimport React, { useState, useEffect } from 'react';\nimport { Zap, Play, Pause, Volume2, VolumeX, X, Sparkles, Heart } from 'lucide-react';\n\n// ============================================================================\n// 1. WEB AUDIO SYNTHESIZER\n// ============================================================================\nclass SoundManager {\n  private ctx: AudioContext | null = null;\n  public enabled: boolean = true;\n\n  private getContext(): AudioContext | null {\n    if (typeof window === 'undefined') return null;\n    if (!this.ctx) {\n      const AudioCtx =\n        window.AudioContext ||\n        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;\n      if (AudioCtx) this.ctx = new AudioCtx();\n    }\n    if (this.ctx && this.ctx.state === 'suspended') {\n      this.ctx.resume().catch(() => {});\n    }\n    return this.ctx;\n  }\n\n  public playBubble(freq: number = 440, duration: number = 0.08) {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const osc = ctx.createOscillator();\n      const gain = ctx.createGain();\n      osc.type = 'sine';\n      const now = ctx.currentTime;\n      osc.frequency.setValueAtTime(freq, now);\n      osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + duration);\n      gain.gain.setValueAtTime(0.04, now);\n      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);\n      osc.connect(gain);\n      gain.connect(ctx.destination);\n      osc.start(now);\n      osc.stop(now + duration);\n    } catch {}\n  }\n\n  public playChime() {\n    if (!this.enabled) return;\n    try {\n      const ctx = this.getContext();\n      if (!ctx) return;\n      const now = ctx.currentTime;\n      const notes = [523.25, 659.25, 783.99, 1046.5];\n      notes.forEach((freq, idx) => {\n        const osc = ctx.createOscillator();\n        const gain = ctx.createGain();\n        osc.type = 'triangle';\n        const startTime = now + idx * 0.06;\n        osc.frequency.setValueAtTime(freq, startTime);\n        gain.gain.setValueAtTime(0.03, startTime);\n        gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.6);\n        osc.connect(gain);\n        gain.connect(ctx.destination);\n        osc.start(startTime);\n        osc.stop(startTime + 0.65);\n      });\n    } catch {}\n  }\n}\n\nexport const soundManager = new SoundManager();\n\n// ============================================================================\n// 2. BACKGROUND ATMOSPHERE & ORGANIC FOLIAGE SHADOWS\n// ============================================================================\nexport const BackgroundAtmosphere: React.FC = () => {\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"pointer-events-none fixed inset-0 z-0 overflow-hidden select-none bg-[#EDE8DE]\"\n    >\n      <div className=\"absolute inset-0 bg-gradient-to-b from-[#F2EEE4] via-[#ECE7DD] to-[#E6E0D4] opacity-90\" />\n\n      {/* Top Golden Sun Crest */}\n      <div\n        className=\"absolute left-1/2 -translate-x-1/2 top-[-140px] sm:top-[-180px] md:top-[-220px] w-[600px] sm:w-[850px] md:w-[1100px] h-[550px] sm:h-[750px] md:h-[900px] rounded-full bg-gradient-to-b from-[#E7A635] via-[#E29A28] to-[#D98E1F] opacity-95 blur-[1px] shadow-2xl transition-transform duration-1000\"\n        style={{ boxShadow: '0 0 120px 40px rgba(231, 166, 53, 0.35)' }}\n      />\n      <div className=\"absolute top-[10%] left-[20%] w-[500px] h-[400px] rounded-full bg-white/25 blur-[120px]\" />\n      <div className=\"absolute top-[30%] right-[15%] w-[450px] h-[450px] rounded-full bg-[#FFE4A0]/20 blur-[130px]\" />\n\n      {/* Top Left Leaf Shadow */}\n      <div className=\"absolute -top-12 -left-16 w-[480px] h-[480px] opacity-[0.28] blur-[28px] animate-[pulse_14s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 60 40 Q 120 70 170 140 Q 120 180 80 150 Q 50 110 60 40 Z\" />\n          <path d=\"M 140 30 Q 230 50 260 120 Q 200 160 160 110 Q 130 70 140 30 Z\" />\n          <path d=\"M 90 150 Q 160 210 200 300 Q 140 310 110 240 Q 80 190 90 150 Z\" />\n          <path d=\"M 190 130 Q 280 190 320 270 Q 270 300 220 230 Q 180 170 190 130 Z\" />\n          <circle cx=\"110\" cy=\"90\" r=\"45\" />\n          <circle cx=\"200\" cy=\"110\" r=\"55\" />\n        </svg>\n      </div>\n\n      {/* Top Right Leaf Shadow */}\n      <div className=\"absolute -top-16 -right-16 w-[560px] h-[560px] opacity-[0.25] blur-[32px] animate-[pulse_16s_ease-in-out_infinite]\">\n        <svg viewBox=\"0 0 400 400\" className=\"w-full h-full fill-[#423C32]\">\n          <path d=\"M 340 30 Q 280 70 230 140 Q 280 180 320 150 Q 350 110 340 30 Z\" />\n          <path d=\"M 260 20 Q 170 50 140 120 Q 200 160 240 110 Q 270 70 260 20 Z\" />\n          <circle cx=\"280\" cy=\"80\" r=\"50\" />\n          <circle cx=\"190\" cy=\"100\" r=\"60\" />\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 3. TOP FLOATING NAVBAR\n// ============================================================================\ninterface NavbarProps {\n  onActionClick?: (action: string) => void;\n}\n\nexport const Navbar: React.FC<NavbarProps> = ({ onActionClick }) => {\n  const links = ['Projects', 'Solutions', 'Pricing', 'Company', 'Support'];\n\n  const handleLinkClick = (e: React.MouseEvent, link: string) => {\n    e.preventDefault();\n    soundManager.playBubble(520, 0.05);\n    onActionClick?.(link);\n  };\n\n  const handleTryClick = (e: React.MouseEvent) => {\n    e.preventDefault();\n    soundManager.playBubble(620, 0.08);\n    onActionClick?.('Try for free');\n  };\n\n  return (\n    <header className=\"relative w-full pt-4 sm:pt-6 flex justify-center items-center z-30 px-4\">\n      <nav\n        aria-label=\"Main Navigation\"\n        className=\"inline-flex items-center gap-2 sm:gap-4 md:gap-5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-neutral-200/70 shadow-[0_2px_12px_rgba(0,0,0,0.04)]\"\n      >\n        <button\n          type=\"button\"\n          onClick={(e) => handleLinkClick(e, 'Home')}\n          className=\"flex items-center justify-center w-6 h-6 rounded-full bg-neutral-900 text-white cursor-pointer focus:outline-hidden\"\n          title=\"Mood Hero\"\n        >\n          <svg viewBox=\"0 0 24 24\" className=\"w-3.5 h-3.5 fill-current\">\n            <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"#1C1C1E\" />\n            <path d=\"M 12 4 A 8 8 0 0 1 20 12 L 12 12 Z\" fill=\"#FFFFFF\" />\n            <circle cx=\"12\" cy=\"12\" r=\"3.5\" fill=\"#1C1C1E\" />\n          </svg>\n        </button>\n\n        <div className=\"hidden sm:flex items-center gap-3.5 md:gap-5 text-[11px] md:text-[12px] font-medium text-neutral-600\">\n          {links.map((link) => (\n            <a\n              key={link}\n              href={`#${link.toLowerCase()}`}\n              onClick={(e) => handleLinkClick(e, link)}\n              className=\"transition-colors hover:text-neutral-950 focus:outline-hidden\"\n            >\n              {link}\n            </a>\n          ))}\n        </div>\n\n        <button\n          type=\"button\"\n          onClick={handleTryClick}\n          className=\"inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#111111] text-white text-[10.5px] sm:text-[11px] font-medium tracking-tight hover:bg-neutral-800 transition-all cursor-pointer\"\n        >\n          Try for free\n        </button>\n      </nav>\n    </header>\n  );\n};\n\n// ============================================================================\n// 4. SOCIAL PROOF STACK\n// ============================================================================\nexport const SocialProof: React.FC = () => {\n  const avatars = [\n    { id: '1', name: 'Elena', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80' },\n    { id: '2', name: 'Marcus', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80' },\n    { id: '3', name: 'Aisha', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80' },\n    { id: '4', name: 'Kai', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80' },\n  ];\n\n  return (\n    <div className=\"flex flex-col items-center justify-center select-none pt-7 sm:pt-9 md:pt-11 mb-3 sm:mb-4\">\n      <div className=\"mb-1 w-6 h-4 text-neutral-900 flex justify-center\">\n        <svg viewBox=\"0 0 24 16\" className=\"w-5 h-3.5 fill-none stroke-current stroke-[2.2] stroke-linecap-round\">\n          <path d=\"M 6 13 L 2 3\" />\n          <path d=\"M 12 14 L 12 1\" />\n          <path d=\"M 18 13 L 22 3\" />\n        </svg>\n      </div>\n\n      <div className=\"inline-flex items-center gap-2\">\n        <div className=\"flex items-center -space-x-2\">\n          {avatars.map((avatar, idx) => (\n            <div\n              key={avatar.id}\n              className=\"relative w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full overflow-hidden border-[1.5px] border-white shadow-[0_1px_3px_rgba(0,0,0,0.1)] bg-neutral-200\"\n              style={{ zIndex: avatars.length - idx }}\n            >\n              <img src={avatar.url} alt={avatar.name} className=\"w-full h-full object-cover\" />\n            </div>\n          ))}\n        </div>\n        <span className=\"text-[11px] sm:text-[11.5px] font-normal text-neutral-500 tracking-tight\">\n          Over 1k happy users\n        </span>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 5. HERO DOODLES\n// ============================================================================\nexport const SparkleDoodleLeft: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -left-8 sm:-left-11 md:-left-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 44 48\"\n      className=\"w-7 h-8 sm:w-8 sm:h-9 md:w-9 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 24 4 C 24.5 14 26 18 36 19 C 26 20 24.5 24 24 34 C 23.5 24 22 20 12 19 C 22 18 23.5 14 24 4 Z\" />\n      <path d=\"M 10 32 C 10.3 36.5 11 38 16 38.5 C 11 39 10.3 40.5 10 45 C 9.7 40.5 9 39 4 38.5 C 9 38 9.7 36.5 10 32 Z\" />\n    </svg>\n  </div>\n);\n\nexport const CurlyDoodleRight: React.FC = () => (\n  <div\n    aria-hidden=\"true\"\n    className=\"absolute -right-8 sm:-right-11 md:-right-14 top-1 sm:top-2 select-none pointer-events-none text-neutral-900\"\n  >\n    <svg\n      viewBox=\"0 0 36 48\"\n      className=\"w-6 h-8 sm:w-7 sm:h-9 md:w-8 md:h-10 fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round\"\n    >\n      <path d=\"M 12 6 C 18 4, 25 7, 26 12 C 27 18, 17 21, 14 23 C 10 25, 12 31, 18 32 C 24 33, 27 29, 28 36 C 29 41, 23 44, 20 44\" />\n    </svg>\n  </div>\n);\n\n// ============================================================================\n// 6. 3D PERSPECTIVE FLOOR GRID\n// ============================================================================\nexport const PerspectiveFloorGrid: React.FC = () => {\n  const width = 1200;\n  const height = 500;\n  const vpX = 600;\n  const vpY = 30;\n\n  const rays: { x1: number; y1: number; x2: number; y2: number }[] = [];\n  for (let i = -16; i <= 16; i++) {\n    rays.push({ x1: vpX, y1: vpY, x2: vpX + i * 58, y2: height });\n  }\n\n  const horizLines: number[] = [];\n  const totalHoriz = 22;\n  for (let i = 1; i <= totalHoriz; i++) {\n    const progress = Math.pow(i / totalHoriz, 1.7);\n    horizLines.push(vpY + (height - vpY) * progress);\n  }\n\n  return (\n    <div\n      aria-hidden=\"true\"\n      className=\"absolute inset-x-0 bottom-0 top-[285px] sm:top-[305px] md:top-[320px] pointer-events-none select-none z-10 overflow-hidden\"\n      style={{\n        maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n        WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0.85) 60%, rgba(0,0,0,0) 95%)',\n      }}\n    >\n      <svg\n        viewBox={`0 0 ${width} ${height}`}\n        preserveAspectRatio=\"none\"\n        className=\"w-full h-full stroke-[#E2D8C6] opacity-85\"\n        strokeWidth=\"1.15\"\n      >\n        {rays.map((ray, i) => (\n          <line key={`ray-${i}`} x1={ray.x1} y1={ray.y1} x2={ray.x2} y2={ray.y2} />\n        ))}\n        {horizLines.map((y, i) => (\n          <line key={`horiz-${i}`} x1={0} y1={y} x2={width} y2={y} />\n        ))}\n      </svg>\n    </div>\n  );\n};\n\n// ============================================================================\n// 7. THE THREE ILLUSTRATED VIDEO CARDS\n// ============================================================================\n\n// Left Blue Card: Golden Sun Character\nexport const SunCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(480, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(440, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(-1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(36,185,231,0.22)]\"\n        style={{ backgroundColor: '#24B9E7' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Purple Pill (Top Right) */}\n          <g transform=\"translate(245, 110) rotate(35)\">\n            <rect x=\"-16\" y=\"-8\" width=\"32\" height=\"16\" rx=\"8\" fill=\"#A47AE8\" stroke=\"#111111\" strokeWidth=\"2.8\" />\n          </g>\n          {/* Green Cross (Top Left) */}\n          <g transform=\"translate(68, 140) rotate(15)\">\n            <path\n              d=\"M -3 -12 L 3 -12 L 3 -3 L 12 -3 L 12 3 L 3 3 L 3 12 L -3 12 L -3 3 L -12 3 L -12 -3 L -3 -3 Z\"\n              fill=\"#67C85A\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.4\"\n            />\n          </g>\n          {/* Sun Body & Face */}\n          <g transform=\"translate(195, 335)\">\n            {[-135, -115, -95, -75, -55, -35, -15, 5, 25, 45, 65, 85, 105, 125, 145, 165, 185, 205].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -16 -88 L 0 -124 L 16 -88 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFC74A\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n                strokeLinejoin=\"round\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"92\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Happy eyes & smile */}\n            <path d=\"M -44 -14 Q -32 -26 -20 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <path d=\"M 20 -14 Q 32 -26 44 -14\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n            <circle cx=\"0\" cy=\"-2\" r=\"7\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -30 18 Q 0 46 30 18\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n          {/* Fluffy Cloud */}\n          <g transform=\"translate(180, 420)\">\n            <path\n              d=\"M -110 30 C -125 15, -120 -10, -95 -15 C -90 -45, -50 -55, -25 -35 C -5 -65, 45 -65, 65 -35 C 95 -45, 125 -15, 120 15 C 135 30, 120 60, 95 65 L -95 65 C -115 60, -125 45, -110 30 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.6\"\n            />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Center Pink Card: Peace Hand Character\nexport const PeaceHandCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playChime();\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(520, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative z-20 cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-16px) scale(1.025)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[260px] sm:w-[310px] md:w-[360px] lg:w-[390px] h-[370px] sm:h-[430px] md:h-[500px] rounded-t-[36px] sm:rounded-t-[42px] md:rounded-t-[48px] overflow-hidden shadow-[0_20px_50px_rgba(245,156,199,0.35)]\"\n        style={{ backgroundColor: '#F59CC7' }}\n      >\n        <svg viewBox=\"0 0 380 500\" className=\"w-full h-full pointer-events-none\">\n          {/* Sparkles */}\n          <g transform=\"translate(268, 120)\">\n            <path\n              d=\"M 0 -22 C 1 -8, 8 -1, 22 0 C 8 1, 1 8, 0 22 C -1 8, -8 1, -22 0 C -8 -1, -1 -8, 0 -22 Z\"\n              fill=\"#FFD242\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Green Daisy Flower */}\n          <g transform=\"translate(280, 185) scale(1.15)\">\n            {[0, 72, 144, 216, 288].map((angle, i) => (\n              <ellipse\n                key={i}\n                cx=\"0\"\n                cy=\"-16\"\n                rx=\"8\"\n                ry=\"12\"\n                transform={`rotate(${angle})`}\n                fill=\"#94DC78\"\n                stroke=\"#111111\"\n                strokeWidth=\"2.6\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"9\" fill=\"#FFC74A\" stroke=\"#111111\" strokeWidth=\"2.6\" />\n          </g>\n          {/* White Peace Hand Glove */}\n          <g transform=\"translate(190, 290)\">\n            {/* Index Finger */}\n            <path\n              d=\"M -24 -15 L -22 -145 C -22 -162, 2 -162, 2 -145 L 2 -40\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Middle Finger */}\n            <path\n              d=\"M 2 -40 L 4 -148 C 4 -165, 28 -165, 28 -148 L 28 -15\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Ring & Palm */}\n            <path\n              d=\"M 27 -20 C 38 -25, 48 -15, 46 8 C 44 26, 30 35, 12 35\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            <path\n              d=\"M -42 10 C -48 35, -42 65, -30 82 L 30 82 C 42 65, 46 35, 42 10 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Thumb */}\n            <path\n              d=\"M -42 12 C -45 -10, -32 -25, -12 -18 C 4 -12, 10 2, 4 20 C -2 36, -20 40, -38 35 Z\"\n              fill=\"#FFFFFF\"\n              stroke=\"#111111\"\n              strokeWidth=\"3.8\"\n            />\n            {/* Glove Cuff & Sleeve */}\n            <g transform=\"translate(0, 84)\">\n              <rect x=\"-36\" y=\"0\" width=\"72\" height=\"16\" rx=\"8\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            <g transform=\"translate(0, 100)\">\n              <path d=\"M -32 0 L 32 0 L 30 35 L -30 35 Z\" fill=\"#56B864\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n            </g>\n            {/* \"IT'S\" Banner */}\n            <g transform=\"translate(0, 135)\">\n              <rect x=\"-42\" y=\"0\" width=\"84\" height=\"45\" rx=\"10\" fill=\"#24B9E7\" stroke=\"#111111\" strokeWidth=\"3.8\" />\n              <text x=\"0\" y=\"26\" fill=\"#FFFFFF\" fontSize=\"20\" fontWeight=\"800\" textAnchor=\"middle\">\n                IT'S\n              </text>\n            </g>\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Right Coral Card: Sunflower Character\nexport const FlowerCard: React.FC<{ onClick?: () => void }> = ({ onClick }) => {\n  const [isHovered, setIsHovered] = useState(false);\n\n  return (\n    <div\n      onClick={() => {\n        soundManager.playBubble(640, 0.08);\n        onClick?.();\n      }}\n      onMouseEnter={() => {\n        setIsHovered(true);\n        soundManager.playBubble(600, 0.06);\n      }}\n      onMouseLeave={() => setIsHovered(false)}\n      role=\"button\"\n      tabIndex={0}\n      className=\"group relative cursor-pointer select-none transition-transform duration-700 ease-out focus:outline-hidden\"\n      style={{ transform: isHovered ? 'translateY(-12px) rotate(1deg) scale(1.02)' : 'none' }}\n    >\n      <div\n        className=\"relative w-[240px] sm:w-[280px] md:w-[320px] lg:w-[350px] h-[340px] sm:h-[400px] md:h-[460px] rounded-t-[34px] sm:rounded-t-[38px] md:rounded-t-[44px] overflow-hidden shadow-[0_12px_36px_rgba(248,113,98,0.22)]\"\n        style={{ backgroundColor: '#F87162' }}\n      >\n        <svg viewBox=\"0 0 350 460\" className=\"w-full h-full pointer-events-none\">\n          {/* Cyan Star Burst (Top Right) */}\n          <g transform=\"translate(262, 105)\">\n            <path\n              d=\"M 0 -24 L 6 -8 L 22 -15 L 14 0 L 28 8 L 11 12 L 16 28 L 2 17 L -6 30 L -8 14 L -24 18 L -14 3 L -28 -6 L -12 -11 L -15 -26 L -2 -14 Z\"\n              fill=\"#15C0F6\"\n              stroke=\"#111111\"\n              strokeWidth=\"2.8\"\n            />\n          </g>\n          {/* Flower Body */}\n          <g transform=\"translate(160, 345)\">\n            {[-130, -100, -70, -40, -10, 20, 50, 80, 110, 140, 170, 200].map((angle, idx) => (\n              <path\n                key={idx}\n                d=\"M -18 -85 C -22 -115, -15 -138, 0 -140 C 15 -138, 22 -115, 18 -85 Z\"\n                transform={`rotate(${angle})`}\n                fill=\"#FFD147\"\n                stroke=\"#111111\"\n                strokeWidth=\"3.2\"\n              />\n            ))}\n            <circle cx=\"0\" cy=\"0\" r=\"88\" fill=\"#67C85A\" stroke=\"#111111\" strokeWidth=\"3.4\" />\n            {/* Side-Glance Eyes */}\n            <g transform=\"translate(-32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            <g transform=\"translate(32, -18)\">\n              <ellipse cx=\"0\" cy=\"0\" rx=\"20\" ry=\"23\" fill=\"#FFFFFF\" stroke=\"#111111\" strokeWidth=\"3.2\" />\n              <circle cx=\"-5\" cy=\"-3\" r=\"12\" fill=\"#24B9E7\" />\n              <circle cx=\"-6\" cy=\"-4\" r=\"8\" fill=\"#111111\" />\n              <circle cx=\"-9\" cy=\"-7\" r=\"3\" fill=\"#FFFFFF\" />\n            </g>\n            {/* Nose & Smirk */}\n            <circle cx=\"0\" cy=\"10\" r=\"7.5\" fill=\"#FF8595\" stroke=\"#111111\" strokeWidth=\"3\" />\n            <path d=\"M -16 28 Q 0 42 22 26\" fill=\"none\" stroke=\"#111111\" strokeWidth=\"3.4\" strokeLinecap=\"round\" />\n          </g>\n        </svg>\n      </div>\n    </div>\n  );\n};\n\n// Video Cards Row\nexport const VideoCards: React.FC<{ onCardClick: (cardName: string) => void }> = ({ onCardClick }) => {\n  return (\n    <div className=\"relative w-full flex justify-center items-end select-none pointer-events-auto z-20\">\n      <div className=\"relative flex items-end justify-center -space-x-8 sm:-space-x-14 md:-space-x-18 lg:-space-x-22 translate-y-8 sm:translate-y-12 md:translate-y-16 lg:translate-y-20\">\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <SunCard onClick={() => onCardClick('Sunny Morning Routine')} />\n        </div>\n        <div className=\"z-20 transition-transform duration-500 hover:z-30 -translate-y-3 sm:-translate-y-5 md:-translate-y-7\">\n          <PeaceHandCard onClick={() => onCardClick('Peace & Calm Essentials')} />\n        </div>\n        <div className=\"z-10 transition-transform duration-500 hover:z-30\">\n          <FlowerCard onClick={() => onCardClick('Mood Bloom Focus')} />\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 8. INTERACTIVE VIDEO MODAL (EDITORIAL SESSION DRAWER)\n// ============================================================================\ninterface VideoModalProps {\n  isOpen: boolean;\n  onClose: () => void;\n  initialSession: string;\n}\n\nexport const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, initialSession }) => {\n  const [activeSession, setActiveSession] = useState(initialSession);\n  const [isPlaying, setIsPlaying] = useState(true);\n  const [audioEnabled, setAudioEnabled] = useState(true);\n  const [progress, setProgress] = useState(38);\n\n  useEffect(() => {\n    setActiveSession(initialSession);\n    setIsPlaying(true);\n  }, [initialSession, isOpen]);\n\n  useEffect(() => {\n    if (!isPlaying || !isOpen) return;\n    const interval = setInterval(() => {\n      setProgress((p) => (p >= 100 ? 0 : p + 0.4));\n    }, 100);\n    return () => clearInterval(interval);\n  }, [isPlaying, isOpen]);\n\n  if (!isOpen) return null;\n\n  const sessions = [\n    { name: 'Sunny Morning Routine', time: '12 min', mood: 'Vibrant & Energized', color: '#24B9E7' },\n    { name: 'Peace & Calm Essentials', time: '18 min', mood: 'Deep Serenity & Focus', color: '#F59CC7' },\n    { name: 'Mood Bloom Focus', time: '15 min', mood: 'Joyful Growth & Bloom', color: '#F87162' },\n  ];\n\n  return (\n    <div\n      role=\"dialog\"\n      aria-modal=\"true\"\n      className=\"fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn\"\n      onClick={onClose}\n    >\n      <div\n        className=\"relative w-full max-w-2xl rounded-[32px] bg-[#FFFDF4] border border-[#111111]/10 shadow-[0_32px_80px_rgba(0,0,0,0.3)] overflow-hidden flex flex-col p-6 sm:p-8\"\n        onClick={(e) => e.stopPropagation()}\n      >\n        {/* Header bar */}\n        <div className=\"flex items-center justify-between pb-5 border-b border-neutral-200\">\n          <div className=\"flex items-center gap-2\">\n            <span className=\"w-2.5 h-2.5 rounded-full bg-[#56B864] animate-ping\" />\n            <span className=\"text-xs font-semibold uppercase tracking-wider text-neutral-500\">\n              Editorial Mood Session\n            </span>\n          </div>\n          <button\n            type=\"button\"\n            onClick={onClose}\n            className=\"p-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 transition-colors cursor-pointer\"\n          >\n            <X size={16} />\n          </button>\n        </div>\n\n        {/* Video simulation screen */}\n        <div className=\"relative mt-5 rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1A1A1E] to-[#2C2D35] flex items-center justify-center text-white shadow-inner\">\n          {/* Calming animated breathing aura */}\n          <div\n            className=\"absolute w-48 h-48 rounded-full opacity-40 blur-2xl animate-[pulse_6s_ease-in-out_infinite]\"\n            style={{\n              backgroundColor: sessions.find((s) => s.name === activeSession)?.color || '#F59CC7',\n            }}\n          />\n\n          {/* Calming center illustration */}\n          <div className=\"relative z-10 flex flex-col items-center text-center px-4\">\n            <div className=\"w-16 h-16 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center mb-3\">\n              <Sparkles className=\"w-8 h-8 text-[#FFD242] animate-bounce\" />\n            </div>\n            <h3 className=\"text-xl sm:text-2xl font-bold tracking-tight text-white mb-1\">\n              {activeSession}\n            </h3>\n            <p className=\"text-xs sm:text-sm text-neutral-300 font-normal\">\n              Breathing Inhale (4s) • Hold (4s) • Exhale (6s)\n            </p>\n          </div>\n\n          {/* Progress bar */}\n          <div className=\"absolute bottom-0 inset-x-0 h-1.5 bg-white/20\">\n            <div\n              className=\"h-full bg-[#24B9E7] transition-all duration-100 ease-linear\"\n              style={{ width: `${progress}%` }}\n            />\n          </div>\n        </div>\n\n        {/* Media Controls */}\n        <div className=\"flex items-center justify-between mt-4 px-1\">\n          <div className=\"flex items-center gap-3\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(isPlaying ? 380 : 540, 0.05);\n                setIsPlaying(!isPlaying);\n              }}\n              className=\"w-10 h-10 rounded-full bg-[#111111] text-white flex items-center justify-center hover:bg-neutral-800 transition-colors cursor-pointer\"\n            >\n              {isPlaying ? <Pause size={16} /> : <Play size={16} className=\"ml-0.5\" />}\n            </button>\n            <button\n              type=\"button\"\n              onClick={() => {\n                setAudioEnabled(!audioEnabled);\n                soundManager.enabled = !audioEnabled;\n                soundManager.playBubble(500, 0.05);\n              }}\n              className=\"w-10 h-10 rounded-full bg-white border border-neutral-200 text-neutral-800 flex items-center justify-center hover:bg-neutral-50 transition-colors cursor-pointer\"\n            >\n              {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}\n            </button>\n          </div>\n\n          <div className=\"inline-flex items-center gap-1.5 text-xs text-neutral-500\">\n            <Heart size={14} className=\"text-rose-500 fill-rose-500\" />\n            <span>Guided Session Active</span>\n          </div>\n        </div>\n\n        {/* Mood Selector Tabs */}\n        <div className=\"mt-5 pt-4 border-t border-neutral-200\">\n          <span className=\"text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-2.5\">\n            Switch Guided Routine\n          </span>\n          <div className=\"grid grid-cols-1 sm:grid-cols-3 gap-2\">\n            {sessions.map((sess) => (\n              <button\n                type=\"button\"\n                key={sess.name}\n                onClick={() => {\n                  soundManager.playChime();\n                  setActiveSession(sess.name);\n                }}\n                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${\n                  activeSession === sess.name\n                    ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'\n                    : 'bg-white hover:bg-neutral-50 text-neutral-700 border-neutral-200'\n                }`}\n              >\n                <div className=\"text-xs font-bold truncate\">{sess.name}</div>\n                <div\n                  className={`text-[10px] ${\n                    activeSession === sess.name ? 'text-neutral-300' : 'text-neutral-400'\n                  }`}\n                >\n                  {sess.time} • {sess.mood}\n                </div>\n              </button>\n            ))}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n};\n\n// ============================================================================\n// 9. MAIN MOOD HERO COMPONENT\n// ============================================================================\nexport interface MoodHeroProps {\n  className?: string;\n}\n\nexport default function MoodHero({ className = '' }: MoodHeroProps) {\n  const [isModalOpen, setIsModalOpen] = useState(false);\n  const [selectedSession, setSelectedSession] = useState('Peace & Calm Essentials');\n  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });\n  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);\n\n  useEffect(() => {\n    if (typeof window !== 'undefined') {\n      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');\n      setPrefersReducedMotion(mediaQuery.matches);\n    }\n  }, []);\n\n  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {\n    if (prefersReducedMotion || typeof window === 'undefined') return;\n    const deltaX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);\n    const deltaY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);\n    setMousePos({ x: deltaX, y: deltaY });\n  };\n\n  return (\n    <div\n      onMouseMove={handleMouseMove}\n      onMouseLeave={() => setMousePos({ x: 0, y: 0 })}\n      className={`relative min-h-screen w-full flex items-center justify-center p-3 sm:p-6 md:p-10 lg:p-12 overflow-x-hidden font-['Plus_Jakarta_Sans',sans-serif] ${className}`}\n      id=\"mood-hero-root\"\n    >\n      <BackgroundAtmosphere />\n\n      {/* Main Website Container Panel */}\n      <main\n        className=\"relative w-full max-w-[1180px] min-h-[720px] sm:min-h-[780px] md:min-h-[820px] lg:min-h-[850px] rounded-[24px] sm:rounded-[30px] md:rounded-[36px] bg-[#FFFDF4] border border-[rgba(120,110,90,0.14)] shadow-[0_24px_70px_-15px_rgba(80,70,50,0.14),0_0_1px_rgba(0,0,0,0.06)] flex flex-col justify-between overflow-hidden z-10 transition-transform duration-300 ease-out\"\n        style={{\n          transform: prefersReducedMotion ? 'none' : `translate3d(${mousePos.x * 2}px, ${mousePos.y * 2}px, 0)`,\n        }}\n      >\n        {/* Subtle white inner sheen */}\n        <div className=\"absolute inset-0 rounded-[inherit] pointer-events-none border border-white/60 z-30\" />\n\n        {/* Top Navbar */}\n        <Navbar\n          onActionClick={(action) => {\n            if (action === 'Try for free') {\n              soundManager.playChime();\n              setIsModalOpen(true);\n            }\n          }}\n        />\n\n        {/* Center Hero Content */}\n        <div className=\"relative z-20 flex flex-col items-center text-center px-4 sm:px-6\">\n          <SocialProof />\n\n          <div className=\"relative inline-block mt-1 sm:mt-2\">\n            <SparkleDoodleLeft />\n            <h1 className=\"text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold text-[#111111] tracking-[-0.035em] leading-[1.04] sm:leading-[1.02] max-w-[680px] mx-auto select-none\">\n              Regulate your mood\n              <br />\n              with our videos\n            </h1>\n            <CurlyDoodleRight />\n          </div>\n\n          <p className=\"mt-3.5 sm:mt-4 text-[12px] sm:text-[13px] md:text-[13.5px] text-neutral-500 font-normal leading-[1.45] max-w-sm sm:max-w-md mx-auto select-none tracking-tight\">\n            Our pre recorded sessions contain all the essentials\n            <br className=\"hidden sm:inline\" /> to help you fix your mood in few sessions\n          </p>\n\n          <div className=\"mt-5 sm:mt-6 flex items-center justify-center gap-2.5 sm:gap-3 z-30\">\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playChime();\n                setIsModalOpen(true);\n              }}\n              className=\"group inline-flex items-center justify-center gap-1.5 px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#111111] text-white text-[12px] sm:text-[12.5px] font-medium tracking-tight shadow-[0_2px_8px_rgba(0,0,0,0.15)] hover:bg-neutral-800 transition-all cursor-pointer\"\n            >\n              <span>Play Video</span>\n              <Zap className=\"w-3.5 h-3.5 fill-white text-white group-hover:scale-110 transition-transform\" />\n            </button>\n\n            <button\n              type=\"button\"\n              onClick={() => {\n                soundManager.playBubble(460, 0.06);\n                setIsModalOpen(true);\n              }}\n              className=\"inline-flex items-center justify-center px-4.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white text-neutral-800 text-[12px] sm:text-[12.5px] font-medium tracking-tight border border-neutral-200/90 shadow-[0_1px_4px_rgba(0,0,0,0.04)] hover:bg-neutral-50 transition-all cursor-pointer\"\n            >\n              Learn More\n            </button>\n          </div>\n        </div>\n\n        {/* 3D Perspective Floor Grid */}\n        <PerspectiveFloorGrid />\n\n        {/* Lower cropped illustrated character cards */}\n        <div className=\"relative mt-auto w-full\">\n          <VideoCards\n            onCardClick={(name) => {\n              soundManager.playChime();\n              setSelectedSession(name);\n              setIsModalOpen(true);\n            }}\n          />\n        </div>\n      </main>\n\n      {/* Video Modal Drawer */}\n      <VideoModal\n        isOpen={isModalOpen}\n        onClose={() => setIsModalOpen(false)}\n        initialSession={selectedSession}\n      />\n    </div>\n  );\n}\n\n```"
    }
  },
  {
    id: 'portfolio-closing',
    previewImage: '/assets/template-previews/Portfolio Closing .png',
    previewVideo: '/assets/template-previews/Portfolio Closing.webm',
    title: 'Portfolio Closing',
    description: 'Editorial portfolio closing and contact footer section with dual mechanical spool reels, ambient parallax, and animated handwritten vector signature.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Motion Physics & SVG Spring Parallax',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73',
    githubUrl: 'https://github.com/ui-hub/portfolio-closing',
    previewGradient: 'from-blue-900/40 via-neutral-950 to-black',
    accentColor: '#087CCB',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.2k',
    },
    features: [
      'Mechanical dual-spool reel assembly with interactive mouse spring physics',
      'Layered editorial typography ("Thank You") with floating badges',
      'Organic curved top card (rounded-b ~115px) with dark canvas wrap',
      'Animated vector cursive signature of Jainil with glow filter',
      'Asymmetrical 12-column responsive contact grid with email, phone, and socials'
    ],
    promptPreview: `# Comprehensive Prompt: Editorial Portfolio Closing & Contact Section with Interactive Mechanical Spool Bridging Two Worlds

Build a full-screen, ultra-premium editorial portfolio closing and contact footer section using React (with TypeScript), Tailwind CSS, Lucide icons, and Motion (\`motion/react\` or \`framer-motion\`). Recreate this layout with 1:1 mathematical precision, exact typography pairings, physical object aesthetics, and responsive layout behavior.

---

## 1. Visual Identity, Color Palette & Design Tokens

- **Top Panel Background**: \`#FAFAF7\` (warm architectural off-white / premium paper stock).
- **Lower Section Background**: \`#0B1014\` (ultra-deep matte navy/charcoal).
- **Text & Accent Colors**:
  - Primary Dark Text (Top Panel): \`#0A0D10\`
  - Metadata Gray Text: \`#181D22\` (light zone) and \`#99A2AD\` (dark zone)
  - Cobalt Blue Primary (Banners & Reels): \`#087CCB\` / \`#0570CA\` with gradient highlights \`#2692ED\` and deep rim \`#023B6E\`
  - Deep Black Banner: \`#06080A\` / \`#000000\`
  - White Text / Signatures / Underlines: \`#F8F8F5\` / \`#FFFFFF\`
  - Underline Border Inactive: \`#6C7784\`
- **Typography Pairing**:
  - Display Serif: \`'Playfair Display'\`, \`'Cormorant Garamond'\`, Georgia, serif.
  - Sans-Serif Clean Body: \`'Plus Jakarta Sans'\`, \`'Inter'\`, -apple-system, sans-serif.
- **Micro-Texture**:
  - Subtle analog grain/noise texture overlay on the lower dark section using an inline SVG noise filter (\`feTurbulence baseFrequency="0.75"\`).

---

## 2. Structural Layout & Geometry

1. **Top White Card (\`TopPanel\`)**:
   - Width: \`100%\`, max-width \`1440px\`, centered with \`mx-auto\`.
   - Top edge: Sits flush with top of section (\`rounded-t-none\`).
   - Bottom-left and bottom-right corners: Extreme organic curvature of \`rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px]\` (\`~110px-115px\`).
   - Padding: \`pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20\`.
   - The dark background of the page wraps seamlessly up around the bottom rounded corners.

2. **Top Metadata Bar**:
   - Spanning horizontally with \`justify-between items-center text-center font-sans\`.
   - Left: \`(Creative)\`
   - Center: \`(2023–2025)\` (with en-dash)
   - Right: \`(Design)\`
   - Typography: Clean regular sans-serif, \`15px sm:17px md:18px\`, tracking \`tight\`, color \`#181D22\`.

3. **Center Main Headline ("Thank You")**:
   - Giant editorial serif heading: \`text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px]\`, leading \`[0.92]\`, tracking \`[-0.035em]\`, color \`#0A0D10\`.
   - "Thank" is Roman regular; "You" is italic serif (\`font-normal italic font-serif-display ml-1 sm:ml-2\`).

4. **Layered Typographic Banners**:
   - **Blue Banner ("Looking Forward to")**:
     - Background \`#087CCB\`, text \`#FFFFFF\`, serif display font, size \`22px sm:32px md:40px lg:45px\`.
     - Padding: \`px-4 sm:px-6 md:px-7 py-1.5 sm:py-2\`.
     - Shape: Sharp 90-degree corners (no border-radius), slight rotation \`-0.6deg\`, offset \`-translate-x-2 sm:-translate-x-4\`.
     - Ambient motion: subtle horizontal floating drift (\`x: [0, 1.2, 0, -1.2, 0]\`, 7s loop).
   - **Black Banner ("Connect with You!")**:
     - Background \`#06080A\`, text \`#FFFFFF\`, serif display font, size \`22px sm:32px md:38px lg:43px\`.
     - Padding: \`px-5 sm:px-7 md:px-8 py-1.5 sm:py-2\`.
     - Shape: Sharp 90-degree corners, overlaps the bottom edge of the blue banner with \`-mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4\`.
     - Ambient motion: subtle vertical floating drift (\`y: [0, -1.2, 0, 1.2, 0]\`, 6s loop).

5. **Central Mechanical Washer/Reel Spool Assembly (\`ReelAssembly\`)**:
   - Position: Placed with \`position: absolute; left: 50%; transform: translateX(-50%) translateY(58% to 62%)\` relative to the bottom edge of the top white card.
   - Sizing: \`w-[210px] sm:w-[260px] md:w-[305px]\` with height \`336px sm:416px md:488px\`. In SVG coordinates (\`viewBox="0 0 300 480"\`), each spool disk has a radius of \`r=68\` (rendered diameter of \`~138px\` on desktop).
   - **Upper Blue Reel**: Center at \`(150, 105)\`. Straddles the boundary line between the white panel and dark section.
     - Multi-layer radial gradient (\`#0A77D1\` core to \`#0473D1\` rim).
     - Paper grain noise filter overlay and deep rim stroke (\`#023B6E\`).
     - Central grommet/eyelet: Outer dark ring (\`r=23\`), metallic bevel ring (\`r=21\`) with silver specular crescent highlight on top-left (\`strokeWidth="2.2"\`), and punched deep black center hole (\`r=12.5\`).
   - **Lower Blue Reel**: Center at \`(150, 355)\`. Suspended completely inside the dark section.
     - Matches the upper spool styling with multi-layer radial gradient and central grommet.
   - **Connecting Strings**:
     - 4 blue cords (\`strokeWidth="2.6" to "3.0"\`, color \`#0570CA\` with top highlight line \`#2692ED\` and SVG drop shadow filter).
     - String 1: \`M 141 155 C 139 210, 140 250, 142 305\`
     - String 2: \`M 147 155 C 151 205, 153 255, 149 305\` (crosses diagonally)
     - String 3: \`M 153 155 C 146 200, 145 260, 154 305\` (crosses diagonally)
     - String 4: \`M 159 155 C 162 215, 160 250, 158 305\`
   - **Interactive Parallax & Physics**:
     - Mouse movement applies responsive spring tilting and translation to the reels, with the lower reel following with a slight lag/pendulum effect.

6. **Lower Contact Section (\`ContactSection\`)**:
   - Max width \`1440px\`, centered with \`px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28\`.
   - 12-Column Responsive Grid:
     - **Left Column (\`md:col-span-5\`)**:
       - Email block: Label \`Email\` (\`#99A2AD\`, \`14px\`), clickable \`mailto:uihub.design@gmail.com\` (\`#F8F8F5\`, \`18px-21px\`).
       - Phone block: Label \`Phone\` (\`#99A2AD\`, \`14px\`), clickable \`tel:+6289518924877\` (\`#F8F8F5\`, \`18px-21px\`).
       - Socials block:
         - \`linkedin.com/in/jainil-patel2224/\` (underlined \`#6C7784\`, hover brightness & -2px upward lift).
         - \`github.com/jainil224\` (underlined \`#6C7784\`, hover brightness & -2px upward lift).
     - **Center Corridor (\`hidden md:block md:col-span-2\`)**: Empty clearance column so the hanging blue reels never collide with text.
     - **Right Column (\`md:col-span-5\`)**:
       - "Warm Regards," heading in serif display (\`#F8F8F5\`, \`26px sm:30px md:32px\`).
       - Bespoke cursive handwritten signature for **Jainil** (\`Signature\` component) with looping capital *J*, cursive *ain*, tall looping *l*, dynamic backward underline flourish, and terminal dot. Rendered in \`#F8F8F5\` SVG strokes with subtle glow filter and animated stroke-draw reveal.

---

## 3. Complete Source Code Implementation

\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\`

---

## 4. Acceptance Criteria & Verification Checklist
- Pixel-Perfect Geometry: The top card is #FAFAF7 with bottom-left and bottom-right border radii of ~115px, allowing the #0B1014 dark page background to wrap upward around the corners.
- Layered Headline & Rectangular Badges: "Thank You" with Roman "Thank" and Italic "You" at ~150px; Rectangular cobalt blue badge "Looking Forward to" with sharp 90-degree corners; Rectangular pure black badge "Connect with You!" overlapping underneath.
- Mechanical Dual-Spool Assembly: Two textured blue disks of diameter ~138px connected by 4 thin vertical/diagonal crossing blue cords; Metallic central eyelets with specular highlights; Mouse spring parallax with gentle pendulum sway.
- Asymmetrical Contact Grid: Left: Email (uihub.design@gmail.com), Phone (+62 895 1892 4877), and underlined links for LinkedIn and GitHub; Center: Dedicated clearance corridor; Right: "Warm Regards," and animated handwritten cursive vector signature for Jainil.`,
    toolPrompts: {
      cursor: `/* .cursorrules - Portfolio Closing & Contact Section */
You are an expert Frontend Systems Architect. Implement the production-ready editorial Portfolio Closing & Contact Footer Section in React (TypeScript), Tailwind CSS, Lucide icons, and Motion (motion/react or framer-motion) with 1:1 mathematical precision, mechanical spool reel physics, and animated cursive signature for Jainil.
Live Reference: https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73

Exact Production Component Code:
\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\``,
      claude: `[Claude Code Engineer Directive]
Build the editorial Portfolio Closing & Contact Footer section with interactive mechanical spool reels and animated handwritten signature.
Stack: React 19, TypeScript, Tailwind CSS, motion/react (or framer-motion), Lucide Icons.
Live Reference: https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73

Key Specifications:
- Top panel #FAFAF7 with rounded-b-[115px] and metadata header: (Creative) | (2023–2025) | (Design)
- Headline: "Thank You" (editorial serif 150px, italic "You") with floating blue and black rectangular typographic badges
- Central mechanical dual-spool reel assembly with 4 crossing blue cords and spring mouse tilt physics
- Lower dark canvas #0B1014 with analog SVG noise filter
- Asymmetrical contact grid with email (uihub.design@gmail.com), phone (+62 895 1892 4877), LinkedIn, GitHub, "Warm Regards," and SVG animated handwritten cursive signature of "Jainil"

Implementation Code:
\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\``,
      antigravity: `[Antigravity Agent Blueprint]
Task: Deploy production Portfolio Closing & Contact Footer Section.
Tech Stack: React 19, TypeScript, Tailwind CSS, motion/react, Lucide Icons.
Live Reference: https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73

Production Component:
\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\``,
      lovable: `[Lovable Component Generator]
Create an ultra-premium editorial Portfolio Closing and Contact Footer Section with interactive mechanical spool reels bridging two worlds and an animated vector cursive signature of Jainil.
Live Reference: https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73

Code:
\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\``,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: PORTFOLIO CLOSING & CONTACT SECTION
1. Architecture: Full-viewport dual-zone layout. Top card is architectural ivory #FAFAF7 with rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px]. Lower zone is ultra-deep matte #0B1014 with feTurbulence SVG analog paper noise overlay.
2. Typography: Playfair Display / Cormorant Garamond serif paired with Plus Jakarta Sans / Inter. Headline "Thank You" at 68px-152px with Roman "Thank" and italic "You". Floating badges at -0.6deg rotation with subtle ambient floating motion.
3. Central Spool Assembly: Dual blue reels (radius 68 in 300x480 SVG coordinate space) with multi-stop radial gradients, metallic grommets, specular crescent highlights, 4 crossing blue cords with SVG drop shadows, and spring mouse parallax tracking.
4. Signature: Animated handwritten cursive vector strokes for "Jainil" with looping capital J, descender loop, fluid connecting letterforms, dramatic sweeping underline flourish, and terminal dot.
5. Live Demo Reference: https://ai.studio/apps/b7c2bb3d-39cd-4d53-8887-1eb76db0fc73

Executable Code:
\`\`\`tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

// ============================================================================
// 1. SIGNATURE COMPONENT (Handwritten cursive vector signature of "Jainil")
// ============================================================================
export function Signature() {
  return (
    <div className="relative flex items-center justify-start select-none" id="signature-container">
      <svg
        viewBox="0 0 320 150"
        className="w-[200px] sm:w-[240px] md:w-[270px] h-auto overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Handwritten signature of Jainil"
      >
        <defs>
          <filter id="subtleGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#FFFFFF" floodOpacity="0.15" />
          </filter>
        </defs>

        {/* Main signature strokes */}
        <g stroke="#F8F8F5" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" filter="url(#subtleGlow)">
          {/* Capital 'J' top loop and downward flourish */}
          <motion.path
            d="M 44 46 C 36 34 50 18 68 18 C 84 18 88 28 84 40 C 78 58 68 96 64 118"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Capital 'J' bottom descender loop sweeping into baseline */}
          <motion.path
            d="M 64 118 C 60 138 46 146 36 140 C 24 132 26 116 40 102 C 54 88 84 78 112 74"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.65, ease: 'easeInOut' }}
          />

          {/* 'a' cursive oval and down-stem */}
          <motion.path
            d="M 126 73 C 120 74 114 80 115 86 C 117 92 125 94 133 91 C 139 88 142 82 142 74 L 142 88 C 142 93 147 93 152 89"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9, ease: 'easeOut' }}
          />

          {/* First 'i' stroke */}
          <motion.path
            d="M 152 89 C 156 82 161 68 163 65 L 164 88 C 165 92 169 92 174 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1, ease: 'easeOut' }}
          />

          {/* First 'i' dot */}
          <motion.circle
            cx="162"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.25 }}
          />

          {/* 'n' double arches */}
          <motion.path
            d="M 174 88 C 177 78 182 68 187 68 C 192 68 193 76 193 86 C 196 76 201 68 206 68 C 211 68 213 77 214 88"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.25, ease: 'easeOut' }}
          />

          {/* Second 'i' stroke */}
          <motion.path
            d="M 214 88 C 218 82 223 68 225 65 L 226 88 C 227 92 231 92 235 86"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.45, ease: 'easeOut' }}
          />

          {/* Second 'i' dot */}
          <motion.circle
            cx="224"
            cy="52"
            r="1.5"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25, delay: 1.6 }}
          />

          {/* 'l' tall graceful loop */}
          <motion.path
            d="M 235 86 C 240 74 248 38 254 22 C 257 14 262 16 262 26 C 261 42 255 76 254 92"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Sweeping underline flourish looping back under "Jainil" */}
          <motion.path
            d="M 254 92 C 255 106 248 116 234 121 C 198 132 122 133 48 130 C 34 129 25 123 32 115 C 40 105 74 98 122 90 C 176 82 238 80 284 82"
            strokeWidth="2.4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Terminal flourish mark */}
          <motion.circle
            cx="292"
            cy="82"
            r="1.6"
            fill="#F8F8F5"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, delay: 2.1 }}
          />
        </g>
      </svg>
    </div>
  );
}

// ============================================================================
// 2. TOP PANEL COMPONENT (Editorial Headline & Floating Typographic Banners)
// ============================================================================
export function TopPanel() {
  return (
    <section
      className="relative w-full max-w-[1440px] mx-auto bg-[#FAFAF7] text-[#0A0D10] rounded-b-[70px] sm:rounded-b-[95px] md:rounded-b-[115px] pt-10 sm:pt-14 md:pt-16 pb-16 sm:pb-20 md:pb-24 px-6 sm:px-12 md:px-20 select-none overflow-hidden"
      id="top-white-panel"
    >
      {/* Top Metadata Navigation */}
      <header
        className="w-full flex items-center justify-between text-[15px] sm:text-[17px] md:text-[18px] text-[#181D22] font-sans font-normal tracking-tight mb-12 sm:mb-16 md:mb-20"
        id="top-metadata-header"
      >
        <span className="w-1/3 text-left pl-1 sm:pl-2" id="meta-creative">
          (Creative)
        </span>
        <span className="w-1/3 text-center" id="meta-years">
          (2023–2025)
        </span>
        <span className="w-1/3 text-right pr-1 sm:pr-2" id="meta-design">
          (Design)
        </span>
      </header>

      {/* Main Headline & Banners */}
      <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-2 sm:pt-4 pb-12 sm:pb-16 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif-display text-[68px] sm:text-[98px] md:text-[128px] lg:text-[144px] xl:text-[152px] leading-[0.92] tracking-[-0.035em] text-[#0A0D10] font-normal mb-5 sm:mb-6"
          id="main-headline"
        >
          <span>Thank </span>
          <span className="italic font-normal font-serif-display ml-1 sm:ml-2">You</span>
        </motion.h1>

        {/* Stacked Typographic Banners */}
        <div className="relative flex flex-col items-center mt-1">
          {/* Blue Text Banner: "Looking Forward to" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: [0, 1.2, 0, -1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.35 },
              scale: { duration: 0.8, delay: 0.35 },
              x: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-10 bg-[#087CCB] text-[#FFFFFF] font-serif-display px-4 sm:px-6 md:px-7 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[40px] lg:text-[45px] leading-tight font-normal tracking-[-0.015em] shadow-[0_4px_16px_rgba(8,124,203,0.18)] -rotate-[0.6deg] -translate-x-2 sm:-translate-x-4"
            id="blue-text-banner"
          >
            Looking Forward to
          </motion.div>

          {/* Black Text Banner: "Connect with You!" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -1.2, 0, 1.2, 0],
            }}
            transition={{
              opacity: { duration: 0.8, delay: 0.45 },
              scale: { duration: 0.8, delay: 0.45 },
              y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="relative z-20 bg-[#06080A] text-[#FFFFFF] font-serif-display px-5 sm:px-7 md:px-8 py-1.5 sm:py-2 text-[22px] sm:text-[32px] md:text-[38px] lg:text-[43px] leading-tight font-normal tracking-[-0.015em] shadow-[0_6px_20px_rgba(0,0,0,0.35)] -mt-2 sm:-mt-2.5 translate-x-2 sm:translate-x-4"
            id="black-text-banner"
          >
            Connect with You!
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================================
// 3. REEL ASSEMBLY (Interactive Mechanical Dual Spool with Parallax Springs)
// ============================================================================
export interface ReelAssemblyProps {
  mousePos: { x: number; y: number };
  className?: string;
}

export function ReelAssembly({ mousePos, className = '' }: ReelAssemblyProps) {
  const upperTilt = {
    rotate: mousePos.x * 3.5,
    x: mousePos.x * 4,
    y: mousePos.y * 3,
  };

  const lowerTilt = {
    rotate: mousePos.x * 6,
    x: mousePos.x * 8,
    y: mousePos.y * 5,
  };

  return (
    <div
      className={\`relative flex items-center justify-center select-none pointer-events-none \${className}\`}
      id="reel-assembly"
    >
      <div className="relative w-[210px] sm:w-[260px] md:w-[305px] h-[336px] sm:h-[416px] md:h-[488px]">
        <svg
          viewBox="0 0 300 480"
          className="w-full h-full overflow-visible"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="spoolGradLight" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1B87DE" />
              <stop offset="55%" stopColor="#0A77D1" />
              <stop offset="85%" stopColor="#0473D1" />
              <stop offset="100%" stopColor="#025CA8" />
            </radialGradient>

            <radialGradient id="spoolGradDark" cx="42%" cy="38%" r="62%">
              <stop offset="0%" stopColor="#1280DC" />
              <stop offset="55%" stopColor="#0773CF" />
              <stop offset="88%" stopColor="#0368C0" />
              <stop offset="100%" stopColor="#024D94" />
            </radialGradient>

            <linearGradient id="metalRingGrad" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#D9DFE6" />
              <stop offset="35%" stopColor="#7E8A96" />
              <stop offset="70%" stopColor="#2E3740" />
              <stop offset="100%" stopColor="#151C24" />
            </linearGradient>

            <filter id="reelDropShadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.45" />
            </filter>

            <filter id="stringShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="1.5" dy="3" stdDeviation="3" floodColor="#000000" floodOpacity="0.3" />
            </filter>

            <filter id="spoolNoise">
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} result="noise" />
              <feColorMatrix type="matrix" values="0 0 0 0 0   0 0 0 0 0   0 0 0 0 0  0 0 0 0.12 0" />
              <feComposite in2="SourceGraphic" in="gl" operator="in" />
            </filter>
          </defs>

          {/* 4 Central Hanging Strings */}
          <motion.g
            animate={{
              x: mousePos.x * 5,
              rotate: mousePos.x * 1.5,
            }}
            transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          >
            <path
              d="M 141 155 C 139 210, 140 250, 142 305"
              stroke="#0570ca"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 147 155 C 151 205, 153 255, 149 305"
              stroke="#0462b3"
              strokeWidth="3.0"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 153 155 C 146 200, 145 260, 154 305"
              stroke="#0678d8"
              strokeWidth="2.8"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
            <path
              d="M 159 155 C 162 215, 160 250, 158 305"
              stroke="#056fc8"
              strokeWidth="2.6"
              strokeLinecap="round"
              fill="none"
              filter="url(#stringShadow)"
            />
          </motion.g>

          {/* UPPER BLUE REEL */}
          <motion.g
            animate={upperTilt}
            transition={{ type: 'spring', damping: 28, stiffness: 140 }}
            style={{ transformOrigin: '150px 105px' }}
          >
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolGradLight)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="105"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.5"
            />
            <circle
              cx="150"
              cy="105"
              r="67.5"
              stroke="#023b6e"
              strokeWidth="1.2"
              fill="none"
              opacity="0.75"
            />

            {/* Central Grommet / Eyelet */}
            <circle cx="150" cy="105" r="23" fill="#09131e" opacity="0.6" />
            <circle cx="150" cy="105" r="21" fill="url(#metalRingGrad)" />

            <path
              d="M 132 98 A 20 20 0 0 1 168 98"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <path
              d="M 134 113 A 19 19 0 0 0 166 113"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="105" r="12.5" fill="#030609" />
          </motion.g>

          {/* LOWER BLUE REEL */}
          <motion.g
            animate={lowerTilt}
            transition={{ type: 'spring', damping: 22, stiffness: 90 }}
            style={{ transformOrigin: '150px 355px' }}
          >
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolGradDark)"
              filter="url(#reelDropShadow)"
            />
            <circle
              cx="150"
              cy="355"
              r="68"
              fill="url(#spoolNoise)"
              opacity="0.55"
            />
            <circle
              cx="150"
              cy="355"
              r="67.5"
              stroke="#02325c"
              strokeWidth="1.4"
              fill="none"
              opacity="0.8"
            />

            {/* Central Grommet */}
            <circle cx="150" cy="355" r="23" fill="#050a10" opacity="0.7" />
            <circle cx="150" cy="355" r="21" fill="url(#metalRingGrad)" />
            <path
              d="M 132 348 A 20 20 0 0 1 168 348"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
              opacity="0.85"
            />
            <path
              d="M 134 363 A 19 19 0 0 0 166 363"
              stroke="#070c12"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
              opacity="0.9"
            />
            <circle cx="150" cy="355" r="12.5" fill="#030609" />
          </motion.g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// 4. CONTACT SECTION COMPONENT (Asymmetrical Responsive Contact Grid)
// ============================================================================
export function ContactSection() {
  return (
    <footer
      className="relative w-full max-w-[1440px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 pt-24 sm:pt-32 md:pt-40 pb-20 sm:pb-28 select-text"
      id="contact-section"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 sm:gap-14 items-start">
        {/* Left Column: Contact Information */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col space-y-7 sm:space-y-8 text-left font-sans-clean"
          id="contact-info-col"
        >
          {/* Email Block */}
          <div className="flex flex-col space-y-1.5" id="contact-email-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Email
            </span>
            <a
              href="mailto:uihub.design@gmail.com"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-email-link"
            >
              uihub.design@gmail.com
            </a>
          </div>

          {/* Phone Block */}
          <div className="flex flex-col space-y-1.5" id="contact-phone-block">
            <span className="text-[#99A2AD] text-[14px] sm:text-[15px] font-normal tracking-wide">
              Phone
            </span>
            <a
              href="tel:+6289518924877"
              className="text-[#F8F8F5] text-[18px] sm:text-[20px] md:text-[21px] font-normal tracking-[-0.01em] hover:text-[#FFFFFF] transition-colors inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-phone-link"
            >
              +62 895 1892 4877
            </a>
          </div>

          {/* Social Links Block */}
          <div className="flex flex-col space-y-2.5 pt-2" id="contact-socials-block">
            <a
              href="https://www.linkedin.com/in/jainil-patel2224/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-linkedin"
            >
              linkedin.com/in/jainil-patel2224/
            </a>

            <a
              href="https://github.com/jainil224"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center text-[#F8F8F5] text-[16px] sm:text-[17px] md:text-[18px] font-normal underline underline-offset-4 decoration-[#6c7784] hover:decoration-[#FFFFFF] hover:-translate-y-0.5 transition-all duration-200 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-400"
              id="contact-social-github"
            >
              github.com/jainil224
            </a>
          </div>
        </div>

        {/* Center Clearance Column for central reels */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2 pointer-events-none" aria-hidden="true" />

        {/* Right Column: Signature / Closing */}
        <div
          className="md:col-span-5 lg:col-span-5 flex flex-col items-start md:items-end justify-start pt-2 sm:pt-4"
          id="signature-col"
        >
          <div className="flex flex-col items-start space-y-4 sm:space-y-6">
            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-serif-display text-[26px] sm:text-[30px] md:text-[32px] text-[#F8F8F5] font-normal tracking-[-0.01em]"
              id="warm-regards-heading"
            >
              Warm Regards,
            </motion.h2>

            <div className="pt-1">
              <Signature />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============================================================================
// 5. MAIN PORTFOLIO CLOSING COMPONENT
// ============================================================================
export interface PortfolioClosingProps {
  className?: string;
}

export default function PortfolioClosing({ className = '' }: PortfolioClosingProps) {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth - 0.5) * 2;
      const normY = (e.clientY / innerHeight - 0.5) * 2;
      setMouseOffset({ x: normX, y: normY });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <main
      className={\`relative w-full min-h-screen bg-[#0B1014] text-[#F8F8F5] overflow-x-hidden flex flex-col justify-between selection:bg-[#087CCB] selection:text-white \${className}\`}
      id="portfolio-closing-section"
    >
      {/* Background analog noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.035] mix-blend-overlay z-50"
        style={{
          backgroundImage: \`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")\`,
        }}
        aria-hidden="true"
      />

      {/* TOP ZONE: Rounded white card */}
      <div className="relative w-full z-10 flex flex-col items-center">
        <TopPanel />

        {/* Central Spool Reel Assembly bridging both sections */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 translate-y-[62%] sm:translate-y-[60%] md:translate-y-[58%] z-30"
          id="central-reel-container"
        >
          <ReelAssembly
            mousePos={prefersReducedMotion ? { x: 0, y: 0 } : mouseOffset}
          />
        </div>
      </div>

      {/* BOTTOM ZONE: Contact information and signature */}
      <div className="relative w-full z-20 flex-1 flex flex-col justify-between pt-24 sm:pt-32 md:pt-36">
        <ContactSection />
      </div>
    </main>
  );
}

\`\`\``
    }
  },
  {
    id: 'tars-protocol',
    previewImage: '/assets/template-previews/tars-protocol.png',
    previewVideo: '/assets/template-previews/tars-protocol.webm',
    title: 'TARS Protocol Hero & Arena',
    description: 'Perspective amphitheater SVG grid, floating 3D metallic sculpture with keyframe physics, and Solana AI ecosystem hero.',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'CSS 3D Float Physics',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/38ae773c-b5c7-4703-965d-39cc37a24b0d',
    githubUrl: 'https://github.com/ui-hub/tars-protocol-arena',
    previewGradient: 'from-purple-900/40 via-indigo-950 to-black',
    accentColor: '#8B42FF',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.8k',
    },
    features: [
      'Parametric SVG amphitheater perspective grid',
      'Central 3D floating metallic sculpture with physics',
      'Solana Foundation verified ecosystem badge',
      'Dual-view SVG responsive architecture'
    ],
    promptPreview: `Generate a high-fidelity, production-grade clone of the TARS Protocol Hero & Arena Section in React (TypeScript) + Tailwind CSS + Lucide Icons. Follow every single design specification, mathematical formula, typography scale, asset link, and component breakdown detailed below.

================================================================================
1. CORE ARCHITECTURAL OVERVIEW
================================================================================
The view is a full-viewport hero section (\`w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col\`) composed of:
1. Top Navigation Bar (39px height) with TARS logo, navigation links, and "Connect Wallet" button.
2. Perspective Arena Stepped Grid: An SVG-rendered amphitheater/arena grid with horizontal sag curves, vertical convergence, and a stepped inverted-pyramid purple gradient that descends and terminates into a pure white grid floor.
   - Dual-view SVG architecture: Desktop uses a 1400x760 canvas; Mobile uses an optimized 420x680 canvas that spans corner-to-corner right below the header.
3. Central 3D Floating Metallic Y-Sculpture: A high-gloss lilac/silver metallic tripod sculpture floating in the center with continuous CSS keyframe floating physics and an ambient violet cast shadow.
4. Information Layer:
   - Top center: "Grant recipient from [Solana Foundation logo]".
   - Left side: "The AI Architecture Protocol On Solana" + description.
   - Right side: "AI Market" + description + "More details →" interactive link.
   - Bottom center: High-contrast pill button "Start Now →" + 4 carousel navigation indicator buttons situated cleanly after the purple gradient ends.

================================================================================
2. COLOR PALETTE & GRADIENT SPECIFICATIONS
================================================================================
- Background: Pure White #FFFFFF
- Primary Dark / Text / CTA: #111111, #171717, #222222
- Subtle / Secondary Body Text: #555555, #777777
- Outer Inactive Grid Lines: #EEEEEE (strokeWidth: 0.8px, opacity: 0.9)
- Inner Active Grid Lines (over purple field): rgba(255, 255, 255, 0.45) (strokeWidth: 0.9px)
- Stepped Inverted Pyramid Gradient Tiers (Top to Bottom):
  * Row 1: Top #F6F0FF -> Bottom #EADEFF (stretches corner-to-corner)
  * Row 2: Top #E6D4FF -> Bottom #D8BCFF
  * Row 3: Top #D3B2FF -> Bottom #C195FF
  * Row 4: Top #BA88FF -> Bottom #A166FF
  * Row 5: Top #9550FF -> Bottom #7E29FF
  * Row 6: Top #751FED -> Bottom #5D0CD6
  * Row 7 (Tip): Top #5507D4 -> Bottom #4301C2 (terminates sharply at Row 8, exposing clean white grid below)
- Ambient Glow Filter: feDropShadow(dx: 0, dy: 3, stdDeviation: 6, floodColor: "#8B42FF", floodOpacity: 0.16)
- Central Object Ambient Floor Shadow: bg-[#29084D]/30 blur-[20px] rounded-full

================================================================================
3. EXACT TYPOGRAPHY, SIZING & POSITIONING TOKENS
================================================================================
- Font Family: Inter, -apple-system, BlinkMacSystemFont, sans-serif

A. Navigation Bar (h-[39px] border-b border-[#EAEAEA] px-3.5 sm:px-6):
   - Logo: 3x3 dot grid (#111111) + "TARS" (text-[13px] font-bold tracking-tight text-[#111111]).
   - Center Links (Desktop): text-[11px] font-medium text-[#666666] hover:text-black transition-colors, items: AI, Staking, Launchpad, Space, Ecosystem, Docs, Bridge, Governance.
   - Connect Wallet Button: h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5.

B. Solana Foundation Tag:
   - Position: absolute top-[16px] sm:top-[22px] md:top-[30px] left-1/2 -translate-x-1/2
   - Label: text-[8px] sm:text-[9px] md:text-[9.5px] text-[#555555] font-normal tracking-wide
   - Logo: Three horizontal rounded Solana parallelogram bars with "SOLANA FOUNDATION" in tracked uppercase (text-[6.5px] font-bold tracking-[0.08em]).

C. Left Information Block (#left-hero-text):
   - Desktop: left-[50px] lg:left-[64px] md:top-[58%] md:-translate-y-1/2 max-w-[260px] lg:max-w-[280px]
   - Mobile: left-3.5 sm:left-6 bottom-[68px] sm:bottom-[76px] max-w-[148px] xs:max-w-[160px]
   - Title: text-[12px] xs:text-[13px] sm:text-[14px] md:text-[17.5px] lg:text-[18.5px] font-semibold text-[#111111] leading-[1.22] tracking-[-0.015em]
     Text: "The AI Architecture Protocol On Solana"
   - Body: text-[7.5px] xs:text-[8px] sm:text-[9px] md:text-[10px] text-[#555555] mt-1 xs:mt-1.5 md:mt-2.5 leading-[1.38]
     Text: "Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users."

D. Right Information Block (#right-hero-text):
   - Desktop: right-[50px] lg:right-[64px] md:top-[58%] md:-translate-y-1/2 max-w-[260px] lg:max-w-[280px]
   - Mobile: right-3.5 sm:right-6 bottom-[68px] sm:bottom-[76px] max-w-[148px] xs:max-w-[160px]
   - Title: text-[12px] xs:text-[13px] sm:text-[14px] md:text-[17.5px] lg:text-[18.5px] font-semibold text-[#111111] leading-[1.22]
     Text: "AI Market"
   - Body: text-[7.5px] xs:text-[8px] sm:text-[9px] md:text-[10px] text-[#555555] mt-1 xs:mt-1.5 md:mt-2.5 leading-[1.38]
     Text: "Access modular AI app and ecosystem products at a glance in one super-app."
   - Link: text-[7.5px] xs:text-[8px] sm:text-[9px] md:text-[10px] font-medium text-[#222222] hover:text-black, "More details →".

E. Central 3D Sculpture Stage (#hero-3d-center-stage):
   - Desktop: md:w-[440px] md:h-[440px] lg:w-[490px] lg:h-[490px] -translate-y-4
   - Mobile: w-[165px] h-[165px] xs:w-[190px] xs:h-[190px] sm:w-[260px] sm:h-[260px] -translate-y-16 sm:-translate-y-10
   - Image Asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png
   - Attributes: referrerPolicy="no-referrer" draggable={false}
   - Animation: CSS @keyframes heroFloat with 7s duration, cubic ease:
     * 0%, 100%: transform: translateY(-6px) rotate(-0.5deg);
     * 50%: transform: translateY(6px) rotate(0.5deg);
   - Shadow: w-[120px] sm:w-[160px] md:w-[220px] h-[26px] sm:h-[34px] md:h-[48px] bg-[#29084D]/30 rounded-full blur-[14px] md:blur-[20px] -rotate-2

F. Bottom Central CTA & Indicators (#central-cta-container):
   - Position: absolute bottom-[14px] sm:bottom-[22px] md:bottom-[34px] left-1/2 -translate-x-1/2 flex flex-col items-center z-30
   - Start Now Button: h-[26px] sm:h-[28px] md:h-[30px] px-3.5 sm:px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[10.5px] sm:text-[11px] md:text-[11.5px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)]
   - 4-Item Indicator Switcher: flex items-center gap-3 sm:gap-3.5 mt-2.5 sm:mt-3 md:mt-3.5
     * 1. 3x3 Dots Grid Icon (w-3.5 h-3.5)
     * 2. Vertical double-headed arrow ↕ (w-3.5 h-3.5)
     * 3. 3-Dot Triangle Icon (w-3.5 h-3.5)
     * 4. 4-Corner Squares / Crosshairs Icon (w-3.5 h-3.5)
     * Hover: hover:opacity-100 hover:scale-110; Active: opacity-100 text-[#111111]; Inactive: opacity-35 text-[#888888].

================================================================================
4. PERSPECTIVE ARENA GRID MATHEMATICAL FORMULAS
================================================================================
The SVG grid is generated analytically using parametric functions:
- Desktop viewBox: 0 0 1400 760, 16 columns (numCols = 16, halfCols = 8), rows 0 to 11.
- cNorm = (c - halfCols) / halfCols (ranges from -1 to 1).
- Convergence: colWidthFactor = 1 - (r / 11) * 0.16 (rows narrow slightly towards the camera).
- X-Coordinate: x = 700 + cNorm * (1400 * 0.49) * colWidthFactor.
- Row Base Y Array: [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760].
- Row Sag Curvature Array: [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47].
- Downward Parabolic Sag: sag = (1 - cNorm * cNorm) * rowSag[r].
- Y-Coordinate: y = rowBaseY[r] + sag.
- Stepped cell quad coordinates: (c, r) -> (c+1, r) -> (c+1, r+1) -> (c, r+1) -> close.

================================================================================
5. COMPLETE EXECUTABLE SOURCE CODE
================================================================================

\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      {/* Top Navigation */}
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      {/* Grant Recipient Badge */}
      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      {/* Arena Stepped Grid SVG */}
      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      {/* Floating 3D Sculpture */}
      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      {/* Left Info Block */}
      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      {/* Right Info Block */}
      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      {/* Bottom Center CTA & Carousel Indicators */}
      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``,
    toolPrompts: {
      cursor: `/* .cursorrules - TARS Protocol Clone */
You are an expert Frontend Systems Architect. Implement the production-ready TARS Protocol Hero & Arena component in React (TypeScript) + Tailwind CSS + Lucide Icons using the exact mathematical SVG formulas and source code below:

` + `\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``,
      claude: `[Claude Code Engineer Directive]
Build the TARS Protocol Hero & Arena section autonomously.
Dependencies: lucide-react, tailwindcss.
Live Reference: https://ai.studio/apps/38ae773c-b5c7-4703-965d-39cc37a24b0d

Implementation Code:
` + `\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``,
      antigravity: `[Antigravity Agent Blueprint]
Task: Deploy production TARS Protocol Arena clone.
Tech Stack: React 19, TypeScript, Tailwind CSS, Lucide Icons.
Asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png
Live Reference: https://ai.studio/apps/38ae773c-b5c7-4703-965d-39cc37a24b0d

Production Component:
` + `\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``,
      lovable: `[Lovable Component Generator]
Create a high-fidelity Web3 Hero component for TARS Protocol on Solana with amphitheater SVG grid and floating 3D sculpture.

Code:
` + `\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``,
      advance: `[Advance Architecture Specification & Source Code]
Specification & Full Executable Source for TARS Protocol Hero & Arena Section:

` + `\`\`\`tsx
import React, { useState } from 'react';
import { ArrowRight, Wallet, ArrowUpDown, Grid, Triangle, Maximize2 } from 'lucide-react';

export default function TarsHeroArena() {
  const [activeTab, setActiveTab] = useState(0);

  const numCols = 16;
  const halfCols = 8;
  const rowBaseY = [12, 52, 100, 158, 224, 298, 380, 466, 528, 608, 686, 760];
  const rowSag = [14, 19, 24, 29, 34, 38, 41, 43, 44, 45, 46, 47];

  const getPoint = (c: number, r: number) => {
    const cNorm = (c - halfCols) / halfCols;
    const colWidthFactor = 1 - (r / 11) * 0.16;
    const x = 700 + cNorm * (1400 * 0.49) * colWidthFactor;
    const sag = (1 - cNorm * cNorm) * rowSag[r];
    const y = rowBaseY[r] + sag;
    return { x, y };
  };

  return (
    <div className="w-full h-screen h-[100dvh] bg-white text-[#111111] relative overflow-hidden flex flex-col font-sans select-none">
      <header className="h-[39px] border-b border-[#EAEAEA] px-4 sm:px-6 flex items-center justify-between z-30 shrink-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-0.5 w-3 h-3">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="w-0.5 h-0.5 rounded-full bg-[#111111]" />
            ))}
          </div>
          <span className="text-[13px] font-bold tracking-tight text-[#111111]">TARS</span>
        </div>

        <nav className="hidden md:flex items-center gap-5 text-[11px] font-medium text-[#666666]">
          {['AI', 'Staking', 'Launchpad', 'Space', 'Ecosystem', 'Docs', 'Bridge', 'Governance'].map(item => (
            <a key={item} href={\`#\${item.toLowerCase()}\`} className="hover:text-black transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="h-[27px] px-3 bg-[#111111] hover:bg-[#282828] text-white text-[11px] font-medium rounded-[5px] flex items-center gap-1.5 transition-colors">
          <Wallet size={12} />
          <span>Connect Wallet</span>
        </button>
      </header>

      <div className="absolute top-[52px] sm:top-[60px] left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-3 py-1 bg-white/80 border border-[#EEEEEE] rounded-full shadow-sm">
        <span className="text-[9px] text-[#555555] tracking-wide">Grant recipient from</span>
        <span className="text-[7.5px] font-black tracking-widest uppercase text-[#111111]">SOLANA FOUNDATION</span>
      </div>

      <div className="absolute inset-0 top-[39px] pointer-events-none flex items-center justify-center">
        <svg viewBox="0 0 1400 760" className="w-full h-full object-cover">
          <defs>
            <linearGradient id="purpleGrad7" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#5507D4" />
              <stop offset="100%" stopColor="#4301C2" />
            </linearGradient>
          </defs>

          <polygon
            points={\`
              \${getPoint(0, 0).x},\${getPoint(0, 0).y}
              \${getPoint(16, 0).x},\${getPoint(16, 0).y}
              \${getPoint(13, 7).x},\${getPoint(13, 7).y}
              \${getPoint(8, 8).x},\${getPoint(8, 8).y}
              \${getPoint(3, 7).x},\${getPoint(3, 7).y}
            \`}
            fill="url(#purpleGrad7)"
            opacity="0.9"
          />

          {Array.from({ length: 12 }).map((_, r) => (
            <path
              key={\`row-\${r}\`}
              d={\`M \${getPoint(0, r).x} \${getPoint(0, r).y} Q \${getPoint(8, r).x} \${getPoint(8, r).y + 10} \${getPoint(16, r).x} \${getPoint(16, r).y}\`}
              stroke={r < 8 ? "rgba(255,255,255,0.45)" : "#EEEEEE"}
              strokeWidth="0.8"
              fill="none"
            />
          ))}
        </svg>
      </div>

      <div className="relative flex-1 flex items-center justify-center z-20">
        <div className="relative flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/chhwhdhk/image/upload/v1788396671/3a059f9d-8c46-4728-bf70-841e4e9e51f4_d5prsx.png"
            alt="TARS 3D Sculpture"
            className="w-[240px] sm:w-[320px] md:w-[420px] animate-hero-float select-none drop-shadow-[0_20px_35px_rgba(139,66,255,0.25)]"
            referrerPolicy="no-referrer"
            draggable={false}
          />
          <div className="w-[180px] sm:w-[240px] h-[32px] bg-[#29084D]/25 rounded-full blur-[18px] -mt-6" />
        </div>
      </div>

      <div className="absolute left-6 md:left-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22] tracking-tight">
          The AI Architecture Protocol On Solana
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Symbiotic AI app ecosystem dedicated to 1,000,000+ Solana users.
        </p>
      </div>

      <div className="absolute right-6 md:right-14 top-[58%] -translate-y-1/2 max-w-[260px] z-30 text-right md:text-left">
        <h2 className="text-[17px] md:text-[19px] font-semibold text-[#111111] leading-[1.22]">
          AI Market
        </h2>
        <p className="text-[9.5px] md:text-[10px] text-[#555555] mt-2 leading-[1.4]">
          Access modular AI app and ecosystem products at a glance in one super-app.
        </p>
        <a href="#details" className="inline-flex items-center gap-1 text-[10px] font-medium text-[#222222] hover:text-black mt-2">
          <span>More details</span>
          <ArrowRight size={11} />
        </a>
      </div>

      <div className="absolute bottom-[24px] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
        <button className="h-[30px] px-4 bg-[#171717] hover:bg-[#282828] active:scale-[0.98] text-white text-[11px] font-medium rounded-[6px] flex items-center gap-1.5 shadow-[0_4px_14px_rgba(0,0,0,0.2)] transition-all">
          <span>Start Now</span>
          <ArrowRight size={12} />
        </button>

        <div className="flex items-center gap-3.5 mt-3 text-[#888888]">
          <button onClick={() => setActiveTab(0)} className={\`hover:text-black \${activeTab === 0 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Grid size={14} />
          </button>
          <button onClick={() => setActiveTab(1)} className={\`hover:text-black \${activeTab === 1 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <ArrowUpDown size={14} />
          </button>
          <button onClick={() => setActiveTab(2)} className={\`hover:text-black \${activeTab === 2 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Triangle size={14} />
          </button>
          <button onClick={() => setActiveTab(3)} className={\`hover:text-black \${activeTab === 3 ? 'text-[#111111] opacity-100' : 'opacity-40'}\`}>
            <Maximize2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
\`\`\``
    }
  },
  {
    id: 'split-fuzzy-orb',
    previewImage: '/assets/template-previews/split-fuzzy-orb.png',
    previewVideo: '/assets/template-previews/split-fuzzy-orb.webm',
    title: 'Split-Canvas Creative Agency',
    description: 'Single-screen, dual-panel split canvas landing hero with an interactive 3D fuzzy purple torus orb, parallax physics, and minimalist editorial layout.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'CSS Keyframes + Parallax',
    isPro: false,
    liveDemoUrl: '/demo/split-fuzzy-orb',
    githubUrl: 'https://github.com/ui-hub/split-canvas-agency',
    previewGradient: 'from-purple-300 via-purple-400 to-purple-500',
    accentColor: '#d6c0e3',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.4k',
    },
    features: [
      'Dual-tone split background canvas (#dccae9 / #d4bde2)',
      'Centerpiece fuzzy purple torus with CSS clip-path split',
      'Synchronized continuous circular spin & orbital float animations',
      'Interactive cursor tilt mouse parallax (±14px)',
      'Custom 7x7 diamond dot matrix SVG logo',
      'Interactive micro-button with hover copy transition'
    ],
    promptPreview: `Act as an elite frontend engineer and creative UI designer specializing in React, TypeScript, and Tailwind CSS. 

Generate a single-screen, split-canvas landing hero website inspired by modern minimalist creative agency aesthetics. Follow every specification, visual token, layout constraint, micro-interaction, animation keyframe, and piece of code detailed below with 100% precision.

---

### 1. Color Palette & Canvas Background
- **Root Background**: #d6c0e3 (soft pastel lilac/purple canvas).
- **Dual-Panel Split Tone**:
  - Left half (0% to 50%): #dccae9 (soft warm lilac tint).
  - Right half (50% to 100%): #d4bde2 (slightly deeper lavender tone).
  - Background CSS: linear-gradient(90deg, #dccae9 0%, #dccae9 50%, #d4bde2 50%, #d4bde2 100%).
- **Center Vertical Divider Line**:
  - Position: absolute left-1/2 top-0 bottom-0 w-[1px] (hidden on mobile, visible on md: and up).
  - Styling: bg-white/30 shadow-[0_0_8px_rgba(255,255,255,0.4)] pointer-events-none z-10.
- **Text & Accent Colors**:
  - Primary text: text-white (#ffffff) with subtle drop shadow drop-shadow-[0_2px_10px_rgba(105,33,160,0.12)].
  - Subtitle: text-white/90 with tracking tracking-[0.04em].
  - Hamburger Menu lines: Deep plum #521c6e.

---

### 2. The Centerpiece: Split Fuzzy Purple Torus Object
- **High-Res Asset URL**:
  https://res.cloudinary.com/chhwhdhk/image/upload/v1788397387/163c51fa-49b7-4592-bbf9-1170c2a7a31d_j3aik9.png
- **Center Alignment**:
  - Sits dead-center horizontally and vertically (inset-0 flex items-center justify-center).
  - Rendered in two synchronized, overlapping halves using CSS clip-path.
- **Sizing Constraints**:
  - Height: h-[68vh] sm:h-[72vh] md:h-[78vh] lg:h-[82vh].
  - Min/Max bounds: min-h-[400px] max-h-[860px] w-auto max-w-none select-none pointer-events-none object-contain.
- **Split Mechanics**:
  1. Left Half (Blurry / Defocused):
     - Clip Path: clipPath: 'polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)'
     - Filter: filter: 'blur(22px) saturate(135%) brightness(105%)'
     - Opacity: 0.98
  2. Right Half (Razor-Crisp & Sharp):
     - Clip Path: clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)'
     - Filter: filter: 'contrast(110%) saturate(120%) brightness(102%) drop-shadow(0 20px 60px rgba(90, 20, 150, 0.42))'
- **Circular Motion & Physics**:
  Both halves must be wrapped in matching animation containers so the texture lines stay perfectly aligned:
  - Spin Animation (animate-orb-spin): Continuous 360° rotation (orbCircularMotion 45s linear infinite).
  - Circular Orbit Float (animate-orb-orbit): Gentle orbital floating path (orbCircularFloat 12s ease-in-out infinite).
  - Interactive Mouse Parallax: Smooth cursor tilt of ±14px based on mouse position.

---

### 3. Layout Grid & Micro-Element Placements
- Top-Left: Dotted Diamond Matrix Logo (7x7 matrix, fill="white" opacity-95)
- Left Panel: Typography & CTA Button ("We Build Digital", "We Design | We Develop | We Inspire.", "KNOW MORE" / "EXPLORE MORE")
- Top-Right: Navigation & Animated Hamburger Menu (bars #521c6e)
- Upper-Right Micro Navigation Chevrons (< and >)
- Bottom-Right: Social Media Badges (Instagram, Twitter/X, Facebook)`,
    toolPrompts: {
      cursor: `// .cursorrules - Creative Agency Split Canvas Directive
// Specialized Cursor Rule for Split-Canvas Minimalist Agency Hero

Follow this specification to generate the split-canvas agency hero with blurred/crisp torus and parallax physics:

1. DUAL-TONE CANVAS:
   - Root: #d6c0e3
   - Gradient: linear-gradient(90deg, #dccae9 0%, #dccae9 50%, #d4bde2 50%, #d4bde2 100%)
   - Center Line: absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/30

2. SPLIT FUZZY TORUS:
   - Asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788397387/163c51fa-49b7-4592-bbf9-1170c2a7a31d_j3aik9.png
   - Left half: clip-path polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%) with blur(22px)
   - Right half: clip-path polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%) with contrast(110%) drop-shadow(0 20px 60px rgba(90, 20, 150, 0.42))
   - Physics: animate-orb-spin (45s linear infinite) + animate-orb-orbit (12s ease-in-out infinite) + mouse parallax (±14px)

3. EXACT REACT + TAILWIND CODE:
\`\`\`tsx
import React, { useState, useEffect } from 'react';

const ORB_IMAGE_URL =
  'https://res.cloudinary.com/chhwhdhk/image/upload/v1788397387/163c51fa-49b7-4592-bbf9-1170c2a7a31d_j3aik9.png';

export const SplitFuzzyOrb: React.FC<{ interactiveOffset?: { x: number; y: number } }> = ({
  interactiveOffset = { x: 0, y: 0 },
}) => {
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = ((e.clientX / innerWidth) - 0.5) * 14;
      const y = ((e.clientY / innerHeight) - 0.5) * 14;
      setMouseOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const totalOffsetX = mouseOffset.x + interactiveOffset.x;
  const totalOffsetY = mouseOffset.y + interactiveOffset.y;

  return (
    <div id="split-fuzzy-orb-container" className="absolute inset-0 pointer-events-none z-10 overflow-hidden flex items-center justify-center select-none">
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ clipPath: 'polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%)' }}
      >
        <div
          className="transition-transform duration-300 ease-out will-change-transform animate-orb-orbit flex items-center justify-center"
          style={{ transform: \`translate(\${totalOffsetX}px, \${totalOffsetY}px)\` }}
        >
          <div className="animate-orb-spin flex items-center justify-center">
            <img
              src={ORB_IMAGE_URL}
              alt="Fuzzy Purple Torus - Defocused Left"
              className="h-[68vh] sm:h-[72vh] md:h-[78vh] lg:h-[82vh] max-h-[860px] min-h-[400px] w-auto max-w-none select-none pointer-events-none object-contain"
              style={{ filter: 'blur(22px) saturate(135%) brightness(105%)', opacity: 0.98 }}
            />
          </div>
        </div>
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        style={{ clipPath: 'polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%)' }}
      >
        <div
          className="transition-transform duration-300 ease-out will-change-transform animate-orb-orbit flex items-center justify-center"
          style={{ transform: \`translate(\${totalOffsetX}px, \${totalOffsetY}px)\` }}
        >
          <div className="animate-orb-spin flex items-center justify-center">
            <img
              src={ORB_IMAGE_URL}
              alt="Fuzzy Purple Torus - Crisp Right"
              className="h-[68vh] sm:h-[72vh] md:h-[78vh] lg:h-[82vh] max-h-[860px] min-h-[400px] w-auto max-w-none select-none pointer-events-none object-contain"
              style={{ filter: 'contrast(110%) saturate(120%) brightness(102%) drop-shadow(0 20px 60px rgba(90, 20, 150, 0.42))' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const DotLogo: React.FC = () => {
  const grid = [
    [0, 0, 0, 1, 0, 0, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 1, 0],
    [0, 0, 1, 1, 1, 0, 0],
    [0, 0, 0, 1, 0, 0, 0],
  ];
  const dotRadius = 1.6;
  const spacing = 4.2;
  const size = 7 * spacing;

  return (
    <div className="inline-flex items-center justify-center cursor-pointer transition-transform hover:scale-105">
      <svg width={size} height={size} viewBox={\`0 0 \${size} \${size}\`} fill="none">
        {grid.map((row, r) =>
          row.map((val, c) =>
            val ? (
              <circle
                key={\`\${r}-\${c}\`}
                cx={c * spacing + dotRadius + 1}
                cy={r * spacing + dotRadius + 1}
                r={dotRadius}
                fill="white"
                className="opacity-95 hover:opacity-100 transition-opacity"
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};

export const HeroContent: React.FC<{ onExploreClick?: () => void }> = ({ onExploreClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-start justify-center select-none z-10">
      <h1 className="text-white font-extrabold text-[52px] sm:text-[62px] md:text-[70px] lg:text-[78px] xl:text-[84px] leading-[0.93] tracking-[-0.035em] drop-shadow-[0_2px_10px_rgba(105,33,160,0.12)]">
        <span className="block">We</span>
        <span className="block">Build</span>
        <span className="block">Digital</span>
      </h1>
      <p className="mt-4 sm:mt-5 text-white/90 text-[10.5px] sm:text-[11.5px] md:text-[12px] font-normal tracking-[0.04em] whitespace-nowrap drop-shadow-[0_1px_4px_rgba(105,33,160,0.15)]">
        We Design | We Develop | We Inspire.
      </p>
      <div className="mt-4 sm:mt-5">
        <button
          onClick={onExploreClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="inline-flex items-center justify-center border border-white/95 rounded-[3px] px-3.5 py-[3.5px] sm:px-4 sm:py-[4px] bg-transparent text-white text-[9.5px] sm:text-[10px] font-semibold tracking-[0.14em] uppercase cursor-pointer transition-all duration-200 hover:bg-white/20 active:scale-95 shadow-[0_1px_4px_rgba(105,33,160,0.15)]"
        >
          {isHovered ? 'EXPLORE MORE' : 'KNOW MORE'}
        </button>
      </div>
    </div>
  );
};

export const ArrowControls: React.FC<{ onPrev?: () => void; onNext?: () => void }> = ({ onPrev, onNext }) => (
  <div className="flex items-center space-x-5 sm:space-x-6 z-20">
    <button onClick={onPrev} className="text-white/90 hover:text-white transition-transform duration-200 hover:-translate-x-0.5 active:scale-90 cursor-pointer p-1">
      <svg className="w-5 h-5 sm:w-6 sm:h-6 stroke-current drop-shadow-[0_1px_4px_rgba(105,33,160,0.2)]" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 19l-7-7 7-7" />
      </svg>
    </button>
    <button onClick={onNext} className="text-white/90 hover:text-white transition-transform duration-200 hover:translate-x-0.5 active:scale-90 cursor-pointer p-1">
      <svg className="w-5 h-5 sm:w-6 sm:h-6 stroke-current drop-shadow-[0_1px_4px_rgba(105,33,160,0.2)]" viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>
);

export const SocialIcons: React.FC = () => {
  const iconBox = "w-[20px] h-[20px] sm:w-[22px] sm:h-[22px] rounded-[3px] border border-white/85 flex items-center justify-center text-white/90 hover:text-white hover:bg-white/20 transition-all duration-200 cursor-pointer shadow-[0_1px_3px_rgba(105,33,160,0.12)] active:scale-95";
  return (
    <div className="flex items-center space-x-2.5 sm:space-x-3 z-20">
      <a href="#instagram" className={iconBox}>
        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </a>
      <a href="#twitter" className={iconBox}>
        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
        </svg>
      </a>
      <a href="#facebook" className={iconBox}>
        <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" viewBox="0 0 24 24">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      </a>
    </div>
  );
};

export const NavHeader: React.FC<{ onMenuToggle?: () => void; isMenuOpen?: boolean }> = ({ onMenuToggle, isMenuOpen }) => {
  const [activeNav, setActiveNav] = useState('Home');
  const links = ['Home', 'About us', 'Portfolio'];

  return (
    <nav className="flex items-center space-x-6 sm:space-x-7 z-20">
      <div className="hidden sm:flex items-center space-x-6 sm:space-x-7">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActiveNav(link)}
            className={\`text-[11px] sm:text-[12px] tracking-wider transition-all duration-200 cursor-pointer \${
              activeNav === link ? 'text-white font-medium opacity-100' : 'text-white/85 font-normal hover:text-white hover:opacity-100'
            }\`}
          >
            {link}
          </button>
        ))}
      </div>
      <button onClick={onMenuToggle} className="flex flex-col justify-center items-end w-6 h-6 space-y-[4px] cursor-pointer group p-1 -mr-1">
        <span className={\`h-[2px] rounded-full bg-[#521c6e] transition-all duration-300 \${isMenuOpen ? 'w-5 translate-y-[6px] rotate-45' : 'w-5'}\`} />
        <span className={\`h-[2px] rounded-full bg-[#521c6e] transition-all duration-300 \${isMenuOpen ? 'w-5 opacity-0' : 'w-5'}\`} />
        <span className={\`h-[2px] rounded-full bg-[#521c6e] transition-all duration-300 \${isMenuOpen ? 'w-5 -translate-y-[6px] -rotate-45' : 'w-5'}\`} />
      </button>
    </nav>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [orbOffset, setOrbOffset] = useState({ x: 0, y: 0 });

  const handlePrev = () => {
    setOrbOffset((prev) => ({ x: prev.x - 12, y: prev.y }));
    setTimeout(() => setOrbOffset({ x: 0, y: 0 }), 300);
  };

  const handleNext = () => {
    setOrbOffset((prev) => ({ x: prev.x + 12, y: prev.y }));
    setTimeout(() => setOrbOffset({ x: 0, y: 0 }), 300);
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden select-none bg-[#d6c0e3] flex">
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{ background: 'linear-gradient(90deg, #dccae9 0%, #dccae9 50%, #d4bde2 50%, #d4bde2 100%)' }}
      />
      <SplitFuzzyOrb interactiveOffset={orbOffset} />
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-white/30 z-10 pointer-events-none shadow-[0_0_8px_rgba(255,255,255,0.4)]" />

      <section className="relative z-20 w-full md:w-1/2 h-full flex flex-col justify-between px-8 sm:px-12 md:px-14 lg:px-16 py-7 sm:py-8 pointer-events-none">
        <div className="flex items-center pointer-events-auto">
          <DotLogo />
        </div>
        <div className="my-auto pointer-events-auto">
          <HeroContent onExploreClick={() => setIsMenuOpen(true)} />
        </div>
        <div className="h-6 opacity-0 pointer-events-none" />
      </section>

      <section className="hidden md:flex relative z-20 w-1/2 h-full flex-col justify-between px-8 sm:px-12 md:px-14 lg:px-16 py-7 sm:py-8 pointer-events-none">
        <div className="flex justify-end items-center pointer-events-auto">
          <NavHeader onMenuToggle={() => setIsMenuOpen(!isMenuOpen)} isMenuOpen={isMenuOpen} />
        </div>
        <div className="absolute top-[21%] lg:top-[22%] right-[22%] lg:right-[24%] pointer-events-auto">
          <ArrowControls onPrev={handlePrev} onNext={handleNext} />
        </div>
        <div className="flex justify-end items-center pointer-events-auto">
          <SocialIcons />
        </div>
      </section>
    </main>
  );
}
\`\`\``,
      claude: `You are Claude Code, an expert autonomous engineering agent.
Execute the specification to build the Split-Canvas Creative Agency Hero website with dual-panel split tone, centerpiece fuzzy purple torus (clip-path split with left blur, right sharp contrast), 7x7 diamond dot matrix SVG logo, and mouse parallax physics.`,
      antigravity: `ANTIGRAVITY DESIGN & IMPLEMENTATION BLUEPRINT:
Task: Build Split-Canvas Creative Agency Hero with continuous 3D torus physics, dual-tone split canvas, and SVG dot diamond matrix.

Follow all architectural parameters:
- Root: #d6c0e3
- Left 50%: #dccae9, Right 50%: #d4bde2
- Center vertical 1px divider: bg-white/30
- Asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788397387/163c51fa-49b7-4592-bbf9-1170c2a7a31d_j3aik9.png
- Physics: animate-orb-spin (45s linear infinite) + animate-orb-orbit (12s ease-in-out infinite) + mouse parallax (±14px)`,
      lovable: `Generate a single-screen creative agency split hero in React, TypeScript, and Tailwind CSS.
Include:
- Dual-tone gradient canvas background (#dccae9 to #d4bde2)
- Centered 3D fuzzy purple torus with CSS polygon clip-path split (blurred left, sharp right)
- Dot diamond matrix logo and interactive micro-CTA button`,
      advance: `ENGINEERING SPECIFICATION & ARCHITECTURAL OVERVIEW:
SPLIT-CANVAS CREATIVE AGENCY HERO

1. Split-Canvas Physics & Math:
- Polygon clip-path 50% split with synchronous dual-layer container
- Parallax tilt delta: ±14px via normalized mouse client offset

2. Micro-interactions:
- Interactive button hover text swap ('KNOW MORE' -> 'EXPLORE MORE')
- Micro navigation chevrons (< and >) with nudge animation
- 7x7 SVG diamond dot matrix logo`
    }
  },
  {
    id: 'segmint-2026',
    previewImage: '/assets/template-previews/segmint-2026.png',
    previewVideo: '/assets/template-previews/segmint-2026.webm',
    title: 'Segmint 2026',
    description: 'Brutalist Web3 editorial metadata footer component inspired by Swiss brutalism, technical cryptographic ledger interfaces, and retro voxel typography.',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React + TS + Tailwind',
    styling: 'Tailwind CSS',
    animation: '5x5 SVG Voxel Engine',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/9a80d3c2-8e20-4ee8-b3f5-3369bb135264',
    githubUrl: 'https://github.com/ui-hub/segmint-2026',
    previewGradient: 'from-neutral-200 via-[#0755CE]/10 to-neutral-300',
    accentColor: '#0755CE',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.1k',
    },
    features: [
      'Disintegrating crypto pixel wave transition (#0755CE to #E8E9EE)',
      'Mid-right brutalist marketing statement with 24px dash rule',
      'Giant pixel-art typography for SEGMINT 2026 (5x5 SVG engine)',
      'Full-width 1.5px hairline divider and 3-column brutalist legal footer'
    ],
    promptPreview: `Create a standalone, pixel-perfect brutalist Web3 editorial footer section in React 18+ with TypeScript and Tailwind CSS matching this exact layout:

1. BACKGROUND & PALETTE:
   - Top edge starts with an organic, disintegrating crypto pixel wave transitioning from cobalt blue (#0755CE) to concrete light gray (#E8E9EE).
   - Section background: solid concrete light gray (#E8E9EE).
   - Pixel typography and accent ink: vibrant cobalt blue (#0755CE).
   - Text, divider rules, and dashes: pure black (#000000).

2. MID-RIGHT STATEMENT BLOCK:
   - Positioned in the middle right of the canvas.
   - A bold black horizontal dash (width 24px, height 2px) preceding the text.
   - Text in bold uppercase monospace (font-mono font-bold text-xs sm:text-sm tracking-widest text-black):
     MARKETING
     APPROACH
     WEBSITE
     DEVELOPMENT
     WITH OUTSTANDING
     DESIGN
   - Slightly to the right of this block, the label: "IN"

3. LOWER TYPOGRAPHIC & INQUIRY SECTION:
   - Bottom-Left: Giant pixel-art typography rendered via crisp SVG bitmap matrices:
     Line 1: "SEGMINT" (cobalt blue #0755CE)
     Line 2: "2026" (cobalt blue #0755CE)
     Rendered with shapeRendering="crispEdges" and zero external font dependencies.
   - Bottom-Center / Right:
     A small inquiry prompt in micro uppercase monospace (text-[9px] sm:text-[10px] tracking-wider text-black):
     "INTERESTED TO START A PROJECT WITH US?"
   - Far Bottom-Right:
     Stacked micro copy (text-[8px] sm:text-[9px] font-mono tracking-widest uppercase text-right text-black):
     LETS FIND OUT
     WHAT WE CAN DO
     FOR YOU.

4. FULL-WIDTH HAIRLINE DIVIDER:
   - A crisp 1.5px solid black divider line spanning the full width with horizontal padding.

5. BOTTOM LEGAL FOOTER:
   - Clean 3-column flex layout (text-[9px] sm:text-[10px] font-mono uppercase tracking-wider text-black pt-3 pb-4):
     - Left: "© BY JAINIL PATEL"
     - Center: "[ WEB 3 ] [ NFT ]"
     - Right: "UI HUB 2026"`,
    toolPrompts: {
      cursor: `/* .cursorrules - Segmint 2026 Brutalist Web3 Editorial Footer Directive */
Create a standalone, pixel-perfect brutalist Web3 editorial footer section in React 18+ with TypeScript and Tailwind CSS.
Include:
1. PixelParticleTransition: organic disintegrating crypto pixel wave (cobalt blue #0755CE to concrete #E8E9EE).
2. Mid-right statement block: 24px black dash preceding uppercase marketing statement + 'IN'.
3. Lower section: 5x5 SVG pixel typography for SEGMINT 2026 (#0755CE) + project inquiry callouts.
4. 1.5px solid black divider line.
5. 3-Column legal footer: © BY JAINIL PATEL | [ WEB 3 ] [ NFT ] | UI HUB 2026.`,
      claude: `You are Claude Code, an expert autonomous engineering agent.
Rebuild the Segmint 2026 Brutalist Web3 editorial footer section with:
- Disintegrating pixel wave transition (#0755CE to #E8E9EE)
- Mid-right marketing statement with dash prefix
- Bottom-left giant SVG pixel typography for SEGMINT 2026
- Micro project inquiry callouts and 3-column legal footer`,
      antigravity: `ANTIGRAVITY BLUEPRINT: SEGMINT 2026 FOOTER
Task: Build brutalist Web3 editorial footer with disintegrating crypto pixel wave and retro voxel typography.
Palette:
- Concrete Gray: #E8E9EE
- Cobalt Blue: #0755CE
- Black Ink: #000000 (1.5px divider, 2px dash)
Components:
- PixelParticleTransition (stepped organic columns)
- Mid-right statement block with horizontal rule
- PixelText SVG engine (5x5 glyph matrices with crispEdges)`,
      lovable: `Create the Segmint 2026 brutalist Web3 editorial footer in React, TypeScript, and Tailwind CSS with disintegrating pixel wave transition, mid-right marketing statement, SEGMINT 2026 pixel typography, and legal footer.`,
      advance: `ENGINEERING SPECIFICATION: SEGMINT 2026 EDITORIAL FOOTER
1. Wave Transition: 55-column organic stepped bars with opacity-90 white overlay and #E8E9EE base
2. Mid-right Statement: font-mono text-xs sm:text-sm font-bold uppercase with 24px dash rule
3. SVG Pixel Engine: 5x5 character matrices rendered as SVG rects with crispEdges for SEGMINT 2026
4. Legal Footer: 3-column responsive flex with 1.5px hairline divider`
    }
  },
  {
    id: 'haos-tech-solutions',
    previewImage: '/assets/template-previews/haos-tech-solutions.png',
    previewVideo: '/assets/template-previews/haos-tech-solutions.webm',
    title: 'HAOS Tech Solutions',
    description: 'Pixel-perfect brutalist technical dark-mode showcase with split 3D volumetric glowing neon-green circle, sliced blurred glass louvers, and progress telemetry.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Split 3D Volumetric Canvas Bloom',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/5ffe9758-f2b1-4dcb-82e5-ff6e817a3eb0',
    githubUrl: 'https://github.com/ui-hub/haos-tech-solutions',
    previewGradient: 'from-black via-[#061B0B] to-[#98FF68]/30',
    accentColor: '#98FF68',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.2k',
    },
    features: [
      'Split 3D volumetric glowing neon-green circle on HTML5 Canvas',
      'Left-side sliced slit-scan optical glass strips with harmonic displacement',
      'Right-side 6-pass crystal-clear radiant bloom semicircle',
      'Technical metadata header & High-Quality Development +2K metric bar',
      'Precision custom SVG geometric NAOS vector logo',
      'Glassmorphic action button with radial ambient glow and hover micro-interaction'
    ],
    promptPreview: `Create a pixel-perfect, ultra-clean brutalist/technical dark-mode showcase hero and footer section inspired by high-end design agencies (HAOS Tech Solutions / NAOS). The layout features a deep obsidian canvas (#020202), crisp white typography, an interactive technical progress indicator, a floating glassmorphic action button, and a real-time animated HTML5 Canvas artwork featuring a split 3D volumetric glowing neon-green circle (with sliced, blurred optical glass strips on the left and a pristine, crystal-clear radiant semicircle on the right).

---

### 1. Visual Identity, Spacing & Layout Architecture

- **Canvas Background**: Pure deep black \`#020202\` spanning full viewport height (\`min-h-[100dvh]\`, \`h-[100dvh]\`, \`overflow-hidden\`, \`select-none\`).
- **Layout Structure**: Vertical flex container (\`flex flex-col justify-between\`) split into 3 distinct layers:
  1. **Top Metadata Header**: \`pt-6 sm:pt-[55px] lg:pt-[65px] px-6 sm:px-[60px] lg:px-[95px]\`.
  2. **Middle Content Stage**: Full flex height, containing the main titles on the left and the centered/offset geometric vector logo.
  3. **Bottom Footer Section**: \`pb-6 sm:pt-4 sm:pb-[55px] lg:pb-[65px] px-6 sm:px-[60px] lg:px-[95px] flex items-end justify-between\`.
- **Z-Index Hierarchy**:
  - Background Canvas + Gradient Masks: \`z-0\` & \`z-10\`
  - Interactive & Typographic Layers: \`z-20\`

---

### 2. Typography & Text Placements

- **Font Families**:
  - Primary Display & Headings: \`Inter\`, sans-serif (weights: 300 Light, 700 Bold).
  - Technical Data & Metadata Labels: \`Space Grotesk\`, sans-serif (weights: 500 Medium, 600 SemiBold, 700 Bold).

- **Header Metadata (Top Bar)**:
  - Mobile: 2-column responsive grid (\`grid grid-cols-2 gap-y-3 gap-x-6\`).
  - Desktop: Horizontal aligned flex row (\`sm:flex sm:flex-row sm:items-start sm:gap-0\`).
  - Column 1 (\`w-full sm:w-[29%]\`): Label \`"CATEGORY:"\` (\`text-[9px] sm:text-[10px] font-medium tracking-widest text-white/80\`), Value \`"BRANDING"\` (\`text-[10px] sm:text-[11px] font-bold tracking-widest text-white\`).
  - Column 2 (\`w-full sm:w-[26%]\`): Label \`"YEAR"\` (\`text-[9px] sm:text-[10px] font-medium tracking-widest text-white/80\`), Value \`"2024"\` (\`text-[10px] sm:text-[11px] font-bold tracking-widest text-white\`).
  - Column 3 (\`w-full sm:w-[45%]\`): Label \`"TECH SOLUTIONS"\` (\`text-[9px] sm:text-[10px] font-medium tracking-widest text-white/80\`), Value \`"AUTOMATION & ROBOTICS"\` (\`text-[10px] sm:text-[11px] font-bold tracking-widest text-white\`).

- **Hero Headings (Middle Left Block)**:
  - Container width constrained to \`max-w-[420px]\`.
  - Main Title: \`"HAOS Tech\\nSolutions"\` (\`text-[25px] sm:text-[32px] lg:text-[34px] font-bold text-white tracking-[-0.02em] leading-[1.12]\`).
  - Subtitle: \`"Brand Concept &\\nIdentity"\` (\`mt-5 sm:mt-7 lg:mt-9 text-[17px] sm:text-[22px] lg:text-[23px] font-bold text-white tracking-[-0.015em] leading-[1.2]\`).

- **Geometric NAOS Logo**:
  - Position on desktop: \`lg:absolute lg:left-[48%] lg:top-[38%] transform -translate-y-1/2\`.
  - Precision custom SVG paths for letters \`N\`, \`A\`, \`O\`, \`S\` with rounded corners and consistent stroke width.
  - Sizing: \`w-[102px] sm:w-[115px] lg:w-[128px]\`, \`drop-shadow-[0_0_8px_rgba(255,255,255,0.15)]\`.

- **Lower-Left Technical Metric & Timeline**:
  - Label: \`"HIGH-QUALITY\\nDEVELOPMENT"\` (\`text-[9px] sm:text-[10px] lg:text-[11px] font-semibold tracking-wider text-white/95 uppercase leading-[1.25] font-['Space_Grotesk']\`).
  - Large Metric Counter: \`"+2K"\` (\`text-[32px] sm:text-[40px] lg:text-[46px] font-light text-white tracking-tight leading-none font-['Inter']\`).
  - Timeline Width: \`w-[190px] sm:w-[230px] lg:w-[250px]\`.
  - 4 Vertical Calibration Ticks: Height \`10px\`, width \`1px\`, background \`rgba(255,255,255,0.38)\` placed precisely at \`0%\`, \`33.3%\`, \`66.6%\`, and \`100%\`.
  - Progress Track: Base background \`rgba(255,255,255,0.15)\`, active filled segment \`w-[66.6%]\` colored in radiant neon green \`#98FF68\` with \`box-shadow: 0 0 10px rgba(152,255,104,0.7)\`.

- **Lower-Right Glass Action Button ("+")**:
  - Sizing: \`w-[44px] h-[44px] sm:w-[50px] sm:h-[50px] lg:w-[54px] lg:h-[54px]\`.
  - Styling: Rounded square (\`rounded-2xl\`), frosted glass backdrop blur (\`backdrop-blur-md\`), surface background \`rgba(255,255,255,0.04)\`.
  - Border: Subtle gradient border (\`border border-white/10 hover:border-[#98FF68]/40\`).
  - Subtle green interior ambient glow: \`radial-gradient(circle at center, rgba(152,255,104,0.14) 0%, transparent 70%)\`.
  - Hover state: Spring animation \`scale(1.05)\` with neon green border glow.
  - Center Icon: Minimalist \`+\` cross icon in crisp white.

---

### 3. Canvas Artwork Specification: Split 3D Neon Green Circle

The background runs on an HTML5 \`<canvas>\` animated via \`requestAnimationFrame\`:
1. **Coordinates**:
   - Desktop: Center X \`cx = width * 0.75\`, Center Y \`cy = height * 0.48\`. Base radius \`baseRadius = max(min(width * 0.22, height * 0.36), 230)\`.
   - Mobile: Center X \`cx = width * 0.82\`, Center Y \`cy = height * 0.46\`. Base radius \`baseRadius = max(min(width * 0.36, height * 0.22), 130)\`.
   - Smooth subtle breathing pulse: \`curRadius = baseRadius * (1 + Math.sin(time * 0.6) * 0.016)\`.
2. **Right Side (Perfectly Crisp Semicircle)**:
   - Sliced strictly from \`cx\` to the right viewport edge (\`ctx.rect(cx - 0.5, 0, width - cx + 10, height)\`).
   - Multi-layer volumetric bloom stack with 6 blur/stroke passes:
     - Outer glow: \`blur: 95px, stroke: 230px, color: #103816, alpha: 0.72\`
     - Mid glow: \`blur: 58px, stroke: 165px, color: #267e28, alpha: 0.82\`
     - Lime body: \`blur: 32px, stroke: 112px, color: #5cd342, alpha: 0.90\`
     - Core neon: \`blur: 16px, stroke: 64px, color: #98FF68, alpha: 0.98\`
     - Intense rim: \`blur: 7px, stroke: 26px, color: #C6FF8E, alpha: 1.0\`
     - Pure white focal wire: \`blur: 1.5px, stroke: 8px, color: #FFFFFF, alpha: 0.95\`
   - Orbiting photon waves revolving continuously along the perimeter.
   - Dark hollow center void: \`ctx.filter = 'blur(34px)'; ctx.fillStyle = '#020202'; ctx.arc(cx, cy, curRadius * 0.54, 0, Math.PI * 2)\`.
3. **Left Side (Blurred Slit-Scan Glass Strips)**:
   - 8 distinct vertical louvers on desktop (6 on mobile) occupying the left semicircle width (\`totalWidth = curRadius * 1.35\`).
   - Vertical harmonic displacement: \`stepY = Math.sin(slicePhase) * 6 + ((i % 2 === 0) ? -3.5 : 3.5)\`.
   - Frosted optical strip gradients, interior glow lines, and fine vertical glass divider lines.
   - Atmospheric edge bleed and linear feathering so the leftmost edge fades smoothly into \`#020202\` without any hard boundary cuts.
4. **Dividing Meridian**:
   - Soft glow line (\`blur: 4px, stroke: 3px, color: rgba(152,255,104,0.35)\`) and hairline center tick (\`lineWidth: 1px, color: rgba(255,255,255,0.12)\`) at X = \`cx\`.
5. **Film Grain & Legibility Overlay**:
   - SVG noise overlay with \`opacity-[0.06] mix-blend-overlay\`.
   - Dark horizontal gradient mask keeping all typography on the left 100% readable and pitch-black.`,
    toolPrompts: {
      cursor: `/* .cursorrules - HAOS Tech Solutions Dark Brutalist Showcase Directive */
Create a pixel-perfect, ultra-clean brutalist technical dark-mode showcase hero and footer in React 18+ with TypeScript and Tailwind CSS.
Include:
1. BackgroundArtwork: Animated split 3D volumetric glowing neon-green circle on HTML5 Canvas (#020202 base, #98FF68 core neon, 8 blurred glass louvers on left, pristine 6-pass bloom semicircle on right).
2. TopMetadata: Responsive grid header (CATEGORY: BRANDING, YEAR: 2024, TECH SOLUTIONS: AUTOMATION & ROBOTICS).
3. Hero title: 'HAOS Tech Solutions' + 'Brand Concept & Identity'.
4. HaosLogo: Precision geometric vector NAOS logo with custom SVG paths.
5. MetricProgress: 'HIGH-QUALITY DEVELOPMENT' + '+2K' with 4-tick calibration bar and neon-green progress track.
6. TechIcon: Frosted glassmorphic action button with radial ambient glow and hover rotate-90.`,
      claude: `You are Claude Code, an expert autonomous frontend engineer.
Build the HAOS Tech Solutions dark-mode brutalist technical showcase hero:
- Deep obsidian canvas (#020202) with noise overlay and dark gradient mask
- Real-time animated HTML5 Canvas split 3D volumetric neon-green sphere (#98FF68)
- Left side with 8 sliced optical blurred glass strips and harmonic displacement
- Right side with 6-pass crystal-clear radiant bloom and revolving photon arcs
- Top metadata bar, middle titles, geometric NAOS logo, and lower-left calibration timeline (+2K)`,
      antigravity: `ANTIGRAVITY DIRECTIVE: HAOS TECH SOLUTIONS SHOWCASE
Objective: Construct an ultra-clean brutalist technical dark-mode showcase inspired by high-end design agencies (HAOS Tech Solutions / NAOS).
Visual Tokens:
- Canvas: #020202 (pure deep obsidian)
- Accent: #98FF68 (radiant neon green with 0 0 10px glow)
- Secondary Accent: #C6FF8E & #5cd342
Canvas Mechanics:
- Split circle at X = 0.75 * width, Y = 0.48 * height
- Sliced left half (8 optical frosted strips with vertical sine displacement)
- 6-pass volumetric bloom right half with hollow center void
- Geometric NAOS SVG logo and lower-left +2K timeline with 4 calibration ticks`,
      lovable: `Create the HAOS Tech Solutions dark brutalist showcase in React, TypeScript, and Tailwind CSS with real-time animated split 3D volumetric neon-green circle canvas, top technical metadata header, geometric NAOS logo, and lower-left progress timeline.`,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: HAOS TECH SOLUTIONS
1. Split Semicircle Bloom: Multi-pass canvas rendering with filters ranging from 95px down to 1.5px using colors #103816, #267e28, #5cd342, #98FF68, #C6FF8E, #FFFFFF.
2. Slit-Scan Harmonic Louvers: 8 vertical slices with phase shift stepY = Math.sin(slicePhase) * 6 + ((i % 2 === 0) ? -3.5 : 3.5).
3. Geometric Vector Logo: Exact stroke geometry for N, A, O, S letters with rounded corners.
4. Telemetry Bar: 4 ticks at 0%, 33.3%, 66.6%, 100% with neon green #98FF68 active track.`
    }
  },
  {
    id: 'mentality',
    previewImage: '/assets/template-previews/mentality.png',
    previewVideo: '/assets/template-previews/mentality.webm',
    title: 'mēntality',
    description: 'Bauhaus-inspired minimalist healthcare & mental wellbeing landing page with technical blueprint geometry, inline SVG glyphs, and interactive AI search.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Interactive Blueprint SVG Canvas',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/fa09595b-d070-4251-b542-2969c7d52531',
    githubUrl: 'https://github.com/ui-hub/mentality',
    previewGradient: 'from-[#F0F0F0] via-[#E2E2E2] to-[#B7B7B7]/30',
    accentColor: '#111111',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.9k',
    },
    features: [
      'Minimalist Bauhaus aesthetic on light warm-neutral gray (#F0F0F0)',
      'Technical blueprint guidelines with concentric sweeping arcs and diamond markers',
      '3-line typographic headline with inline geometric eye SVG glyph',
      'Interactive AI prompt search input with instant query feedback',
      'Clean vector character artwork with preserved aspect ratio',
      'Lower-right interactive language toggle badge (pl - en / en - pl)'
    ],
    promptPreview: `Build a pixel-perfect, minimalist Bauhaus-inspired landing hero and interactive artwork section for "mēntality" in React, TypeScript, and Tailwind CSS. Ensure all font sizes, spacings, colors, mathematical layout dimensions, SVG vectors, animations, and image placements match the exact specification provided below.

---

### 1. DESIGN SPECIFICATIONS & TOKENS

- **Canvas & Background Color**: \`#F0F0F0\` (light warm-neutral gray)
- **Container**: Max width \`1100px\`, centered (\`mx-auto\`), full viewport height min (\`min-h-screen\`), flex column layout.
- **Typography Font Family**: \`'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif\`
- **Primary Text Colors**:
  - Headings / Strong: \`#111111\`
  - Subheadings / Faded lines: \`#666666\`
  - Secondary / Links: \`#222222\` and \`#444444\`
- **Technical Drawing Grid Lines**:
  - Horizontal guideline: \`#B7B7B7\` (stroke-width: 0.8, dasharray: "2 3")
  - Diagonal guidelines: \`#BFBFBF\` (stroke-width: 0.8) and \`#CECECE\` (dasharray: "3 3")
  - Concentric curves: \`#C5C5C5\` and \`#B5B5B5\` (stroke-width: 0.8–0.9)
- **Button Colors**:
  - Black action button: Background \`#050505\`, hover \`#222222\`, text \`#FFFFFF\`
- **Central Character Asset**:
  - URL: \`https://res.cloudinary.com/chhwhdhk/image/upload/v1788400409/8edc532e-6a4a-463d-a224-b4da52b15c8e_rwv0s3.png\`
  - No glow effect, rendered clean with SVG \`<image>\` preserveAspectRatio="xMidYMid meet"`,
    toolPrompts: {
      cursor: `/* .cursorrules - mēntality Bauhaus Healthcare Landing Page Directive */
Create a pixel-perfect, minimalist Bauhaus-inspired landing hero for mēntality in React, TypeScript, and Tailwind CSS.
Include:
1. Palette: #F0F0F0 background, #111111 text, #666666 subheadings, #050505 buttons.
2. Header: Geometric cross logo + 'mēntality', navigation links (service/patient resources stacked, about us, education center), 'get started →' button.
3. Hero: 4-line typography headline with inline geometric eye SVG glyph.
4. AI Prompt Input: pill input + curved diagonal launch arrow button with simulated search state.
5. Central Blueprint SVG: Technical dashed lines, anchor circles with diamond centers, concentric arcs, clean character image asset, and interactive language badge.`,
      claude: `You are Claude Code, an expert frontend engineer.
Build the mēntality Bauhaus-inspired mental wellbeing landing hero:
- Warm-neutral gray (#F0F0F0) canvas
- Geometric cross logo and stacked navigation links
- 4-line headline with inline eye SVG icon
- AI search prompt input with action button
- Technical drawing blueprint SVG canvas with anchor circles, concentric arcs, and character artwork`,
      antigravity: `ANTIGRAVITY BLUEPRINT: MĒNTALITY HERO
Design System:
- Canvas: #F0F0F0 (warm-neutral gray)
- Inks: #111111, #666666, #222222
- Geometry: Mathematical grid lines, anchor circles (cx=50, cy=340 & cx=910, cy=340), concentric arcs at y=490
- Typographic hierarchy: 4-line stacked text with inline eye icon (28x16)
- Interactive prompt bar with live response indicator and pl/en toggle badge`,
      lovable: `Create the mēntality Bauhaus mental wellbeing landing hero in React, TypeScript, and Tailwind CSS with warm gray #F0F0F0 background, 4-line headline with eye icon, AI prompt input, and technical blueprint artwork SVG with character illustration.`,
      advance: `TECHNICAL SPECIFICATION: MĒNTALITY BAUHAUS HERO
1. Blueprint Geometry: SVG viewBox 0 0 960 490 with horizontal guide at y=290, diagonal rays, dual r=92 anchor circles with diamond centroids, and 3 concentric sweeping arcs (r=420, 360, 300).
2. Typographic Glyph: Eye icon vector inline in heading line 4 with pupil circle r=2.8.
3. Character Layer: Crisp SVG image embed without drop-shadow or blur.`
    }
  },
  {
    id: 'interior-design',
    previewImage: '/assets/template-previews/interior-design.png',
    previewVideo: '/assets/template-previews/interior-design.webm',
    title: 'Interior Design Showcase',
    description: 'Luxury editorial furniture hero showcase with an olive accent panel, overlapping modular armchair artwork, pill purchase control, and bottom feature cards.',
    category: 'E-Commerce',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Micro-Interactions & Hover Glow',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/ead4995c-e596-4470-819c-648e76474423',
    githubUrl: 'https://github.com/ui-hub/interior-design',
    previewGradient: 'from-white via-[#B2C951]/20 to-[#EEEEEE]',
    accentColor: '#B2C951',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.9k',
    },
    features: [
      'Luxury editorial typography pairing Cormorant Garamond serif with Plus Jakarta Sans',
      'Dynamic 3-line headline with custom italicized serif "Lives" glyph',
      'Contrasting olive showcase panel (#B2C951) with overlapping armchair product cutout',
      'Interactive pill purchase control with black "Shop now" button and $599 price tag',
      'Four bottom feature cards (Handcrafted Quality, Timeless Design, Built to Last, Seamless Delivery)',
      'Ultra-clean viewport-locking desktop layout with responsive mobile adaptability'
    ],
    promptPreview: `Build a luxury, editorial furniture hero showcase and bottom feature footer card section using React (TypeScript), Tailwind CSS, and Lucide React icons. Replicate all design specifications, exact dimensions, typography pairings, micro-interactions, responsive offsets, and the complete source code below.

---

### 1. Global Dimensions, Canvas & Color Palette
- **Canvas Background:** Pure white (\`#FFFFFF\`) with dark neutral body text (\`#252525\`).
- **Selection Color:** Olive tint \`selection:bg-[#B2C951]/30\`.
- **Viewport Structure:** Fits cleanly in desktop viewports without vertical scrolling (\`min-h-screen lg:h-screen lg:max-h-screen w-full flex flex-col justify-between overflow-x-hidden\`).
- **Main Container:** Centered flex container \`max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-20 py-5 sm:py-6 lg:py-6 xl:py-8 flex-1 flex flex-col justify-between\`.
- **Color Codes:**
  - Olive Showcase Background: \`#B2C951\`
  - Card & Pill Background: \`#EEEEEE\`
  - Dark Action Button: \`#050505\` (Hover: \`#1a1a1a\`)
  - Primary Dark Text: \`#222222\`
  - Secondary Gray Text: \`#555555\`

### 2. Typography Pairing
- Top Label: "Elevate Your Home, Effortlessly" (Cormorant Garamond serif)
- Hero Heading: "Design That" / "Lives With" (with "Lives" in Cormorant Garamond italic) / "You"
- Hero Description: "Timeless pieces, crafted with care and built to elevate your everyday spaces..."

### 3. CTA Pill Button & Pricing Badge
- Pill Container: Height \`43px\`, \`rounded-full\`, background \`#EEEEEE\`
- "Shop now" Button: Black pill with white arrow circle
- Price Label: "$599"

### 4. Right Product Showcase
- Olive card container: \`#B2C951\` (\`w-[285px]\` to \`w-[355px]\`, \`h-[395px]\` to \`h-[475px]\`)
- Overlapping modular chair asset: \`https://res.cloudinary.com/chhwhdhk/image/upload/v1788399032/013ede30-542d-4a45-a9f1-5a48fad37592_wvscrb.png\`

### 5. Bottom Feature Footer Cards
- 4 cards: Handcrafted Quality, Timeless Design, Built to Last, Seamless Delivery.`,
    toolPrompts: {
      cursor: `/* .cursorrules - Interior Design Luxury Furniture Hero Directive */
Create an exact luxury, editorial furniture hero showcase and bottom feature footer card section in React, TypeScript, and Tailwind CSS.
Include:
1. Palette: Pure white (#FFFFFF), Olive showcase (#B2C951), Card gray (#EEEEEE), Dark text (#222222), Accent button (#050505).
2. Typography: Cormorant Garamond serif for label & italic 'Lives'; Plus Jakarta Sans for bold headline.
3. Headline: 3 lines: 'Design That' / 'Lives With' ('Lives' in italic serif) / 'You'.
4. CTA: Pill container (#EEEEEE) with 'Shop now' black button, white arrow icon, and '$599' price.
5. Product Panel: Olive vertical panel (#B2C951) with overlapping modular armchair cutout.
6. Footer Cards: 4 light gray cards (Handcrafted Quality, Timeless Design, Built to Last, Seamless Delivery).`,
      claude: `You are Claude Code, an expert frontend designer.
Build the Interior Design luxury furniture hero:
- Editorial serif + bold sans headline pairing
- 3-line headline with italic serif 'Lives'
- Olive showcase container (#B2C951) with overlapping armchair image
- Pill purchase button with '$599' price tag
- 4 bottom feature cards in responsive grid`,
      antigravity: `ANTIGRAVITY BLUEPRINT: INTERIOR DESIGN SHOWCASE
Aesthetic: Luxury Editorial E-Commerce
- Canvas: #FFFFFF
- Olive Tone: #B2C951
- Typography: Cormorant Garamond serif + Plus Jakarta Sans 800
- Overlapping asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788399032/013ede30-542d-4a45-a9f1-5a48fad37592_wvscrb.png
- Feature footer: 4 mini cards with subtle hover shift`,
      lovable: `Create the Interior Design luxury furniture showcase in React, TypeScript, and Tailwind CSS with olive showcase card, overlapping modular armchair image, 3-line mixed serif headline, '$599' pill purchase button, and 4 feature cards.`,
      advance: `TECHNICAL SPECIFICATION: INTERIOR DESIGN HERO
1. Headline Math: Leading 0.95, tracking -0.035em, font-extrabold with inline Cormorant Garamond italic 'Lives' glyph.
2. Product Panel Math: w-[285px] to w-[355px], h-[395px] to h-[475px] in #B2C951; armchair image w-[400px] to w-[530px] with negative left offset.
3. Grid: 4-column footer cards in #EEEEEE with hover:bg-[#EAEAEA].`
    }
  },
  {
    id: 'lumos',
    previewImage: '/assets/template-previews/lumos.png',
    previewVideo: '/assets/template-previews/lumos.webm',
    title: 'LUMOS Futuristic Editorial Hero',
    description: 'Futuristic editorial landing hero with 3D surreal eye artwork, interactive mouse parallax tilt, oversized background typography, and technical barcode footer.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: '3D Parallax & Micro-interactions',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/38c82aca-9711-49c6-a9f2-5177adb44886',
    githubUrl: 'https://github.com/ui-hub/lumos-hero',
    previewGradient: 'from-neutral-300 via-neutral-100 to-white',
    accentColor: '#F54D92',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.6k',
    },
    features: [
      'Interactive 3D surreal eye artwork with mouse parallax tilt',
      'Oversized ghost background typography (LUMOS)',
      'Technical 33-stripe barcode footer with brutalist labels',
      'Micro-interaction navigation with expand rules and animated CTA',
      'Paper grain dot matrix overlay (#F1F1F0 palette)'
    ],
    promptPreview: `Create an EXACT pixel-accurate, full-screen futuristic editorial landing and hero section with bottom footer strip in React, TypeScript, and Tailwind CSS based on the following specifications and provided production code.

================================================================================
1. COLOR PALETTE & ATMOSPHERE
================================================================================
- Canvas Background: #F1F1F0 (warm off-white / light concrete gray)
- Primary Text / Inks: #111111 (deep typographic black)
- Secondary Micro-text: #444444 and #555555
- Accent / CTA Vivid Pink: #F54D92 (active hover: #ff3d8a)
- Background Display Typo: #E5E5E3 (ghost low-contrast neutral)
- Texture: 3px x 3px radial dot matrix paper grain overlay at 0.035 opacity with multiply blend mode.

================================================================================
2. COMPOSITION & SPATIAL LAYOUT
================================================================================
- Viewport: Full screen (w-screen h-screen min-h-[640px] overflow-hidden flex flex-col justify-between).
- Main Canvas Padding: Horizontal px-4 sm:px-6 md:px-10 lg:px-14.
- Z-Index Hierarchy:
  - z-0: Paper grain texture overlay & oversized "LUMOS" background lettering
  - z-10: Left typography block, central 3D artwork, right technical metadata
  - z-20: Bottom editorial footer strip
  - z-30: Top navigation bar
  - z-50: Ephemeral toast feedback status

================================================================================
3. TOP NAVIGATION HEADER
================================================================================
- Top-Left: Text "LUMOS", font-weight 900 (black), tracking-widest, uppercase, font-size 10px–11px, color #111111.
- Top-Center/Left: Technical micro-menu with 4 links:
  - ["ABOUT", "OUR SERVICES", "CASES", "CONTACT US"]
  - Typography: 8px, tracking-[0.14em], font-semibold, color #111111 with #F54D92 hover color.
  - Preceded by a thin horizontal rule (h-[1px] bg-[#111111]) that expands from 10px to 16px on hover.
- Top-Right Controls:
  - Dark square button: 32px x 32px (w-8 h-8), background #111111, text white, label "01 +", font-mono, 9px bold, hover:bg-[#282828].
  - CTA Button: Height 32px (h-8), px-4, background #F54D92, text white, uppercase, font-black, text 10px, tracking-wider, label "GET STARTED" followed by a 10px Plus icon (stroke-[3]) that rotates 90deg on hover.

================================================================================
4. CENTRAL ARTWORK OBJECT & 3D PARALLAX
================================================================================
- Asset URL: "https://res.cloudinary.com/chhwhdhk/image/upload/v1788461532/964ef29e-b274-436f-8f56-dbff69f2a55d_rbp0io.png"
- Dimensions: Height responsive: h-[400px] sm:h-[480px] md:h-[540px] lg:h-[620px], max-h-[86vh], object-contain.
- Placement: Perfectly centered in the viewport. The top stem reaches toward the top header; the long pink hanging drip extends down toward the bottom footer.
- Shadows: Multi-layer drop-shadow (drop-shadow-[0_20px_35px_rgba(0,0,0,0.12)] with ambient ground shadow blur).
- Interactions:
  - Subtle mouse parallax tilt (perspective: 1000px, translate3d +/- 10px, rotateX +/- 5deg, rotateY +/- 6deg).
  - Micro-scale click reaction (scale-95 on click).
  - Respects prefers-reduced-motion media query.

================================================================================
5. LEFT HERO EDITORIAL TYPOGRAPHY & EMBLEM
================================================================================
- Left Headline Block:
  - Max width: 360px.
  - Font size: 24px sm:28px md:31px lg:33px.
  - Line height: 1.08 (ultra-tight leading).
  - Letter spacing: -0.03em.
  - Exact 4-line text break:
      "We believe"
      "there's no bad"
      "business, there's ba"
      "marketing"
  - The final word "marketing" has extra font-weight 900 (black).
- Lower-Left Emblem:
  - 18px x 18px circular minimal smiley wireframe emblem with 1.2px border in #111111, two tiny dot eyes, and a curved bottom smile line. Positioned at bottom-left above footer.

================================================================================
6. RIGHT HERO TYPOGRAPHY & TECHNICAL METADATA
================================================================================
- Top Tag: "[ LUMOS ]", font-mono, 8.5px, font-semibold, color #555555, tracking-widest.
- Right Headline:
  - 3-line text break:
      "For"
      "every"
      "business"
  - Font size: 24px sm:27px md:30px lg:32px, tracking-[-0.03em], line height 1.08, "business" rendered in font-black.
- Lower Technical Metadata Block:
  - Multi-line uppercase monospace text block:
      "A QUICK AND"
      "EFFECTIVE SOLUTION"
      "CAN BE FOUND."
      "CONTACT US & WE"
      "WILL FIND THAT"
      "SOLUTION FOR YOU"
  - Font size: 8.5px, line-height 1.35, letter spacing 0.06em, color #444444.
  - Underlined by a crisp horizontal rule: width 180px, height 1.2px, color #111111.

================================================================================
7. OVERSIZED BACKGROUND TYPOGRAPHY
================================================================================
- Text: "LUMOS"
- Position: Absolute, pinned to the lower portion of the screen (bottom-7 sm:bottom-9 md:bottom-11), behind all content (z-0).
- Typography: Font-black, 21.5vw, tracking-tight, leading-none, uppercase, color #E5E5E3, opacity 0.95, pointer-events none. Letters span edge-to-edge with the outer letters slightly translated beyond bounds.

================================================================================
8. BOTTOM EDITORIAL FOOTER STRIP
================================================================================
- Height/Placement: Absolute bottom-0 inset-x-0, px-3 md:px-5 py-2.5 md:py-3.5, z-20.
- Left Label: "ILLUMINATE BUSINESS POTENTIAL", font-sans font-black uppercase text-[10.5px] md:text-[11px] tracking-wider text-[#111111].
- Center Barcode Graphic: Realistic technical barcode constructed from 33 vertical stripes of variable widths (1px to 3px) in #111111, height 18px, opacity 0.9.
  Pattern: [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 2, 1, 3]
- Right Label: "ENHANCE COMMERCIAL POWER", font-sans font-black uppercase text-[10.5px] md:text-[11px] tracking-wider text-[#111111], text-right.`,
    toolPrompts: {
      cursor: `/* .cursorrules - LUMOS Editorial Futuristic Hero Directive */
Create the exact LUMOS full-screen editorial landing page in React, TypeScript, and Tailwind CSS.
Include:
1. Palette: Concrete warm off-white (#F1F1F0), deep black (#111111), accent pink (#F54D92), ghost lettering (#E5E5E3).
2. Central 3D artwork: Surreal eye object (https://res.cloudinary.com/chhwhdhk/image/upload/v1788461532/964ef29e-b274-436f-8f56-dbff69f2a55d_rbp0io.png) with mouse parallax tilt.
3. Left typography: 'We believe there's no bad business, there's ba marketing' with wireframe smiley icon.
4. Right typography: '[ LUMOS ]', 'For every business', technical monospace metadata, horizontal rule.
5. Bottom strip: 'ILLUMINATE BUSINESS POTENTIAL', 33-stripe barcode, 'ENHANCE COMMERCIAL POWER'.
6. Background: Oversized 'LUMOS' (21.5vw) and 3x3px dot matrix paper grain.`,
      claude: `You are Claude Code, an expert design technologist.
Build the LUMOS futuristic editorial showcase in React, TypeScript, and Tailwind CSS:
- Canvas: #F1F1F0 with radial dot paper grain overlay
- Giant ghost 'LUMOS' background typography (21.5vw)
- Centered 3D surreal eye artwork with subtle mouse parallax
- Editorial typography on left and right columns
- Technical micro-menu with expanding hover indicators
- Full-width bottom barcode footer strip with brutalist captions`,
      antigravity: `ANTIGRAVITY BLUEPRINT: LUMOS EDITORIAL HERO
Aesthetic: Futuristic Editorial Minimal
- Canvas: #F1F1F0
- Accent: #F54D92 (vivid pink)
- Artwork: https://res.cloudinary.com/chhwhdhk/image/upload/v1788461532/964ef29e-b274-436f-8f56-dbff69f2a55d_rbp0io.png
- Parallax: perspective 1000px, pointermove tilt +/-10px
- Barcode: 33 vertical stripes pattern [2, 1, 3, 1, 1, 2, ...]
- Top navigation: Micro-menu with 4 links & '#F54D92' button with rotating plus`,
      lovable: `Build the LUMOS full-screen editorial landing page with warm off-white concrete background #F1F1F0, central 3D surreal eye artwork with interactive mouse parallax tilt, oversized ghost LUMOS background typography, editorial headlines, and technical barcode footer strip in React and Tailwind CSS.`,
      advance: `TECHNICAL SPECIFICATION: LUMOS EDITORIAL HERO
1. Parallax Matrix: translate3d(normX * 10px, normY * 8px, 0) rotateX(-normY * 5deg) rotateY(normX * 6deg).
2. Background Typography: text-[21.5vw] font-black uppercase text-[#E5E5E3] leading-none absolute bottom-7 md:bottom-11.
3. Barcode Array: [2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 2, 1, 3] stripes at width * 0.9px in #111111.`
    }
  },
  {
    id: 'loveapp-hero',
    previewImage: '/assets/template-previews/loveapp-hero.png',
    previewVideo: '/assets/template-previews/loveapp-hero.webm',
    title: 'LoveApp Hero',
    description: 'Pastel lavender romance and social hero featuring central 3D glossy glass heart with smooth lerp parallax, iridescent flowing ribbons, giant LOVEAPP background typography, and feature pills.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: '3D Parallax & Micro-interactions',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/78fd1136-02e8-4ad7-b3ba-9544224b2675',
    githubUrl: 'https://github.com/ui-hub/loveapp-hero',
    previewGradient: 'from-purple-300 via-pink-100 to-indigo-200',
    accentColor: '#F34B83',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.2k',
    },
    features: [
      'Central 3D glossy glass heart with smooth lerp cursor parallax',
      'Flowing iridescent SVG ribbons with dual-sided gradient glow',
      'Giant condensed background display typography ("LOVEAPP")',
      'Feature pill navigation bar with active toggle state',
      'Pastel lavender canvas with SVG noise overlay and interactive CTA'
    ],
    promptPreview: `Recreate this exact pixel-accurate, premium interactive landing page hero section in React, TypeScript, HTML, and CSS (Tailwind CSS).

================================================================================
1. CORE ARCHITECTURE & VIEWPORT CONTAINER (PAGE FRAME)
================================================================================
- Viewport Wrapper:
  * Width: 100vw, Height: 100vh (min-height: 600px), overflow: hidden.
  * Outer background padding color: #D8D2F8 (deep muted lilac).
  * Padding around inner card: 8px to 10px (\`p-1 sm:p-2 md:p-2.5\`).
- Main App Frame Card:
  * Width: 100%, Height: 100%.
  * Border radius: 8px to 10px (\`rounded-[8px] sm:rounded-[10px]\`).
  * Border: 1px solid #CBC4EC.
  * Box shadow: 0 4px 30px rgba(140, 130, 190, 0.15).
  * Background: #E6E2FF (pure pastel lavender canvas).
  * Position: relative, overflow: hidden, user-select: none.
  * Layout: Flex column (\`flex flex-col justify-between items-center\`).
- Subtle Grain / Noise Overlay:
  * SVG fractalNoise overlay (\`feTurbulence baseFrequency="0.8" numOctaves="3"\`).
  * Mix-blend-mode: overlay, opacity: 0.04, pointer-events: none, z-index: 40.

================================================================================
2. TYPOGRAPHY & EXTERNAL FONTS
================================================================================
Load Google Fonts:
- Display Condensed Font: 'Bebas Neue' or 'Oswald' (weights: 700).
- Primary Body Font: 'Plus Jakarta Sans' (weights: 400, 500, 600).
Color Constants:
- Canvas Lavender: #E6E2FF
- Dark Primary Text / Button: #050407 or #060608
- Subtitle Text: #1A1820
- Border Lines & Pills: #7A748E / #CBC4EC
- Heart Glows: #F34B83, #B81954, #8D5AC5, #FFFFFF

================================================================================
3. TOP NAVIGATION (HEADER)
================================================================================
- Position: Relative, z-index: 30, width: 100%, flex justify-between items-center.
- Padding: \`px-6 sm:px-8 pt-4 sm:pt-5 pb-2\`.
- Top Left Brand Logo:
  * Container position: left ~30px, top ~18px.
  * Icon: 16px × 16px faceted geometric isometric cube/hexagon in solid black (#000000).
  * Wordmark: "FUTURE™" in text-[10px], tracking-[0.24em], uppercase, font-medium, color: #9E9AA7 (subtle light gray). Trademark \`™\` rendered as 7px superscript.
- Top Right Links:
  * Gap: 24px to 28px (\`gap-6 sm:gap-7\`).
  * Link 1: "Download App" (text-[10px] sm:text-[10.5px], font-medium, color: #111, tracking-tight).
  * Link 2: "Log in →" with inline arrow (text-[10px] sm:text-[10.5px], font-medium, color: #111).
  * Hover: smooth opacity transition to 0.75.

================================================================================
4. FEATURE PILLS NAVIGATION (SUB-HEADER)
================================================================================
- Position: Centered horizontally beneath top nav, z-index: 30.
- Container: Flex wrap, justify-center, gap: 7px to 9px (\`gap-2 sm:gap-[9px]\`).
- Pills (5 items):
  1. "Large user base"
  2. "Smart AI"
  3. "Quality"
  4. "Data reliability"
  5. "Support"
- Pill Styling:
  * Height: 22px to 24px (\`py-[3px] sm:py-[4px] px-3 sm:px-3.5\`).
  * Border radius: 9999px (full rounded pill).
  * Border: 1px solid rgba(122, 116, 142, 0.4).
  * Typography: text-[9px] sm:text-[10px], font-normal, text-neutral-800.
  * Background: transparent (subtle white/20 on hover, active state: dark fill with white text).

================================================================================
5. GIANT BACKGROUND TYPOGRAPHY ("LOVEAPP")
================================================================================
- Layer Order: Behind heart, behind ribbons, above lavender background (z-index: 10).
- Position: Absolute inset-0, flex items-center justify-center, pointer-events-none, overflow: hidden.
- Word: "LOVEAPP"
- Typography Specifications:
  * Font family: 'Bebas Neue', 'Oswald', sans-serif.
  * Font weight: 700 (ultra-bold / condensed poster display).
  * Font size: \`clamp(170px, 26.5vw, 370px)\`.
  * Vertical scaling: \`transform: scaleY(1.36)\` with \`transform-origin: center center\`.
  * Letter spacing: \`clamp(0.02em, 0.6vw, 0.05em)\`.
  * Text color: #050407.
  * White-space: nowrap.
  * Text shadow: 0 0 1px rgba(0, 0, 0, 0.5).

================================================================================
6. FROSTED GLASS REFRACTION HALO (BEHIND HEART)
================================================================================
- Layer Order: z-index: 15 (between giant text and ribbons/heart).
- Dimensions: 320px to 420px oval halo.
- Effects:
  * Backdrop-filter: blur(10px) saturate(1.2) brightness(1.03).
  * Mask: radial-gradient(ellipse 60% 55% at 50% 48%, black 40%, rgba(0,0,0,0.7) 65%, transparent 95%).
  * Outer edge shadow: radial-gradient with subtle dark violet border (rgba(20, 10, 30, 0.28)) and blur(8px).
  * Internal glow: radial-gradient with rgba(243, 75, 131, 0.18) blending into purple rgba(141, 90, 197, 0.12).

================================================================================
7. FLOWING IRIDESCENT RIBBONS & PARTICLES
================================================================================
- Layer Order: z-index: 18.
- Left Flowing Ribbon:
  * Curves from left viewport edge toward the center, curls in a pearlescent loop around the left lobe of the heart.
  * SVG paths with layered multi-stop gradient stroke (White #FFF -> Pale Blue #DDF1FF -> Soft Lilac #E6DEFF -> Pink #FFCCE0).
  * Core stroke-width: 32px with feGaussianBlur (stdDeviation=6), inner stroke: 16px, crisp white specular rim highlight: 4.5px.
- Right Flowing Ribbon:
  * Enters from right viewport edge, loops inward toward the right lobe of the heart.
  * Reverse multi-stop gradient with highlight rim stroke.
- Ribbon Animation:
  * Drift animation (\`@keyframes ribbonDrift\` 9s infinite ease-in-out).
- Stardust Particles:
  * HTML5 Canvas with ~20 subtle drifting micro-particles (white, pink, lavender, cyan dots, radius 0.6px–2px, opacity 0.3–0.8, floating gently).

================================================================================
8. CENTRAL 3D GLASS HEART OBJECT
================================================================================
- Image Source:
  \`https://res.cloudinary.com/chhwhdhk/image/upload/v1788462111/74ce5ea8-d47d-4de3-a636-7411198f4b28_hi8xrw.png\`
  (With local fallback to \`/heart.png\`).
- Dimensions:
  * Mobile: ~280px width
  * Tablet: ~330px to 370px width
  * Desktop: ~410px width (\`w-[280px] sm:w-[330px] md:w-[370px] lg:w-[410px] h-auto\`).
- Drop Shadow: \`drop-shadow-[0_12px_28px_rgba(180,40,90,0.18)]\`.
- Floating Animation:
  * \`@keyframes floatSlow\` (8s infinite ease-in-out: translateY 0px -> -8px, rotate 0deg -> 1deg).
- Mouse Cursor Parallax:
  * Smooth lerp interpolation (factor 0.08) tracking cursor (-1 to 1 normalized).
  * Max displacement: 8px to 12px (\`translate3d(x, y, 0)\`).
  * Micro rotation: \`rotate(parallaxX * 0.25deg)\`.
  * Disabled on screens < 768px and when \`prefers-reduced-motion\` is active.

================================================================================
9. BOTTOM HERO CONTENT & CTA
================================================================================
- Position: Centered below the heart, z-index: 30, padding-bottom: 24px to 32px (\`pb-6 sm:pb-8\`).
- Description Line:
  * Text: "Your special way to find the love of your life in one click"
  * Typography: text-[11.5px] sm:text-[12.5px] md:text-[13px], font-normal, color: #1A1820.
  * Accent: The phrase "one click" is underlined (\`underline underline-offset-[3px] decoration-1 decoration-[#1A1820] font-medium\`).
- Primary CTA Button ("Find love"):
  * Width: 120px to 126px, Height: 32px to 35px.
  * Pill shape: \`rounded-full\`.
  * Color: Solid black background (#000000), crisp white text (#FFFFFF).
  * Typography: text-[11px] sm:text-[12px], font-medium.
  * Interaction: Interactive click feedback ("Connected!"), scale hover [1.02], subtle white sheen transition (\`via-white/15\`) sweeping across on hover.

================================================================================
10. LOWER DECORATIVE ACCENTS
================================================================================
- Bottom Corners:
  * Bottom-left & bottom-right ambient soft glow orbs (w-36 h-36, opacity 0.4, blur 16px).
- Bottom Frame Notch:
  * Centered along bottom border: 180px to 240px wide tab, 7px height, border-t border-x border-[#CBC3EE]/70, rounded-t-[10px], subtle glass effect.`,
    toolPrompts: {
      cursor: `/* .cursorrules - LoveApp Interactive 3D Heart Hero Directive */
Recreate this exact pixel-accurate, premium interactive landing page hero section in React, TypeScript, and Tailwind CSS.
Include:
1. Palette: Deep muted lilac frame (#D8D2F8), pastel lavender canvas (#E6E2FF), dark text (#050407), heart glows (#F34B83, #B81954).
2. Central 3D heart object: (https://res.cloudinary.com/chhwhdhk/image/upload/v1788462111/74ce5ea8-d47d-4de3-a636-7411198f4b28_hi8xrw.png) with floating animation and smooth lerp mouse parallax.
3. Giant typography: 'LOVEAPP' in Bebas Neue / Oswald condensed display font (clamp(170px, 26.5vw, 370px) scaleY(1.36)).
4. Flowing iridescent ribbons: Left and right looping SVG ribbons with multi-stop pastel gradient strokes + stardust particles canvas.
5. Frosted distortion halo: Frosted glass refraction with backdrop-blur and radial gradient glow.
6. Top navigation: Future™ brand logo, 'Download App', 'Log in →'.
7. Sub-navigation: 5 feature pills (Large user base, Smart AI, Quality, Data reliability, Support).
8. Bottom hero: 'Your special way to find the love of your life in one click' with 'Find love' rounded pill CTA.`,
      claude: `You are Claude Code, an expert design technologist.
Build the LoveApp interactive 3D heart landing page hero in React, TypeScript, and Tailwind CSS:
- Canvas: #E6E2FF within #D8D2F8 border frame with subtle noise overlay
- Giant background typography: 'LOVEAPP' condensed display font scaleY(1.36)
- Central 3D glass heart with smooth lerp cursor parallax and ambient radial glow
- Flowing iridescent ribbons curving around the heart with drifting stardust particles
- Feature pills navigation bar with active toggle state
- Bottom CTA 'Find love' with interactive sheen effect and click feedback`,
      antigravity: `ANTIGRAVITY BLUEPRINT: LOVEAPP 3D HEART HERO
Aesthetic: Pastel Lavender Glassmorphic Romance / Social
- Canvas: #E6E2FF, Outer frame: #D8D2F8
- 3D Heart Asset: https://res.cloudinary.com/chhwhdhk/image/upload/v1788462111/74ce5ea8-d47d-4de3-a636-7411198f4b28_hi8xrw.png
- Parallax: Smooth lerp tracking factor 0.08, max offset 10px
- Display Typography: LOVEAPP, Bebas Neue 700, 26.5vw, scaleY(1.36)
- Iridescent Ribbons: Left & right multi-stop SVG gradients with glow filters
- Micro-interactions: Feature pills toggle, shine sweep on 'Find love' button`,
      lovable: `Build the LoveApp interactive 3D heart hero landing page in React, TypeScript, and Tailwind CSS with pastel lavender canvas #E6E2FF, central 3D glossy glass heart with mouse parallax tilt, giant LOVEAPP condensed typography, flowing iridescent ribbons, feature pills nav, and 'Find love' button.`,
      advance: `TECHNICAL SPECIFICATION: LOVEAPP 3D HEART HERO
1. Parallax Lerp: currentPos.x += (target.x - currentPos.x) * 0.08; translate3d(x, y, 0) rotate(x * 0.25deg).
2. Display Typography: clamp(170px, 26.5vw, 370px) scaleY(1.36) font-bold uppercase in #050407.
3. Canvas Particles: 20 drifting micro-dots with sine alpha pulsation over iridescent SVG ribbon vectors.`
    }
  },
  {
    id: 'heyo-agency-cta',
    previewImage: '/assets/template-previews/heyo-agency-cta.png',
    previewVideo: '/assets/template-previews/heyo-agency-cta.webm',
    title: 'Heyo Agency CTA',
    description: 'Pixel-accurate, responsive agency CTA card + dark footer section featuring vibrant canary yellow canvas (#FFE83B), breakthrough 3D mascot illustration, DM Serif Display headline, and interactive social footer.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Micro-interactions & Responsive Layering',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/0a0da916-1649-4f10-9812-d1f981a51016',
    githubUrl: 'https://github.com/ui-hub/heyo-agency-cta',
    previewGradient: 'from-yellow-300 via-amber-400 to-neutral-900',
    accentColor: '#FFE83B',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.9k',
    },
    features: [
      'Canary yellow (#FFE83B) overlapping CTA card with DM Serif Display typography',
      'Breakthrough 3D mascot character illustration overlapping card and footer',
      'Charcoal black (#171719) dark footer with custom waving hand SVG brand logo',
      'Navigation links ("Work", "About", "Careers", "Contact") and 5 social icon buttons',
      'Full-screen desktop composition (1200px × 620px) with dedicated mobile layout'
    ],
    promptPreview: `Recreate an exact, pixel-accurate, responsive website CTA card + dark footer section using React, TypeScript, HTML, and Tailwind CSS.

================================================================================
1. VISUAL DESIGN & COLOR PALETTE
================================================================================
- Page background behind section: Light warm off-white #F5F5F2.
- Dark Footer background: Charcoal black #171719 with rounded-t-[32px] on desktop.
- CTA Card background: Vibrant canary yellow #FFE83B (or #FFF044), no border, no shadow, rounded-[28px].
- Button background: #171719 with pure white text #FFFFFF.
- Typography colors:
  - CTA Heading: Deep black #111111.
  - CTA Description: Dark olive/charcoal #4A4B3A.
  - Footer Navigation links: Crisp off-white #E0E0E0 (hover: #FFFFFF).
  - Legal copy (Copyright & Privacy): Muted gray #7E7E84.
  - Social icon tiles: White #FFFFFF background with #171719 icons (hover: #FFE83B).

================================================================================
2. TYPOGRAPHY & FONT SPECIFICATIONS
================================================================================
Load Google Fonts:
1. "DM Serif Display" (400 regular): Used exclusively for the CTA card heading.
2. "Plus Jakarta Sans" (400, 500, 600): Used for all body text, descriptions, buttons, navigation, and legal links.

Font Sizing & Leading:
- CTA Heading:
  - Text: "Let’s get started."
  - Font: 'DM Serif Display', serif
  - Desktop Size: 48px – 49px (mobile: 34px, tablet: 42px)
  - Font weight: 400 regular
  - Line-height: 1.08
  - Letter-spacing: -0.02em (tight)
  - Whitespace: nowrap (strictly one single line)
- CTA Description:
  - Text: "We want to hear from you to get an awesome project started!"
  - Font: 'Plus Jakarta Sans', sans-serif
  - Size: 16px (mobile: 15px)
  - Line-height: 1.4
  - Margin-top: 24px
  - Max-width: 480px
- CTA Button:
  - Text: "Let's Chat"
  - Font: 'Plus Jakarta Sans', sans-serif
  - Size: 15px
  - Font-weight: 500 medium
  - Dimensions: exact 155px width × 54px height
  - Shape: Full pill (rounded-full)
  - Hover: scale-[1.03], bg-[#222225], transition 200ms ease-out
- Footer Navigation Links:
  - Items: "Work", "About", "Careers", "Contact"
  - Size: 15px
  - Font-weight: 400 regular
  - Spacing between links: exact 28px gap
- Footer Legal Links:
  - Copyright: "© Copyright 2024 Heyo" at 13px regular
  - Privacy Policy: "Privacy Policy" at 13px regular (hover: #FFFFFF)

================================================================================
3. EXACT DESKTOP DIMENSIONS, POSITIONING & Z-INDEX LAYERING
================================================================================
Container:
- Max-width: 1200px, centered (mx-auto).
- Desktop Stage Height: 620px (relative w-full h-[620px]).

Layering Order (Bottom to Top):
1. Layer 1 (z-10): Dark Footer Box
   - Starts at top: 88px and spans to the bottom (bottom: 0, left: 0, right: 0).
   - Background: #171719
   - Border radius: rounded-t-[32px]
2. Layer 2 (z-20): Yellow CTA Card
   - Position: position: absolute, left: 82px, top: 34px.
   - Dimensions: exact max-w-[620px], min-h-[292px].
   - Border-radius: rounded-[28px].
   - Internal padding: p-[54px] (mobile: px-8 py-10).
   - Visually overlaps the top edge of the dark footer by 54px.
3. Layer 3 (z-25): Dark Footer Content Overlay
   - Position: position: absolute, inset-x-0, top: 88px, bottom: 0.
   - Padding: px-[82px], pt-[260px], pb-[34px].
   - Left-aligned content:
     - Heyo abstract waving hand logo: 36px × 36px white SVG.
     - 22px vertical gap down to the navigation links (gap-[28px] horizontally).
     - 22px vertical gap down to social icons row.
     - 5 social icon buttons: Dribbble, Twitter/X, Instagram, LinkedIn, Facebook.
       - Each tile is exactly 28px × 28px, white background #FFFFFF, rounded 5px (rounded-[5px]), containing a 14-15px black SVG icon.
       - Gap between icons: 7px.
   - Bottom row (justified between):
     - Left: "© Copyright 2024 Heyo"
     - Right: "Privacy Policy"
4. Layer 4 (z-30): Breakthrough Mascot Image
   - Image URL: "https://res.cloudinary.com/chhwhdhk/image/upload/v1788463693/972ea88b-93ad-4bdc-93ae-2095741274ee_swtdmz.png"
   - Position: position: absolute, right: 45px, top: 24px.
   - Width: exact 550px (w-[550px]).
   - Pointer-events: none, non-selectable.
   - Visually overlaps both the right side of the yellow CTA card and the dark footer.

================================================================================
4. RESPONSIVE BREAKDOWN (MOBILE & TABLET <1024px)
================================================================================
- Yellow card stacks vertically at the top with negative bottom margin (-mb-16 sm:-mb-24).
- Mascot image centers over the transition line (max-w-[460px], -mb-12 sm:-mb-16).
- Dark footer starts underneath (pt-20 sm:pt-24 pb-10 px-6 sm:px-10 rounded-t-[28px]).
- Footer logo, navigation, and social buttons stack with generous touch-friendly padding.
- Horizontal rule divider separating content from legal links.`,
    toolPrompts: {
      cursor: `/* .cursorrules - Heyo Agency CTA & Dark Footer Directive */
Recreate this exact pixel-accurate, responsive website CTA card + dark footer section using React, TypeScript, and Tailwind CSS.
1. Visual Palette: Warm off-white #F5F5F2 canvas, canary yellow #FFE83B CTA card (rounded-[28px]), charcoal black #171719 footer (rounded-t-[32px]).
2. Mascot Image: "https://res.cloudinary.com/chhwhdhk/image/upload/v1788463693/972ea88b-93ad-4bdc-93ae-2095741274ee_swtdmz.png" breaking through from right: 45px, top: 24px (w-[550px]).
3. Typography: "DM Serif Display" for heading "Let’s get started." (49px, line-height: 1.08, whitespace-nowrap). "Plus Jakarta Sans" for body & buttons.
4. CTA Button: "Let's Chat" pill button (155px × 54px, bg-[#171719], rounded-full, text-white).
5. Footer Navigation: "Work", "About", "Careers", "Contact" with 28px gap.
6. Social Icons: 5 square tiles (28px × 28px, white bg, rounded-[5px], hover:bg-[#FFE83B]) for Dribbble, Twitter, Instagram, LinkedIn, Facebook.
7. Responsive: Stack layout gracefully for mobile/tablet with centered mascot and padded footer.`,
      claude: `You are Claude Code, an expert UI/UX engineer.
Implement the Heyo Agency CTA card and dark footer section in React, TypeScript, and Tailwind CSS:
- Canvas background: #F5F5F2
- Canary yellow #FFE83B CTA card (max-w-[620px], min-h-[292px]) with DM Serif Display headline "Let’s get started."
- 3D Mascot character (https://res.cloudinary.com/chhwhdhk/image/upload/v1788463693/972ea88b-93ad-4bdc-93ae-2095741274ee_swtdmz.png) positioned right: 45px overlapping card and footer
- Charcoal black #171719 footer with waving hand SVG logo, navigation links, 5 white social icon tiles, and legal copyright/privacy policy links
- Clean responsive layout for desktop (1200px × 620px relative stage) and mobile stack`,
      antigravity: `ANTIGRAVITY BLUEPRINT: HEYO AGENCY CTA
Aesthetic: Modern Creative Agency / High-Contrast Editorial
- Canvas: #F5F5F2
- CTA Card: #FFE83B, rounded-[28px], DM Serif Display heading
- Mascot: https://res.cloudinary.com/chhwhdhk/image/upload/v1788463693/972ea88b-93ad-4bdc-93ae-2095741274ee_swtdmz.png (550px)
- Footer: #171719, rounded-t-[32px], waving hand vector icon
- Social Tiles: 28px × 28px white cubes with black icons, hover: #FFE83B
- Button: "Let's Chat" 155px × 54px pill button with active feedback toast`,
      lovable: `Build the Heyo Agency CTA and dark footer section in React and Tailwind CSS with warm light background #F5F5F2, canary yellow CTA card #FFE83B with serif title "Let’s get started.", 3D mascot illustration breaking through the edge, and rounded-top charcoal black footer #171719 with navigation, social tiles, and "Let's Chat" button.`,
      advance: `TECHNICAL SPECIFICATION: HEYO AGENCY CTA
1. Desktop Stage: 1200px max-width, 620px fixed height container with z-10 footer (top: 88px, bottom: 0), z-20 CTA card (left: 82px, top: 34px), z-25 footer content overlay (pt: 260px), and z-30 mascot (right: 45px, top: 24px).
2. Typography Pairings: 'DM Serif Display' 400 (49px leading-[1.08]) + 'Plus Jakarta Sans' (15px-16px).
3. Social Matrix: 5 SVG tiles 28px × 28px rounded-[5px] in #FFFFFF with #171719 glyphs.`
    }
  },
  {
    id: 'me-019-au-cabaret',
    previewImage: '/assets/template-previews/me-019-au-cabaret.png',
    previewVideo: '/assets/template-previews/me-019-au-cabaret.webm',
    title: 'ME.019 Au Cabaret',
    description: 'Pixel-perfect, high-fashion Swiss-editorial electronic music concert poster landing page and footer matching the iconic 019 AU CABARET SAUVAGE aesthetic with airbrush neon smoke plume and artist navigator.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Canvas Airbrush Shaders & Micro-interactions',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/302f6714-303b-42fe-be37-36c6becd4224',
    githubUrl: 'https://github.com/ui-hub/me-019-au-cabaret',
    previewGradient: 'from-pink-500 via-purple-600 to-neutral-200',
    accentColor: '#FF1CD6',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.7k',
    },
    features: [
      'Static high-DPI airbrush neon smoke plume on HTML5 canvas with multi-lobe gradients',
      'Monumental "019" headline typography with AU CABARET SAUVAGE venue subtitle',
      'Fixed fine pencil sketch central model portrait with drop shadow',
      'Right St. Andrew cross date matrix mark (MAI 0 x 2 2014) with hairline divider',
      'Interactive 3-column bottom artist navigator (Carl Craig, Djebali, Nina Kraviz)'
    ],
    promptPreview: `Create a pixel-perfect, high-fashion Swiss-editorial electronic music concert poster landing page and footer matching the iconic "019 AU CABARET SAUVAGE" aesthetic in React (TypeScript) and Tailwind CSS.

---

### 1. LAYOUT & DESIGN SYSTEM SPECIFICATIONS

#### Canvas & Background
- Root Screen: Full viewport height and width (100vw, 100vh, overflow: hidden).
- Base Canvas Color: Warm industrial editorial paper grey #EDEDED.
- Primary Text Color: Monochromatic rich carbon black #111111.
- Secondary Text Color: #777777 and #999999 for metadata and subtitles.
- Accent Pink: High-voltage neon fluorescent magenta (#FF1CD6 / #FF24DC), electric violet (#B946F8), and warm soft rose (#FC5FAF).
- Paper Grain Texture: Subtle SVG fractal noise overlay at opacity-[0.025] with mix-blend-overlay.

---

### 2. DETAILED SECTION BREAKDOWNS

#### A. Top Navigation Bar (Header)
- Container: Fixed at top (top-0 inset-x-0 h-16 sm:h-20 px-6 sm:px-12 md:px-16 lg:px-20 flex items-center justify-between z-40).
- Left Brand Group:
  - HERONDIR PRODUCTION: Stacked tiny uppercase text, font-bold tracking-widest text-[8px] sm:text-[9px] leading-tight text-[#111111].
  - ME: Bold display block right next to it, text-base sm:text-lg font-black tracking-tight ml-2.5.
  - Hamburger Menu Icon: 3 thin horizontal black bars spaced 3px apart, margin-left ml-8 sm:ml-12.
- Center Navigation Links:
  - HOME, ABOUT, CONTACT in text-[10px] sm:text-[11px] font-bold tracking-[0.25em] text-[#222222] uppercase hover:text-black transition-colors.
  - Spacing between links: space-x-8 sm:space-x-12.
- Right Utilities:
  - Language indicator: ENG in text-[9px] sm:text-[10px] font-semibold tracking-wider text-[#666666].
  - Search Icon: Minimalist search glass icon, size 15px, stroke width 2.

#### B. Static Airbrush Neon Smoke Plume (Background Layer)
- Placement: Absolutely positioned (inset-0 pointer-events-none z-10).
- Behavior: Completely static (no motion or video loop), rendered via high-DPI HTML5 Canvas with radial gradient airbrush lobes:
  - Bottom-Left Violet Lobe: (12% W, 67% H), radius (25% W, 28% H), rgba(185, 70, 248, 0.92).
  - Lower-Left Edge: (3% W, 55% H), radius (20% W, 32% H), rgba(175, 58, 245, 0.88).
  - Top-Left Soft Rose: (9% W, 22% H), radius (24% W, 23% H), rgba(252, 95, 175, 0.82).
  - Core 019 Hot Magenta: (22% W, 44% H), radius (26% W, 27% H), rgba(255, 24, 218, 0.98).
  - Upper Left Crest: (31% W, 25% H), radius (18% W, 17% H), rgba(255, 48, 210, 0.86).
  - Neck & Cheek Bridge: (42% W, 40% H), radius (20% W, 16% H), rgba(255, 45, 215, 0.92).
  - Right Plume Sweeping to MAI 0 x 2 2014:
    - Neck exit: (55% W, 40.5% H), radius (19% W, 15% H), rgba(255, 70, 224, 0.88).
    - Plume body around mark: (68% W, 41% H), radius (18% W, 13% H), rgba(255, 105, 232, 0.72).
    - Plume tip taper: (77% W, 41% H), radius (11% W, 9% H), rgba(255, 145, 242, 0.48).

#### C. Left Editorial Typography (Headline Block)
- Position: absolute left-8 sm:left-14 md:left-20 lg:left-28 top-[24%] sm:top-[28%] md:top-[30%] lg:top-[32%] z-30 pointer-events-none.
- Large Number "019": Heavy geometric sans font-black text-7xl sm:text-8xl md:text-[10rem] lg:text-[12rem] xl:text-[13.5rem] tracking-tighter leading-none text-[#0A0A0A].
- Subtitle "AU CABARET SAUVAGE": font-bold tracking-[0.28em] text-[10px] sm:text-[12px] md:text-[14px] text-[#111111] uppercase mt-2 sm:mt-4 md:mt-5 ml-1 sm:ml-2.

#### D. Central Fixed Character
- Position: Exactly centered on canvas (absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none).
- Movement: 100% FIXED — zero floating, zero up-and-down oscillation, no cursor parallax.
- Image: High-contrast monochrome fine pencil sketch bust of a woman with short pixie crop and painted neon eye mask.
  - Image URL: "https://res.cloudinary.com/chhwhdhk/image/upload/v1788462734/fe3a66ef-196e-4220-acfd-7f5f170bdce9_y5ggt9.png"
  - Max Height: h-[68vh] sm:h-[75vh] md:h-[82vh] lg:h-[88vh].
  - Styling: object-contain object-bottom drop-shadow-[0_20px_45px_rgba(0,0,0,0.12)].

#### E. Right Technical Notation (MAI 0 x 2 2014)
- Position: absolute right-6 sm:right-12 md:right-16 lg:right-24 xl:right-32 top-[36%] sm:top-[38%] md:top-[40%] lg:top-[41%] z-30 flex items-center pointer-events-none.
- Cross Mark (St. Andrew's Cross / Date Matrix): 44px x 44px sm:54px x 54px, 1.5px lines forming X in carbon #111111. Top: MAI, Left: 0, Right: 2, Bottom: 2014.
- Horizontal Rule (Hairline): ml-6 sm:ml-8, width w-20 to w-56, h-[1.5px] bg-[#111111].

#### F. Interactive Footer (Bottom Artist Selector & Controls)
- Container: fixed bottom-0 inset-x-0 h-24 sm:h-28 px-4 sm:px-8 md:px-12 lg:px-16 flex items-end justify-between pb-6 sm:pb-8 z-40.
- Left & Right Navigation Buttons: 32px x 32px sm:36px x 36px solid black rectangles bg-[#111111] text-white flex items-center justify-center hover:bg-black active:scale-95 transition-transform.
- Artist Columns (3-Column Layout):
  - CARL CRAIG: 01 in text-[9px] sm:text-[10px] font-bold tracking-widest text-[#777777] mt-0.5.
  - DJEBALI: Social links (Fb Tw In), 02, set number 037.
  - NINA KRAVIZ: 03 in text-[9px] sm:text-[10px] font-bold tracking-widest text-[#777777] mt-0.5.`,
    toolPrompts: {
      cursor: `/* .cursorrules - ME.019 Au Cabaret Sauvage High-Fashion Concert Poster */
Recreate this exact pixel-perfect Swiss-editorial electronic music concert poster landing page in React, TypeScript, and Tailwind CSS.
1. Palette: Warm paper grey #EDEDED canvas, carbon black #111111, fluorescent magenta #FF1CD6, electric violet #B946F8.
2. Background Canvas: High-DPI HTML5 canvas airbrush plume with 9 radial gradient lobes (violet, hot magenta, rose) + subtle fractal noise overlay.
3. Left Headline: Giant "019" in text-[13.5rem] font-black tracking-tighter leading-none + "AU CABARET SAUVAGE".
4. Central Model: Fixed sketch portrait (https://res.cloudinary.com/chhwhdhk/image/upload/v1788462734/fe3a66ef-196e-4220-acfd-7f5f170bdce9_y5ggt9.png) h-[88vh]. Zero parallax.
5. Right Technical Mark: St. Andrew cross (MAI 0 x 2 2014) with horizontal rule.
6. Footer: Interactive 3-column artist switcher (Carl Craig 01, Djebali 02/037, Nina Kraviz 03) with square nav buttons.`,
      claude: `You are Claude Code, an expert design technologist.
Implement the ME.019 Au Cabaret high-fashion electronic music poster in React, TypeScript, and Tailwind CSS:
- Canvas: Industrial paper grey #EDEDED with full-viewport canvas airbrush neon cloud (radial magenta/violet gradients)
- Left typography: Monumental "019" with "AU CABARET SAUVAGE" subtitle
- Center artwork: High-contrast sketch bust (h-[88vh]) 100% fixed with drop-shadow
- Right technical mark: St. Andrew cross date matrix (MAI 0 x 2 2014) with hairline rule
- Top nav: HERONDIR PRODUCTION, ME, hamburger lines, HOME/ABOUT/CONTACT, search
- Footer: 3-column interactive artist selector with previous/next controls`,
      antigravity: `ANTIGRAVITY BLUEPRINT: ME.019 AU CABARET SAUVAGE
Aesthetic: Swiss Minimalist Poster / High-Fashion Brutalism
- Canvas: #EDEDED paper tone with SVG feTurbulence grain
- Airbrush Shader: 9-lobe procedural radial gradient airbrush on HTML5 canvas
- Central Character: https://res.cloudinary.com/chhwhdhk/image/upload/v1788462734/fe3a66ef-196e-4220-acfd-7f5f170bdce9_y5ggt9.png
- Headline: 019 in Inter 900 13.5rem + AU CABARET SAUVAGE 0.28em tracking
- Date Matrix: Diagonal SVG cross with MAI 0 x 2 2014
- Interactive Track: Carl Craig, Djebali, Nina Kraviz with active state toggle`,
      lovable: `Build the ME.019 Au Cabaret high-fashion electronic concert poster landing page in React and Tailwind CSS with warm paper grey canvas #EDEDED, high-DPI airbrush magenta/violet neon smoke on canvas, giant 019 text with AU CABARET SAUVAGE, fixed center sketch character, technical date cross, and 3-column interactive artist footer.`,
      advance: `TECHNICAL SPECIFICATION: ME.019 AU CABARET
1. Airbrush Shader Pipeline: ctx.createRadialGradient with stops [0.0: peakAlpha, 0.35: 0.82, 0.65: 0.45, 0.85: 0.18, 1.0: 0.0] across 9 anatomical coordinates.
2. Typography Matrix: "019" at 13.5rem font-black tracking-tighter leading-none; "AU CABARET SAUVAGE" at tracking-[0.28em].
3. Matrix Cross: 54px × 54px St. Andrew diagonal lines with MAI 0 x 2 2014 notation.`
    }
  },
  {
    id: 'dont-be-greedy',
    previewImage: '/assets/template-previews/dont-be-greedy.png',
    previewVideo: '/assets/template-previews/dont-be-greedy.webm',
    title: "DON'T BE GREEDY",
    description: 'Full-screen brutalist streetwear art website for the 3D vinyl collectible art release "AKCB" featuring an interactive 1.62:1 Hero Banner poster with dual vinyl mascots, deckled torn paper bottom edge, and a monolithic AKCB Collection History archival section.',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: '3D Parallax & Organic Idle Floating',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/7fe53a77-0050-400b-a0e1-2d17c202e5ee',
    githubUrl: 'https://github.com/ui-hub/dont-be-greedy',
    previewGradient: 'from-lime-400 via-neutral-900 to-black',
    accentColor: '#B8F500',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '4.8k',
    },
    features: [
      'Interactive 1.62:1 Hero Banner poster with multi-layer 3D mouse parallax',
      'Dual 3D vinyl mascots (Horned Overlord & Streetwear Figurine) with floor shadow & idle floating animation',
      'Heavy ultra-condensed typography stack ("DON\'T", "BE", "GREED" + "FOR THE KID")',
      'Realistic deckled torn paper bottom border SVG divider with double-crease shadow',
      'Monolithic "AKCB COLLECTION HISTORY" section with giant low-contrast ghost watermark letterforms',
      'Electric neon lime (#B8F500) distressed brush underline SVG and technical archival specifications grid'
    ],
    promptPreview: `Create a full-screen, brutalist streetwear art website for the 3D vinyl collectible art release "AKCB" (Akutami Character Bureau) using React, TypeScript, and Tailwind CSS. The design consists of:
1. An interactive Hero Banner poster (1.62:1 ratio, multi-layer depth, dual 3D vinyl mascots, headline typography, torn paper divider, and technical UI buttons).
2. A monolithic "AKCB COLLECTION HISTORY" section featuring massive low-contrast graphic ghost letterforms, pure white foreground text, and electric neon green accents.

---

### 1. ASSETS & IMAGE URLS
- Left Mascot (Horned Overlord with green glasses, horns, and baroque coat):
  https://res.cloudinary.com/chhwhdhk/image/upload/v1788466181/349937f6-856e-4cab-a0da-92f91b81728c_iqhncx.png
- Right Mascot (Bandana figurine in neon lime streetwear blazer):
  https://res.cloudinary.com/chhwhdhk/image/upload/v1788466146/7f8c6e5b-5b63-4aaf-8478-805e391b879c_ntow6a.png
- Background Poster Pattern: High-resolution dark urban concrete texture with radial spotlight.
- Local Asset Fallbacks: /assets/char_left.png and /assets/char_right.png

---

### 2. COLOR PALETTE & ATMOSPHERE
- Canvas Base: Pure Obsidian #050505
- Poster Interior: #0A0A0A to #111111
- Primary Foreground Text: #FFFFFF (Bright Stark White)
- Primary Accent: #B8F500 (Electric Neon Lime)
- Secondary Accent: #FF3B30 (Crimson Red for tags/crosses)
- Muted Elements: #555555, #777777, #2A2A2A
- Torn Paper Bottom Border: Pure white torn paper silhouette (#FFFFFF) with realistic deckled edges, drop shadow, and halftone grain.

---

### 3. TYPOGRAPHY SYSTEM
- Display Typography (Hero Headlines):
  - Font: Heavy Ultra-Condensed Sans-Serif ('Barlow Condensed', 'Impact', sans-serif).
  - Hero Words: "DON'T", "BE", "GREED" across the top of the poster.
  - Tracking: -0.03em to -0.04em with tight letter spacing.
  - Sub-label: "FOR THE KID" stacked directly beneath "DON'T".
- Monospace Technical Elements:
  - Font: Tabular Code Monospace ('JetBrains Mono', 'Fira Code', monospace).
  - Tracking: 0.18em to 0.25em.
  - Specs: SHDR: TOY_VINYL_PBR, POLYGON: 842,019, COLOR: 050505 / B8F500.

---

### 4. ANIMATION & INTERACTION SYSTEM
1. Multi-Layer 3D Mouse Parallax:
   - Tracking mouse coordinates relative to the poster center: (x, y) from -0.5 to +0.5.
   - Dynamic translation on typography: translate3d(x * -4px, y * -2px, 0).
   - Characters: translate3d(x * 5px, y * 3px, 0) rotateY(x * 1.5deg).
   - Foreground badges and UI overlays: translate3d(x * 8px, y * 5px, 0).
2. Idle Organic Floating Movement:
   - Left character: translateY(0px) to translateY(-6px) oscillation over 5s.
   - Right character: translateY(0px) to translateY(-5px) oscillation over 4.2s (phase-shifted).
3. Sound Effect Audio FX:
   - Web Audio API synthesizer for tactile mechanical click and neon-hum feedback on interactive buttons.`,
    toolPrompts: {
      cursor: `/* .cursorrules - AKCB "DON'T BE GREEDY" Streetwear Art Website Directive */
Create a full-screen, brutalist streetwear art website for the 3D vinyl collectible art release "AKCB" (Akutami Character Bureau) using React, TypeScript, and Tailwind CSS.
1. Interactive Hero Banner Poster:
   - Aspect ratio 1.62:1 (max-w-[1500px], min-h-[580px]), dark interior #0A0A0A, border #161616.
   - Top typography: "DON'T", "BE", "GREED" with sub-label "FOR THE KID" in Barlow Condensed font-black (tracking-[-0.035em], leading-[0.82]).
   - Dual 3D Vinyl Mascots:
     * Left: Horned Overlord (https://res.cloudinary.com/chhwhdhk/image/upload/v1788466181/349937f6-856e-4cab-a0da-92f91b81728c_iqhncx.png)
     * Right: Streetwear Figurine (https://res.cloudinary.com/chhwhdhk/image/upload/v1788466146/7f8c6e5b-5b63-4aaf-8478-805e391b879c_ntow6a.png)
     * Contact floor shadow (radial-gradient ellipse) and ambient neon lime rim light (#B8F500).
     * Idle floating animations and multi-layer 3D mouse parallax.
   - Deckled torn paper bottom border SVG with realistic double-edge profile and drop shadow.
2. Monolithic "AKCB COLLECTION HISTORY" Section:
   - Massive low-contrast ghost watermark letterforms ("AKCB ARCHIVE COLLECTION EDITION 001", "AKCB VINYL 01", "HISTORY EXHIBITION TOY SERIES") in #101010 to #131313 with parallax.
   - Monolithic stacked headings: "AKCB", "COLLECTION", "HISTORY" in Barlow Condensed font-black with electric neon lime (#B8F500) distressed brush underline SVG vector.
   - 3-column archival technical specifications grid (Classification, Palette Profile, Archival Status).`,
      claude: `You are Claude Code, an expert design technologist.
Implement the full-screen brutalist streetwear art website "DON'T BE GREEDY" for the 3D vinyl collectible art release "AKCB" in React, TypeScript, and Tailwind CSS:
- Dual sections: Hero Banner Poster (1.62:1) + Monolithic AKCB Collection History section
- Palette: Pure obsidian #050505, dark poster #0A0A0A, bright white #FFFFFF, electric neon lime #B8F500, crimson red #FF3B30
- Dual vinyl mascots: Horned Overlord (left) and Bandana Streetwear figurine (right) with contact floor shadow and idle floating animations
- Top poster typography: DON'T, BE, GREED with stacked sub-label FOR THE KID in Barlow Condensed font-black
- Bottom torn paper edge SVG divider
- Collection history section with multi-tier giant low-contrast watermark lettering layer and distressed neon lime brush underline SVG`,
      antigravity: `ANTIGRAVITY BLUEPRINT: AKCB "DON'T BE GREEDY" COLLECTIBLE ART RELEASE
Aesthetic: Brutalist Streetwear Neo-Noir / 3D Vinyl Toy Art
- Framework: React 19 + TypeScript + Tailwind CSS
- Poster Aspect: 1.62:1 frame with radial spotlight and 3D mouse parallax coordinates
- Mascots:
  * Left: https://res.cloudinary.com/chhwhdhk/image/upload/v1788466181/349937f6-856e-4cab-a0da-92f91b81728c_iqhncx.png
  * Right: https://res.cloudinary.com/chhwhdhk/image/upload/v1788466146/7f8c6e5b-5b63-4aaf-8478-805e391b879c_ntow6a.png
- Torn Paper Edge: SVG deckled edge path with white and subtle grey shadow layers
- Monolithic History: Massive ghost letterforms (15vw - 30vw) + Barlow Condensed headlines (AKCB / COLLECTION / HISTORY) + curved neon lime stroke SVG
- Archival Specs Grid: Classification, Palette Profile, Archival Status`,
      lovable: `Build the full-screen brutalist streetwear art website for AKCB ("DON'T BE GREEDY") in React and Tailwind CSS. Include the 1.62:1 interactive hero poster with dual 3D vinyl mascots, DON'T BE GREED typography, deckled torn paper bottom edge, and the monolithic AKCB COLLECTION HISTORY section with giant ghost watermark lettering and neon lime brush underline.`,
      advance: `TECHNICAL ARCHITECTURE SPECIFICATION: AKCB "DON'T BE GREEDY"
1. Mouse Parallax Vector Math: x = (clientX - rect.left) / rect.width - 0.5; y = (clientY - rect.top) / rect.height - 0.5; Typography: translate3d(x * -4px, y * -2px, 0); Mascots: translate3d(x * 5px, y * 3px, 0) rotateY(x * 1.5deg).
2. Torn Paper Silhouette: SVG path "M0,120 L1440,120 L1440,40 Q1380,60 1320,35..." with drop-shadow-[0_-8px_16px_rgba(0,0,0,0.95)].
3. Watermark Shader Simulation: Three layered 140% width text spans at font-size 15vw to 22vw in #101010 / #131313 with translate3d(x * -0.5px, y * -0.5px, 0).`
    }
  },
  {
    id: 'paipai-kuaishou',
    previewImage: '/assets/template-previews/paipai-kuaishou.png',
    previewVideo: '/assets/template-previews/paipai-kuaishou.webm',
    title: 'PAIPAI Kuaishou',
    description: 'Interactive campaign hero website for PAIPAI Kuaishou Culture featuring 3D snowboard mascot, interactive water ripples, sound synthesis, and editorial graphics.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Three.js + Framer Motion + Web Audio',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/9462086e-349a-48a7-b1c3-6cd643c00141',
    githubUrl: 'https://github.com/ui-hub/paipai-kuaishou-culture',
    previewGradient: 'from-[#4CCBE8] via-[#59D1EA] to-[#F2FAFC]',
    accentColor: '#4CCBE8',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.4k',
    },
    features: [
      'Interactive 3D mascot with trick jump physics',
      'Three.js WebGL directional lighting & ambient shimmer',
      'Zero-dependency Web Audio API sound synthesizer',
      'Full-viewport editorial layout with rotating stamp & blueprints'
    ],
    promptPreview: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx",
    toolPrompts: {
      cursor: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx",
      claude: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx",
      antigravity: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx",
      lovable: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx",
      advance: "Create an exact pixel-accurate, full-viewport interactive campaign hero website for \"PAIPAI Kuaishou Culture\" using React 19, TypeScript, Tailwind CSS, Motion (framer-motion), Three.js, and the Web Audio API. \n\nThe application must be a 100vw x 100vh full-screen poster-style interactive editorial artwork that combines 3D collectible mascot visuals with high-end graphic design, smooth mouse parallax, interactive sound synthesis, and animated water ripples.\n\n================================================================================\n1. DESIGN SPECIFICATIONS & TOKENS\n================================================================================\n\nA. PALETTE & ATMOSPHERE:\n- Sky Top: #4CCBE8\n- Sky Mid-Upper: #59D1EA\n- Sky Middle: #65D9EF\n- Ground Transition: #D4F4FA fading down to #F2FAFC\n- Platform Water Tone: #23B8DB / #168FC5 / #0E6C9E\n- Platform Sand Tone: #E7C27B / #DDB77A / #F5DC9E\n- Text & Outlines: Primary Black #050505, Pure White #FFFFFF, Microcopy Charcoal #1F1F1F\n- Subtle background noise: 3.5% opacity SVG fractalNoise filter for authentic printed editorial poster texture.\n\nB. TYPOGRAPHY & GOOGLE FONTS:\n- Montserrat (Weights: 400, 600, 700, 800, 900)\n- Archivo Black (Weight: 400)\n- Space Mono (Weight: 400, 700)\n- Chakra Petch (Weight: 600, 700)\nEmbed link:\n<link href=\"https://fonts.googleapis.com/css2?family=Archivo+Black&family=Chakra+Petch:ital,wght@0,600;0,700;1,700&family=Montserrat:wght@400;600;800;900&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap\" rel=\"stylesheet\">\n\nC. EXACT IMAGE ASSETS:\n1. 3D Character (PAIPAI on Snowboard + floating green monster companion):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509773/4ede3e25-0ad7-46eb-95dd-06495341141b_zzgvpi.png\"\n2. Base Island Platform (Sand beach + turquoise sculpted ocean water cylinder):\n   URL: \"https://res.cloudinary.com/chhwhdhk/image/upload/v1788509700/c0cfd993-d10d-4283-a9cf-6b3b2fbc29dd_j7ie6k.png\"\n\nD. DEPTH & Z-INDEX LAYERING (BACK TO FRONT):\n1. z-[-20]: Atmospheric sky gradient & grain texture overlay.\n2. z-[0]: Giant white blurred background typography \"PAIPAI\" (with filter: blur(8px)), wide spaced subtitle \"K U A I S H O U   C U L T U R E\", and outlined top-right \"KUAISHOU\".\n3. z-[10]: Base island platform with ground ambient shadow.\n4. z-[15]: Three.js WebGL canvas providing soft directional lighting and water shimmer.\n5. z-[20]: Central 3D character and snowboard hovering slightly overlapping the platform top.\n6. z-[30]: Editorial microcopy, lower-left \"#04 /运动派*\", middle-right rotating circular \"KID\" stamp, and lower-right 3-angle orthographic blueprint illustrations.\n7. z-[40]: Top header with PAIPAI mascot face badge and three interactive circular utility controls.\n\n================================================================================\n2. ANIMATION & INTERACTION SPECIFICATIONS\n================================================================================\n\n1. MOUSE PARALLAX (Interactive Depth):\n   Tracks normalized cursor position (-1 to 1):\n   - Background giant text: subtle parallax factor (2px)\n   - Island platform: medium parallax factor (4px)\n   - Central character: strong parallax factor (8px)\n   - Three.js camera: responds smoothly with 0.05 lerp interpolation.\n   - Respects 'prefers-reduced-motion' by disabling all camera and object parallax when active.\n\n2. CHARACTER TRICK ANIMATION:\n   Clicking the character triggers a dynamic carve jump (y: [-22, 10, 0], rotate: [-4, 3, 0]) and plays an interactive audio pop.\n\n3. WATER RIPPLE:\n   Clicking the platform triggers an expanding wave ring animation and plays a synthesized water splash sound.\n\n4. WEB AUDIO SYNTHESIZER:\n   A zero-dependency Web Audio API synthesizer that produces:\n   - Pop tone (440Hz -> 880Hz sine ramp) on clicks.\n   - Water splash tone (320Hz -> 140Hz triangle ramp).\n   - Chime chords (C5, E5, G5, C6 arpeggio) when clicking badges or the sound toggle.\n\n5. ROTATING EDITORIAL STAMP:\n   The middle-right badge features text running around a circle (\"• KUAI INTERESTING DESIGN •\") spinning infinitely at 18 seconds per rotation, with a central faceted KID badge that scales on hover.\n\n================================================================================\n3. EXACT CODE IMPLEMENTATION\n================================================================================\n1. index.html\n2. src/utils/audio.ts\n3. src/components/Background.tsx\n4. src/components/Header.tsx\n5. src/components/CharacterArt.tsx\n6. src/components/IslandPlatform.tsx\n7. src/components/EditorialElements.tsx\n8. src/components/ThreeCanvas.tsx\n9. src/App.tsx"
    }
  },
  {
    id: 'logo-here',
    previewImage: '/assets/template-previews/logo-here.png',
    title: 'LogoHere',
    description: 'Pixel-perfect, high-end hero card section with a curved bottom aurora gradient, micro-stripes pattern, and seamlessly integrated UI elements.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Curved Bottom Aurora Gradient SVG',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/f7e2958a-6b23-48a4-bd88-3acff0fe2a8f',
    githubUrl: 'https://github.com/ui-hub/logo-here',
    previewGradient: 'from-[#b98af0] via-[#8a93f7] to-[#4f7dff]',
    accentColor: '#4f7dff',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '2.8k',
    },
    features: [
      'Curved bottom aurora gradient with diagonal micro-stripes',
      'Gaussian feathered mask for seamless white-to-gradient blend',
      'Responsive navigation bar with dropdown menus & pill buttons',
      'Conversion-optimized email capture with interactive feedback',
      'Monochrome SVG partner logo grid'
    ],
    promptPreview: `Create a pixel-perfect, high-end hero card section with a curved bottom aurora gradient and seamlessly integrated UI elements using modern React (TypeScript) and Tailwind CSS.

### 1. Structural Architecture & Card Dimensions
- **Canvas / Outer Page**:
  - Full-screen centered viewport (\`min-h-screen\`, \`w-full\`, \`flex items-center justify-center\`).
  - Solid pure white canvas: \`#FFFFFF\` (zero gray or cream background tint).
- **Main Glass Card Container**:
  - \`w-[94vw] sm:w-[90vw] md:w-[86vw] max-w-[1140px]\`.
  - \`min-h-[460px] md:min-h-[500px] lg:min-h-[525px]\`.
  - Corner radius: \`rounded-[16px]\`.
  - Base background: Pure White \`#FFFFFF\`.
  - Outer border & shadow: \`border border-slate-200/80 shadow-[0_16px_48px_-12px_rgba(79,125,255,0.14),inset_0_0_0_1px_rgba(0,0,0,0.12)]\`.
  - Overflow: \`overflow-hidden relative flex flex-col justify-between\`.

---

### 2. The Color Gradient & Seamless Feathered Blend
The bottom half of the card features a curved purple-to-blue aurora wash with diagonal micro-stripes that smoothly blends into the pure white top area without any visible cut lines, sharp ridges, or hard strokes.

- **Color Stop Values**:
  - Base 120° diagonal gradient wash:
    - 0%: \`#b98af0\` (Vibrant Lilac / Lavender)
    - 20%: \`#a48af5\` (Soft Violet)
    - 45%: \`#8a93f7\` (Periwinkle Blue)
    - 70%: \`#6f8ffa\` (Cornflower Indigo)
    - 100%: \`#4f7dff\` (Electric Royal Blue)
- **Diagonal Micro-Stripes Pattern**:
  - 45° repeating pattern lines: \`stroke="rgba(255, 255, 255, 0.09)"\` with \`strokeWidth="2"\` at a 14px step interval.
- **Feathered Mask & Seamless Mixing Math**:
  - An absolute SVG overlay (\`viewBox="0 0 1000 500"\`, \`preserveAspectRatio="none"\`).
  - Mask shape path starts high on the edges and dips down right underneath the input field:
    \`d="M -60 130 C 160 170, 270 290, 410 355 C 465 380, 535 380, 590 355 C 730 290, 840 170, 1060 130 L 1060 560 L -60 560 Z"\`
  - Broad Gaussian filter for seamless transition: \`<feGaussianBlur stdDeviation="55" />\`.
  - Overlay radial light wash on \`z-[1]\`:
    \`radial-gradient(ellipse 72% 64% at 50% -4%, #ffffff 0%, #ffffff 42%, rgba(255, 255, 255, 0.88) 60%, rgba(255, 255, 255, 0.45) 80%, rgba(255, 255, 255, 0) 100%)\`
  - Zero stroked borders or hard lines along the curve.

---

### 3. Layout & Typography Specification

#### A. Top Navigation Bar (\`h-[38px] md:h-[42px]\`, \`px-4 sm:px-8 md:px-11\`)
- **Logo**: Text \`"LogoHere"\`, \`font-semibold\`, \`text-[12px] sm:text-[13px]\`, \`text-slate-900\`, \`tracking-tight\`.
- **Center Navigation Links**:
  - Font size: \`text-[10px] sm:text-[10.5px]\`, \`font-normal\`, \`text-slate-600 hover:text-slate-900\`.
  - Links: \`Features\`, \`Solutions\`, \`Case Studies\`, \`Developers ▾\`, \`Company ▾\`, \`Plans\`.
  - Gap: \`gap-3 sm:gap-4 md:gap-5.5\`.
  - Dropdown arrows: 10px \`ChevronDown\` icons from \`lucide-react\`.
- **Right Action Buttons**:
  - \`"Start Free"\` link: \`text-[10px] sm:text-[10.5px]\`, \`text-slate-600 hover:text-slate-900\`.
  - \`"Sign Up"\` button: Solid pill \`bg-slate-900 hover:bg-slate-800 text-white font-medium text-[10px] sm:text-[10.5px] px-3 py-1 rounded-full shadow-xs\`.

#### B. Hero Section Center Content (\`max-w-[580px] mx-auto text-center pt-2 sm:pt-4 md:pt-6\`)
- **Notification Pill Badge**:
  - Text: \`"Hot: Launch websites in moments, not days"\`.
  - Dimensions & styling: \`text-[9.5px] sm:text-[10.5px] text-slate-700 bg-slate-100/90 border border-slate-200/80 px-3 py-0.5 rounded-full inline-flex items-center shadow-xs font-normal mb-2.5 sm:mb-3.5\`.
- **Main Heading (H1)**:
  - Text: \`"Design high-performance websites."\`
  - Font size: \`text-[26px] sm:text-[34px] md:text-[38px] lg:text-[41px]\`.
  - Font weight: \`font-bold tracking-tight leading-[1.12] text-slate-950 mb-2 sm:mb-2.5\`.
- **Subtitle**:
  - Text: \`"Supercharge your business with AI-driven content and templates optimized for conversions."\`
  - Font size: \`text-[10.5px] sm:text-[12px] md:text-[12.5px] text-slate-500 max-w-[430px] mx-auto leading-relaxed mb-4 sm:mb-5 font-normal\`.
- **Email Input & CTA Form**:
  - Floating pill container: \`w-full max-w-[340px] sm:max-w-[360px] h-[34px] sm:h-[36px] bg-white rounded-full border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.06)] pl-3.5 pr-1 flex items-center justify-between mx-auto\`.
  - Input: Placeholder \`"Email address"\`, \`text-[11px] text-slate-800 placeholder:text-slate-400 bg-transparent outline-none flex-1 min-w-0 font-normal\`.
  - CTA Button: \`"Get Started"\`, \`h-[26px] sm:h-[28px] px-3.5 bg-slate-900 hover:bg-slate-800 text-white text-[10px] sm:text-[10.5px] font-medium rounded-full shadow-xs whitespace-nowrap\`.

#### C. Bottom Trust / Partner Logos Row (\`pt-10 pb-7 px-4 sm:px-8 md:px-14 max-w-[880px] mx-auto\`)
- Displayed horizontally across the gradient with \`flex items-center justify-between gap-4 sm:gap-6 overflow-x-auto no-scrollbar\`.
- Typography & icons: \`text-slate-800 font-semibold text-[11px] sm:text-[11.5px] tracking-tight\`, paired with crisp monochrome vector icons:
  1. \`startup\`: Geometric upward chevron badge
  2. \`company\`: Dual overlapping square blocks
  3. \`incubator\`: 4-node circular cluster
  4. \`corporation\`: Diamond with inner white circle
  5. \`institute\`: Concentric double circle
  6. \`associate\`: Radial open circle arc`,
    toolPrompts: {
      cursor: `Create a pixel-perfect, high-end hero card section with a curved bottom aurora gradient and seamlessly integrated UI elements using modern React (TypeScript) and Tailwind CSS.
Include:
1. Glass Container: rounded-[16px] white card with curved bottom aurora gradient (purple-to-blue #b98af0 -> #4f7dff), 45-degree micro-stripes, and feathered Gaussian blur mask (stdDeviation 55).
2. Top Navbar: LogoHere brand, navigation links with Lucide ChevronDown dropdowns, Start Free link, and Sign Up solid pill button.
3. Hero Content: Notification pill badge ("Hot: Launch websites in moments, not days"), H1 "Design high-performance websites.", subtitle, and pill email subscription form.
4. Trust Logos: startup, company, incubator, corporation, institute, and associate monochrome vector logos.`,
      claude: `You are Claude Code, an expert design technologist.
Build the LogoHere high-end hero card section in React, TypeScript, and Tailwind CSS:
- Centered white viewport with glass card container (max-w-[1140px], rounded-[16px])
- Curved bottom aurora gradient (#b98af0 to #4f7dff) with diagonal micro-stripes SVG and feathered mask
- Radial light overlay wash for seamless blending into the white upper area
- Clean top navbar with LogoHere logo, dropdown menus, and pill CTA buttons
- Central hero typography, pill notification badge, and rounded-full email input with Get Started button
- Bottom partner logo strip featuring startup, company, incubator, corporation, institute, and associate`,
      antigravity: `ANTIGRAVITY DIRECTIVE: LOGOHERE HERO CARD SECTION
Objective: Build a pixel-perfect hero card section with a curved bottom aurora gradient and seamlessly integrated UI elements in React, TypeScript, and Tailwind CSS.
Key Specifications:
- Card: rounded-[16px], max-w-[1140px], white base, outer shadow-[0_16px_48px_-12px_rgba(79,125,255,0.14)]
- Gradient: 120-deg wash from #b98af0 through #a48af5, #8a93f7, #6f8ffa to #4f7dff with 45-deg micro-stripes
- Mask: SVG curve path with feGaussianBlur (stdDeviation=55) and radial-gradient white blend
- Navbar: LogoHere logo, links (Features, Solutions, Case Studies, Developers, Company, Plans), Start Free, Sign Up
- Hero: Notification pill, H1 "Design high-performance websites.", email capture form
- Logos: 6 monochrome partner SVG badges across the gradient`,
      lovable: `Create the LogoHere hero card section in React, TypeScript, and Tailwind CSS with curved bottom aurora purple-to-blue gradient, diagonal micro-stripes pattern, feathered mask, top navbar with LogoHere branding, H1 "Design high-performance websites.", rounded email form, and bottom trust logos.`,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: LOGOHERE HERO CARD
1. Curved Mask Geometry: Path "M -60 130 C 160 170, 270 290, 410 355 C 465 380, 535 380, 590 355 C 730 290, 840 170, 1060 130 L 1060 560 L -60 560 Z" with feGaussianBlur stdDeviation="55".
2. Radial Gradient Overlay: radial-gradient(ellipse 72% 64% at 50% -4%, #ffffff 0%, #ffffff 42%, rgba(255, 255, 255, 0.88) 60%, rgba(255, 255, 255, 0.45) 80%, rgba(255, 255, 255, 0) 100%).
3. Micro-Stripes Pattern: 14px step interval at rotate(45 0 0) with stroke="rgba(255, 255, 255, 0.09)" and strokeWidth="2".`
    }
  },
  {
    id: 'sui-overflow',
    previewImage: '/assets/template-previews/sui-overflow.png',
    previewVideo: '/assets/template-previews/sui-overflow.webm',
    title: 'Sui Overflow',
    description: 'Swiss international typographic style hero section with split blueprint grid, procedural paper noise, split register CTA, and floating 3D sticker artwork.',
    category: 'Web3 & FinTech',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Micro-interactions & Technical Grid',
    isPro: false,
    liveDemoUrl: 'https://ai.studio/apps/35e5f01b-025a-48a4-9cff-a16f837fd62b',
    githubUrl: 'https://github.com/ui-hub/sui-overflow-2025',
    previewGradient: 'from-[#F2EFE6] via-[#F2EFE6] to-[#4798FF]',
    accentColor: '#4798FF',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '3.1k',
    },
    features: [
      'Swiss international typographic style with 3-line extra-bold title',
      'Split-column architecture with technical blueprint grid and 1px dividing line',
      'Procedural fractal paper noise overlay with mix-blend-multiply',
      'Custom two-segment split CTA button with technical diagonal dotted arrow',
      'High-resolution 3D sticker composition with soft ambient occlusion shadows'
    ],
    promptPreview: `Generate a pixel-perfect, fully responsive web section inspired by the Swiss international typographic style and the official "Sui Overflow 2025" design, featuring a split layout, procedural paper texture, blueprint technical grid, custom split CTA button, and floating 3D sticker artwork.

---

### 1. DESIGN SPECIFICATIONS & DESIGN TOKENS

#### A. Color Palette
- **Canvas / Background**: #F2EFE6 (warm matte editorial cream / sand).
- **Primary Ink / Typography**: #07182A (deep obsidian midnight navy).
- **Blueprint Grid Lines**: #66AFFF with a 1px solid left dividing line.
- **Button Blue Segment**: #4798FF (hover: #3b82f6).
- **Button Dark Segment**: #07182A (hover: #0c2238).
- **Texture Overlay**: Pure procedural noise overlay with mix-blend-multiply at 3.5% opacity.

#### B. Typography Hierarchy (Font Family: 'Plus Jakarta Sans', system-ui, sans-serif)
1. **Hero Title (H1)**:
   - Stacked into exactly 3 lines: "Sui", "Overflow", "2025".
   - Font Weight: 800 (ExtraBold).
   - Letter Spacing: -0.042em (ultra-tight optical tracking).
   - Line Height: 0.89 (solid, compact editorial leading).
   - Responsive Fluid Font Scale:
     - Mobile (<640px): text-[46px] to text-[52px]
     - Small Tablet / Phablet (640px–767px): text-[64px]
     - Tablet Portrait / Compact Laptop (768px–1023px): text-[50px]
     - Standard Laptop (1024px–1279px): text-[68px]
     - Desktop (1280px–1535px): text-[84px]
     - Ultra-Wide Screens (≥1536px): text-[92px]
2. **Event Date Text**:
   - String: "February-August, 2025"
   - Font Weight: 500 (Medium).
   - Size: 15px on mobile, 17px on tablet, 18px on desktop.
   - Margin: mt-5 sm:mt-7.

#### C. Custom Split CTA Button
- **Architecture**: Single unified interactive button split into two flush segments with rounded-[1px] (sharp editorial radius).
- **Left Segment**:
  - Background: #07182A with white text.
  - Padding: px-6 sm:px-7 py-3.5.
  - Font Size & Weight: 14px (mobile) / 15px (desktop), font-semibold.
  - State: Toggles between "Register" and "Registered" on click.
- **Right Segment**:
  - Background: #4798FF (hover: #3b82f6).
  - Dimensions: Fixed square w-[48px] min-h-[48px].
  - Icon: 18×18 custom SVG with a 45° corner arrow (strokeWidth="2.4" stroke="#07182A") and a diagonal dotted trail of 3 distinct 2.2×2.2px squares located at coordinates (10.5, 6.5), (7, 10), and (3.5, 13.5).
- **Micro-interactions**:
  - Click feedback: active:scale-[0.98]
  - Icon hover animation: group-hover:translate-x-0.5 group-hover:-translate-y-0.5 with transition-transform duration-200.

#### D. Technical Blueprint Grid
- **Desktop/Laptop/Tablet (≥768px)**:
  - Width: Aligned with the right column (w-[48%] lg:w-[46%] xl:w-[45%]).
  - Position: absolute top-0 bottom-0 right-0.
  - Border: 1px solid left dividing line border-l border-[#66AFFF].
  - Pattern: linear-gradient in both axes with cell size 47px 47px.
- **Mobile (<768px)**:
  - Subtle background grid overlay underneath the artwork at opacity-15 with 40px 40px cell size to provide brand continuity without slicing headings.

#### E. 3D Artwork Image Placement & Sizing
- **Image URL**: https://res.cloudinary.com/chhwhdhk/image/upload/v1788586602/0eae34c2-b678-42d8-b9c2-2a73aee6fee1_utbpjf.png
- **Drop Shadow**: Soft ambient occlusion shadow drop-shadow-[0_16px_32px_rgba(7,24,42,0.15)].
- **Responsive Dimensions**:
  - Mobile: max-w-[340px] sm:max-w-[420px], max-h-[48vh] sm:max-h-[54vh], centered below the CTA.
  - Tablet (768px–1023px): max-w-[460px], max-h-[75vh], centered in the right column.
  - Laptop (1024px–1439px): max-w-[540px], max-h-[82vh].
  - Desktop (≥1440px): max-w-[600px], max-h-[82vh].`,
    toolPrompts: {
      cursor: `Generate a pixel-perfect, fully responsive web section inspired by Swiss typographic style and Sui Overflow 2025 using React and Tailwind CSS:
1. Warm sand background #F2EFE6 with SVG fractalNoise paper grain overlay at 3.5% opacity.
2. Left Column: 3-line stacked title "Sui / Overflow / 2025" in #07182A with leading-[0.89], letter spacing -0.042em, date "February-August, 2025", and custom two-part split Register button (#07182A text + #4798FF arrow badge with dotted diagonal trail).
3. Right Column: Technical blueprint grid (47px x 47px) with #66AFFF left border, containing the high-res 3D sticker artwork with ambient drop shadow.`,
      claude: `You are Claude Code, an expert design technologist.
Build the Sui Overflow 2025 hero section in React, TypeScript, and Tailwind CSS:
- Editorial layout: Sand background #F2EFE6 with subtle paper grain texture
- Typography: 3-line stacked title "Sui", "Overflow", "2025" with ultra-tight -0.042em tracking and 0.89 line-height
- Interactive Split CTA: Navy #07182A segment with "Register"/"Registered" toggle paired flush with a 48px square #4798FF segment featuring a custom SVG corner arrow with 3 diagonal square dots
- Technical Blueprint Grid: Right 48% column overlay with border-l border-[#66AFFF] and 47px grid cells
- Floating 3D Artwork: Floating 3D sticker composition with soft drop-shadow`,
      antigravity: `ANTIGRAVITY DIRECTIVE: SUI OVERFLOW 2025 HERO SECTION
Objective: Build a pixel-perfect Swiss typographic split hero section in React, TypeScript, and Tailwind CSS.
Key Specifications:
- Palette: #F2EFE6 (Sand), #07182A (Obsidian Navy), #4798FF (Sui Blue), #66AFFF (Grid)
- Texture: feTurbulence fractalNoise paper grain at 3.5% opacity
- Left: 3-line H1, date, and 2-segment sharp-cornered split Register button
- Right: Technical blueprint grid with 47px spacing and floating 3D sticker composition`,
      lovable: `Create the Sui Overflow 2025 hero section in React and Tailwind CSS featuring a warm sand background (#F2EFE6), 3-line extra-bold typography in deep navy (#07182A), a custom split Register button with technical dotted arrow, and a right-column blueprint grid with 3D sticker graphics.`,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: SUI OVERFLOW
1. Layout Geometry: Left column 52-55% text stage; right column 45-48% technical blueprint stage with border-l #66AFFF.
2. Grid Dimensions: 47px x 47px linear-gradient cells on desktop, 40px on mobile.
3. Typography Math: tracking-[-0.042em], leading-[0.89], 800 weight in Plus Jakarta Sans.
4. Custom SVG Arrow: corner arrow d="M7 3.5H14.5V11" stroke="#07182A" strokeWidth="2.4", dotted trail rects at (10.5,6.5), (7,10), (3.5,13.5).`
    }
  },
  {
    id: 'originkit-hero-24',
    previewImage: '/assets/template-previews/build-with-ui-hub/originkit-hero-24.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/11.webm',
    title: 'Hirefy Glass Globe',
    description: 'Cinematic global-hiring hero with a draggable dot-matrix Three.js globe, two photo-mask hand cutouts sliding in from the edges, floating glass statistic cards, and a staggered glass-morphism nav bar.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Three.js Dot Globe + CSS Mask Hand Reveal',
    isPro: false,
    githubUrl: 'https://github.com/ui-hub/originkit-hero-24',
    previewGradient: 'from-[#101216] via-[#16191F] to-[#00A1DB]',
    accentColor: '#00A1DB',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '2.7k'
    },
    features: [
      'Draggable dot-matrix Three.js globe (d3-geo orthographic land projection, 4,000+ instanced dot markers)',
      'Lat/long graticule grid and continent outline tubes rebuilt as TubeGeometry meshes',
      'Two photo-mask hand cutouts with CSS mask-composite alpha intersection sliding in from opposite edges',
      'Two floating frosted-glass cards: a 95% stat plate and a customer testimonial with avatar',
      'Staggered reveal animation cascade across nav, heading, CTAs, globe, hands and cards',
      'Three responsive stages (phone 402px / tablet 744px / desktop 1280px) driven by ScaleFrame'
    ],
    promptPreview: `Build a cinematic, dark glassmorphism "hire globally" hero section in React 19, TypeScript, and Tailwind CSS, anchored by an interactive Three.js dot globe and two photo-mask hand cutouts that slide in from the frame edges.

================================================================================
1. DESIGN TOKENS
================================================================================
- Canvas / Background: #101216 (near-black slate)
- Globe Ocean: #101216 (matches canvas, so the sphere reads as a void)
- Accent (globe dots, outline, graticule): #00A1DB (cyan)
- Glass Surface: rgba(255,255,255,0.1) border, backdrop-blur-sm
- Secondary Button Fill: #252525
- Primary Button Fill: #F0F0F0 with a top-down white gloss overlay
- Text: #FFFFFF primary, rgba(255,255,255,0.7) secondary
- Typography: "Helvetica Neue", Helvetica, Arial, sans-serif (system stack; no webfont download)

================================================================================
2. LAYOUT — three responsive stages
================================================================================
Each stage is a fixed-width frame scaled to fit its container by a ScaleFrame
component (transform: scale(clientWidth / frameWidth), transformOrigin: "top left",
outer height set to inner.offsetHeight * scale).

- Phone:   402 x 836   visible below 640px
- Tablet:  744 x 994   visible 640px – 1279px
- Desktop: 1280 x 913  visible at 1280px and up

Backdrop image swaps by the same breakpoints: bg.png / bg-ipad.png / bg-desktop.png.
Backdrops are absolutely positioned, object-cover, pointer-events-none, and must
size with the stage height (h-full) — never min-h-screen, which would escape the
scaled stage.

================================================================================
3. NAVIGATION (desktop only, 90px tall, bottom hairline rgba(255,255,255,0.18))
================================================================================
- Wordmark "Hirefy": 32px, tracking -0.96px, line-height 1.15
- "Get started" pill on the right
- Centered link row (Home / Pricing / About / Tools): 17px, gap 28px,
  absolutely centered with left-1/2 + -translate-x-1/2 + -translate-y-1/2

Get started pill: rounded-[999px], padding 20px 24px, 16px text, tracking -0.32px,
text #060E08. Two stacked overlays:
  - a linear-gradient(180deg, rgba(255,255,255,0.33) 0%, rgba(255,255,255,0) 100%)
    gloss layer over a solid rgb(240,240,240) fill
  - an inset ring: shadow-[inset_0px_1px_1px_0px_white,inset_0px_-1.5px_0px_0px_rgba(0,0,0,0.1)]

================================================================================
4. HEADING BLOCK (desktop: left 417px, top 144px, width 446px, centered)
================================================================================
- H1 "Build Your Global Team. Effortlessly." — 48px / line-height 55px /
  tracking -1.92px, centered, width 446px
- Subcopy: 16px / line-height 1.5 / rgba(255,255,255,0.7), "Hire exceptional
  talent across 180+ countries, automate compliance, and manage international payroll."
- CTA row gap 12px: "Get started" pill + "Book a Call" pill
  (Book a Call: bg #252525, border rgba(255,255,255,0.1), 16px/1.15, tracking -0.32px)

================================================================================
5. THE GLOBE (Three.js, raw — not react-three-fiber)
================================================================================
Mounted at desktop left 431px / top 448px, 418 x 420, border-radius 999px, overflow clip.

- geoEquirectangular + geoPath from d3-geo project Natural Earth 50m land GeoJSON
  into path commands; the raw @[ML] command stream is parsed into points and
  swept into TubeGeometry continent outlines.
- Land is rasterized to a 2048x1024 offscreen canvas, read back with
  getImageData, and sampled per dot to keep only land markers.
- Dots: SphereGeometry(0.01 * dotSizeMultiplier, 4, 4) instanced through
  InstancedMesh, one Matrix4 per marker placed by
  latLngToPosition(lat, lng) = (cos(lat)sin(lng), sin(lat), cos(lat)cos(lng)).
- Density 8 maps to a base angular step of dotSpacing * 0.08, divided by
  max(0.3, cos(lat)) so dot density stays visually even poleward.
- Graticule: latitude and longitude tubes every 15 degrees, 64 segments each.
- Camera: PerspectiveCamera 50deg, positioned at z = 2.5 / scaleMultiplier
  (scale 9.7), sphere radius = scaleMultiplier.
- Renderer: antialias, alpha, srgb output color space, pixelRatio capped at 2.
  The canvas is appended hidden (opacity 0, visibility hidden) and only faded in
  once the land fetch resolves, so there is no flash of an empty sphere.
- Interaction: pointerdown + document-level pointermove rotates the globe via a
  Raycaster; stopOnHover pauses auto-rotation while the cursor is over the
  sphere. Rotation is lerped toward the target each frame with a velocity decay
  term, and the rAF loop parks itself once motion settles.
- Cleanup: cancel the rAF, remove both canvas listeners, disconnect the
  ResizeObserver, dispose the renderer, and remove the canvas from the DOM.

================================================================================
6. HAND CUTOUTS (CSS mask-composite alpha intersection)
================================================================================
Each hand is one shared hands.png, positioned with a negative percentage
offset, then clipped by intersecting two mask layers:

  maskImage: url("<mask>.svg"), <linear-gradient edge fade>
  maskMode: "alpha"
  maskComposite: "intersect"
  maskSize: "<maskSize>", 100% 100%

The linear-gradient fades the outer 18% of the hand to transparent so it
dissolves off the frame edge instead of ending on a hard line:
  from left:  linear-gradient(to right,  transparent 0%, #000 18%, #000 100%)
  from right: linear-gradient(to left,   transparent 0%, #000 18%, #000 100%)

Desktop placement:
  - Top hand    from right: left 794px, top 269.169px, 486 x 374.664,
                mask desk-mask-top.svg,    image offset left -97.68% / top -17.2% / 197.68% w / 170.95% h
  - Bottom hand from left:  left 0,     top 592.398px, 443 x 420.85,
                mask desk-mask-bottom.svg, image offset left -15.3% / top -63.32% / 232.73% w / 163.32% h

Entry: 900ms cubic-bezier(0.16, 1, 0.3, 1), translating in from translateX(-30%)
or translateX(30%) while fading from opacity 0.

================================================================================
7. GLASS CARDS
================================================================================
Shared shell: absolute flex-col items-start, overflow-clip,
border rgba(255,255,255,0.1), backdrop-blur-sm. Inside sits a blurred
301x166px "plate" (blur 20px, bg rgba(255,255,255,0.1), backdrop-blur 2px)
centered with -translate-x-1/2 -translate-y-1/2, which is what produces the
soft light bloom behind the card content.

Card A — stat plate: desktop left 339px / top 504px, 169 wide, 16px padding,
  rounded 6px, gap 4px.
  "95%" 20px bold italic, then "Faster Global Hiring" 14px at 70% opacity.

Card B — testimonial: desktop left 803px / top 685px, 246 wide, 14px padding,
  rounded 6px, gap 16px, border-width 0.788px.
  Quote 14px: "We expanded into 12 new markets in under 60 days without hiring."
  Then a 32px avatar with a 6px gap to a two-line byline:
  "Sarah Kim" 12px bold italic, "VP People at NovaTech" 12px at 70% opacity.

================================================================================
8. REVEAL CASCADE
================================================================================
Staggered opacity/translateY reveals at 300ms cubic-bezier(0.215, 0.61, 0.355, 1):
  0ms nav · 80ms heading · 160ms subcopy · 240ms CTA row · 320ms globe
  360ms top hand · 400ms card A · 440ms bottom hand · 480ms card B

Honour prefers-reduced-motion: collapse every duration to 1ms and drop all
transforms so the section renders in its final state instantly.`,
    toolPrompts: {
      cursor: `/* Cursor AI Rules: Hirefy Glass Globe Hero (UI HUB Hero 24) */
/* Stack: React 19, TypeScript, Tailwind CSS, three, d3-geo */

Build a dark glassmorphism hero on a #101216 canvas, framed at 1280x913:

1. Nav: 90px tall, bottom hairline rgba(255,255,255,0.18), "Hirefy" wordmark at
   32px/-0.96px tracking, centered Home/Pricing/About/Tools row at 17px with
   28px gap, "Get started" pill on the right (rounded-[999px], #F0F0F0 fill,
   top-down white gloss gradient, inset white top highlight, text #060E08).
2. Heading: left 417px top 144px, width 446px, centered. H1 "Build Your Global
   Team. Effortlessly." 48px/55px tracking -1.92px; subcopy 16px/1.5 at 70%
   white; CTA row gap 12px with a #252525 "Book a Call" pill beside the pill CTA.
3. Globe: 418x420 border-radius-full overflow-clip at left 431px top 448px.
   Raw Three.js. Project Natural Earth land GeoJSON with d3-geo
   geoEquirectangular + geoPath, parse the path command stream into points,
   sweep continent outlines as TubeGeometry, rasterize land to a 2048x1024
   offscreen canvas and keep only land dots. InstancedMesh dots sized
   0.01 * dotSizeMultiplier, graticule tubes every 15 degrees, PerspectiveCamera
   at z = 2.5 / 9.7. Fade the canvas in only after the land fetch resolves.
   Raycast-hover pauses auto-rotation; pointer-drag rotates it.
4. Hands: one shared hands.png per hand, clipped by intersecting an SVG mask
   with an edge-fade linear-gradient (maskComposite "intersect", maskMode
   "alpha"). Top hand enters from the right at left 794px top 269.169px
   486x374.664; bottom hand from the left at left 0 top 592.398px 443x420.85.
   Both 900ms cubic-bezier(0.16, 1, 0.3, 1) sliding in from +/-30% X.
5. Glass cards: backdrop-blur-sm over border rgba(255,255,255,0.1), each with a
   blurred 301x166px white plate centered behind the content. A 169px stat card
   at left 339px top 504px ("95%" + "Faster Global Hiring") and a 246px
   testimonial card at left 803px top 685px (Sarah Kim / VP People at NovaTech).
6. Reveals stagger at 0/80/160/240/320/360/400/440/480ms, 300ms
   cubic-bezier(0.215, 0.61, 0.355, 1). Collapse to 1ms and drop transforms
   under prefers-reduced-motion.`,
      claude: `You are Claude Code, an expert design technologist and frontend engineer.
Build the "Hirefy" global-hiring hero section in React 19, TypeScript, Tailwind CSS,
and raw Three.js (plus d3-geo) — matching a dark, cinematic glassmorphism design:

- Canvas #101216 with a 1280x913 desktop stage (plus 402/744 phone/tablet stages
  scaled to fit their containers).
- 90px glass nav: "Hirefy" wordmark, centered Home/Pricing/About/Tools links, and a
  gloss-topped "Get started" pill.
- Centered heading block: "Build Your Global Team. Effortlessly." at 48px with
  -1.92px tracking, 16px 70%-white subcopy, and Get started + Book a Call CTAs.
- An interactive dot-matrix globe: d3-geo projects Natural Earth land GeoJSON,
  TubeGeometry draws the continent outlines and a 15-degree graticule, and an
  InstancedMesh renders land-only dot markers placed by lat/lng. Auto-rotates,
  pauses on hover, and is draggable. The canvas stays hidden until land data
  resolves, then fades in.
- Two photo-mask hand cutouts that slide in from opposite edges, each clipped by
  intersecting an SVG alpha mask with an edge-fade linear-gradient so the hands
  dissolve off the frame rather than cutting hard.
- Two frosted glass cards, each with a blurred white plate behind the content: a
  "95% Faster Global Hiring" stat and a 12-new-markets testimonial from Sarah Kim.
- Staggered reveal cascade at 0-480ms, fully disabled under prefers-reduced-motion.`,
      antigravity: `[Antigravity Agent Blueprint]
Task: Deploy the "Hirefy Glass Globe" hero section in a React 19 + Vite codebase.

Tech Stack: React 19, TypeScript, Tailwind CSS, three (raw WebGL), d3-geo, Lucide.

Objective: reproduce a #101216 glassmorphism hero where an interactive dot globe
is framed by two mask-composited hand cutouts and two blurred glass cards.

Key Specifications:
- Stage: 1280x913 desktop, 744x994 tablet, 402x836 phone, each scaled by
  clientWidth / frameWidth with transformOrigin "top left"
- Backdrops: object-cover absolute images swapped at 640px and 1280px
- Nav: 90px, hairline rgba(255,255,255,0.18), centered link row, gloss pill CTA
- Type: H1 48px/55px tracking -1.92px; body 16px/1.5 at 70% white
- Globe: d3-geo geoEquirectangular projection, TubeGeometry continent outlines,
  15-degree graticule, InstancedMesh land dots, PerspectiveCamera z = 2.5/9.7,
  raycast hover pause, pointer drag, deferred canvas fade-in
- Hands: maskComposite "intersect" + maskMode "alpha" over an edge-fade gradient,
  900ms cubic-bezier(0.16, 1, 0.3, 1) from +/-30% X
- Cards: backdrop-blur-sm, rgba(255,255,255,0.1) border, blurred 301x166 plate
- Motion: 0/80/160/240/320/360/400/440/480ms cascade, 300ms
  cubic-bezier(0.215, 0.61, 0.355, 1), reduced-motion collapse to 1ms`,
      lovable: `Create a dark glassmorphism hero section for a global-hiring product called "Hirefy", using React, Tailwind CSS, and Three.js.

Include:
1. A #101216 canvas with a 90px transparent nav bar — "Hirefy" wordmark, centered Home / Pricing / About / Tools links, and a glossy white "Get started" pill.
2. A centered headline "Build Your Global Team. Effortlessly." with a short muted sub-paragraph and two rounded pill buttons.
3. An interactive circular dot globe that users can drag and spin, drawn as glowing cyan #00A1DB dots over land masses, with a faint latitude/longitude grid and a dark sphere behind it.
4. Two realistic hands reaching in from the left and right edges, softly fading out where they meet the frame border.
5. Two frosted glass cards floating over the scene: one showing "95% Faster Global Hiring", the other a short customer quote with a round avatar and the name "Sarah Kim".
6. Everything fading and sliding in gently on load in a staggered sequence, and respecting the user's reduced-motion preference.`,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: HIREFY GLASS GLOBE HERO

1. Stage Geometry:
   - Desktop 1280 x 913, tablet 744 x 994, phone 402 x 836.
   - ScaleFrame: scale = clientWidth / frameWidth, transformOrigin "top left",
     outer height = inner.offsetHeight * scale. Breakpoints 640px and 1280px
     expressed as Tailwind arbitrary variants (min-[640px]:, min-[1280px]:).
2. Backdrop Rules: absolute inset, h-full (never min-h-screen — it escapes the
   scaled stage), object-cover, pointer-events-none, swapped per breakpoint.
3. Typography Math:
   - H1 48px / leading 55px / tracking -1.92px, centered, width 446px,
     offset left 417px top 144px.
   - Subcopy 16px / leading 1.5 / rgba(255,255,255,0.7).
   - Wordmark 32px / 1.15 / -0.96px. Nav links 17px / 1.15, gap 28px.
   - Button label 16px / 1.15 / -0.32px.
4. Globe Projection:
   - Projection: d3-geo geoEquirectangular; path generator geoPath().projection().
   - Land mask: 2048 x 1024 offscreen canvas, getImageData, isOnLand when
     red channel > 128 at x = round(((lng+180)/360) * 2048), y from 90-lat.
   - Marker placement: latLngToPosition = (cos(lat)sin(lng), sin(lat),
     cos(lat)cos(lng)) scaled by globeRadius.
   - Dot angular step: baseStep = dotSpacing * 0.08; lngStep = baseStep /
     max(0.3, cos(lat)); dot radius = 0.01 * dotSizeMultiplier.
   - Graticule: 15-degree spacing, 64 segments per line, tube radius
     (gridWidth/10) * 0.01. Continent outline tube radius (outlineWidth/10)*0.01.
   - Camera: fov 50, distance 2.5 / scaleMultiplier, scale 9.7.
5. Hand Mask Intersection:
   - maskImage = url("<mask>"), <edge-fade>; maskMode "alpha";
     maskComposite "intersect"; maskSize "<w> <h>", 100% 100%.
   - Edge fade stops: transparent 0%, #000 18%, #000 100%.
   - Desktop top hand: 486 x 374.664 at (794, 269.169), image offset
     (-97.68%, -17.2%) at 197.68% w / 170.95% h.
   - Desktop bottom hand: 443 x 420.85 at (0, 592.398), image offset
     (-15.3%, -63.32%) at 232.73% w / 163.32% h.
6. Glass Card Shell:
   - Blur plate 301 x 166, blur 20px, rgba(255,255,255,0.1), backdrop-blur 2px,
     centered with -translate-x-1/2 -translate-y-1/2.
   - Stat card 169 wide at (339, 504), padding 16px, radius 6px, gap 4px.
   - Testimonial card 246 wide at (803, 685), padding 14px, radius 6px, gap 16px,
     border-width 0.788px, avatar 32px, gap 6px, byline 12px/1.3.
7. Reveal Timeline (300ms cubic-bezier(0.215, 0.61, 0.355, 1), translateY 12px):
   0 nav, 80 H1, 160 subcopy, 240 CTA, 320 globe, 360 top hand, 400 stat card,
   440 bottom hand, 480 testimonial card.
8. Hand Entry (900ms cubic-bezier(0.16, 1, 0.3, 1)):
   left hand from translateX(-30%), right hand from translateX(30%), both to 0
   with opacity 0 -> 1.
9. Reduced Motion: all animation durations collapse to 1ms and every
   transform resolves to none.`
    }
  },
  {
    id: 'visionary-orb-hero',
    previewImage: '/assets/template-previews/build-with-ui-hub/visionary-orb-hero.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/build withe UI HUB 2.webm',
    title: 'Visionary',
    description: 'Cinematic wellness hero on a deep obsidian stage: a dusty-rose particle orb cradled in a photographic hand under a single top-center horizon filament, with editorial serif typography, a floating glass nav and a static frosted recommendation card.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Tailwind CSS',
    animation: 'Three.js Instanced Orb + Idle Auto-Rotate + Drag Throw + Screen-Space Cursor Void + Click Scatter Burst',
    isPro: false,
    githubUrl: 'https://github.com/ui-hub/visionary-orb-hero',
    codeUrl: 'https://ai.studio/apps/27229b83-8bd6-47c4-bca5-f87b54d916e3',
    previewGradient: 'from-[#080305] via-[#1A0B10] to-[#E2B4BD]',
    accentColor: '#E2B4BD',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '1.4k'
    },
    features: [
      'Instanced Three.js orb — 8,500 Fibonacci-distributed spheres with additive blending, shaded on a three-stop #FFF0F3 to #C27586 depth ramp through sphereColor',
      'Screen-space hover void ported from the Interactive Background Particle Sphere: every particle is projected into canvas pixels and, if it lands within cursorRadiusUI px of the pointer on the camera-facing hemisphere (worldPos.z > 0), it is pushed radially away in the view plane, so the pointer carves a soft void instead of swelling the surface',
      'Cursor physics: displacement is bled off by friction (0.94) and a spring return (0.015 x speed) per frame, exactly as the Particle Sphere does, so the void relaxes smoothly when the pointer leaves',
      'Click scatter — a one-shot radial velocity burst inside 1.5 x the sphere radius that decays by 0.95 per frame, integrated as velocity with friction so the orb settles softly',
      'Idle rotation where speed advances the target yaw every frame, a 0.94 velocity decay carries the throw momentum, and smoothing sets how fast the mesh chases the target orientation',
      'Drag to spin with throw momentum, pointer capture, and a smoothing-driven lerp plus velocity decay',
      'Frosted glass nav and a static recommendation card with toggleable habits, a live completed counter and a pulsing Live Sync dot'
    ],
    promptPreview: `Build a cinematic, editorial wellness hero on a deep obsidian stage in React 19, TypeScript, Tailwind CSS and raw Three.js, anchored by a particle orb cradled in a photographic hand cutout.

================================================================================
1. DESIGN TOKENS
================================================================================
- Stage / Background: #080305
- Accent (orb tint, horizon filament, "✦" wordmark, card tags): #E2B4BD
- Orb depth ramp: #FFF0F3 (top highlight) → #E2B4BD (equator) → #C27586 (base)
- Card surface: rgba(20,8,12,0.75) fill, rgba(226,180,189,0.18) border, backdrop-blur 20px
- Text: #FFFFFF headings, slate-300/85 body, slate-400 meta
- Typography: "Cormorant Garamond" serif display, "Plus Jakarta Sans" for everything else

================================================================================
2. STAGE
================================================================================
- Root: relative, w-full, overflow-hidden, height 720px, background #080305, flex flex-col
  justify-between, text-white, with selection:bg-[#E2B4BD]/30 selection:text-white.
- Horizon filament: a centered horizontal rule 240/300/360px wide and 3px tall with a
  linear-gradient(90deg, transparent, rose, #FFFFFF, rose, transparent) fill and a stacked
  box-shadow of 0 0 14px #FFFFFF, 0 0 28px #E2B4BD, 0 0 55px rgba(226,180,189,0.8),
  0 0 85px rgba(183,109,126,0.5). This is the single brightest element on the stage.
- Light curtain: directly under the filament, 260/320/380px wide by 280px, blur-2xl, opacity
  0.8, radial-gradient(ellipse at 50% 0%, rgba(255,235,240,0.85), rgba(226,180,189,0.5) 35%,
  rgba(183,109,126,0.15) 65%, transparent 85%).
- Soft cone: 300/380/440px wide by 288px, blur-[70px], opacity 0.4, pulled up with -mt-20, to
  give the beam atmospheric falloff.
- Ambient washes: 580/720px radial at top 32% (rose 0.3 → transparent 72%, blur 95px), plus a
  620x480px lower pool at top 65% (rose 0.22 → transparent 80%, blur 100px).
- Film grain: a 24px radial dot grid at 1px, opacity 0.03, mix-blend-overlay.
- Edge vignette: radial-gradient(circle at 50% 50%, transparent 45%, rgba(8,3,5,0.8) 85%,
  #080305 100%). Do not add a separate bottom vignette.

================================================================================
3. THE ORB (Three.js, raw — not react-three-fiber)
================================================================================
Self-contained in the same file so the single-file code viewer can ship the exact source.
Call it as: particlesCount 8500, particleScale 4.0, speed 22, scale 16.9, drag true,
dragSpeed 6, smoothing 7.5, cursorOn true, cursorRadiusUI 75, cursorStrengthUI 12,
clickForce 6, sphereColor "#E2B4BD".

- 8,500 spheres in a single THREE.InstancedMesh inside a rotating THREE.Group.
- Camera and sizing are deliberately plain: PerspectiveCamera(45, aspect, 0.1, 1000)
  with camera.position.z = 24, and sphereRadius = scale * 0.45. There is NO overflow
  canvas and NO FOV compensation: the renderer is sized to the container exactly, so
  the box stays an honest proxy for the orb's on-screen size.
- Renderer: WebGLRenderer({ canvas, alpha, antialias, powerPreference
  "high-performance" }) then setSize(width, height) and setPixelRatio(
  min(devicePixelRatio, 2)).

There are no UI-to-internal value maps here. Every knob is used at face value:

  sphereRadius        = scale * 0.45
  particleSize        = particleScale * 0.055
  dampingSpeed        = min(0.15, max(0.03, 1 / (smoothing + 1)))   0.118 at 7.5
  speedN              = speed / 10
  cursorRadius        = clamp(cursorRadiusUI, 0, 600) px on the canvas
  cursorStrength      = min(1, max(0, cursorStrengthUI / 10)) * 15
  drag factor         = (dragSpeed * 0.001) / max(1, smoothing * 0.2)
  clickPush           = clickForce * 0.2
  idle yaw            += speed * 0.0001 per frame
  velocity decay      *= 0.94 per frame
  friction            *= 0.94 ^ deltaFactor per frame
  return              *= (1 - 0.015 * speedN * deltaFactor)
  scatter decay       *= 0.95 ^ deltaFactor per frame
- Fibonacci sphere, golden-angle spiral:
    phi   = acos(-1 + (2 * i) / count)
    theta = sqrt(count * PI) * phi
    posX  =  cos(theta) * sin(phi) * R
    posY  =  sin(theta) * sin(phi) * R
    posZ  =  cos(phi) * R
- Geometry: SphereGeometry(particleSize * 0.16, 6, 6). At 8.5k instances of sub-pixel
  dots, 6x6 segments is indistinguishable from 8x8 and saves a large triangle count.
- Material: MeshBasicMaterial({ color: 0xffffff, blending: AdditiveBlending,
  transparent: true, opacity: 0.95 }).
- Per-instance color via an InstancedBufferAttribute of count*3 floats: map normalized
  height t = (base.y / R + 1) / 2 onto the three-stop ramp with linear interpolation
  between adjacent stops, from #C27586 (base) through sphereColor at the equator to
  #FFF0F3 (top highlight). There is no extra accent lerp: sphereColor IS the core.

================================================================================
4. ORB INTERACTION
================================================================================
This orb mixes two timing regimes. The idle rotation / drag / throw forces are bare
per-frame constants applied in a single unconditional rAF loop that never parks —
deliberately tuned against 60fps. The cursor physics, however, IS delta-normalized,
ported straight from the Interactive Background Particle Sphere: it multiplies by
deltaFactor = min(3, dt / (1000 / 60)) so the void feels the same at 60Hz and 120Hz.
Do not "fix" the rotation constants with an elapsed-time divisor unless you also add
loop parking, because the two changes interact.

State, in group-local space:
  basePositions[]      the untouched Fibonacci lattice, never mutated
  displacements[]      the live offset applied on top of base
  scatterVelocities[]  click burst energy, integrated then decayed

- 1. HOVER VOID — screen-space, ported from the Interactive Background Particle
  Sphere. The pointer is tracked in canvas pixels (clientX - rect.left). Each frame,
  per particle, build the current local position base + displacement, apply
  group.matrixWorld to get world space, then project it with camera.project() to
  canvas pixels:
    screenX = (ndc.x * 0.5 + 0.5) * width
    screenY = (-ndc.y * 0.5 + 0.5) * height
  If that pixel is within cursorRadius of the pointer AND worldPos.z > 0 (front
  hemisphere only, so the back layer keeps rotating untouched):
    force        = (cursorRadius - dist) / cursorRadius
    angle        = atan2(cursorY - screenY, cursorX - screenX)
    repulsion2D  = force * cursorStrength * speedN * deltaFactor
    worldRepulse = cameraRight * (-cos(angle) * repulsion2D * 0.01)
                 + cameraUp    * ( sin(angle) * repulsion2D * 0.01)
    localRepulse = worldRepulse * inverse(group.matrixWorld)
    displacement += localRepulse
  cameraRight / cameraUp are the camera matrix's 0th / 1st columns, normalized. The
  push is radial in the view plane, so the pointer carves a soft void rather than
  swelling the surface. cursorRadius = clamp(cursorRadiusUI, 0, 600) px and
  cursorStrength = min(1, max(0, cursorStrengthUI / 10)) * 15.
- 2. CLICK SCATTER — a one-shot radial velocity burst on pointerdown. localCursor
  comes from raycasting the pointer's NDC against the z = 0 plane and converting it
  to group-local space with group.worldToLocal. For every particle whose squared
  distance to that local cursor is under 1.5 * sphereRadius squared (dist floored at
  0.1 so the direction stays finite):
    scatterVelocity += normalize(base - localCursor) * (clickForce * 0.2)
  It is integrated as velocity, not position.
- 3. CURSOR PHYSICS — Particle Sphere's friction + spring, applied to displacement
  every frame (even with the pointer gone):
    displacement *= 0.94 ^ deltaFactor
    displacement *= 1 - 0.015 * speedN * deltaFactor
    displacement += scatterVelocity * (deltaFactor * 0.1)
    scatterVelocity *= 0.95 ^ deltaFactor
    scatterVelocity *= 1 - 0.015 * speedN * deltaFactor
  Because the hover push and the click scatter share the same return, the two relax
  smoothly and cannot fight each other into a jitter.
- 4. IDLE ROTATION — every frame while NOT dragging, target.y += speed * 0.0001 and
  velocity *= 0.94, then target.x += velocity.x and target.y += velocity.y, so a
  thrown flick coasts. The visible mesh eases toward the target at
  dampingSpeed = min(0.15, max(0.03, 1 / (smoothing + 1))) = 0.118 at smoothing 7.5.
- Drag: on pointermove while dragging, with
  factor = (dragSpeed * 0.001) / max(1, smoothing * 0.2):
    target.y += dx * factor;  target.x += dy * factor
    velocity.x  = dy * factor; velocity.y = dx * factor
  There is no ±90 degree pitch clamp here and no event-timing normalisation; the
  momentum comes from reusing the per-frame delta as the next frame's velocity.
- PERFORMANCE:
  * One pass per frame over the three arrays, writing each instance matrix
    directly with a reused Matrix4. Never call .clone() in the loop.
  * Reuse scratch Vector3s (cameraRight, cameraUp, worldPos, projectedVec,
    localRepulsion) and a scratch Matrix4 for the inverse; recompute the camera
    columns and the inverse group matrix ONCE per frame, not per particle.
  * Compare squared screen distances and only sqrt() inside the radius, which is
    what keeps the projection test cheap across 8,500 particles.
  * Hoist cursorRadius, cursorStrength, speedN and dampingSpeed out of the loop.
- Cleanup must cancel the rAF, remove the window resize listener and all five canvas
  listeners, dispose the geometry, the material and the renderer.
- Resize: on window resize, update camera.aspect, call updateProjectionMatrix, and
  renderer.setSize. There is no ResizeObserver.

================================================================================
5. HAND CUTOUT
================================================================================
- The orb and the hand are ONE bottom-anchored flex column, not two independently
  positioned elements. A relative max-w-[440px] column, children centred, holds the
  orb box then the hand, so the overlap is a single number you can reason about.
- Orb box: a fixed 325 x 325 square, z-20, marginBottom -60. Because the column is
  bottom-anchored, that overlap moves the orb DOWN without ever moving the hand container
  (which stays y 380 -> 680). The projected diameter as a fraction of the box is
  tan(asin(R / 24)) / tan(22.5 degrees) with R = scale * 0.45, so scale IS the size knob
  and the box stays an honest proxy. CRITICAL: the component's own default of 9 is only
  41.3% of the box (134.3px), which would leave the orb floating 35px clear of the palm,
  so this hero passes 16.9 to get the 262px the composition needs:
    scale 9.0  ->  R 4.050 -> 134.3px = 41.3% of the box   (props default, too small here)
    scale 16.9 ->  R 7.605 -> 262.0px = 80.6% of the box   (this hero)
  To re-target a different box size, solve scale from that ratio rather than resizing
  the box. Note the ratio is NON-LINEAR in scale, so iterate: R is linear in scale but
  asin(R / 24) is not.
- The column is lifted STAGE_LIFT 40px off the stage floor. This is safe because the
  hand photo is masked to fully transparent by 76% of its own box and its visible
  content already ended near y 608, so lifting moves the wrist fade up instead of
  exposing a cut-off forearm.
- Hand container: fixed height 300px, z-10, w-full, with the img filling it as
  h-full w-full object-contain object-bottom. Fixing the container height is what makes
  the overlap predictable regardless of the source image's aspect ratio.
- Fade the wrist with [mask-image:linear-gradient(to_bottom,black_76%,transparent_99%)]
  on the img wrapper, plus a separate 80px linear-gradient(to top, #080305 25%, transparent)
  div on top so the blend is not itself masked away.
- brightness-105 contrast-105 and a drop shadow tinted to the accent.
- The decorative corona ring (363px), the ambient wash behind the pair (390px), the
  top spotlight ray (260x173) and the core highlight (191px) are all sized as
  multiples of the 325px orb box — rescale them with the orb, never independently.

Resulting geometry inside the fixed 1280x720 preview stage:
  hand container  y 380 -> 680   (bottom-anchored, so ORB_OVERLAP never moves it)
  orb box         y 115 -> 440
  sphere          262.0px, centre y 277.5, so y 147 -> 409
  nestle          the sphere's lowest 28.6px sit inside the hand container
  sphere          x 509 -> 771   (headline text ends at 456, card starts at 970)
  nav bottom      y 56, leaving a 59px gap down to the orb box
  light cone      y 171 -> 459, falling across the orb's upper 262px
The canvas is exactly the 325px box with no overflow, and the hover void is now a
screen-space push of up to roughly cursorRadius px (75px here) away from the pointer,
so a pointer near the silhouette edge can push front-layer particles past the 162.5px
half-box and clip them. That is the trade-off of matching the Interactive Background
Particle Sphere, which hides the same push under a 2.5x overflow canvas. Keep
cursorRadiusUI comfortably under the half-box and re-check this if you raise
cursorStrengthUI or cursorRadiusUI rather than assuming headroom.
The recommendation card sits on the right at mb-48 under the main's 48px bottom padding, so
its bottom edge is y 480 and it clears the sphere by 199px horizontally. Do not let the
sphere drop below y ~480 or past x 460/960, or it will collide with the headline, the HUD
card, or the stage's clip.

================================================================================
6. NAVIGATION (top bar, pt-6, px-6/10/14, z-30)
================================================================================
- Not a single floating pill. A three-part bar: brand left, glass link pill center, actions right.
- Left: "✦" in #E2B4BD with a 45deg group-hover rotation and a glow text-shadow, then
  "Visionary" in white.
- Center: hidden below md, then a rounded-xl pill of bg-white/[0.04], border-white/[0.08],
  backdrop-blur-md holding Home / Service / Product / About Us at 12px. The active link gets
  bg-white/[0.08], a rose glow, aria-current="page", and local state so it actually switches.
- Right: "Sign in" as a bordered ghost button, then "Join" as a solid white button with
  text #080305 and a white glow, shrinking to scale-95 on active.

================================================================================
7. HEADLINE BLOCK (bottom-left, lg:w-7/12, pointer-events-none wrapper)
================================================================================
- Push it down with mt-auto and a 40/56/64px bottom margin; the orb owns the center.
- H1 "Your Everyday" then a line break then italic "Wellness Partner". Only "Wellness" is
  italic — "Partner" stays roman. 34px base, 44px at sm, 54px at lg, leading 1.1, font-serif.
- Subcopy at 13.5/14.5px, leading 1.72, slate-300/85, max-width 400px, 20px above: "Stay on
  top of your health with a trusted partner by your side—track habits, monitor progress, and
  receive personalized guidance for a balanced, healthier life every day."
- Partner strip: 32px above, a border-t border-white/[0.08] top rule, then five inline
  "glyph + name" pairs — Typely, Framex, Webora, Logiqo, Designo — with the glyph in #E2B4BD
  and the name sliding slate-400 → white on hover.

================================================================================
8. RECOMMENDATION CARD (static, 210/230px, right column below lg, centered below it)
================================================================================
- rounded-2xl, p-4, bg rgba(20,8,12,0.75), border rgba(226,180,189,0.18), backdrop-blur 20px,
  box-shadow 0 8px 32px rgba(0,0,0,0.5) plus an inset 1px white top highlight.
- IMPORTANT: the card is deliberately static. It must NOT translate, rotate or parallax in
  response to the pointer. Only its checkboxes toggle.
- Header: a rose Sparkles badge, the word "Recommendation", and a live "{completed}/{total}"
  counter in font-mono tabular-nums on the right.
- Three rows, each a role="checkbox" button with aria-checked: a lucide icon
  (Footprints / Droplets / Moon), the label, and a CheckCircle2 or hollow Circle on the right.
  A completed label gets line-through plus reduced opacity.
- Use Tailwind v4 named groups — group/item on the button and group-hover/item: on its children
  — so hovering one row does not light up the others.
- Footer: a pulsing 6px rose dot with "Live Sync", and "Today" right-aligned.

================================================================================
9. TYPOGRAPHY
================================================================================
- index.css uses @import "tailwindcss" with no @config, so tailwind.config.ts is inert and the
  font-serif / font-sans tokens fall back to the ui-serif / ui-sans stacks. Set them explicitly
  in a <style> block scoped to the hero root:
    .visionary-orb-root {
      --font-serif: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
      --font-sans: 'Plus Jakarta Sans', Inter, ui-sans-serif, system-ui, sans-serif;
    }
  Tailwind v4 resolves font-serif / font-sans through these variables, so this realises the
  intended pairing without editing the global theme.

================================================================================
10. RESPONSIVE
================================================================================
- Use Tailwind breakpoints throughout (sm:/md:/lg:/xl:), not a fixed frame scaler.
- The preview stage clips at 1280x720, so the root uses a fixed 720px height rather than
  min-h-screen; the AI prompts still specify 100vh for a real page.
- Below md the center link pill hides. Below lg the card moves out of the right column and
  renders centered under the hero content, so it never overlaps the palm.`,
    toolPrompts: {
      cursor: `/* Cursor AI Rules: Visionary Orb Hero */
/* Stack: React 19, TypeScript, Tailwind CSS, three */

Build a cinematic wellness hero on a #080305 stage, 720px tall, anchored by a particle orb
cradled in a photographic hand cutout.

1. Stage: relative overflow-hidden bg-[#080305], height 720px, flex flex-col justify-between,
   selection:bg-[#E2B4BD]/30 selection:text-white. Add a centered horizon filament 240/300/360px
   x 3px with a transparent→rose→#FFFFFF→rose→transparent gradient and stacked shadows
   0 0 14px #FFFFFF, 0 0 28px #E2B4BD, 0 0 55px rgba(226,180,189,0.8), 0 0 85px
   rgba(183,109,126,0.5). Under it a light curtain (260/320/380px x 280px, blur-2xl, opacity
   0.8, radial from rgba(255,235,240,0.85) at 50% 0% to transparent 85%) and a soft cone
   (300/380/440px x 288px, blur-[70px], opacity 0.4, -mt-20). Add two ambient washes: a
   580/720px rose radial at top 32% (opacity 0.7, blur 95px) and a 620x480px pool at top 65%
   (opacity 0.45, blur 100px). Finish with a 24px film-grain dot grid at opacity 0.03
   mix-blend-overlay and a radial edge vignette (transparent 45% → rgba(8,3,5,0.8) 85% →
   #080305 100%). No mist, no base stage light, no bottom vignette.
2. Orb (raw Three.js, inline in the same file so the single-file code viewer can ship it).
   Call it with: particlesCount 8500, particleScale 4.0, speed 22, scale 16.9, drag true,
   dragSpeed 6, smoothing 7.5, cursorOn true, cursorRadiusUI 75, cursorStrengthUI 12,
   clickForce 6, sphereColor "#E2B4BD".
   8,500 spheres in one InstancedMesh inside a rotating Group, MeshBasicMaterial color
   0xffffff, AdditiveBlending, transparent true, opacity 0.95. Cap DPR at 2.
   Camera and sizing are deliberately plain: PerspectiveCamera(45, aspect, 0.1, 1000),
   camera.position.z = 24, sphereRadius = scale * 0.45. There is NO overflow canvas and
   NO fov compensation — the renderer is sized to the container exactly.
   There are NO UI-to-internal value maps; every knob is used at face value:
     particleSize             = particleScale * 0.055
     dampingSpeed             = min(0.15, max(0.03, 1 / (smoothing + 1)))   -> 0.118 at 7.5
     speedN                   = speed / 10
     cursorRadius             = clamp(cursorRadiusUI, 0, 600) px
     cursorStrength           = min(1, max(0, cursorStrengthUI / 10)) * 15
     drag factor              = (dragSpeed * 0.001) / max(1, smoothing * 0.2)
     clickPush                = clickForce * 0.2
     idle yaw                 += speed * 0.0001 per frame; velocity *= 0.94 per frame
     friction                 *= 0.94 ^ deltaFactor; return *= (1 - 0.015 * speedN * deltaFactor)
     scatter decay            *= 0.95 ^ deltaFactor; displacement += scatter * (deltaFactor * 0.1)
   Fibonacci golden-angle spiral: phi = acos(-1 + 2*i/count), theta = sqrt(count*PI)*phi,
   posX = cos(theta)*sin(phi)*R, posY = sin(theta)*sin(phi)*R, posZ = cos(phi)*R.
   SphereGeometry(particleSize * 0.16, 6, 6) — 6x6 is indistinguishable from 8x8 on a
   sub-pixel dot at this count. Write per-instance colors into an InstancedBufferAttribute
   of count*3 floats by mapping t = (base.y/R + 1)/2 onto the ramp
   #C27586 (base) -> sphereColor (equator) -> #FFF0F3 (top) with linear interpolation
   between adjacent stops. No extra accent lerp: sphereColor IS the core.
 3. Orb interaction — two timing regimes. Idle rotation / drag / throw are bare per-frame
    constants in a single unconditional rAF loop that never parks (deliberately tuned at
    60fps); do not add an elapsed-time divisor unless you also add parking. The cursor
    physics, however, is delta-normalized exactly like the Interactive Background Particle
    Sphere, with deltaFactor = min(3, dt / (1000/60)).
    Hover is a SCREEN-SPACE void, not surface-anchored: track the pointer in canvas pixels
    (clientX - rect.left). Per particle, build base + displacement, apply group.matrixWorld,
    project with camera.project(), and convert to pixels:
      screenX = (ndc.x*0.5 + 0.5)*width ; screenY = (-ndc.y*0.5 + 0.5)*height
    If within cursorRadius px of the pointer AND worldPos.z > 0 (front hemisphere only):
      force = (cursorRadius - dist)/cursorRadius ; angle = atan2(cursorY - screenY, cursorX - screenX)
      repulsion2D = force * cursorStrength * speedN * deltaFactor
      worldRepulse = cameraRight*(-cos(angle)*repulsion2D*0.01) + cameraUp*(sin(angle)*repulsion2D*0.01)
      displacement += worldRepulse * inverse(group.matrixWorld)
    cameraRight/cameraUp are the camera matrix's 0th/1st columns normalized. The push is
    radial in the view plane, so the pointer carves a soft void instead of swelling the
    surface. cursorRadius = clamp(cursorRadiusUI, 0, 600)px and
    cursorStrength = min(1, max(0, cursorStrengthUI/10))*15.
    Click scatter is a one-shot radial velocity burst on pointerdown: raycast the pointer's
    NDC against the z = 0 plane, group.worldToLocal it to get localCursor, then for every
    particle whose squared distance to it is under 1.5*sphereRadius^2 (distance floored at
    0.1): scatterVelocity += normalize(base - localCursor)*clickPush.
    Both relax through the Particle Sphere friction + spring every frame:
      displacement *= 0.94^deltaFactor ; displacement *= 1 - 0.015*speedN*deltaFactor
      displacement += scatterVelocity*(deltaFactor*0.1)
      scatterVelocity *= 0.95^deltaFactor ; scatterVelocity *= 1 - 0.015*speedN*deltaFactor
    Idle rotation advances the target yaw every frame while not dragging, and the visible
    mesh eases toward the target at dampingSpeed. Drag with the factor above does
    target.y += dx*factor, target.x += dy*factor and reuses the delta as the next frame's
    velocity, so a flick coasts. There is no pitch clamp and no event-timing normalisation.
 4. PERFORMANCE:
    - One pass per frame over three Vector3[] arrays (base, displacement, scatter velocity),
      writing each instance matrix with a reused Matrix4. Never .clone() in the loop.
    - Reuse scratch Vector3s and one scratch Matrix4; recompute cameraRight/cameraUp and the
      inverse group matrix ONCE per frame, not per particle.
    - Compare squared screen distances and only sqrt() inside the radius, which is what keeps
      the projection test cheap across 8,500 particles.
    - Hoist cursorRadius, cursorStrength, speedN and dampingSpeed out of the loop.
   - Resize via a window resize listener (update camera.aspect, updateProjectionMatrix,
     setSize). There is no ResizeObserver.
5. Orb / hand arrangement: make them ONE bottom-anchored flex column inside a relative
    max-w-[440px] container so the overlap is a single number. Orb box a fixed 325x325
    square at z-20 with marginBottom -60; because the column is bottom-anchored that
    overlap moves the orb down without ever moving the hand container. The orb's SIZE is
    set by scale, not by the box: the projected diameter as a fraction of the box is
    tan(asin(R / 24)) / tan(22.5 degrees) with R = scale * 0.45. CRITICAL: the component's
    own default of 9 is only 41.3% of the box (134.3px), which would leave the orb floating
    35px clear of the palm, so this hero passes 16.9 to get the 262px the composition needs
    (scale 16.9 -> R 7.605 -> 262.0px = 80.6%). The ratio is NON-LINEAR in scale — R is
    linear but asin(R/24) is not — so iterate when solving it. To make the orb bigger, raise
    the scale and rescale the corona ring, ambient wash, spotlight ray and core highlight
    with it. Lift the whole column 40px off the stage
   floor (STAGE_LIFT); that is safe because the hand photo is masked to fully transparent
   by 76% of its own box, so lifting moves the wrist fade up instead of exposing a
   cut-off forearm. Hand container a fixed 300px tall at z-10 with the img as
   h-full w-full object-contain object-bottom — fixing the height is what makes the
   overlap predictable regardless of the source aspect ratio. Fade the wrist with
   [mask-image:linear-gradient(to_bottom,black_76%,transparent_99%)] on the img wrapper,
   plus a separate 80px linear-gradient(to top, #080305 25%, transparent) div on top so
   the blend is not itself masked away. Apply brightness-105 contrast-105.
    In the fixed 1280x720 stage this lands: hand y 380->680, orb box y 115->440, sphere
   262.0px centred at y 277.5 (so y 147->409) with its lowest 28.6px inside the hand
   container, and sphere x 509->771. The canvas is exactly the 325px box with no overflow, and
   the hover void is a screen-space push of up to about cursorRadius px (75px here), so a
   pointer near the silhouette edge can push front-layer particles past the 162.5px half-box
   and clip them — the same push is hidden under the 2.5x overflow canvas of the Interactive
   Background Particle Sphere. Keep cursorRadiusUI well under the half-box and re-check if
   you raise cursorStrengthUI or cursorRadiusUI. The recommendation
   card sits at mb-48 on the right, its bottom edge at y 480, clearing the sphere by
   199px. Do not let the sphere drop below y ~480 or pass x 460/960, or it will hit the
   headline, the HUD card, or the stage's bottom clip.
6. Nav: a top bar, not one floating pill — pt-6 px-6/10/14 z-30 in three parts. Left: "✦" in
   #E2B4BD with a group-hover:rotate-45 and a glow text-shadow, then "Visionary" in white.
   Center: hidden below md, then a rounded-xl pill (bg-white/[0.04], border-white/[0.08],
   backdrop-blur-md) with Home / Service / Product / About Us at 12px; the active link gets
   bg-white/[0.08], a rose glow and aria-current="page" from local state so it really switches.
   Right: a bordered ghost "Sign in" and a solid white "Join" with text #080305, a white glow and
   active:scale-95.
7. Headline: bottom-left, lg:w-7/12, pushed down with mt-auto and a 40/56/64px bottom margin so
   the orb owns the center. H1 "Your Everyday" then a break then italic "Wellness Partner" —
   only "Wellness" is italic, "Partner" stays roman — at 34px, 44px at sm, 54px at lg,
   leading 1.1, font-serif. Subcopy 13.5/14.5px leading 1.72 slate-300/85 max 400px: "Stay on
   top of your health with a trusted partner by your side—track habits, monitor progress, and
   receive personalized guidance for a balanced, healthier life every day." Then a partner strip
   32px below a border-t border-white/[0.08] rule: Typely, Framex, Webora, Logiqo, Designo as
   glyph + name pairs, glyph in #E2B4BD, name slate-400 → white on hover.
8. Recommendation card: 210/230px, rounded-2xl, p-4, bg rgba(20,8,12,0.75), border
   rgba(226,180,189,0.18), backdrop-blur 20px, box-shadow 0 8px 32px rgba(0,0,0,0.5) with an
   inset 1px white top highlight. In the right column at lg, centered under the content below
   it. It must be completely static — no pointer-following, no parallax. Only the rows toggle.
   Header: a rose Sparkles badge, the word "Recommendation", and a live "{completed}/{total}"
   counter in font-mono tabular-nums. Three role="checkbox" rows with aria-checked, each a lucide
   icon (Footprints / Droplets / Moon), the label, and a CheckCircle2 or hollow Circle; completed
   labels get line-through and reduced opacity. Use Tailwind v4 named groups — group/item on the
   button and group-hover/item: on the children — so one row's hover does not light the others.
   Footer: a pulsing 6px rose dot with "Live Sync" and "Today" right-aligned.
9. Typography: index.css uses @import "tailwindcss" with no @config, so tailwind.config.ts is
   inert and font-serif/font-sans fall back to the ui stacks. Set them in a <style> block scoped
   to the hero root: .visionary-orb-root { --font-serif: 'Cormorant Garamond', 'Playfair
   Display', Georgia, serif; --font-sans: 'Plus Jakarta Sans', Inter, ui-sans-serif, system-ui,
   sans-serif; } — Tailwind v4 resolves the utilities through these variables.
10. Responsive: use Tailwind sm:/md:/lg:/xl: breakpoints. The preview stage clips at 1280x720, so
   the root uses a fixed 720px height rather than min-h-screen. Below md the center link pill
   hides; below lg the card moves out of the right column and renders centered under the hero so
   it never covers the palm.`,
      claude: `You are Claude Code, an expert design technologist and frontend engineer.
Build the "Visionary" cinematic wellness hero section in React 19, TypeScript, Tailwind CSS
and raw Three.js, matching an editorial, gallery-like design:

- A deep obsidian #080305 stage at a fixed 720px height, laid out as a flex column with
  justify-between. A single centered horizon filament (3px, white core, stacked rose glows) is
  the brightest element on the stage; under it sit a focused light curtain and a soft cone, both
  contained so no glow spills off the sides. Two ambient rose washes sit behind the orb, and the
  frame is closed by 3% film grain and a radial edge vignette. There is deliberately no mist, no
  base stage light and no bottom vignette.
- A particle orb cradled in a photographic hand cutout: 8,500 spheres in a single
  InstancedMesh with additive blending, distributed on a golden-angle Fibonacci sphere
  and shaded on a three-stop depth ramp (#C27586 at the base → sphereColor at the equator
  → #FFF0F3 at the top pole) written into an InstancedBufferAttribute; sphereColor IS the
  core, with no extra accent lerp. Camera and sizing are deliberately plain —
  PerspectiveCamera(45), position.z = 24, sphereRadius = scale * 0.45 — with no overflow
  canvas and no fov compensation, and every knob used at face value rather than through
  a UI-range map. Note the timing is split: idle rotation / drag / throw are bare per-frame
  constants in one unconditional rAF loop that never parks (tuned at 60fps), while the
  cursor physics is delta-normalized just like the Interactive Background Particle Sphere
  (deltaFactor = min(3, dt / (1000/60))). The orb rotates on its own, can be dragged and
  thrown with momentum, and deforms under the cursor with a SCREEN-SPACE void: track the
  pointer in canvas pixels, project each particle with camera.project(), and if it lands
  within cursorRadius px of the pointer and on the front hemisphere (worldPos.z > 0), push
  it radially away in the view plane via the camera right/up vectors, converted back to
  local space with inverse(group.matrixWorld). The pointer carves a soft void instead of
  swelling the surface. A click fires a one-shot radial velocity burst inside 1.5x the
  sphere radius. Displacement then relaxes through the Particle Sphere friction + spring
  (multiply by 0.94^dt and 1 - 0.015*speedN*dt), the same return the click scatter uses, so
  the two never fight into a jitter. Keep the per-frame work cheap: one merged pass over
  three Vector3[] arrays, reused scratch vectors plus one Matrix4 with no .clone() in the
  loop, the camera columns and inverse group matrix computed once per frame rather than per
  particle, and squared screen-distance tests with sqrt() taken only inside the radius.
- The hand and orb are one bottom-anchored flex column: a fixed 325x325 orb box pulled up
  60px over a fixed 300px hand container, so the sphere's lowest 28.6px rest in the palm,
  and the whole column is lifted 40px off the floor of the stage. The orb's size comes from
  scale, not the box: the projected diameter as a fraction of the box is
  tan(asin(R / 24)) / tan(22.5 degrees) with R = scale * 0.45. The component's own default of
  9 is only 41.3% of the box, which would leave the orb floating 35px clear of the palm, so
  the hero passes 16.9 for 262.0px = 80.6%. That ratio is non-linear in scale, so iterate
  when solving it — and to resize the orb, raise the scale and rescale the glow layers with
  it. The canvas is exactly the box with no overflow, and the screen-space void can push
   front-layer particles up to about cursorRadius px (75px here) away from the pointer, so a
   pointer near the silhouette edge can push them past the 162.5px half-box and clip them;
   keep cursorRadiusUI well under the half-box and re-check if you raise the strength. The
  wrist fades into the stage with a bottom mask plus a
  dark blend, and the image is lifted slightly in brightness and contrast.
- A top navigation bar rather than one floating pill: a "✦" wordmark and "Visionary" on the
  left, a frosted glass pill of Home / Service / Product / About Us in the center (hidden on
  small screens, with a real active state), and a ghost "Sign in" plus a solid white "Join" on
  the right.
- A bottom-left editorial headline: "Your Everyday" over an italic "Wellness Partner" — only
  the word "Wellness" is italic — set in Cormorant Garamond, over a muted sub-paragraph and a
  hairline-ruled strip of five partner wordmarks.
- A frosted recommendation card in the right column with three toggleable habit rows, a live
  completed counter, and a "Live Sync" chip with a pulsing rose dot. This card is intentionally
  static and must not react to pointer movement. Use Tailwind v4 named groups for its row hovers.
- Font tokens must be set explicitly in a style block scoped to the hero root, because the
  project's index.css imports Tailwind v4 without an @config and its config file is inert.
- Full responsive behavior via Tailwind breakpoints: the center pill collapses on small screens
  and the card moves under the hero content on medium-and-down so it never covers the palm.`,
      antigravity: `[Antigravity Agent Blueprint]
Task: Deploy the "Visionary" orb hero section in a React 19 + Vite codebase.

Tech Stack: React 19, TypeScript, Tailwind CSS, three (raw WebGL).

Objective: reproduce a #080305 editorial wellness hero where an instanced particle orb rests
in a photographic hand cutout, lit by a single top-center horizon filament, alongside a
static frosted recommendation card.

Key Specifications:
- Stage: relative overflow-hidden, background #080305, fixed height 720px, flex flex-col
  justify-between, selection:bg-[#E2B4BD]/30 selection:text-white
- Palette: accent #E2B4BD; orb ramp #FFF0F3 → #E2B4BD → #C27586
- Lighting: centered 240/300/360px x 3px filament with a
  transparent→rose→#FFFFFF→rose→transparent gradient and shadows
  0 0 14px #FFFFFF / 0 0 28px #E2B4BD / 0 0 55px rgba(226,180,189,0.8) /
  0 0 85px rgba(183,109,126,0.5); a 260/320/380px x 280px blur-2xl curtain at opacity 0.8;
  a 300/380/440px x 288px blur-[70px] cone at opacity 0.4; ambient radial washes of
  580/720px at top 32% and 620x480px at top 65%; 24px film grain at 0.03 mix-blend-overlay;
  radial edge vignette transparent 45% → rgba(8,3,5,0.8) 85% → #080305. No mist, no base
  stage light, no bottom vignette.
- Orb: InstancedMesh, 8,500 instances, inside a rotating Group. MeshBasicMaterial color
  0xffffff, AdditiveBlending, transparent true, opacity 0.95. Fibonacci golden-angle
  spiral: phi = acos(-1 + 2*i/count), theta = sqrt(count*PI)*phi, posX = cos(theta)*sin(phi)*R,
  posY = sin(theta)*sin(phi)*R, posZ = cos(phi)*R. SphereGeometry(particleSize * 0.16, 6, 6)
  — 6x6 is indistinguishable from 8x8 on a sub-pixel dot. Per-instance color written into an
  InstancedBufferAttribute of count*3 floats from the three-stop height ramp on
  (base.y/R + 1)/2: #C27586 at the base, sphereColor at the equator, #FFF0F3 at the top.
  sphereColor IS the core, with no extra accent lerp. DPR capped at 2. Call it with
  particlesCount 8500, particleScale 4.0, speed 22, scale 16.9, dragSpeed 6, smoothing 7.5,
  cursorRadiusUI 75, cursorStrengthUI 12, clickForce 6, sphereColor "#E2B4BD".
- Camera and sizing are deliberately plain: PerspectiveCamera(45, aspect, 0.1, 1000),
  position.z = 24, sphereRadius = scale * 0.45. NO overflow canvas and NO fov
  compensation — the renderer is sized to the container exactly.
- No UI-to-engine value maps; every knob is used at face value:
  particleSize = particleScale * 0.055;
  dampingSpeed = min(0.15, max(0.03, 1 / (smoothing + 1))) = 0.118 at 7.5;
  speedN = speed / 10; cursorRadius = clamp(cursorRadiusUI, 0, 600) px;
  cursorStrength = min(1, max(0, cursorStrengthUI / 10)) * 15;
  drag factor = (dragSpeed * 0.001) / max(1, smoothing * 0.2);
  clickPush = clickForce * 0.2; idle yaw += speed * 0.0001/frame; velocity *= 0.94/frame;
  friction *= 0.94^deltaFactor; return *= (1 - 0.015 * speedN * deltaFactor);
  scatter *= 0.95^deltaFactor; displacement += scatter * (deltaFactor * 0.1).
- Two timing regimes. Idle rotation / drag / throw are bare per-frame constants in one
  unconditional rAF loop that never parks (tuned at 60fps); do not add an elapsed-time
  divisor unless you also add loop parking, because the two changes interact. The cursor
  physics, however, is delta-normalized exactly like the Interactive Background Particle
  Sphere, with deltaFactor = min(3, dt / (1000/60)).
  Hover is a SCREEN-SPACE void, ported from that same Particle Sphere, not a surface-
  anchored deformation. Track the pointer in canvas pixels (clientX - rect.left). Per
  particle: build base + displacement, apply group.matrixWorld, project with
  camera.project(), then
    screenX = (ndc.x*0.5 + 0.5)*width ; screenY = (-ndc.y*0.5 + 0.5)*height
  If within cursorRadius px of the pointer AND worldPos.z > 0 (front hemisphere only, so
  the back layer keeps rotating untouched):
    force = (cursorRadius - dist)/cursorRadius ;
    angle = atan2(cursorY - screenY, cursorX - screenX) ;
    repulsion2D = force * cursorStrength * speedN * deltaFactor ;
    worldRepulse = cameraRight*(-cos(angle)*repulsion2D*0.01)
                 + cameraUp*( sin(angle)*repulsion2D*0.01) ;
    displacement += worldRepulse * inverse(group.matrixWorld)
  cameraRight/cameraUp are the camera matrix's 0th/1st columns, normalized, recomputed once
  per frame. The push is radial in the view plane, so the pointer carves a soft void rather
  than swelling the surface.
  Click scatter is a one-shot radial velocity burst on pointerdown: raycast the pointer's NDC
  against the orb's own z = 0 plane and group.worldToLocal it to get localCursor, then for
  every particle within 1.5 * sphereRadius (squared distance tested, actual distance floored
  at 0.1 so the direction stays finite),
  scatterVelocity += normalize(base - localCursor) * clickPush.
  Both relax through the Particle Sphere friction + spring every frame:
    displacement *= 0.94^deltaFactor ; displacement *= 1 - 0.015*speedN*deltaFactor
    scatter *= 0.95^deltaFactor     ; scatter *= 1 - 0.015*speedN*deltaFactor
  which is what keeps them independent instead of fighting each other into a jitter.
  Idle rotation advances the target yaw each frame while not dragging, the mesh eases toward
  the target at dampingSpeed, and a drag reuses its per-frame delta as the next frame's
  velocity so a flick coasts. There is no pitch clamp and no event-timing normalisation.
- Performance: one merged pass per frame over three Vector3[] arrays (base positions,
  displacements, scatter velocities), writing each instance matrix with a reused Matrix4
  and never .clone()ing in the loop. Reuse scratch Vector3s and one scratch Matrix4; compute
  the camera columns and the inverse group matrix once per frame, not per particle. Test
  squared screen distances and take sqrt() only inside the radius. Hoist cursorRadius,
  cursorStrength, speedN and dampingSpeed out of the loop.
  Resize via a window resize listener (aspect, updateProjectionMatrix, setSize); there is no
  ResizeObserver.
- Hand: one bottom-anchored flex column, max-w-[440px], lifted 40px off the stage floor.
  Orb box a fixed 325x325 at z-20 with marginBottom -60; hand a fixed 300px container at
  z-10 with the img as h-full w-full object-contain object-bottom, so the 60px overlap is
  predictable regardless of source aspect ratio. Lifting is safe because the photo is
  masked to fully transparent by 76% of its own box. Wrist mask
  [mask-image:linear-gradient(to_bottom,black_76%,transparent_99%)] plus a separate 80px
   linear-gradient(to top, #080305 25%, transparent) div above it. The orb's size comes from
   scale, not the box: the projected diameter as a fraction of the box is
   tan(asin(R / 24)) / tan(22.5 degrees) with R = scale * 0.45. CRITICAL: the component's own
   default of 9 is only 41.3% of the box (134.3px), which would leave the orb floating 35px
   clear of the palm, so pass 16.9 for 262.0px = 80.6% of the 325px box. That ratio is
   non-linear in scale, so iterate when solving it. Lands at hand
    y 380->680, orb box y 115->440, sphere 262.0px centred at y 277.5 (so y 147->409) with
    its lowest 28.6px inside the hand container, and sphere x 509->771. The canvas is exactly
    the box with no overflow, and the screen-space void pushes front-layer particles up to
    about cursorRadius px (75px here) from the pointer, so a pointer near the silhouette edge
    can push them past the 162.5px half-box and clip them — the Particle Sphere hides the
    same push under a 2.5x overflow canvas. Keep cursorRadiusUI well under the half-box and
    re-check if you raise cursorStrengthUI or cursorRadiusUI.
- Nav: a top bar (pt-6, px-6/10/14, z-30) — "✦" + "Visionary" left, a rounded-xl
  bg-white/[0.04] border-white/[0.08] backdrop-blur-md link pill center (hidden below md,
  real active state), ghost "Sign in" + solid white "Join" right
- Type: Cormorant Garamond display at 34/44/54px leading 1.1, Plus Jakarta Sans for the rest,
  set via a .visionary-orb-root scoped --font-serif / --font-sans override because the
  project's Tailwind v4 config file is inert
- Card: 210/230px, rounded-2xl, p-4, rgba(20,8,12,0.75), border rgba(226,180,189,0.18),
  backdrop-blur 20px, static by design, three role="checkbox" rows with aria-checked and
  Tailwind v4 named groups (group/item), a live {completed}/{total} counter, and a pulsing
  Live Sync dot
- Cleanup: cancel rAF, remove all listeners, dispose geometry/material/renderer, detach canvas`,
      lovable: `Create a cinematic, editorial wellness hero section for a product called "Visionary", using React, Tailwind CSS, and Three.js.

Include:
1. A deep obsidian #080305 stage 720px tall, lit by a single thin glowing horizontal line
   centered at the very top — make it the brightest thing on the page, with a soft curtain of
   light and a wide cone of haze falling from it so the glow stays contained and never spills
   off the left and right edges. Add faint drifting haze-free dust: no, keep the air clean and
   add only a very subtle film grain plus a soft dark vignette around the edges.
2. A luminous particle orb made of thousands of tiny glowing spheres in a dusty rose color,
   brightest at the top and deepest toward the base, with the brand rose at its equator. It
    should slowly rotate on its own, tilt and spin when the user drags it and keep spinning
    after you let go, and burst outward in a soft pulse when the user presses on it. The
    hover effect is the important detail here, and it is a screen-space one: copy the
    behaviour of the interactive background's particle sphere, where the cursor carves a
    soft void rather than swelling the surface. Track the pointer in canvas pixels, and on
    every frame project each particle into that same pixel space with the camera. If a
    particle lands within the cursor radius of the pointer and is on the half of the sphere
    facing the camera, push it straight away from the pointer in the plane of the screen —
    work out that direction from the angle between the two on screen, apply it along the
    camera's right and up vectors, then convert it back into the orb's own local space so
    the orb's rotation does not skew it. The back half keeps rotating untouched. The void
    must then ease closed: bleed the offset off every frame with a gentle friction term
    plus a small spring pull back to rest, exactly as the interactive background does, and
    use that same spring for the click burst so the two never fight and shimmer. Those two
    steps should be scaled by the frame delta so the orb feels the same on 60Hz and 120Hz
    displays, while the rotation and throw keep their fixed per-frame constants on purpose
    (one continuous loop, no idle parking). Keep the per-frame work allocation-free: reuse
    scratch vectors and one scratch matrix, never clone objects inside the loop, compute the
    camera's right and up vectors and the inverse of the orb's rotation once per frame
    instead of once per particle, and compare squared distances so the square root is only
    taken for particles actually in range, or the preview will stutter.
3. A realistic photographic cutout of an open hand rising from the bottom of the stage, with
   the orb nestled up in its palm so the hand appears to be holding it. Lay the two out as
   one bottom-anchored column with a fixed-size box for the orb and a fixed-height box for
   the photo, so the amount of overlap is one number you can tune rather than something
   that shifts with the image, and lift that whole column slightly off the floor of the
   stage. The orb's size is set by its own scale value, not by the box, and you must raise
   that value well past the component's default to fill the palm — the default only covers
   about 41% of the box and would leave a visible gap above the hand. Work out the size from
   the ratio of the tangent of the sphere's angular radius to the tangent of half the
   camera's field of view, and note that this ratio is not linear in scale, so iterate
   rather than solving it in one step. To resize the orb, raise the scale and grow the glow
   layers around it in step. Fade the wrist out into the dark background so the photo doesn't
   have a hard edge, and lift its brightness a touch so it reads against the near-black
   stage.
4. A top navigation bar: a small ✦ sparkle and the word "Visionary" on the left, a frosted
   glass pill in the middle holding Home, Service, Product and About Us, and Sign in plus a
   solid white "Join" button on the right. Make the active nav link actually highlight and
   switch when clicked, and hide the middle pill on small phones.
5. A large serif headline in the lower left reading "Your Everyday" on one line and an italic
   "Wellness Partner" on the next, where only the word "Wellness" is italic. Under it, a short
   muted paragraph, then a thin hairline rule and a row of five small partner wordmarks.
6. A frosted glass card on the right with a small sparkle badge, the word "Recommendation", and
   a live count like "2/3". Under it, three habit rows you can tick and untick, each with a
   little icon and a check circle, and a completed row shown struck through. Finish with a
   "Live Sync" label with a softly pulsing dot and "Today" on the right. Keep this card
   completely still — it should not move or tilt when the mouse passes over it, and hovering
   one row should not light up the others.
7. Use the Cormorant Garamond serif for the headline and Plus Jakarta Sans for everything else.
   If the project's Tailwind theme isn't picking those up, set the font variables yourself
   scoped to this section rather than editing the global theme.
8. Make the whole thing responsive: on medium-and-down screens move the card out of the right
   column and center it underneath the headline so it never covers the hand, and hide the
   center navigation pill on small phones.`,
      advance: `MATHEMATICAL & TECHNICAL SPECIFICATION: VISIONARY ORB HERO

1. Stage Geometry:
   - Root: relative, w-full, overflow-hidden, background #080305, height 720px (fixed, because
     the preview stage clips at 1280x720), flex flex-col justify-between, text-white.
   - Selection: selection:bg-[#E2B4BD]/30 selection:text-white.
2. Horizon Filament (the single brightest element):
   - Bar: 240px base, 300px sm, 360px md; height 3px; left 50%, translateX(-50%).
   - Fill: linear-gradient(90deg, transparent 0%, rgba(226,180,189,0.5) 20%, #FFFFFF 50%,
     rgba(226,180,189,0.5) 80%, transparent 100%).
   - Shadow stack, in order: 0 0 14px #FFFFFF, 0 0 28px #E2B4BD,
     0 0 55px rgba(226,180,189,0.8), 0 0 85px rgba(183,109,126,0.5).
3. Light Containment:
   - Curtain: 260/320/380px wide, height 280px, blur-2xl, opacity 0.8, -mt-1.
     radial-gradient(ellipse at 50% 0%, rgba(255,235,240,0.85) 0%, rgba(226,180,189,0.5) 35%,
     rgba(183,109,126,0.15) 65%, transparent 85%).
   - Cone: 300/380/440px wide, height 288px, blur-[70px], opacity 0.4, -mt-20.
     radial-gradient(ellipse at 50% 0%, rgba(226,180,189,0.45) 0%, transparent 75%).
   - Ambient: 580/720px radial at top 32%, opacity 0.7, blur 95px, rose 0.3 → transparent 72%.
     Lower pool 620x480px at top 65%, opacity 0.45, blur 100px, rose 0.22 → transparent 80%.
4. Grain & Vignette:
   - Grain: 24px radial dot grid (1px dots, rgba(255,255,255,0.7)), opacity 0.03,
     mix-blend-overlay.
   - Edge vignette: radial-gradient(circle at 50% 50%, transparent 45%, rgba(8,3,5,0.8) 85%,
     #080305 100%). Do NOT add a separate bottom vignette, a base stage light, or mist.
5. Orb Lattice:
   - count = 8500. There are NO UI-to-engine value maps; every knob is used at face value.
     sphereRadius = scale * 0.45 and particleSize = particleScale * 0.055.
   - Geometry: SphereGeometry(particleSize * 0.16, 6, 6). On a sub-pixel dot, 6x6 is
     indistinguishable from 8x8 and saves a large triangle count at 8.5k instances.
   - Material: MeshBasicMaterial, color 0xffffff, blending AdditiveBlending,
     transparent = true, opacity = 0.95. sphereColor drives the RAMP, not the alpha.
   - Fibonacci, golden-angle spiral:
       phi   = acos(-1 + (2 * i) / count)
       theta = sqrt(count * PI) * phi
       position = ( cos(theta) * sin(phi) * R,
                    sin(theta) * sin(phi) * R,
                    cos(phi) * R )                    R = sphereRadius
   - Camera: PerspectiveCamera(45, aspect, 0.1, 1000), position.z = 24.
6. Color Ramp:
   - Stops: #C27586 (base) → sphereColor (equator) → #FFF0F3 (top pole).
   - t = (base.y / R + 1) / 2, clamped to 0..1. If t > 0.5 lerp sphereColor→TOP by
     (t - 0.5) * 2, else BASE→sphereColor by t * 2. There is NO extra accent lerp:
     sphereColor IS the core colour.
   - Write into a Float32Array of count*3 floats and attach it as an
     InstancedBufferAttribute(..., 3) on particles.instanceColor, then set
     colorAttr.needsUpdate = true.
7. Canvas Geometry (no overflow, and the size ratio that follows):
   - The canvas is rendered at exactly the container size. There is no CANVAS_OVERFLOW and
     no FOV compensation; the box stays an honest proxy for the orb's on-screen size.
   - The sphere's on-screen diameter as a fraction of its box is
       tan(asin(R / 24)) / tan(fov / 2) = tan(asin(R / 24)) / tan(22.5 degrees)
     which is 41.3% at the component's default scale 9 (134.3px in a 325px box) and
     80.6% at scale 16.9 (262.0px). The ratio is NON-LINEAR in scale — R is linear in
     scale but asin(R / 24) is not — so iterate when solving it for a target size.
    - Because there is no overflow, the no-clipping margin is now a screen-space
      constraint rather than a world-space one: the hover void pushes front-layer
      particles up to about cursorRadius px (75px here) away from the pointer, so a pointer
      near the silhouette edge can push them past the 162.5px half-box and clip them. The
      interactive background's particle sphere hides the same push under a 2.5x overflow
      canvas. Keep cursorRadiusUI well under the half-box and re-check if you raise
      cursorStrengthUI or cursorRadiusUI.
    - DPR = min(devicePixelRatio, 2). Resize via a window resize listener (aspect,
      updateProjectionMatrix, setSize); there is no ResizeObserver.
8. Orb Interaction — two timing regimes. Idle rotation / drag / throw are bare per-frame
   constants in one unconditional rAF loop that never parks (tuned at 60fps); do not add an
   elapsed-time divisor to those unless you also add loop parking, because the two
   interact. The cursor physics, however, IS delta-normalized, ported straight from the
   interactive background's particle sphere: deltaFactor = min(3, dt / (1000 / 60)).
   - Derived constants, hoisted out of the particle loop:
       dampingSpeed    = min(0.15, max(0.03, 1 / (smoothing + 1)))   0.118 at 7.5
       speedN          = speed / 10
       cursorRadius    = clamp(cursorRadiusUI, 0, 600)      px on the canvas
       cursorStrength  = min(1, max(0, cursorStrengthUI / 10)) * 15
       drag factor     = (dragSpeed * 0.001) / max(1, smoothing * 0.2)
       clickPush       = clickForce * 0.2
   - Hover is a SCREEN-SPACE void, not a surface-anchored deformation. Track the pointer
     in canvas pixels (clientX - rect.left) and clear it on pointerleave. Per particle:
     build the current local position base + displacement, apply group.matrixWorld to get
     world space, then project it with camera.project() and un-NDC it back to pixels:
       screenX = (ndc.x * 0.5 + 0.5) * width
       screenY = (-ndc.y * 0.5 + 0.5) * height
     Inside cursorRadius of the pointer AND on the camera-facing hemisphere
     (worldPos.z > 0 — the back layer keeps rotating untouched):
       force       = (cursorRadius - dist) / cursorRadius
       angle       = atan2(cursorY - screenY, cursorX - screenX)
       repulsion2D = force * cursorStrength * speedN * deltaFactor
       worldRepulse = cameraRight * (-cos(angle) * repulsion2D * 0.01)
                    + cameraUp    * ( sin(angle) * repulsion2D * 0.01)
       displacement += worldRepulse * inverse(group.matrixWorld)
     cameraRight / cameraUp are the camera matrix's 0th / 1st columns, normalized. The push
     is radial in the view plane, so the pointer carves a soft void instead of swelling the
     surface; anything outside the radius gets nothing this frame.
   - Click scatter is a one-shot radial velocity burst on pointerdown. Raycast the
     pointer's NDC against the orb's own z = 0 plane and group.worldToLocal it to get
     localCursor; for every particle whose SQUARED distance to it is under 1.5 *
     sphereRadius squared (the actual distance floored at 0.1 so the direction stays
     finite):
       scatterVelocity += normalize(base - localCursor) * clickPush
     Integrated as velocity, not position.
   - Both forces relax through the same particle-sphere friction + spring, every frame,
     even with the pointer gone:
       displacement *= 0.94 ^ deltaFactor
       displacement *= 1 - 0.015 * speedN * deltaFactor
       displacement += scatterVelocity * (deltaFactor * 0.1)
       scatterVelocity *= 0.95 ^ deltaFactor
       scatterVelocity *= 1 - 0.015 * speedN * deltaFactor
     Sharing the return is what keeps hover and click independent instead of fighting each
     other into a jitter.
   - Idle rotation: while not dragging, target.y += speed * 0.0001, velocity *= 0.94, then
     target.x += velocity.x and target.y += velocity.y so a thrown flick coasts. The
     visible mesh eases toward the target at dampingSpeed.
   - Drag: on pointermove while dragging, with the factor above, target.y += dx * factor,
     target.x += dy * factor, velocity.x = dy * factor, velocity.y = dx * factor. There is
     no ±PI/2 pitch clamp and no event-timing normalisation; the momentum comes from
     reusing the per-frame delta as the next frame's velocity. Use setPointerCapture and
     release it in onPointerUp.
9. Performance Requirements:
   - Three Vector3[] arrays: basePositions (never mutated), displacements (the live
     offset), and scatterVelocities. Merge the repulsion, decay, scatter and matrix-write
     loops into a SINGLE pass — they are per-particle independent, so this is
     mathematically identical to separate loops.
   - Reuse scratch Vector3s (cameraRight, cameraUp, worldPos, projectedVec,
     localRepulsion) and one scratch Matrix4. Recompute the camera columns and the inverse
     group matrix ONCE per frame, not per particle — rebuilding them per particle dominates
     the frame cost at 8.5k particles.
   - Compare SQUARED screen distances and take sqrt() only inside the radius.
   - Never call .clone() in the loop.
   - Cleanup: cancel the rAF, remove the window resize listener and all five canvas
     listeners, dispose the geometry, the material and the renderer.
10. Hand Placement:
   - The orb and hand are ONE bottom-anchored flex column inside a relative
     max-w-[440px] container, children centred, so the overlap is one tunable number.
     Lift the whole column STAGE_LIFT 40px off the stage floor. This does not expose a
     cut-off forearm: the photo is masked to fully transparent by 76% of its own box,
     so its visible content already ended around y 608 before the lift.
    - Orb box: fixed 325 x 325, z-20, marginBottom -60. Because the column is
      bottom-anchored, that overlap moves the orb down without ever moving the hand
      container, which stays y 380 -> 680. Keep scale 16.9: the projected diameter as a
      fraction of the box is tan(asin(R / 24)) / tan(22.5 degrees) with R = scale * 0.45, so
      16.9 gives 262.0px = 80.6% and the box stays an honest proxy for the orb's on-screen
      size. CRITICAL: the component's own default of 9 is only 41.3% (134.3px), which would
      leave the orb floating 35px clear of the palm, so the hero overrides it. That ratio is
      non-linear in scale, so iterate when solving it. SCALE IS THE SIZE CONTROL: to make
      the orb bigger, raise the scale and rescale the corona ring (363px), ambient wash
      (390px), spotlight ray (260x173) and core highlight (191px) with it.
   - Hand: fixed height 300px, z-10, w-full, with the img as
     h-full w-full object-contain object-bottom, brightness-105, contrast-105. Fixing the
     container height is what makes the overlap predictable regardless of the source
     image's aspect ratio.
   - Wrist mask: [mask-image:linear-gradient(to_bottom,black_76%,transparent_99%)] on the
     img wrapper, plus a separate 80px linear-gradient(to top, #080305 25%, transparent)
     div above it so the blend is not itself masked away.
     - Resulting geometry in the fixed 1280x720 preview stage: hand container y 380->680,
      orb box y 115->440, sphere 262.0px centred at y 277.5 (so y 147->409) with its lowest
      28.6px inside the hand container, and sphere x 509->771. The canvas is exactly the
      325px box with no overflow, and the screen-space void can push front-layer particles
      up to about cursorRadius px (75px here) from the pointer, so a pointer near the
      silhouette edge can push them past the 162.5px half-box and clip them; keep
      cursorRadiusUI well under the half-box. The recommendation card sits at mb-48
      on the right, its bottom edge at y 480, clearing the sphere by 199px.
   - Do not let the sphere drop below y ~480 or pass x 460/960, or it will collide with
     the headline, the HUD card, or the stage's bottom clip.
11. Typography Math:
   - H1 34px / leading 1.1; 44px at sm; 54px at lg. "Your Everyday" white, then a break, then
     italic "Wellness Partner" where ONLY the word "Wellness" is italic. font-serif.
   - Subcopy 13.5px (14.5px at sm) / leading 1.72, slate-300/85, max-width 400px, 20px above.
   - Partner strip: 32/40px above, border-t border-white/[0.08], then five glyph+name pairs at
     12px with a 20/24px vertical gap.
   - Do NOT rely on Tailwind's font-serif token: index.css uses @import "tailwindcss" with no
     @config, so tailwind.config.ts is inert. Set them in a scoped style block:
       .visionary-orb-root {
         --font-serif: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
         --font-sans: 'Plus Jakarta Sans', Inter, ui-sans-serif, system-ui, sans-serif;
       }
     Tailwind v4 resolves font-serif / font-sans through these theme variables.
12. Card Shell:
   - 210px, 230px at sm. rounded-2xl, padding 16px. background rgba(20,8,12,0.75),
     border rgba(226,180,189,0.18), backdrop-blur 20px,
     box-shadow 0 8px 32px rgba(0,0,0,0.5) plus inset 0 1px 0 0 rgba(255,255,255,0.08).
   - Header: 20px rose badge at 0.15 alpha with a 30% rose border holding a 10px Sparkles;
     "Recommendation" at 11px semibold; "{completed}/{total}" at 10px font-mono with
     tabular-nums on the right.
   - Rows: role="checkbox" with aria-checked, 10px vertical gap, 14px lucide icon (Footprints /
     Droplets / Moon), 12px label, and a 14px CheckCircle2 or hollow Circle. Completed labels
     get line-through, slate-400 and 0.7 opacity.
   - Use Tailwind v4 NAMED groups: 'group/item' on the button and 'group-hover/item:' on the
     children, so one row's hover never lights the others.
   - Footer: a 6px rose pulsing dot with "Live Sync", and "Today" right-aligned.
   - The card is STATIC: no transform, no parallax, no pointer tracking. Only rows toggle.
 13. Cleanup: cancel the rAF, remove the window resize listener and all five canvas listeners,
    dispose the geometry, the material and the renderer, and detach the canvas from the
    mount node.`
    }
  },
  {
    id: 'neural-kinetics-hero',
    title: 'Neural Kinetics',
    description: 'Full-screen blush fintech hero: a procedural pink-and-white feather sphere rendered by a raw Three.js fragment shader orbits behind a pill navbar, a thin-weight "One Card, Zero Limits. Worldwide." headline, glass tag pills and two working dialogs.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Scoped Pure CSS',
    animation: 'Three.js Procedural Feather Shader + Drag/Wheel/Double-Click Inertia + Motion Entrance Choreography',
    isPro: false,
    previewImage: '/assets/template-previews/build-with-ui-hub/neural-kinetics-hero.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/Neural Kinetics.webm',
    liveDemoUrl: 'https://ai.studio/apps/643b2fb6-eba3-44db-8ec4-a8628c2ffba8',
    githubUrl: 'https://github.com/ui-hub/neural-kinetics-hero',
    previewGradient: 'from-[#170912] via-[#3B182B] to-[#E8367F]',
    accentColor: '#E8367F',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '0'
    },
    features: [
      'Procedural feather sphere — one fragment shader on a 160x120 sphere builds sawtooth feather tiers with per-tooth random heights, a five-stop deep-rose to porcelain-white radiant ramp, a luminous pole convergence highlight and stardust points, looped at a stepped 25 fps over a 0.96s reference cycle',
      'Pointer physics: drag to spin with velocity decay and throw momentum, wheel zoom clamped to 0.55-1.85, double-click toggles 2.5x loop speed, and the pointer eases a subtle tilt into the sphere',
      'Transparent WebGL canvas floating over a blush radial background (#FEE8F1 to #F8E3EE) with 24 pulsing pink stardust particles',
      'Pill navbar with a rotating menu icon, an Advanced Bionics / Cognitive AI tags pill and an Adaptive Systems pill that opens the capabilities dialog',
      'Footer block: glowing subtitle dot, 300-weight fluid headline (clamp 2.5-4.5rem), See Features / How It Works pill buttons and glass tag pills over a fade-up gradient',
      'Two working dialogs: a five-entry navigation overlay that routes into either info modal, plus a Features and How It Works modal with backdrop blur, both animated with Motion scale/fade',
      'Fully self-contained single file: navbar, sphere, dialogs and the entire stylesheet scoped under one root class, responsive at 768px, with prefers-reduced-motion parking the shader loop'
    ],
    promptPreview: `Build an exact, pixel-accurate recreation of the "Neural Kinetics" full-screen fintech hero in React 19, TypeScript, Motion (framer-motion compatible 'motion/react' package), lucide-react and raw Three.js. Pure scoped CSS — no Tailwind utilities.
Live Demo Reference: https://ai.studio/apps/643b2fb6-eba3-44db-8ec4-a8628c2ffba8

================================================================================
1. DESIGN TOKENS
================================================================================
- Stage background: radial-gradient(circle at 50% 50%, #FEE8F1 0%, #FDF2F7 50%, #F8E3EE 100%)
- Ink: #170912 (headings, primary button), #180C14 (body), #3B182B (muted labels)
- Accent rose: #E8367F (subtitle dot, glow), pill surface #F8E3EE, hover #F4D3E3
- Feather ramp: #BD2966 (shadow) -> #F2478A -> #FA8ABA -> #FFD1E8 -> #FFFFFF (highlight)
- Font: Inter 300/400/500/600 (already loaded site-wide). Headline is font-weight 300.

================================================================================
2. STAGE
================================================================================
- Root: <main> with class "nkx-hero", position relative, width 100%, height exactly
  720px (NEVER 100vh — this renders inside a fixed 1280x720 preview canvas),
  overflow hidden, isolation isolate, display flex, column, justify-content
  space-between, the blush radial background and Inter as its font-family.
- EVERY selector in the inline <style> block is scoped under .nkx-hero
  (e.g. .nkx-hero .navbar) so nothing leaks into the host page. The standalone
  project's global resets (*, html/body, #root) are omitted entirely — the host
  app's Tailwind preflight already provides them.
- The navbar and the modal backdrops are position: absolute (NOT fixed) so they
  resolve against the root, not the viewport.

================================================================================
3. THE FEATHER SPHERE (Three.js, raw — self-contained in the same file)
================================================================================
- A div.stage class "feather-stage", position absolute inset 0, z-index 5, flex
  centered, holds a transparent WebGLRenderer (antialias, alpha, clearAlpha 0,
  pixelRatio capped at 2).
- OrthographicCamera frustum recomputed on resize: unit = min(w,h) * fill / 2
  with fill 0.68 desktop / 0.78 below 768px, then left/right/top/bottom =
  +/- w/2/unit and +/- h/2/unit.
- Sphere: SphereGeometry(1, 160, 120) with matrixAutoUpdate false, oriented by
  makeBasis(e1, pole, e2) where pole = normalize(0.4866, 0.7428, 0.4598),
  e1 = pole x (0,0,1), e2 = pole x e1. Held in a group offset by (0.008, 0.011).
- Fragment shader (verbatim constants): loopSec 0.96, steps 24 (the loop is
  quantised to 25 fps: u = floor(u * 24) / 24), K 1.3, M -3, J 0.55, G 0.85,
  Nt 20. It computes per-vertex value noise (hash-based), a sawtooth tooth
  profile with per-tooth random height and peak (teeth()), then
  f = (th + 0.12*th^2)*K + ph*M - uT + jag and L = (0.10 + 0.90*fract(f)^G)
  modulated by two streak noise taps, brightened near the pole, lit by
  uLight = (-0.45, 0.2, 1) with a pow(nd, 4) specular, rim-darkened by
  (1 - n.z)^2.2, and finally coloured through a five-stop ramp
  (0.74,0.16,0.40)/(0.95,0.28,0.54)/(0.98,0.54,0.73)/(1.00,0.82,0.91)/(1.00,0.99,1.00)
  split at 0.25/0.50/0.78, mixed to near-white at the pole.
- Stardust: 24 points on a 1.25-2.6 ring at z -2, PointsMaterial #EB4888,
  size 2.2 no attenuation, opacity pulsing 0.25 + 0.4*|sin(now*0.003)|.
- Interaction: pointerdown captures and slows the loop to rateT 0.35; pointermove
  while dragging adds dx/dy * 0.004 to angular velocity with 0.9 per-frame decay;
  the pointer also normalises to -1..1 against the stage's getBoundingClientRect
  (NOT window — the preview canvas is scaled) and eases a 0.2 rad tilt plus the
  uMouse/uOn uniforms; wheel is preventDefault with zoomT clamped
  0.55..1.85 via 1 - deltaY*0.0012; double-click toggles rateT between 1 and 2.5.
  After release the spin decays at k = dt * 2.2 (0.4 for the first 600ms).
- Loop: one rAF driven by THREE.Clock with dt clamped to 0.05; all eases are
  min(dt * rate, 1) lerps. prefers-reduced-motion freezes the shader clock.
- Cleanup must cancel the rAF, remove the window resize listener and all six
  canvas listeners (pointerdown/up/leave/move, wheel passive:false, dblclick),
  detach the canvas, and dispose renderer, material, sphere geometry, points
  geometry and points material.

================================================================================
4. NAVBAR (absolute, top 0, full width, z-50)
================================================================================
- pointer-events none on the bar, auto on .nav-left / .nav-right.
- Left: brand (24px SVG of two 3.2x18 rounded rects rotated -35deg in #000, plus
  "NeuralKinetics" 14px/600 hidden below 768px), a black pill Menu button
  (padding 3px 12px 3px 3px, white 28px circle with a lucide Plus 12/3 that
  rotates 90deg on hover, "Menu" 11px/500 white), and a #F8E3EE tags pill with
  "Advanced Bionics" / dot / "Cognitive AI" (11px/500 #3b182b, shown >= 768px).
- Right: #F8E3EE pill with a 28px #170912 circle holding a four-dot 12px SVG grid
  and "Adaptive Systems" label (hidden below 768px); clicking opens the Features
  modal.
- Entrance: motion.nav from y -16 / opacity 0 over 0.8s, easing [0.16,1,0.3,1].

================================================================================
5. FOOTER (bottom, z-30, fade-up gradient)
================================================================================
- background linear-gradient(to top, #FDF1F6 0%, rgba(253,241,246,0.90) 55%,
  transparent 100%), padding 24/20/28 mobile and 32/32/36 desktop in a row layout
  justify-between align-end at >= 768px; pointer-events none with auto on the
  left and right blocks.
- Left column (gap 16, max-width 780): subtitle row (8px #E8367F dot with an
  8px glow + "Best digital banking card 2026" 13px rgba(35,15,28,0.65));
  <h1 class="hero-heading"> two block spans "One Card, Zero" / "Limits. Worldwide."
  at font-weight 300, clamp(2.5rem, 5.5vw, 4.5rem), letter-spacing -0.03em,
  line-height 1, color #170912; then the button group.
- Buttons: .btn-primary (#170912 pill, white, 13px/500, hover translateY(-2px)
  with a #2e1224 fill and 0 6px 18px shadow) opens the Features modal;
  .btn-secondary (white/65 pill, 1px rgba(220,80,135,0.35) border,
  backdrop-blur 8px, hover solidifies to white/0.9 with a #D23273 border) opens
  How It Works. Both use the same cubic-bezier(0.16,1,0.3,1) 0.2s transitions.
- Right: three glass tag pills "Neuromorphic" / "AGI" / "Cybernetics"
  (white/85, 1px rgba(225,90,140,0.22), 11px/500 #3b182b, hover lifts 1px).
- Entrance choreography: footer delay 0.5s/1s, subtitle 0.6s, heading 0.8s,
  buttons 1.0s, tag pills 1.1s — all easing [0.16,1,0.3,1].

================================================================================
6. DIALOGS (both use class .menu-backdrop: absolute inset 0, z-99, black/40,
   backdrop-blur 8px, flex centered)
================================================================================
- Menu overlay (menuOpen state): white card, radius 24, padding 32, max-width 440,
  header "Navigation" 18px/600 + a 32px #F4F4F6 round close button with a lucide
  X 18. Five .menu-nav-link rows (radius 12, #fafafa, hover #f0f0f2 and
  translateX(3px)) — Core Architecture/v4.2, Neural Protocols/Active, Global
  Liquidity Engine/Zero-latency, Bionic Biometrics/L4 Secure, Institutional
  Access/Direct — each row closes the menu and opens one of the two info modals;
  the tag sits right with a 13px ArrowUpRight.
- Info modal (activeModal state, 'features' | 'how-it-works'): white card radius
  20, max-width 500, padding 28. Header title is "Architectural Capabilities" or
  "Kinetic Workflow". Features: intro paragraph then three #F8F8FA rows with a
  black 8px-radius icon tile (lucide Zap / ShieldCheck / Globe 16): Sub-Millisecond
  Execution, Neuromorphic Identity, Global Universal Parity. How It Works: intro
  then three numbered 28px black circles: Zero-Knowledge Provisioning, Adaptive
  Dynamic Routing, Cognitive Risk Neutralization. A full-width .btn-primary
  "Dismiss" closes it. Cards animate scale 0.95 -> 1 with y 10/15 over 0.3/0.35s;
  clicking the backdrop closes; e.stopPropagation() inside the card.

================================================================================
7. RULES
================================================================================
- Single self-contained file: the sphere, the dialogs and the whole stylesheet
  live inline (a const CSS template string rendered through <style> inside the
  root). No external CSS files, no document.title writes, no global selectors.
- Responsive breakpoint at 768px only (brand name, tags pill, adaptive label,
  footer row layout).
  - prefers-reduced-motion: the shader clock stops; the scene stays rendered.`
  },
  {
    id: 'redline-mars-hero',
    title: 'Redline',
    previewImage: '/assets/template-previews/build-with-ui-hub/redline-mars-hero.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/Redline.webm',
    description: 'Three-step Mars travel hero: a 3D Redline planet swells in front of a giant white MARS word, swings aside to light up the Tharsis territory with four landing sites and a cropped photo card, then dives into the planet, whites out in a dust cloud and lands on a canyon with a working booking bar.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React 19 (TypeScript)',
    styling: 'Scoped Pure CSS',
    animation: 'Three.js Equirect Mars Sphere + Custom GLSL Tharsis Highlight + 1300/2500 ms State Machine + Canvas Dust Motes',
    isPro: false,
    previewGradient: 'from-[#2a0d04] via-[#a23f12] to-[#e8283c]',
    accentColor: '#e8283c',
    stats: {
      pages: 1,
      rating: 5.0,
      downloads: '0'
    },
    features: [
      'One float st (0..2) drives the whole hero: a full-screen MARS word + planet, a Tharsis territory pass with four landing sites and a cropped card, then a camera dive into the planet, a warm-white dust fog and a canyon landing - every value recomputed each frame from st alone',
      'Seam-fixed Mars texture: the source equirect map is loaded crossOrigin anonymous, stretched into a 1344x672 (2:1) canvas, the left 7% is alpha-masked across the seam, and the top/bottom 3.5% are pinched into the map polar tone before it becomes a CanvasTexture (NoColorSpace, RepeatWrapping, max anisotropy)',
      'Custom GLSL surface shader: pow(col, 2.6) tint, screen-space luma bump from two texel taps, pow(diff, .85) sun ramp, an acos-based Tharsis disc with a luma-warped edge and a rim fresnel, plus a back-side additive atmosphere shell at 1.14r',
      'Drag to spin with throw inertia, click the planet to advance, wheel steps with a 1400 ms lock, Escape steps back while hovered, plus a three-dot rail, Home/Explore links and click-to-land site rows',
      'Photo card crops come from one 2336x1744 sheet: background-size (2336/w)*100% (1744/h)*100% and background-position x/(2336-w)*100% y/(1744-h)*100%, so all four sites share one downloaded image',
      'Landing layers: canyon plate parallaxed at -14px, spire plate at -46px and scaled 1.06, destination headline at -26px, a fog wash in/out and a scrim, all driven by seg(b, ...) windows',
      '34 canvas dust motes on a seeded LCG with a radial-gradient sprite, DPR capped at 1.5, fading on the landing step',
      'Fully self-contained single file: no Tailwind utilities, no global selectors, a 720px stage, a container-query responsive block at 760px and prefers-reduced-motion collapsing transitions to one frame'
    ],
    promptPreview: `Build an exact, pixel-accurate recreation of the "Redline - Mars Trips" three-step 3D space-travel hero in React 19, TypeScript and raw Three.js. Pure scoped CSS - no Tailwind utilities, no GSAP, no Motion.

================================================================================
1. DESIGN TOKENS
================================================================================
- Stage background, behind every layer: radial-gradient(58% 72% at 50% 47%, #d0591f 0%, #a23f12 32%, #6b2409 62%, #3b1405 100%)
- Accent red #e8283c (booking CTA, pin halo, Tharsis highlight core); deep brown #2a0d04
- Booking bar: white surface, ink #2b1a12, labels #9a877b, dividers #eadfd6, button hover #c41426
- Destination headline #fff4e6; word 1 (THARSIS) rgba(255,255,255,.74); generic ink #fff
- Fog: radial-gradient(70% 64% at 50% 46%, #fbe6cd 0%, #f6d3ae 52%, #b36a37 100%)
- Top scrim: linear-gradient(rgba(44,14,3,.62), rgba(44,14,3,0)) over the first 150px
- Font: Montserrat 300/400/500/600/800/900. The host may not ship it, so inject ONE
  id-guarded <link> to fonts.googleapis.com from the engine. All chrome copy is
  uppercase; only the logo wordmark and the input values keep their case.

================================================================================
2. STAGE
================================================================================
- Root div.rlx-hero: position relative, width 100%, height exactly 720px (NEVER
  100vh - this renders inside a fixed 1280x720 preview canvas), overflow hidden,
  isolation isolate, container-type size, the radial background, Montserrat,
  color #fff, -webkit-font-smoothing antialiased.
- EVERY selector is scoped under .rlx-hero. The standalone project's global
  resets (*, html/body, #root) are omitted. Declare only a scoped reset
  (.rlx-hero * and its ::before/::after get box-sizing/margin/padding 0), plus
  a{color:inherit;text-decoration:none} and button{font:inherit;color:inherit;
  background:none;border:0;cursor:pointer}.
- Viewport units are mirrored as CONTAINER units with fallbacks: write the vw/vh
  form first, then the cqw/cqh/cqmin form. The layout must measure the 1280px
  stage, not the browser window, or the hero breaks when the preview is scaled.
- Every direct child is position:absolute, inset via left/top/right/inset.
- Layer order (z-index): flare 1, word0 2, eyebrow 3, GL canvas 4, dust canvas 5,
  pin 6, word1 6, sites 7, card 7, region 7, hint 7, land 8, dest 9, fore 10,
  fog 11, booking bar 12, scrim 13, header 20, rail 20.
- ONE state float st (0..2) drives everything. st is interpolated, not snapped;
  every moving value is recomputed each frame from st. No CSS transitions on
  transform/opacity of the scene layers.

================================================================================
3. STATE MACHINE
================================================================================
- spanMs(lo, hi) is additive: 1300 ms per unit across 0..1 and 2500 ms per unit
  across 1..2, so 0->1 is 1300 ms, 1->2 is 2500 ms, 0->2 is 3800 ms.
- go(n): clamp to 0..2, ignore if n === target; from = st, to = n,
  t0 = performance.now(), dur = spanMs(min(from,to), max(from,to)) - or dur = 1
  under prefers-reduced-motion.
- Each frame: k = io(seg(now, t0, t0+dur)) with io = cubic in-out
  (k < .5 ? 4k^3 : 1 - (-2k+2)^3 / 2); st = from + (to-from)*k; snap to to
  and clear dur when k >= 1.
- Derived drivers: a = clamp01(st), b = clamp01(st - 1). Every scene window is a
  seg(...) ramp of a or b, eased with out(k) = 1 - (1-k)^3 where noted.
- Intro: the engine measures for 1.5 s from the first texture load (or a 900 ms
  fallback): grow = out(seg(age, 0, 1.5)) for the planet, iw = out(seg(age, .75,
  1.7)) for the clipped word reveal.

================================================================================
4. THE PLANET (Three.js, raw, same file)
================================================================================
- WebGLRenderer({ canvas, alpha: true, antialias: true }); setPixelRatio(min(dpr, 2)).
  If the constructor throws, bail out and keep the DOM hero usable.
- Scene graph: planet (positioned in px) > tilt (rotation.x = pitch) > spin
  (rotation.y = yaw) > surface. Atmosphere is a child of planet, NOT of spin.
- OrthographicCamera(-W/2, W/2, H/2, -H/2, -2e5, 2e5); recompute left/right/top/
  bottom on every measure, then updateProjectionMatrix(). No perspective.
- surface = SphereGeometry(1, 128, 96) with a ShaderMaterial:
    varying vec2 vUv; varying vec3 vObj; varying vec3 vN;
    void main(){ vUv = uv; vObj = normalize(position);
      vN = normalize(mat3(modelMatrix) * normal);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }
  Fragment shader (verbatim behaviour):
    uniforms sampler2D map, vec2 texel, vec3 sun, vec3 hiDir, float hi, hiR, ready.
    col = texture2D(map, vUv).rgb; col = pow(col, vec3(2.6)) * vec3(1.18,.74,.56);
    n = normalize(vN); t = normalize(cross(vec3(0,1,0), n)); b = cross(n, t);
    dx = luma(vUv + vec2(texel.x*2, 0)) - luma(vUv - vec2(texel.x*2, 0));
    dy = luma(vUv + vec2(0, texel.y*2)) - luma(vUv - vec2(0, texel.y*2));
    n = normalize(n - (t*dx + b*dy) * 1.9);
    diff = max(dot(n, sun), 0.);
    lit = col * (vec3(1.5,1.32,1.18) * pow(diff, .85) + vec3(.2,.09,.06));
    d = acos(clamp(dot(normalize(vObj), hiDir), -1., 1.)) + (luma(vUv) - .45) * .22;
    m = smoothstep(hiR, hiR - .03, d);
    edge = smoothstep(.03, .0, abs(d - hiR + .01));
    lit = mix(lit, mix(lit, vec3(.62,.012,.07) * (.25 + diff*1.05) * (.5 + luma(vUv)*1.1), .9), m*hi)
        + vec3(1.,.42,.4) * edge * hi * .22;
    fres = pow(1. - max(vN.z, 0.), 3.2);
    lit += vec3(1.,.5,.26) * fres * (.05 + diff * .5);
    lit = lit / (lit * .3 + 1.) * 1.3;
    gl_FragColor = vec4(pow(lit, vec3(1./2.2)), 1.) * ready;
    luma(u) = dot(texture2D(map,u).rgb, vec3(.3,.6,.1)).
- Atmosphere = SphereGeometry(1.14, 64, 48), ShaderMaterial with side BackSide,
  AdditiveBlending, transparent, depthWrite false:
    vert: vN = normalize(mat3(modelMatrix)*normal);
    frag: z = clamp(-vN.z, 0., 1.); a = smoothstep(.0, .55, z);
      s = .55 + .6 * max(dot(-vN * vec3(1.,1.,0.), normalize(sun * vec3(1.,1.,0.))), 0.);
      a = pow(a, 2.6) * s * .7; gl_FragColor = vec4(vec3(1.,.64,.36), a * ready);
  (Note the zero z component in both dot operands - it keeps the halo on the
  silhouette instead of wrapping it.)
- Uniforms: map starts as a 1x1 DataTexture([18,8,4,255]) so the sphere is a warm
  dark disc until the photo lands; texel = 1/MAP_W, 1/MAP_H; sun =
  normalize(0.62, 0.5, 0.6); hiDir = the Tharsis/site direction; hi = 0; hiR =
  0.62; ready = 0, flipped to 1 only after the texture is uploaded.
- Direction of a map point, matching SphereGeometry's UV layout:
    ph = 2*PI*u; th = PI*v;
    dir = (-cos(ph)*sin(th), cos(th), sin(ph)*sin(th)).
- Drag mapping: yaw += dx * (1.1 / R0); pitch clamp(-1, 1) with the same factor.
  Idle autospin only while st < 0.02 and no drag for 1500 ms at
  dt * (0.08 + (1 - grow) * 2.4). Throw inertia: yaw += vy, vy *= exp(-dt*4).
- When st > 0.02 the planet eases to face the active target: faceYaw =
  atan2(-target.x, target.z), faceLat = asin(clamp(target.y, -1, 1)), f =
  1 - exp(-dt*3.6), delta wrapped to -PI..PI. Below that, pitch eases back to 0.16.

================================================================================
5. MAP TEXTURE - SEAM FIX AND POLES
================================================================================
- new Image(); img.crossOrigin = 'anonymous'; img.src = the local map. Never read
  pixels before onload, and guard every step: a failed load must still run the
  intro (img.onerror -> startIntro()).
- Canvas is 1344x672 (exact 2:1). Draw the source stretched to fill it (the source
  is 2.33:1; the stretch is intentional and is what the sphere expects).
- Seam: fw = round(W * 0.07). Copy the LEFT 7% into a temp canvas, mask it with a
  horizontal linear gradient (rgba(0,0,0,0) -> rgba(0,0,0,1)) via
  globalCompositeOperation = 'destination-in', then draw it at x = W - fw so the
  seam edge fades into the left edge.
- Poles: ph = max(1, round(H * 0.035)); paint a vertical gradient from #e9dfd2 to
  transparent over the top ph rows and the mirror over the bottom ph rows.
- THREE.CanvasTexture(canvas) with colorSpace = NoColorSpace, wrapS =
  RepeatWrapping, anisotropy = renderer.capabilities.getMaxAnisotropy(),
  needsUpdate = true. Then swap uniforms.map.value, reset texel, set ready = 1
  and startIntro().
- Dispose the old texture on cleanup; never dispose the placeholder twice.

================================================================================
6. FRAME VALUES (camera, planet, word, markers)
================================================================================
- measure(): W = root.clientWidth, H = root.clientHeight; portrait = H > W * 1.05;
  R0 = portrait ? W * 0.36 : min(H * 0.3, W * 0.19); cache word0.offsetWidth/Height
  and eyebrow.offsetWidth; resize the renderer, the ortho frustum and the dust
  canvas (dpr capped at 1.5). Re-measure on ResizeObserver, on document.fonts.ready
  and on the first frame.
- bz = io(seg(b, 0, 0.62));
  px0 = portrait ? 0.5*W : lerp(0.5*W, 0.36*W, a);
  py0 = portrait ? lerp(0.4*H, 0.33*H, a) : 0.5*H;
  R = R0 * lerp(0.03, 1, grow) * (1 + a*0.04) * exp(bz*2.5);
  cx = lerp(px0, 0.5*W, bz); cy = lerp(py0, 0.5*H, bz);
  planet.position.set(cx - W/2, H/2 - cy, 0); planet.scale.setScalar(max(R, 1e-4)).
- word0: font-weight 900, font-size min(27cqw, 50cqh), line-height .8,
  letter-spacing -.035em, white-space nowrap, centered via left/top 50%.
  transform = translate(-50%,-50%) translate(wx, wy) where
  wx = portrait ? 0 : -a * 0.08 * W and wy = portrait
  ? -0.1*H + R*1.08 + wordH*0.5 : mouseY * -6 (mouseY is -0.5..0.5 against the
  stage, so the word drifts 3px, not the browser window).
  Reveal: inset = (1 - iw) * 50; clip-path: inset(-10% INSET% -10% INSET%);
  opacity = 1 - seg(a, 0.1, 0.5).
- eyebrow "Book your seat to": 300 weight, clamp(14px, 1.45cqw, 23px),
  letter-spacing .1em, uppercase. Desktop: left = wordCenterX - wordW/2 + 0.02*wordW,
  top = wordCenterY - wordH/2 - 34. Portrait: centered above the 18px gap under
  the word. opacity = iw * (1 - seg(a, 0.05, 0.35)).
- flare: 44cqmin square, margin -22cqmin, radial-gradient(closest-side,
  rgba(255,236,205,.95), rgba(255,176,96,.42) 26%, rgba(255,140,60,.1) 58%,
  transparent); left = cx + R*0.74, top = cy - R*0.62; opacity = grow *
  (0.88 + 0.12*sin(t*1.3)) * (1 - seg(bz, 0, 0.35)).
- hint "Drag to spin - click the planet to land": 11px, letter-spacing .17em,
  uppercase, opacity .8, bottom 4.4cqh, centered; opacity = iw*0.8*(1-seg(a,0,.25)).
- word1 "THARSIS": 800 weight, min(9.4cqw, 19cqh), letter-spacing -.02em,
  color rgba(255,255,255,.74), top 56% of H (46% in portrait),
  translate(-50%,0) translate(0.02*W + (1 - out(seg(a,.45,1)))*40, 0);
  opacity = seg(a,.45,1) * (1 - seg(b,.02,.16)).
- Tharsis pin: a 12px white dot with box-shadow 0 0 0 4px rgba(232,40,60,.75) and
  an ::after ring animating scale .4 -> 1.4 / opacity 1 -> 0 over 2 s (rlx-pulse).
  Project tharsisDir through the current yaw and pitch (rotate z then x by hand:
  pinX = x*cos(yaw) + z*sin(yaw); pinZ = -x*sin(yaw) + z*cos(yaw);
  pinY = y*cos(pitch) - pinZ*sin(pitch); pinDepth = y*sin(pitch) + pinZ*cos(pitch))
  and place it at (cx + pinX*R - 6, cy - pinY*R - 8).
  opacity = seg(pinDepth, .22, .42) * seg(age, 1.6, 2.1) * (1 - seg(a, 0, .3)).
  The label "Tharsis" sits right of the dot: 11px, 600, letter-spacing .16em.

================================================================================
7. SITES, CARD AND REGION (step 1)
================================================================================
- Map coordinates (u, v from the top-left of the equirect map) and card crops on
  the 2336x1744 sheet:
    Olympus Mons      u .121  v .31  box [0, 0, 1150, 810]
    Valles Marineris  u .45   v .56  box [1186, 0, 1150, 810]
    Gale Crater       u .85   v .75  box [0, 900, 1150, 810]
    Jezero Delta      u .61   v .35  box [1186, 900, 1150, 810]
  Tharsis territory: u .15, v .41. Build every dir with the formula in section 4.
- Rail list (ul.rlx-sites): right 6.2%, top 50%, translateY(-50%), display grid,
  gap clamp(30px, 6.6cqh, 62px). ::before is a 1px rgba(255,255,255,.5) vertical
  line at right 5px, 6px inset top/bottom. Each li: right-aligned, padding-right
  30px, 500 weight, 11.5px, letter-spacing .07em, uppercase, transition
  font-size .3s. ::after is a 9px white dot at right 1px, margin-top -5px,
  transition transform/box-shadow .3s. Active li: font-size 15px, dot scaled 1.5
  with box-shadow 0 0 0 7px rgba(255,255,255,.28).
- Visibility: sitesOpacity = seg(a,.55,1) * (1 - seg(b,0,.14)); set opacity,
  visibility hidden under 0.01 and pointer-events auto only above 0.6, so an
  invisible rail never eats a drag.
- Card (div.rlx-card): right calc(6.2% + 196px), width clamp(170px, 15.5cqw,
  250px), aspect-ratio 1.42, border-radius 3px, box-shadow 0 22px 44px
  rgba(20,4,0,.45), background-repeat no-repeat, overflow visible, opacity and
  pointer-events tied to sitesOpacity, translateX((1 - out(seg(a,.6,1))) * 26).
  On pick(index): backgroundImage = the sheet; background-size =
  (2336 / w * 100)% (1744 / h * 100)%; background-position =
  (x / (2336 - w) * 100)% (y / (1744 - h) * 100)%; top = the hovered row's
  center minus half the card height, measured in stage pixels
  (divide the getBoundingClientRect delta by rootRect.width / root.offsetWidth).
  The card's CTA is an absolutely positioned var(--red) chip at left -26px,
  bottom 18%, 10.5px/600 uppercase, padding 9px 15px, radius 2px, shadow
  0 8px 18px rgba(120,10,20,.45).
- Region label: centered, clamp(26px, 3.4cqw, 54px), 500 weight,
  letter-spacing .04em, uppercase, the picked site name; opacity =
  seg(b,.14,.26) * (1 - seg(b,.42,.52)).
- Hovering a row calls pick(i) (swap card crop + region text + dest name);
  clicking it calls pick(i) then go(2).

================================================================================
8. LANDING (step 2)
================================================================================
- showLand = b > 0.5 toggles visibility of land, fore and dest.
- land: inset 0, background-size cover, background-position 50% 60%;
  transform translate(mouseX * -14, lerp(0.2*H, mouseY * -8, lk)) scale(lerp(1.3,
  1.05, lk) * (1 + 0.02*sin(t*0.18))) with lk = out(seg(b,.5,1)).
- fore: inset 0, background-size cover, background-position 50% 100%;
  translate(mouseX * -46, lerp(0.42*H, 0, fk)) scale(1.06) with
  fk = out(seg(b,.58,1)).
- dest: centered column, small = "THARSIS" 300 weight min(5.2cqw, 11cqh),
  letter-spacing .04em, opacity seg(b,.8,1)*.92; b = the site name, 900 weight
  min(9.2cqw, 19cqh), letter-spacing -.03em, #fff4e6. transform
  translate(mouseX * -26, lerp(0.62*H, 0.27*H, dk)) with dk = out(seg(b,.66,.98));
  portrait uses 0.3*H.
- fog: radial gradient above; opacity = seg(b,.36,.54) * (1 - seg(b,.62,.96)).
- scrim: top 150px gradient; opacity = seg(b,.6,.9).
- The dust canvas stays above the planet but below the booking bar; on landing
  multiply mote alpha by 0.7.

================================================================================
9. CHROME
================================================================================
- Header: absolute top, full width, z 20, flex align-center,
  padding clamp(18px, 3.2cqh, 30px) clamp(20px, 2.6cqw, 42px), 11.5px/500,
  letter-spacing .05em, uppercase, pointer-events none with auto on children.
  Left: the Redline mark - a 34x30 SVG of two white arcs (stroke 3.2 and 2,
  round caps) plus a filled 3.5r circle - then "Redline" 19px/800, letter-spacing
  -.01em, no uppercase. Then Login, Sign up as margin-left clamp(16px,2.6cqw,38px)
  links at opacity .92. Then a search glyph (16px, stroke 2) and a 42px circular
  menu button on rgba(255,255,255,.2), hover .34, holding the three-line glyph.
- Rail: left clamp(20px,2.6cqw,42px), top 50%, translateY(-50%), grid gap 15px,
  three 9px dots at rgba(255,255,255,.45); active dot is white and scaled 1.35.
  Clicking dot i calls go(i). Active dot = Math.round(st).
- Booking bar (form.rlx-bar): left 50%, bottom 7.5cqh, translateX(-50%),
  width min(86cqw, 920px), grid-template-columns 1fr 1fr 1fr 68px, white,
  radius 3px, shadow 0 24px 60px rgba(30,6,0,.5). Three cells with
  padding 15px 22px and a 1px #eadfd6 right border: labels
  "Depart Earth" / "Return" / "Passengers" (10px/500, .09em, uppercase,
  #9a877b) over inputs defaulting to "12 Mar 2041", "30 Sep 2042", "2 adults"
  (600 15px Montserrat, no border/outline, full width). Submit is a full-height
  var(--red) button with a white arrow, radius 0 3px 3px 0, hover #c41426.
  opacity = seg(b,.86,1); pointer-events only above .25; it enters with
  translate(-50%, (1 - out(bk)) * 34px). Prevent the form default.
- Scrim and bar sit above the landing art; the header and the dust stay above
  the scrim where they must stay legible.

================================================================================
10. INTERACTIONS
================================================================================
- Pointer coordinates must be converted to STAGE pixels:
  rect = canvas.getBoundingClientRect(); scale = rect.width / W;
  x = (clientX - rect.left) / scale; y = (clientY - rect.top) / scale.
  The preview is scaled by a CSS transform, so raw clientX is wrong.
- Pointerdown (button 0) on the canvas: dragging = true, reset moved and vy,
  cursor grabbing. Pointermove on the root updates pointer/mouse and, while
  dragging, accumulates moved += |dx| + |dy| and spins. Pointerup on window or
  pointercancel: stop, and if moved < 6 and the point is within R of (cx, cy)
  and st < 2, go(to + 1).
- Wheel on the root (passive false): ignore targets inside .rlx-bar or header,
  ignore |deltaY| < 8, lock for 1400 ms, preventDefault, go(to +/- 1) by sign.
- Escape while the pointer is over the hero: go(to - 1).
- Home link (logo): preventDefault, go(0). Card CTA: preventDefault, go(2).
- Reduced motion: dur = 1 so every step completes in one frame, and the shader
  time-based drift stays harmless. Honour the media query changes at runtime.
- Cleanup: cancel the rAF, clear the intro timeout, disconnect the ResizeObserver,
  remove every listener (canvas, root, window, links, rows, rail dots), dispose
  both geometries/materials, the loaded texture, the placeholder and the renderer.

================================================================================
11. DUST MOTES
================================================================================
- A second canvas (pointer-events none, z 5) sized W x H at dpr min(dpr, 1.5).
- 34 motes from a seeded LCG (seed 0x1a2b3c, x = (seed*1664525 + 1013904223) %
  4294967296): x, y in 0..1, r = 3 + r2*34, s = .004 + r*.012, phase p = r*6.28.
- Pre-render one 64x64 sprite: radial gradient rgba(255,214,170,.95) ->
  rgba(255,180,120,.42) at 40% -> transparent.
- Each frame: clear, setTransform(dpr,0,0,dpr,0,0), then for each mote
  x = (((mote.x + t*mote.s + 2) % 1.1) - 0.05) * W,
  y = (mote.y + sin(t*.3 + p)*.02) * H,
  alpha = (0.3 + 0.35*sin(t*.7 + p)^2) * (b > .5 ? 0.7 : 1);
  drawImage(sprite, x - r, y - r, 2r, 2r). Reset globalAlpha to 1 afterwards.

================================================================================
12. RESPONSIVE (container query, not media query)
================================================================================
- Use @container (max-width: 760px) ON THE HERO ITSELF, so a phone-sized browser
  never applies mobile CSS to the 1280px preview canvas.
- Inside it: hide header links; word0 29cqw; eyebrow 12px; word1 15cqw; move the
  sites to right 18px / bottom 11cqh / no transform / gap 22px; move the card to
  left 18px / bottom 11cqh / width 42cqw / top auto and its CTA to left 8px /
  bottom 8px; dest b 11cqw and small 7cqw; booking bar to two columns,
  width calc(100% - 32px), bottom 4cqh, 11px 14px cells, 46px submit;
  hide the rail and the hint; fore background-size 210% auto. The portrait
  branch keeps the planet centered at 0.5W / 0.33H with R0 = 0.36W.

================================================================================
13. IMAGES AND RULES
================================================================================
- Four images, no more: the equirect map, the canyon plate, the spires plate and
  the 2336x1744 photo sheet. Ship them locally under
  /assets/build-sections/redline-mars/ (mars-map.webp, canyon.webp, spires.webp,
  sites-sheet.webp) and reference them from constants. A third-party CDN image
  must never be the default art: it makes the first paint hostage to a remote host.
  Reference originals (for restoring the art):
    map    https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_030432_a1948696-c1d5-4468-845e-7d1291f80943.png&w=2688&q=92
    canyon https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_030420_da39d0cf-af67-4e33-a487-6469549cfbff.png&w=2400&q=88
    spires https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_030420_fe406b69-3e6f-4b7c-a17e-ef09db0d270b.png&w=2400&q=88
    sheet  https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261031_030420_e222aa05-c121-4f31-a466-0321badc0e28.png&w=1400&q=85
- Single self-contained file: markup, the scoped stylesheet and the engine live in
  one .tsx. Prefix every class with rlx- and never use ids for styling (a second
  mount would duplicate ids) - inputs use ids only for htmlFor.
- No document.title writes, no global selectors, no external CSS, no animation
  library. Exactly one rAF loop. The planet must be visible within the first
  second: the placeholder disc and the intro render before the photo decodes.`
  },
  {
    id: 'distill-comparison-hero',
    title: 'Distill',
    previewImage: '/assets/template-previews/build-with-ui-hub/distill-comparison-hero.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/Distill.webm',
    description: 'Distill - full-viewport AI-readability comparison hero: a drifting conveyor of six Kessler mini-site cards turns into HTML at a glowing orange scanner while a 2D canvas pixel dissolve and a live token-reduction counter explain what agents receive.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'Plain HTML + Vanilla JavaScript',
    styling: 'Scoped CSS + embedded WOFF2 fonts',
    animation: 'Single rAF conveyor belt + 2D canvas pixel dissolve',
    isPro: false,
    liveDemoUrl: '/assets/build-sections/distill/index.html',
    previewGradient: 'from-[#EEF0F2] via-[#FFE1D3] to-[#FF5A1F]',
    accentColor: '#FF5A1F',
    stats: { pages: 1, rating: 5, downloads: '0' },
    features: [
      'Full-viewport comparison hero with a 56px nav, serif two-line headline, right-hand paragraph and orange pill, positioned for 1440 x 810.',
      'Six real Kessler mini-site cards built in HTML and CSS with container-query sizing, CDN photography and distinct pricing, case, vision, alloy and journal layouts.',
      'One requestAnimationFrame engine drives the leftward belt, hover slowdown, pointer drag with inertia and horizontal wheel scrubbing.',
      'A 2D canvas draws the haze, hash-dithered orange pixel dissolve and free sparks in sync with each card position.',
      'The card clip path reveals real grey monospace HTML and comment metadata left of the scanner while a token counter eases to the current card reduction.',
      'Self-hosted Inter, Newsreader and IBM Plex Mono WOFF2 fonts are embedded as base64 so the entire scene is one framework-free file.',
      'Reduced motion stops autoplay, twinkle and sparks while preserving manual drag scrubbing; mobile stacks the hero and resizes the belt at 767px.',
    ],
    promptPreview: DISTILL_PROMPT,
    toolPrompts: {
      advance: DISTILL_PROMPT,
      antigravity: DISTILL_PROMPT,
      claude: DISTILL_PROMPT,
      cursor: DISTILL_PROMPT,
      lovable: DISTILL_PROMPT,
    },
  },
  {
    id: 'seaRing',
    title: 'seaRing',
    previewImage: '/assets/template-previews/build-with-ui-hub/seaRing.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/seaRing.webm',
    description: 'seaRing - single-file Noa Ellsworth portfolio with Home and Build views, a 3D cylindrical ring of 16 video cards over a sunlit turquoise sea, pointer parallax, floating petals and mist, sentence-hover preview cards, and an interactive project brief builder.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'Plain HTML + Vanilla JavaScript',
    styling: 'Scoped CSS + inline SVG grain',
    animation: 'Spring-tracked 3D ring + rAF physics',
    isPro: false,
    liveDemoUrl: '/assets/build-sections/sea-ring/index.html',
    previewGradient: 'from-[#0A0E11] via-[#123642] to-[#3AA8D0]',
    accentColor: '#3AA8D0',
    stats: { pages: 2, rating: 5, downloads: '0' },
    features: [
      'Single-file vanilla HTML, CSS and JavaScript portfolio with #home and #build views.',
      'Sixteen non-navigating video cards positioned on a spring-driven 3D cylindrical ring with wheel, drag and touch rotation.',
      'Turquoise sea plate and loop video, parallax layers, seventeen petals, fourteen motes and animated mist.',
      'Sentence-hover preview card with spring tracking, viewport-edge flipping, poster media and autoplaying preview video.',
      'Choreographed loader with Noa letter rise, typed LOADING SITES, odometer progress and failsafe skip via Escape or Tab.',
      'Build view project brief with underline blanks, timeline radiogroup, magnetic mailto button, copy and share controls.',
      'Full responsive rules at 820px and live prefers-reduced-motion handling.',
    ],
    promptPreview: SEA_RING_PROMPT,
    toolPrompts: {
      advance: SEA_RING_PROMPT,
      antigravity: SEA_RING_PROMPT,
      claude: SEA_RING_PROMPT,
      cursor: SEA_RING_PROMPT,
      lovable: SEA_RING_PROMPT,
    },
  },
  {
    id: 'halo-arch-hero',
    title: 'Halo Arch Hero',
    previewImage: '/assets/template-previews/build-with-ui-hub/halo-arch-hero.png',
    previewVideo: '/assets/template-previews/build-with-ui-hub/Halo Arch Hero.webm',
    description: 'Halo Arch Hero - a full-viewport React and Three.js portfolio intro where 40 cards fly into a half-tunnel arch, a sunset sky is revealed, the arch opens into a wide drifting arc, and the headline, nav and stat counters frame themselves around it.',
    category: 'Agency & Portfolio',
    badge: 'NEW',
    framework: 'React + Three.js',
    styling: 'Scoped CSS-in-JS with Tailwind-compatible container queries',
    animation: 'One-clock Three.js arch timeline with drag inertia',
    isPro: false,
    previewGradient: 'from-[#F6F4EF] via-[#E7B7A0] to-[#3D5CFF]',
    accentColor: '#3D5CFF',
    stats: { pages: 1, rating: 5, downloads: '0' },
    features: [
      'Forty portrait cards are baked to rounded 9:16 canvas textures and mounted as plane meshes inside one Three.js ring.',
      'Cards launch from bottom-centre and fill the arch from its crown outward before the lower half completes behind the page.',
      'A single master clock drives the odometer, wordmark shrink, sky reveal, arch opening, framing, headline lines and stat counters.',
      'Perspective camera is calibrated so one world unit equals one CSS pixel at z = 0, keeping the stage pixel-aligned at every size.',
      'The opened arc drifts continuously and supports pointer drag with exponential inertia once the intro has settled.',
      'ResizeObserver, IntersectionObserver, a five-second asset cap and prefers-reduced-motion keep playback safe and responsive.',
    ],
    promptPreview: HALO_ARCH_HERO_PROMPT,
    toolPrompts: {
      advance: HALO_ARCH_HERO_PROMPT,
      antigravity: HALO_ARCH_HERO_PROMPT,
      claude: HALO_ARCH_HERO_PROMPT,
      cursor: HALO_ARCH_HERO_PROMPT,
      lovable: HALO_ARCH_HERO_PROMPT,
    },
  },
  {
    id: 'flowing-blue-kinetic-hero',
    title: 'The Flow of Future',
    description: 'Full-viewport kinetic hero for UI-HUB layered directly over the existing FlowingBlueBackground WebGL shader (unchanged). Features a floating command navbar, monumental KINETIC COMPONENTS headline, CLI copy dock, Quick Start CTA, and interactive panels (Quick Start / Components / Pricing / Command) with a live flow-speed switcher. No dark scrims, vignette, or blur overlays over the background.',
    category: 'SaaS & AI',
    badge: 'NEW',
    framework: 'React (TypeScript)',
    styling: 'Tailwind CSS + scoped CSS',
    animation: 'WebGL flowing blue shader (FlowingBlueBackground) + motion/react',
    isPro: false,
    previewVideo: '/assets/template-previews/build-with-ui-hub/Kairo.webm',
    previewGradient: 'from-[#081F72] via-[#1F5CFF] to-[#7AD7FF]',
    accentColor: '#2F7BFF',
    stats: { pages: 1, rating: 5.0, downloads: '0' },
    features: [
      'Reuses the existing FlowingBlueBackground WebGL shader as a full-bleed, unchanged background layer (no dark scrims, vignette, or blur overlays); flow speed is controlled live via the Quick Start panel.',
      'Floating centered navbar (UI-HUB glowing orb wordmark, Pricing/Components buttons, command-search button, fullscreen toggle) with Cmd/Ctrl+K shortcut and Escape-to-close.',
      'Monumental editorial headline: "UI-HUB\'s" kicker, "KINETIC / COMPONENTS" in Outfit display, and "For React & Tailwind" serif sub-label with subtle motion entrance (respects prefers-reduced-motion).',
      'Bottom CLI dock showing `npx --yes @uihub1/cli@latest login` with one-click copy feedback, paired with a glowing blue "Quick Start" primary CTA.',
      'Interactive modal panels: Quick Start (copy CLI + 0.25x/0.5x/1.0x flow speed switcher wired to FlowingBlueBackground), Components (copy npx --yes @uihub1/cli@latest use <slug>), Pricing (Open Core / All-Access), and Command search (filter + copy).',
      'Preview-safe adaptation: fixed 720px stage, scoped Outfit/Cormorant Garamond/JetBrains Mono font loading, absolute modal overlay, and fullscreen scoped to the hero root.',
    ],
    promptPreview: `Build a full-viewport (h-dvh w-screen overflow-hidden) React + TypeScript + Tailwind CSS v4 hero section for UI-HUB layered directly over an existing full-bleed FlowingBlueBackground WebGL shader component (do NOT add dark scrims, vignette overlays, or blur layers over the background canvas so the flowing blue wave remains 100% crisp and visible).

Stack/fonts: react, lucide-react, motion (motion/react). Google Fonts: Outfit (400;500;600;700) for display/UI, Cormorant Garamond (500;600) for serif kickers, JetBrains Mono (400;500) for CLI/speed controls.

Layout: outer relative h-dvh w-screen overflow-hidden bg-[#0b0b0b] text-slate-100. Background z-0 absolute inset-0 pointer-events-none wrapping <FlowingBlueBackground speed={flowSpeed} /> (default 0.5). Foreground z-10 flex h-full flex-col justify-between px-4 pt-5 pb-9 sm:px-6 sm:pb-12 containing (1) top floating navbar, (2) center monumental headline, (3) bottom CLI command + Quick Start dock.

Navbar (centered max-w-[660px]): rounded-2xl border border-white/[0.08] bg-[#121318]/85 px-4 py-2 shadow backdrop-blur-md. Left brand: UI-HUB wordmark with 20x20 glowing blue orb (radial-gradient circle at 70% 55%, #38bdf8 -> #0284c7 -> #090d16, ring sky-300/25). Right: nav buttons Pricing + Components (text-[13px] text-slate-300/85 hover white) and 32x32 icon buttons for Command search (opens command modal; also Cmd/Ctrl+K) and Fullscreen toggle (Maximize2/Minimize2, document fullscreen).

Headline (center): motion.div entrance (opacity/y 10 -> 0, duration 0.5 ease [0.16,1,0.3,1], respects reduced motion). Kicker "UI-HUB's" (Cormorant Garamond). H1 "KINETIC / COMPONENTS" (Outfit, clamp 2.8rem-5.65rem, 700 uppercase, tracking -0.04em, leading 0.94, #f2f4f8, drop shadow). Sub-label "For React & Tailwind" (Cormorant Garamond).

Bottom dock: CLI pill (bg #07090d/95 border white/12 rounded-xl) showing "npx --yes @uihub1/cli@latest login" with copy button (Copy->Check sky-400 for 1800ms). Quick Start button (bg #007bff, hover #1a8cff, glow shadow) opens quickstart modal.

Interactive modal overlay (absolute inset-0 z-20 bg-black/60 backdrop-blur-sm; card max-w-lg bg #0b0d12/95 border sky-300/20 rounded-2xl). Panels: Quick Start (copy CLI + 0.25x/0.5x/1.0x flow speed switcher wired to FlowingBlueBackground speed), Components (Flowing Blue Hero/flowing-hero, Floating Command Bar/floating-nav, CLI Action Dock/cli-dock with copy "npx --yes @uihub1/cli@latest use <slug>"), Pricing (Open Core $0 / All-Access $79 selectable, continue to Quick Start), Command (autofocused search filters components, click copies slug). Close on backdrop/Escape/X. Keep FlowingBlueBackground unchanged.`,
  },
];

/**
 * Public URLs for the "Build with UI HUB" section live in their own
 * dependency-free module so the navbar search box can read them without pulling
 * this ~800 kB catalog into the initial bundle. Re-exported here because every
 * lazy consumer already imports from templatesData.
 */
export {
  BUILD_WITH_UI_HUB_SECTIONS,
  BUILD_WITH_UI_HUB_IDS,
  buildWithUIHubSlugByTemplateId,
} from './buildWithUIHubSlugs';
export type { BuildWithUIHubSection } from './buildWithUIHubSlugs';

import {
  BUILD_WITH_UI_HUB_IDS,
  BUILD_WITH_UI_HUB_SECTIONS,
  buildWithUIHubSlugByTemplateId,
} from './buildWithUIHubSlugs';

/** The "Build with UI HUB" catalog, resolved from the master template list. */
export const buildWithUIHubTemplates: TemplateItem[] = websiteTemplates.filter((template) =>
  BUILD_WITH_UI_HUB_IDS.includes(template.id),
);

/** Public slug -> master template record. Used by the detail page and the left rail. */
export const buildWithUIHubTemplateBySlug: Record<string, TemplateItem> = Object.fromEntries(
  BUILD_WITH_UI_HUB_SECTIONS.flatMap((section) => {
    const template = websiteTemplates.find((t) => t.id === section.templateId);
    // A slug whose template record is missing would render an empty page, so it
    // is dropped here rather than surfaced as a 404 at navigation time.
    return template ? [[section.slug, template] as const] : [];
  }),
);
