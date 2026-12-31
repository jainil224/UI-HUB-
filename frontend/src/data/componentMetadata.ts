export interface PropDefinition {
  name: string;
  type: string;
  default: string;
  description: string;
}

export interface VibeMeta {
  behavior: string;
  states: { from: string; to: string };
  cssProperties: string[];
  description?: string;
  libraries?: string[];
  requirements?: string[];
}

export interface ComponentConfig {
  props: PropDefinition[];
  vibeMeta: VibeMeta;
}

export const COMPONENT_CONFIG: Record<string, ComponentConfig> = {
    "trading-candle": {
        props: [
            { name: "accent", type: "CandleColor | string", default: '"red"', description: "Glow and wick colour: red, blue, green or any hex such as #ff8a00." },
            { name: "trackHeight", type: "string", default: '"260vh"', description: "Total scroll length of the pinned section." },
            { name: "smoothing", type: "number", default: "12", description: "Scroll follow speed; 0 disables smoothing." },
            { name: "title", type: "ReactNode | null", default: "Built For Traders / Not Designed For Failure.", description: "Headline rendered behind the candles; null hides it." },
            { name: "background", type: "string", default: '"#000"', description: "Stage background colour." },
            { name: "showBackground", type: "boolean", default: "true", description: "Show the faint chart candles around the heart." },
            { name: "heartY", type: "number", default: "0.54", description: "Vertical centre of the heart, 0 top to 1 bottom." },
            { name: "maxDpr", type: "number", default: "1.75", description: "Maximum device pixel ratio for the WebGL renderer." },
            { name: "compact", type: "boolean", default: "false", description: "Scrub the animation with an internal scroll column so it works inside a fixed-height library preview." },
            { name: "autoPlay", type: "boolean", default: "false", description: "Drive the fill on a timed loop for non-interactive previews; scroll input remains authoritative when false." },
            { name: "className", type: "string", default: "undefined", description: "Optional class applied to the root element." },
            { name: "style", type: "CSSProperties", default: "undefined", description: "Inline styles merged onto the root element." }
        ],
        vibeMeta: {
            behavior: "A scroll-driven Three.js candlestick heart: seven cinematic candles brighten, then a white fill front and coloured glow sweep down them in world space while faint chart candles sink into the dark.",
            states: { from: "dim grey candles behind a fading headline", to: "accent-filled candles with a sweeping glow" },
            cssProperties: ["webgl", "canvas", "sticky", "scroll-driven", "sdf-shader", "instanced-mesh"],
            description: "Scroll-driven Three.js candlestick heart with rounded-box SDF shaders, instanced chart background, DPR cap and reduced-motion support.",
            libraries: ["react", "three"],
            requirements: ["three WebGLRenderer with LinearSRGBColorSpace", "GLSL rounded-box SDF shaders", "InstancedMesh background candles", "IntersectionObserver and ResizeObserver", "requestAnimationFrame scroll smoothing", "prefers-reduced-motion"]
        }
    },
    "acodibg": {
        props: [
            { name: "trackHeight", type: "string", default: '"700vh"', description: "Total scroll length of the non-compact pinned section." },
            { name: "background", type: "string", default: '"#e4e7ea"', description: "Stage and offscreen background colour." },
            { name: "compact", type: "boolean", default: "false", description: "Scrub with an internal scroll column so the effect works inside a fixed-height library preview." },
            { name: "autoPlay", type: "boolean", default: "false", description: "Drive the six-card carousel on a timed loop for non-interactive previews; scroll input remains authoritative when false." },
            { name: "showHint", type: "boolean", default: "true", description: "Show the centred Scroll hint in non-compact mode; it fades after scroll input." },
            { name: "className", type: "string", default: "undefined", description: "Optional class applied to the root element." },
            { name: "style", type: "CSSProperties", default: "undefined", description: "Inline styles merged onto the root element." }
        ],
        vibeMeta: {
            behavior: "A scroll-driven glass analytics carousel: six rounded cards (Success Rate, B2.Score, Revenue Insights, Measure, Operation Performance, Conversion) warp across a light stage with horizontal perspective, vertical bloom, edge highlights and velocity-based blur. Scroll position is smoothed with exponential inertia and exposed through window.__seek for deterministic scrub testing.",
            states: { from: "the Success Rate card held at centre with neighbouring card peeks", to: "the Conversion card held at centre after all six cards have travelled" },
            cssProperties: ["canvas-2d", "scroll-driven", "glass-cards", "velocity-blur", "edge-highlights", "dpr-capped"],
            description: "Scroll-driven Canvas 2D glass analytics card carousel with six hand-painted cards, inertia smoothing, velocity blur, edge highlights and a byte-faithful standalone source port.",
            libraries: ["react"],
            requirements: ["Canvas 2D offscreen strip and card cache", "DPR cap 2.5 with min(vh/460, vw/290) scale", "requestAnimationFrame inertia and velocity smoothing", "ResizeObserver and IntersectionObserver", "window.__seek scrub hook", "prefers-reduced-motion support", "compact and autoPlay preview modes"]
        }
    },
    "acoding": {
        props: [
            { name: "cards", type: "DealCard[]", default: "the four demo cards", description: "The cards to deal. Each card has a ReactNode face and a screen-reader label." },
            { name: "columns", type: "number", default: "2", description: "Grid columns on wider screens; phones always get one full-width column." },
            { name: "aspect", type: "number", default: "0.6", description: "Card height as a share of its width." },
            { name: "radius", type: "number", default: "24", description: "Corner radius of the cards, in pixels." },
            { name: "length", type: "number", default: "3.6", description: "Section height in screens. More is slower." },
            { name: "tint", type: "string", default: '"#0a45ff"', description: "The light: cards fill with it in flight and it glows through the gaps after them." },
            { name: "tintInk", type: "string", default: '"#ffffff"', description: "Text colour on a card while it is filled with the light." },
            { name: "curl", type: "number", default: "100", description: "How far the cards curl in flight, in degrees across the card." },
            { name: "compact", type: "boolean", default: "false", description: "Scrub inside the parent frame with an internal scroll column, for fixed-height library previews." },
            { name: "className", type: "string", default: "undefined", description: "Optional class applied to the root element." }
        ],
        vibeMeta: {
            behavior: "A scroll-driven card deal: each card rises from the lower corner on its side of the grid, nearly edge on and curled along its inner edge like a sheet of paper, fills with the light as it flies, then untwists and flattens into its cell while the light drains out of it and the next card lands.",
            states: { from: "an empty blue stage with the hero line and no cards down", to: "all four cards flat in a two-column grid, washed in the light with the pointer bloom visible through the gaps" },
            cssProperties: ["scroll-driven", "3d-transforms", "css-variables", "mask-image", "container-queries", "sticky-panel"],
            description: "Scroll-driven card deal on a sticky stage: 24-strip curled cards fly in from the corners, fill with a tinted light, and flatten into a grid while a pointer-following bloom grows behind them.",
            libraries: ["react"],
            requirements: ["requestAnimationFrame scroll loop with exponential smoothing", "IntersectionObserver and ResizeObserver", "prefers-reduced-motion support", "compact preview mode scrubbed by an inner scroll column", "no external animation library"]
        }
    },
    "gravitational-vortex": {
        props: [
            { name: "background", type: "string", default: '"#000000"', description: "CSS background color behind the canvas." },
            { name: "baseColor", type: "string", default: '"#04FF3F"', description: "Primary particle color." },
            { name: "accentColor", type: "string", default: '"#FCFF00"', description: "Accent particle color for highlight streaks." },
            { name: "accentMix", type: "number", default: "50", description: "Percentage of particles that use the accent color." },
            { name: "density", type: "number", default: "16", description: "Particle density 10-100 (maps to 2000-40000 particles)." },
            { name: "dotSize", type: "number", default: "400", description: "Particle radius as percent of base size." },
            { name: "speed", type: "number", default: "16", description: "Rotation and inward slide speed 0-100." },
            { name: "direction", type: '"inward" | "outward"', default: '"inward"', description: "Particle flow direction." },
            { name: "hoverSpeed", type: "number", default: "100", description: "Speed while pointer hovers over the component." },
            { name: "scale", type: "number", default: "79", description: "Camera zoom as percent (reciprocal of pullback)." },
            { name: "tiltX", type: "number", default: "35", description: "Camera elevation above disc plane in degrees." },
            { name: "tiltY", type: "number", default: "0", description: "Camera yaw about Y axis in degrees." },
            { name: "vortex", type: "{ twist: number; funnel: number }", default: "{ twist: 28, funnel: 54 }", description: "Spiral twist winding and funnel depth." }
        ],
        vibeMeta: {
            behavior: "A WebGL gravitational vortex with a logarithmic spiral accretion disc of ~20k motion-blurred streaks falling into a funnel throat. Features real velocity-based motion blur, additive blending, and interactive hover speed boost.",
            states: { from: "static disc plane", to: "spiraling vortex with depth attenuation" },
            cssProperties: ["webgl", "canvas", "additive-blend", "radial-gradient"],
            description: "Premium WebGL gravitational vortex with logarithmic spiral accretion disc and real motion-blurred streaks.",
            libraries: ["react"],
            requirements: ["WebGL vertex/fragment shaders", "Logarithmic spiral math", "Additive blending with premultiplied alpha", "Per-frame phase and spin advancement", "Eye-shift lens correction", "Hover speed easing with dt-correct ramp"]
        }
    },
    "black-hole-3d": {
        props: [
            { name: "showCenter", type: "boolean", default: "true", description: "Whether to show the central event horizon sphere." },
            { name: "particleCount", type: "number", default: "1000", description: "Number of particles in the accretion disk." },
            { name: "particleSize", type: "number", default: "4", description: "Particle size from 1-100 (mapped to 0.5-4.5 effective px)." },
            { name: "colors", type: "string[]", default: '["#ffffff"]', description: "Array of particle colors." },
            { name: "outerRadius", type: "number", default: "70", description: "Outer disk radius as percentage of half-width." },
            { name: "tilt", type: "number", default: "20", description: "Main inclination tilt angle in degrees." },
            { name: "tiltSideway", type: "number", default: "160", description: "Sideway roll tilt in degrees." },
            { name: "trail", type: "number", default: "50", description: "Trail persistence 0-50 (0 = no trail, 50 = max trail)." },
            { name: "orbitSpeed", type: "number", default: "4", description: "Orbital rotation speed of particles." },
            { name: "pullSpeed", type: "number", default: "0", description: "Inward pull speed 0-20 (particles fall toward center)." },
            { name: "centre", type: "{ voidRadius?: number; voidX?: number; voidY?: number }", default: "{ voidRadius: 40, voidX: 50, voidY: 50 }", description: "Center event horizon configuration." }
        ],
        vibeMeta: {
            behavior: "A 3D black hole accretion disk with particles orbiting in a disk plane, sorted by Z-depth for authentic occlusion behind and in front of the central event horizon.",
            states: { from: "static accretion disk", to: "orbiting particles with trail and optional pull" },
            cssProperties: ["canvas-2d", "z-depth-sorting", "perspective-projection", "dual-canvas"],
            description: "Premium 3D black hole accretion disk with Z-depth sorted particles, relativistic orbital speeds, and 3D sphere center with rim lighting.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "ResizeObserver", "requestAnimationFrame", "Z-depth sorting"]
        }
    },
    "blooming-flower": {
        props: [
            { name: "background", type: "string", default: '"#07060C"', description: "CSS background color behind the canvas." },
            { name: "baseColor", type: "string", default: '"#C4327E"', description: "Primary petal color." },
            { name: "stemColor", type: "string", default: '"#2F7A4F"', description: "Stem color." },
            { name: "accentColor", type: "string", default: '"#FFD98A"', description: "Accent color for stamen and petal tips." },
            { name: "accentMix", type: "number", default: "100", description: "Percentage of accent color influence." },
            { name: "density", type: "number", default: "100", description: "Point cloud density 1-100 (controls total particle count)." },
            { name: "dotSize", type: "number", default: "10", description: "Point radius as percent of reference size." },
            { name: "speed", type: "number", default: "50", description: "Wind rate 0-100 (0 = dead still, 50 = default, 100 = fast)." },
            { name: "distance", type: "number", default: "2820", description: "Camera pullback in world units." },
            { name: "tilt", type: "number", default: "66", description: "Camera pitch above the flower in degrees." },
            { name: "closed", type: "number", default: "100", description: "How far the flower closes at idle 0-100 (100 = full bud)." },
            { name: "flower", type: "{ petals?: number; layers?: number }", default: "{ petals: 16, layers: 1 }", description: "Flower structure: petals per whorl and concentric whorls." },
            { name: "transition", type: "Motion", default: "{ type: 'tween', duration: 0.4 }", description: "Framer Motion animation options for bloom gate." }
        ],
        vibeMeta: {
            behavior: "A WebGL point-cloud flower of 60k-100k point sprites that opens on hover and closes to a bud when the pointer leaves. Three kinds of points share one buffer: petals on a parametric surface, stamens in a dome, and a swaying tapered stem. The head and stem share one sway expression so the flower cannot drift off its stalk.",
            states: { from: "closed bud (idle)", to: "fully bloomed (hover)" },
            cssProperties: ["webgl", "canvas", "point-sprites", "additive-blend", "premultiplied-alpha"],
            description: "Premium WebGL point-cloud flower with parametric petal surface, hover bloom gate, swaying stem, and weather animation.",
            libraries: ["react", "motion/react"],
            requirements: ["WebGL vertex/fragment shaders", "Parametric petal surface math", "motion/react for bloom animation", "Additive blending", "ResizeObserver"]
        }
    },
    "chandelier": {
        props: [
            { name: "background", type: "string", default: '"#0B0C0E"', description: "CSS background color behind the canvas." },
            { name: "baseColor", type: "string", default: '"#00F9AC"', description: "Text and peg color (hex or rgb)." },
            { name: "phrase", type: "string", default: '"thefabricremembersthelineitwasgivenandkeepsonsayingitwhilethewindpullsatthecorners"', description: "Text rendered on each cloth quad cell." },
            { name: "density", type: "number", default: "24", description: "Number of columns in the cloth grid (6-40)." },
            { name: "speed", type: "number", default: "50", description: "Simulation speed 0-100." },
            { name: "hover", type: "number", default: "100", description: "Mouse brush strength 0-200." },
            { name: "cloth", type: "ClothGroup", default: "{ gravity: 300, wind: 100, grab: 100, stretch: 114 }", description: "Cloth physics parameters." }
        ],
        vibeMeta: {
            behavior: "A cloth simulation with text rendered on a deformable grid. The cloth hangs from pin points at the top and responds to gravity, wind, and mouse interaction. Characters from a configurable phrase are drawn on each quad cell, scaling and rotating with the cloth's deformation.",
            states: { from: "static hanging cloth", to: "interactive grabbed cloth" },
            cssProperties: ["canvas", "2d-context", "cloth-simulation", "constraint-solver", "pointer-events"],
            description: "Premium cloth simulation with text glyphs rendered on deformable grid cells, gravity, wind, and grab interaction.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "Verlet integration", "Constraint solver", "Pointer events", "requestAnimationFrame"]
        }
    },
    "3d-galaxy-animation": {
        props: [
            { name: "theme", type: "'Inferno' | 'Veridian' | 'Celestial'", default: "'Inferno'", description: "Color palette of the galaxy." },
            { name: "particleCount", type: "number", default: "3000", description: "Number of stars in the scene." },
            { name: "speed", type: "number", default: "1.0", description: "Base rotation speed of the orrery." }
        ],
        vibeMeta: {
            behavior: "A high-fidelity 3D galaxy simulation using custom GLSL shaders. Features realistic star drift, interactive resonance ripples, and cinematic post-processing effects.",
            states: { from: "cold stellar dust", to: "vibrant interactive galaxy" },
            cssProperties: ["canvas", "background: #050508", "mix-blend-mode: screen"],
            description: "A stunning interactive 3D galaxy with multiple themes, orbital physics, and post-processing bloom effects.",
            libraries: ["three", "framer-motion"],
            requirements: ["Custom fragment shaders for star glow", "Interactive resonance physics", "Dynamic theme engine (Inferno/Veridian/Celestial)", "Responsive camera FOV adjustment"]
        }
    },
    "space-background": {
        props: [
            { name: "starCount", type: "number", default: "1000", description: "Number of stars in the scene." },
            { name: "nebulaColor", type: "string", default: '"#4f46e5"', description: "Primary color of the nebula glow." },
            { name: "speed", type: "number", default: "0.2", description: "Base rotation speed." }
        ],
        vibeMeta: {
            behavior: "An immersive 3D space environment with depth-based star layering and volumetric gas clouds. Reacts to scroll with subtle parallax and mouse with gentle rotation.",
            states: { from: "static dark void", to: "animated volumetric nebula" },
            cssProperties: ["canvas", "background: black", "z-index: -1"],
            description: "Cinematic 3D space background with smooth GSAP-driven transitions.",
            libraries: ["three", "gsap"],
            requirements: ["Three.js Points primitive for stars", "Volumetric shader for nebula effects", "Mouse-parallax camera controller", "Window resize listener with aspect-ratio management"]
        }
    },
    "black-hole-background": {
        props: [
            { name: "interactive", type: "boolean", default: "true", description: "Enable mouse gravity interaction." },
            { name: "warpSpeed", type: "number", default: "1.0", description: "Rotation speed of the accretion disk." },
            { name: "singularitySize", type: "number", default: "2.0", description: "Relative size of the event horizon." }
        ],
        vibeMeta: {
            behavior: "A scientifically-inspired 3D black hole with a glowing accretion disk and gravitational lensing effects. Event horizon distorts surrounding light on interaction.",
            states: { from: "simple singularity", to: "radiant glowing black hole" },
            cssProperties: ["canvas", "filter: blur", "mix-blend-mode"],
            description: "Premium 3D singularity visualization with premium accretion disk shaders.",
            libraries: ["three", "framer-motion"],
            requirements: ["Three.js custom ShaderMaterial", "Gravitational lensing post-processing", "Fragment shader for accretion disk glow", "Responsive camera orbit controls", "Touch and mouse interaction support"]
        }
    },
    "mouse-gravity-background": {
        props: [
            { name: "particleCount", type: "number", default: "500", description: "Number of particles." },
            { name: "gravityStrength", type: "number", default: "1.0", description: "Strength of attractor." },
            { name: "interactive", type: "boolean", default: "true", description: "Enable mouse following." }
        ],
        vibeMeta: {
            behavior: "Organic particles floating in space that respond to mouse gravity. Particles form complex swarming patterns and orbits around the cursor with inertia.",
            states: { from: "floating particles", to: "swarming around cursor" },
            cssProperties: ["canvas", "background: #020617"],
            description: "Organic particle swarm background with gravity-based physics.",
            libraries: ["react", "framer-motion"],
            requirements: ["Inverse-square law gravity implementation", "Inertia and friction physics system", "Canvas-based high-performance rendering", "Particle life-cycle management", "Touch support for mobile interaction"]
        }
    },
    "3d-scroll-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the scroll container." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "Shows a 'View Full Demo' button overlay." }
        ],
        vibeMeta: {
            behavior: "A scroll-linked 3D experience with 300 pre-rendered frames. Features GSAP-powered image sequence scrubbing, progressive text reveals, and high-performance Canvas rendering.",
            states: { from: "loading screen with progress bar", to: "fully scrubbable 3D sequence with blur-in text" },
            cssProperties: ["canvas", "background-size: cover", "filter: blur", "z-index"],
            description: "Premium scroll-driven 3D character animation with professional GSAP scrubbing logic.",
            libraries: ["gsap", "@gsap/react", "framer-motion"],
            requirements: ["300-frame image sequence preloading", "Canvas-driven high-performance scrubbing", "GSAP ScrollTrigger master timeline", "Staggered blur-in/out text transitions", "Infinite horizontal hero marquee", "Premium percentage loader UI"]
        }
    },
    "3d-slider": {
        props: [
            { name: "slides", type: "Slide[]", default: "default slides", description: "Array of slide objects with title, subtitle, image, and accentColor." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." }
        ],
        vibeMeta: {
            behavior: "A high-end 3D cylindrical carousel where slides are arranged in 3D perspective space. Features smooth spring physics, floor reflections, and staggered text animations.",
            states: { from: "flat stack of cards", to: "cylindrical 3D perspective carousel" },
            cssProperties: ["perspective", "transform-style: preserve-3d", "rotateY", "translateZ", "box-shadow"],
            description: "Premium 3D perspective slider with high-end spring physics and reflections.",
            libraries: ["framer-motion", "clsx", "tailwind-merge"],
            requirements: ["CSS 3D perspective architecture", "Cylindrical angle trigonometry", "Framer Motion spring transitions", "Glassmorphic UI controls", "Touch/swipe gesture support", "Active card floor reflection effect"]
        }
    },
    "3d-rubiks-cube": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the container." }
        ],
        vibeMeta: {
            behavior: "Interactive 3D Rubik's Cube with inertia-based rotation, layer-specific logic, and automated solver.",
            states: { from: "solved state", to: "scrambled or animating layers" },
            cssProperties: ["transform", "matrix3d", "perspective", "preserve-3d"],
            description: "Interactive 3D Rubiks Cube with scramble and solve logic.",
            libraries: ["react", "tailwind-merge"],
            requirements: ["27-cubie 3D coordinate system", "DOMMatrix rotation management", "Layer-specific slice grouping", "Inertia and friction physics", "Safe history-based reversal for solving"]
        }
    },

    "odyssey-spline": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the container." },
            { name: "onLoad", type: "() => void", default: "undefined", description: "Callback fired when the Spline scene loads." }
        ],
        vibeMeta: {
            behavior: "An immersive 3D animated scene powered by Spline with premium loading overlay featuring rotating concentric rings. Includes programmatic Spline branding removal and CSS watermark hiding.",
            states: { from: "animated ring loader", to: "interactive 3D Odyssey scene" },
            cssProperties: ["transform", "opacity", "filter", "z-index"],
            description: "Premium Spline-powered 3D Odyssey animation with premium loader and branding removal.",
            libraries: ["@splinetool/react-spline", "framer-motion"],
            requirements: ["Spline scene loading integration", "AnimatePresence loader with rotating rings", "Programmatic findObjectByName branding removal", "CSS watermark hiding selectors", "Background color matching (#050508)"]
        }
    },
    "3d-orbital-experience": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the container." },
            { name: "onLoad", type: "() => void", default: "undefined", description: "Callback fired when the Spline scene loads." }
        ],
        vibeMeta: {
            behavior: "Abstract 3D orbital rings animation powered by Spline that reacts to mouse movement. Features premium loader and branding protection.",
            states: { from: "premium ring loader", to: "interactive 3D Orbital Experience" },
            cssProperties: ["transform", "opacity", "filter", "z-index"],
            description: "Premium Spline-powered 3D Orbital Experience.",
            libraries: ["@splinetool/react-spline", "framer-motion"],
            requirements: ["Spline scene loading", "AnimatePresence transitions", "Branding removal logic", "CSS watermark hiding", "Dark immersive theme"]
        }
    },
    "star-cursor": {
        props: [
            { name: "starSize", type: "number", default: "28", description: "Size of the main star cursor in pixels." },
            { name: "stiffness", type: "number", default: "0.12", description: "Spring stiffness for cursor following (0–1). Lower = more lag, higher = snappier." },
            { name: "damping", type: "number", default: "0.80", description: "Spring damping coefficient for inertia." },
            { name: "containerRef", type: "React.RefObject<HTMLElement>", default: "undefined", description: "If provided, scopes the cursor to this container element only." },
            { name: "hideDefaultCursor", type: "boolean", default: "true", description: "Hides the browser's default system cursor." },
            { name: "className", type: "string", default: '""', description: "Additional CSS class on the canvas wrapper." }
        ],
        vibeMeta: {
            behavior: "An ultra-premium cosmic star cursor rendered on a Canvas 2D layer. Features an 8-point glowing white star with long light rays, a pulsing bloom aura, and a particle system that spawns shooting-star trails on movement and a 24-particle radial burst on click. Expands and intensifies on hovering interactive elements.",
            states: { from: "idle pulsing star", to: "expanded hover glow + click cosmic burst" },
            cssProperties: ["canvas", "mix-blend-mode: screen", "position: fixed", "pointer-events: none", "shadowBlur", "radial-gradient"],
            description: "Cinematic space star cursor with spring physics, particle trails, hover glow expansion, and click burst effects.",
            libraries: ["react"],
            requirements: [
                "Canvas 2D rendering with requestAnimationFrame loop",
                "Spring physics position smoothing (stiffness + damping)",
                "8-point star drawn with drawStar helper (alternating outer/inner radius)",
                "Long directional light rays via roundRect + linear gradients",
                "Diagonal rays at 45° offset",
                "Multi-layer radial gradient glow (outer halo + center core)",
                "Math.sin pulse animation for ambient glow breathing",
                "Particle system: trail particles on movement, 4-point mini-stars + glowing dots",
                "24-particle radial click burst with randomized velocities and lifetimes",
                "Click flash decay ring animation",
                "Hover scale spring animation (targetStarScale 1.35x on interactive elements)",
                "ResizeObserver for canvas sizing",
                "Scoped container mode via containerRef",
                "Default cursor hiding via injected <style> tag"
            ]
        }
    },
    "target-cursor": {
        props: [
            { name: "color", type: "string", default: '"#22d3ee"', description: "Primary color of the cursor frame and corners." },
            { name: "size", type: "number", default: "32", description: "Size of the cursor frame in pixels." },
            { name: "sensitivity", type: "number", default: "0.15", description: "How quickly the cursor follows the mouse (0-1)." }
        ],
        vibeMeta: {
            behavior: "A precision crosshair cursor with corner brackets that snaps to and parallax-scales with interactive elements. Rotates slowly when idle, expands on hover.",
            states: { from: "idle spinning crosshair", to: "snapped expanded frame around target element" },
            cssProperties: ["transform", "border", "position: fixed", "z-index"],
            description: "Precision-focused custom cursor with element snap targeting.",
            libraries: ["react"],
            requirements: ["requestAnimationFrame position smoothing", "Interactive element snap detection (getBoundingClientRect)", "Corner bracket rotation animation", "Click scale feedback", "Default cursor hiding and restoration on unmount"]
        }
    },
    "black-hole-cursor": {
        props: [
            { name: "particleCount", type: "number", default: "120", description: "Number of orbiting particles around the singularity." },
            { name: "coreSize", type: "number", default: "12", description: "Radius of the black hole core in pixels." },
            { name: "glowColor", type: "string", default: '"#6366f1"', description: "Color of the accretion disk glow." },
            { name: "particleColor", type: "string", default: '"#a78bfa"', description: "Color of the orbiting particles." }
        ],
        vibeMeta: {
            behavior: "A gravitational singularity cursor with particles orbiting and spiraling inward. On click, particles implode then explode outward. Multi-layered accretion disk glow rings.",
            states: { from: "orbiting particles", to: "implode/explode on click" },
            cssProperties: ["canvas", "radial-gradient", "shadowBlur"],
            description: "Cinematic black hole cursor with particle physics and accretion disk.",
            libraries: ["react"],
            requirements: ["Canvas 2D particle simulation", "Polar coordinate orbital physics", "Spiral inward gravity (distance *= 0.998)", "Click implode/explode effect", "Multi-layer radial gradient core rendering", "Trail effect via semi-transparent fillRect"]
        }
    },
    "magnetic-cursor": {
        props: [
            { name: "dotSize", type: "number", default: "6", description: "Size of the inner cursor dot in pixels." },
            { name: "haloSize", type: "number", default: "40", description: "Size of the outer halo circle in pixels." },
            { name: "magneticRange", type: "number", default: "100", description: "Range in pixels for magnetic pull on data-magnetic elements." }
        ],
        vibeMeta: {
            behavior: "A dual-layer cursor with a snappy dot (high stiffness spring) and a lagging hollow halo (low stiffness). Elements with data-magnetic attribute are pulled toward the cursor when in range.",
            states: { from: "idle dot + halo", to: "magnetic pull on data-magnetic elements" },
            cssProperties: ["transform", "position: fixed", "border-radius", "backdrop-filter"],
            description: "Elegant magnetic cursor with dual-layer spring physics and element attraction.",
            libraries: ["react"],
            requirements: ["requestAnimationFrame spring physics loop", "Dual spring constants (dot vs halo)", "data-magnetic attribute element scanning", "Element transform application on proximity", "Default cursor hiding and cleanup on unmount"]
        }
    },
    "heart-cursor": {
        props: [
            { name: "color", type: "string", default: '"#ff4d6a"', description: "Color of the heart cursor." },
            { name: "size", type: "number", default: "24", description: "Size of the heart in pixels." },
            { name: "rippleColor", type: "string", default: '"rgba(255,77,106,0.3)"', description: "Color of expanding ripple circles." },
            { name: "trailInterval", type: "number", default: "100", description: "Milliseconds between ripple spawns." }
        ],
        vibeMeta: {
            behavior: "An SVG heart cursor that pulses gently and leaves expanding circular ripples on a transparent canvas. On click, spawns a burst of mini hearts. Scales up on interactive element hover.",
            states: { from: "pulsing heart with ripple trail", to: "burst of mini hearts on click" },
            cssProperties: ["canvas", "svg", "transform: scale", "opacity"],
            description: "Animated heart cursor with ripple trails and click burst effects.",
            libraries: ["react"],
            requirements: ["SVG heart path rendering", "Canvas ripple system (expanding circles with fade)", "Periodic ripple spawning every trailInterval ms", "Click burst effect (5 mini hearts with random velocities)", "requestAnimationFrame animation loop", "Hybrid SVG + Canvas approach"]
        }
    },
    "lizard-cursor": {
        props: [
            { name: "segmentCount", type: "number", default: "25", description: "Number of body segments in the creature." },
            { name: "color", type: "string", default: '"#22c55e"', description: "Primary color of the creature." },
            { name: "legCount", type: "number", default: "4", description: "Number of leg pairs." }
        ],
        vibeMeta: {
            behavior: "A segmented creature (lizard/centipede) that follows the mouse using Inverse Kinematics. Each segment trails the previous maintaining fixed distance. Legs step periodically with bezier arcs. Click triggers a quick strike lunge.",
            states: { from: "idle following creature", to: "strike lunge on click" },
            cssProperties: ["canvas"],
            description: "IK-based segmented creature cursor with leg stepping and strike animation.",
            libraries: ["react"],
            requirements: ["Inverse Kinematics chain (atan2 + distance constraint)", "Leg stepping system with cubic bezier foot arcs", "Head easing toward mouse with configurable speed", "Tapering body segments (head larger, tail smaller)", "Click strike effect (increased easing speed)", "Canvas resize and cleanup handling"]
        }
    },
    "venom-cursor": {
        props: [
            { name: "tentacleCount", type: "number", default: "8", description: "Number of tentacles trailing the cursor." },
            { name: "color", type: "string", default: '"#1a1a2e"', description: "Primary tentacle color." },
            { name: "length", type: "number", default: "200", description: "Maximum tentacle length in pixels." }
        ],
        vibeMeta: {
            behavior: "Multiple dark, writhing tentacles that follow the mouse using IK joints with Perlin Noise for organic wriggling. Tentacles taper from thick base to sharp tip.",
            states: { from: "idle wriggling tentacles", to: "accelerated tracking on fast mouse movement" },
            cssProperties: ["canvas"],
            description: "Dark organic tentacle cursor with Perlin Noise wriggling.",
            libraries: ["react"],
            requirements: ["Inline Perlin/Simplex noise function", "IK joint chain per tentacle (15-20 joints)", "Noise-based perpendicular offset for organic motion", "Quadratic bezier curve drawing for smooth tentacles", "Tapered line width (base to tip)", "Gradient color opacity (solid to transparent)"]
        }
    },
    "3d-tubes-cursor": {
        props: [
            { name: "tubeColor1", type: "string", default: '"#00ffff"', description: "First tube color (cyan)." },
            { name: "tubeColor2", type: "string", default: '"#ff00ff"', description: "Second tube color (magenta)." },
            { name: "lightIntensity", type: "number", default: "1.5", description: "Point light intensity following the cursor." }
        ],
        vibeMeta: {
            behavior: "A 3D scene where neon-glowing tubes form a trailing path in 3D space behind the mouse cursor. A PointLight follows the cursor, illuminating tubes dynamically. Tubes taper and fade at the tail.",
            states: { from: "empty 3D scene", to: "glowing tube trail following cursor" },
            cssProperties: ["canvas (WebGL)", "z-index", "pointer-events: none"],
            description: "Three.js powered neon tube cursor trail in 3D perspective space.",
            libraries: ["three"],
            requirements: ["Three.js PerspectiveCamera + Scene + WebGLRenderer", "CatmullRomCurve3 from mouse position history", "TubeGeometry generation from curve", "PointLight following cursor position", "Dynamic script loading from CDN", "Canvas resize and Three.js disposal on unmount"]
        }
    },
    "wave-background": {
        props: [],
        vibeMeta: {
            behavior: "A rhythmic, flowing wave animation that creates a sense of fluid motion. Uses SVG paths with animated offsets.",
            states: { from: "static curve", to: "flowing wave animation" },
            cssProperties: ["svg", "fill", "animation"],
            description: "Smooth SVG-based wave animation background.",
            libraries: ["react", "framer-motion"],
            requirements: ["SVG path animation", "CSS transitions for fluid movement"]
        }
    },
    "lines-background": {
        props: [
            { name: "title", type: "string", default: '"LINES"', description: "Text to display in the background." },
            { name: "pathColor", type: "string", default: '"#ffffff"', description: "Color of the animated lines." }
        ],
        vibeMeta: {
            behavior: "Abstract animated lines that create a dynamic, tech-inspired background. Features customizable text and line colors.",
            states: { from: "empty background", to: "animated line field" },
            cssProperties: ["canvas", "z-index: -1"],
            description: "Tech-inspired animated lines background.",
            libraries: ["react"],
            requirements: ["Canvas 2D rendering", "Text rendering with shadow", "Animated path generation"]
        }
    },
    "sparkles-background": {
        props: [
            { name: "title", type: "string", default: '"Sparkles background"', description: "Text to display over sparkles." }
        ],
        vibeMeta: {
            behavior: "A magical glittering field of sparkles that adds a premium feel to sections. Features a shimmering effect with variable particle sizes.",
            states: { from: "dark background", to: "glittering sparkle field" },
            cssProperties: ["canvas", "mix-blend-mode: screen"],
            description: "High-end shimmering sparkle field background.",
            libraries: ["react"],
            requirements: ["Particle system with shimmering logic", "Text overlay integration"]
        }
    },
    "isometric-grid-background": {
        props: [
            { name: "title", type: "string", default: '"ISOMETRIC"', description: "Text to display in the grid." }
        ],
        vibeMeta: {
            behavior: "A 3D isometric grid with perspective depth and interactive lighting. Perfect for modern, structured layouts.",
            states: { from: "flat grid", to: "3D isometric environment" },
            cssProperties: ["perspective", "transform-style: preserve-3d"],
            description: "Modern 3D isometric grid background.",
            libraries: ["react", "framer-motion"],
            requirements: ["CSS 3D perspective", "Grid generation logic", "Text perspective transformation"]
        }
    },
    "grid-background": {
        props: [
            { name: "gridSize", type: "number", default: "24", description: "Size of each grid cell in pixels." },
            { name: "gridColor", type: "string", default: '"#80808012"', description: "Color of the grid lines." },
            { name: "label", type: "string", default: '"GRID ALIVE"', description: "Text to display in the background." },
            { name: "opacity", type: "number", default: "1", description: "Overall opacity of the background." }
        ],
        vibeMeta: {
            behavior: "A clean, modern grid background with an optional text overlay. Uses CSS gradients for high performance.",
            states: { from: "empty space", to: "structured grid" },
            cssProperties: ["background-image: linear-gradient", "mask-image: radial-gradient"],
            description: "High-performance CSS grid background with radial masking.",
            libraries: ["react"],
            requirements: ["CSS linear-gradient for grid lines", "Radial gradient masking for focus", "Text overlay support"]
        }
    },
    "novatrix-background": {
        props: [
            { name: "title", type: "string", default: '"NEBULA"', description: "Title text to display." },
            { name: "colorFrom", type: "string", default: '"#1a1a2e"', description: "Starting color of the nebula gradient." },
            { name: "colorTo", type: "string", default: '"#16213e"', description: "Ending color of the nebula gradient." },
            { name: "opacity", type: "number", default: "0.8", description: "Overall opacity of the effect." }
        ],
        vibeMeta: {
            behavior: "A stunning nebula-like background with flowing colors and deep atmospheric depth. Perfect for high-end landing pages.",
            states: { from: "solid background", to: "ethereal nebula field" },
            cssProperties: ["radial-gradient", "blur", "animate-pulse"],
            description: "Ethereal nebula background with organic flowing gradients.",
            libraries: ["react", "framer-motion"],
            requirements: ["Multi-stop radial gradients", "Animated opacity oscillations", "Backdrop-blur for glassmorphism"]
        }
    },
    "hell-background": {
        props: [
            { name: "intensity", type: "number", default: "1.5", description: "Brightness of the hellish glow." },
            { name: "speed", type: "number", default: "0.8", description: "Speed of the fire/lava movement." }
        ],
        vibeMeta: {
            behavior: "An aggressive, high-contrast background with fire and lava-like animations. Features intense glows and rapid motion.",
            states: { from: "darkness", to: "hellish inferno" },
            cssProperties: ["filter: drop-shadow", "mix-blend-mode: screen", "canvas"],
            description: "Intense high-contrast fire/lava background effect.",
            libraries: ["react", "framer-motion"],
            requirements: ["Canvas-based noise generation", "Intense color-dodge blends", "Animated distortion filters"]
        }
    },

    // ── Button Components ────────────────────────────────────────────────────────

    "corner-border-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Click Me"', description: "Button label or content rendered inside the button." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes to extend the button's style." },
            { name: "cornerSize", type: "number", default: "8", description: "Size of the animated corner brackets in pixels." },
            { name: "cornerColor", type: "string", default: '"#00ff9f"', description: "Color of the corner border brackets." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler fired when the button is pressed." },
            { name: "disabled", type: "boolean", default: "false", description: "Disables the button and applies reduced opacity styling." }
        ],
        vibeMeta: {
            behavior: "A button with animated corner brackets that expand outward on hover, creating a targeting / crosshair framing effect.",
            states: { from: "collapsed corner brackets", to: "expanded corner frame on hover" },
            cssProperties: ["border", "transform", "transition", "opacity"],
            description: "Precision-styled button with animated corner brackets.",
            libraries: ["framer-motion"],
            requirements: ["Four absolute-positioned corner elements", "CSS transform expand on hover", "Configurable corner color and size"]
        }
    },

    "corner-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Start designing"', description: "Button label content." },
            { name: "icon", type: "LucideIcon", default: "Pencil", description: "Trailing action icon rendered on the right." },
            { name: "accentColor", type: "string", default: '"#FF3B4D"', description: "Color of the corner brackets and hover glow." },
            { name: "showTitleImage", type: "boolean", default: "true", description: "Whether to show the brand logo image on the left." },
            { name: "titleImage", type: "string | null", default: "UI HUB mark", description: "Brand logo URL or data URI rendered next to the label." },
            { name: "titleImageAlt", type: "string", default: '""', description: "Alt text for the brand logo image." },
            { name: "titleImageClassName", type: "string", default: '""', description: "Sizing classes applied to the brand logo image." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the button." }
        ],
        vibeMeta: {
            behavior: "A button whose corner brackets slide around the edges with a radial laser-glow burst on hover, with a logo mark on the left and an action icon on the right.",
            states: { from: "collapsed corner brackets at rest", to: "full corner frame + glow on hover" },
            cssProperties: ["transform", "opacity", "transition", "box-shadow"],
            description: "Corner-bracket button with laser glow and logo mark.",
            libraries: ["lucide-react"],
            requirements: ["useId-scoped <style> block", "Four absolute-positioned corner brackets", "Radial-gradient glow on hover", "Brand logo + icon pair", "Responsive scaling under 480px"]
        }
    },

    "creepy-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: "required", description: "The button label content." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the button container." },
            { name: "coverClassName", type: "string", default: '""', description: "Classes for the tilting cover face." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler, forwarded to the native button." }
        ],
        vibeMeta: {
            behavior: "Two white eyes with cursor-tracking pupils peek from under a cover face that tilts to -12deg on hover, blinking every 3 seconds.",
            states: { from: "relaxed eyes centered, cover upright", to: "pupils track cursor, cover tilted, eyes blink" },
            cssProperties: ["transform", "translate", "rotate", "transition"],
            description: "Playful-horror button with cursor-tracking eyes.",
            libraries: ["framer-motion"],
            requirements: ["atan2 pupil tracking with vision clamping", "3s looping blink keyframes", "Spring cover tilt on hover", "Touch + focus-visible support"]
        }
    },

    "radial-glow-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Get Extension"', description: "The button label content." },
            { name: "className", type: "string", default: '""', description: "Extra classes merged onto the button." }
        ],
        vibeMeta: {
            behavior: "Animated radial-gradient surface that drifts, a 1px gradient border that rotates, and a light sweep that crosses the button on hover — all via CSS @property-registered custom properties.",
            states: { from: "drifting gradient, border idle, shine hidden", to: "retuned gradient stops, rotated border angle, shine sweep visible" },
            cssProperties: ["background", "radial-gradient", "mask-composite", "transform", "@property"],
            description: "Gradient button with drifting glow and light sweep.",
            libraries: [],
            requirements: ["@property-registered custom properties", "radial-gradient surface with animated stops", "mask-composite: exclude 1px border", "container-type: size shine sweep", "0.75s registered-property transitions"]
        }
    },

    "spider-web": {
        props: [
            { name: "color", type: "string", default: '"#DCE6FF"', description: "Silk strand color." },
            { name: "opacity", type: "number", default: "100", description: "Global web opacity (0–100)." },
            { name: "segments", type: "number", default: "28", description: "Radial spokes (5–28)." },
            { name: "rings", type: "number", default: "14", description: "Concentric rings (3–14)." },
            { name: "thickness", type: "number", default: "3", description: "Silk weight (1–10)." },
            { name: "sag", type: "number", default: "20", description: "How far ring strands bow inward (0–20)." },
            { name: "irregularity", type: "number", default: "0", description: "Deterministic wobble of angle/radius (0–20)." },
            { name: "hoverIntensity", type: "number", default: "20", description: "Pointer push strength (0–20)." },
            { name: "nodes", type: "boolean", default: "false", description: "Draw dots at silk intersections." },
            { name: "nodeColor", type: "string", default: '"#FFFFFF"', description: "Intersection dot color." },
            { name: "nodeSize", type: "number", default: "4", description: "Intersection dot size (1–10)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Extra wrapper styles." }
        ],
        vibeMeta: {
            behavior: "An orb web of spring-simulated silk that gives way under the pointer and rings back, parking its animation loop when idle.",
            states: { from: "web at rest, loop parked", to: "pointer pushes nodes outward, silk stretches and rings" },
            cssProperties: ["canvas", "transform", "spring physics"],
            description: "Interactive spring-silk orb web for full-frame backgrounds.",
            libraries: [],
            requirements: ["Canvas 2D spring-simulation of [ring][spoke] nodes", "Squared-falloff pointer force", "Self-parking requestAnimationFrame loop", "ResizeObserver + devicePixelRatio (cap 2)", "Deterministic hash irregularity"]
        }
    },

    "spiral-images": {
        props: [
            { name: "images", type: "Array<{ src: string }>", default: "DEFAULT_IMAGES", description: "Source images drawn along the spiral (cycles continuously)." },
            { name: "turns", type: "number", default: "3.5", description: "Total spiral turns from outer edge to center." },
            { name: "speed", type: "number", default: "2", description: "Progress advance per second (0–100 wraps)." },
            { name: "spacing", type: "number", default: "5", description: "Card density along the spiral arc (smaller = more cards)." },
            { name: "spread", type: "number", default: "6", description: "Scales the spiral radius uniformly (arms overflow and clip)." },
            { name: "sizeAttenuation", type: "number", default: "2", description: "How strongly cards shrink toward the center." },
            { name: "imageSize", type: "number", default: "200", description: "Base card size in pixels before attenuation." },
            { name: "fadeIn", type: "number", default: "20", description: "Fade ramp (0–100) as cards enter the outer edge." },
            { name: "fadeOut", type: "number", default: "0", description: "Fade ramp (0–100) as cards reach the center." },
            { name: "cornerRadius", type: "number", default: "5", description: "Rounded-corner radius of each card." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Extra wrapper styles." }
        ],
        vibeMeta: {
            behavior: "An infinite vortex of images flowing along an Archimedean spiral from the outer edge into the center, rotating to follow the spiral tangent and fading at both ends.",
            states: { from: "cards entering at the outer edge", to: "cards shrinking toward the center along equal-arc slots" },
            cssProperties: ["canvas", "transform", "ResizeObserver", "arc-length reparameterization"],
            description: "Self-contained Canvas 2D spiral vortex image stream.",
            libraries: [],
            requirements: ["Archimedean spiral with equal-arc reparameterization", "Arc-length-accurate equal card spacing", "Per-card tangent rotation + center fade/size attenuation", "DPR-capped (2) canvas with ResizeObserver", "Rounded-rect clipping, placeholder color until image loads"]
        }
    },

    "infinity-image": {
        props: [
            { name: "images", type: "Array<{ src: string; alt?: string; title?: string }>", default: "DEFAULT_IMAGES", description: "Array of image objects rendered onto loop cards." },
            { name: "count", type: "number", default: "26", description: "Total number of cards travelling around the infinity loop." },
            { name: "duration", type: "number", default: "16", description: "Loop duration in seconds for one complete circuit." },
            { name: "cardWidth", type: "number", default: "56", description: "Width of each card in pixels." },
            { name: "cardHeight", type: "number", default: "78", description: "Height of each card in pixels." },
            { name: "cardRadius", type: "number", default: "12", description: "Border radius of each card in pixels." },
            { name: "label", type: "string", default: '"Infinity Gallery"', description: "Text label displayed in the corner of the gallery." },
            { name: "pauseOnHover", type: "boolean", default: "true", description: "Whether to pause the infinity flow when hovering over the gallery." },
            { name: "showTrack", type: "boolean", default: "true", description: "Whether to render the subtle glowing infinity track guideline." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for outer container." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Extra wrapper styles." }
        ],
        vibeMeta: {
            behavior: "A continuous infinity ring gallery where thumbnail cards flow seamlessly along a figure-eight path using CSS offset-path, rotating tangentially and evenly spaced around the dual-lobe loop.",
            states: { from: "still thumbnail cards", to: "infinite flowing cards along figure-eight motion path" },
            cssProperties: ["offset-path", "offset-rotate", "animation-delay", "transform-scale"],
            description: "Premium continuous infinity figure-8 loop gallery with photographic thumbnail cards.",
            libraries: ["react"],
            requirements: ["CSS offset-path figure-eight curve", "Evenly staggered negative animation delays", "High-res images with glossy glassmorphic overlay", "Responsive container scaling", "Pause on hover"]
        }
    },

    "card-cascade": {
        props: [
            { name: "preview", type: "boolean", default: "false", description: "Auto-advance through the cards when rendered inside a fixed-height preview box (no page scroll drives it)." },
            { name: "scrollerRef", type: "RefObject<HTMLElement | null>", default: "undefined", description: "Optional internal scroll container that drives the cascade in fullscreen mode; falls back to window scroll." }
        ],
        vibeMeta: {
            behavior: "A scroll-driven 3D arc cascade of six technical-skill cards arranged on a giant right-side semi-circle. As the page or internal container scrolls, cards travel along the arc toward a focal centre and tilt to the arc tangent, with eased card-to-card interpolation so motion glides instead of tracking scroll linearly. The active card rotates forward on its X axis to face the viewer while a vertical icon rail lists that card's skills. Preview mode auto-advances deterministically (ease, then hold, looping) because there is no page scroll. Mobile shrinks the arc radius, card size and rail.",
            states: { from: "cards stacked along the far arc with the header hidden", to: "active card facing forward at the arc apex with its skill rail expanded" },
            cssProperties: ["3d-transform", "perspective", "transform-style-preserve-3d", "sticky-positioning", "svg-pattern-grid", "clamp() sizing"],
            description: "A scroll-driven 3D semi-circular cascade of technical-skill cards with tangent tilt and per-card icon rails.",
            libraries: ["react", "react-icons", "lucide-react"],
            requirements: ["Semi-circle arc transform math (R·cos/R·sin + tangent rotation)", "rAF-throttled passive scroll handler with cleanup", "Deterministic preview auto-advance via cancelAnimationFrame", "useIsMobile-driven arc radius and clamp() card sizing", "3D perspective stage with preserve-3d cards"]
        }
    },

    "image-trail": {
        props: [
            { name: "images", type: "Array<string | ImageTrailImage>", default: "DEFAULT_IMAGES", description: "Images stamped along the pointer trail (strings or { src, alt })." },
            { name: "threshold", type: "number", default: "80", description: "Minimum pointer travel in px before a new trail image spawns." },
            { name: "minDelay", type: "number", default: "50", description: "Minimum ms between spawned trail images." },
            { name: "duration", type: "number", default: "1000", description: "Lifetime in ms before each trail image is removed." },
            { name: "maxItems", type: "number", default: "8", description: "Maximum simultaneous trail images." },
            { name: "rotationRange", type: "number", default: "40", description: "Total random rotation range in degrees (applied as ± half)." },
            { name: "imageClassName", type: "string", default: "undefined", description: "Extra classes for each trail image." },
            { name: "overlayClassName", type: "string", default: "undefined", description: "Extra classes for the pointer-events-none overlay layer." },
            { name: "transition", type: "Transition", default: "DEFAULT_TRANSITION", description: "Framer Motion transition for entering images (spring, stiffness 260, damping 22)." },
            { name: "exitTransition", type: "Transition", default: "DEFAULT_EXIT_TRANSITION", description: "Framer Motion transition for exiting images (0.4s easeInOut)." },
            { name: "disabled", type: "boolean", default: "false", description: "Disable spawning while still forwarding pointer handlers." }
        ],
        vibeMeta: {
            behavior: "A pointer-trail image effect: as the cursor moves across the container it stamps rotated photos that pop in with a spring and fade/scale out after a set duration. A distance threshold and a minimum delay throttle spawns, the image list cycles and maxItems caps the trail. Timeouts are tracked in a Set and cleared on unmount; images render inside a pointer-events-none overlay so underlying content stays interactive.",
            states: { from: "empty overlay", to: "trail of rotated image cards following the pointer" },
            cssProperties: ["absolute-positioning", "pointer-events-none-overlay", "aspect-ratio", "object-fit", "framer-motion-spring", "AnimatePresence"],
            description: "A cursor-following trail of rotated image cards spawned on pointer move with spring pop-in and timed fade-out.",
            libraries: ["react", "framer-motion"],
            requirements: ["Pointer-move throttling via distance threshold + min delay", "Cycling image index and maxItems cap", "Framer Motion AnimatePresence enter/exit", "Timeout Set cleared on unmount", "Inherits HTMLAttributes (className, children, pointer handlers)"]
        }
    },

    "perspective-carousel": {
        props: [
            { name: "items", type: "PerspectiveCarouselItem[]", default: "DEFAULT_ITEMS", description: "Slides as { src, title, alt? }." },
            { name: "activeIndex", type: "number", default: "undefined", description: "Controlled active slide index (uncontrolled when omitted)." },
            { name: "defaultActiveIndex", type: "number", default: "2", description: "Initial active slide for uncontrolled use." },
            { name: "onActiveIndexChange", type: "(index: number) => void", default: "undefined", description: "Called whenever the active slide changes." },
            { name: "loop", type: "boolean", default: "true", description: "Wrap navigation around the ends." },
            { name: "slideWidth", type: "number", default: "220", description: "Slide width in px (clamped to >= 96)." },
            { name: "rotationStep", type: "number", default: "55", description: "rotateY degrees applied per slide of distance from the active card." },
            { name: "inactiveScale", type: "number", default: "0.85", description: "Scale of inactive slides (clamped 0.5-1)." },
            { name: "transition", type: "Transition", default: "DEFAULT_TRANSITION", description: "Framer Motion transition (spring, bounce 0.14, duration 0.9)." },
            { name: "showControls", type: "boolean", default: "true", description: "Show the prev/next control bar." },
            { name: "showDots", type: "boolean", default: "true", description: "Show dot pagination inside the control bar." },
            { name: "viewportClassName", type: "string", default: "undefined", description: "Extra classes for the perspective viewport." },
            { name: "slideClassName", type: "string", default: "undefined", description: "Extra classes for each slide." },
            { name: "imageClassName", type: "string", default: "undefined", description: "Extra classes for slide images." },
            { name: "labelClassName", type: "string", default: "undefined", description: "Extra classes for slide title labels." },
            { name: "controlsClassName", type: "string", default: "undefined", description: "Extra classes for the control bar." }
        ],
        vibeMeta: {
            behavior: "A 3D perspective carousel where slides fan around a shared vertical axis: the active card faces forward while neighbouring cards rotateY by rotationStep per unit distance, scale down and fade. The track translates horizontally to centre the active slide. Navigation via clickable cards, prev/next buttons, dot pagination and ArrowLeft/ArrowRight keys; loop wraps indices. Supports controlled or uncontrolled activeIndex and returns null when there are no items.",
            states: { from: "slides fanned in perspective", to: "selected slide rotated forward and centred with its label focused" },
            cssProperties: ["perspective", "rotateY", "preserve-3d", "will-change-transform", "backdrop-blur", "framer-motion-spring"],
            description: "A 3D perspective image carousel with rotateY slide fan, loop, dots and keyboard navigation.",
            libraries: ["react", "framer-motion", "lucide-react"],
            requirements: ["Per-slide rotateY fan + active scale/opacity", "Controlled/uncontrolled activeIndex with onActiveIndexChange", "Keyboard ArrowLeft/ArrowRight handling", "ARIA carousel region + aria-current slides", "Inherits HTMLAttributes (className etc.)"]
        }
    },

    "diagonal-carousel": {
        props: [
            { name: "items", type: "DiagonalCarouselItem[]", default: "DEFAULT_ITEMS", description: "Slides as { src, title, alt? }." },
            { name: "activeIndex", type: "number", default: "undefined", description: "Controlled active slide index (uncontrolled when omitted)." },
            { name: "defaultActiveIndex", type: "number", default: "2", description: "Initial active slide for uncontrolled use." },
            { name: "onActiveIndexChange", type: "(index: number) => void", default: "undefined", description: "Called whenever the active slide changes." },
            { name: "loop", type: "boolean", default: "true", description: "Wrap navigation around the ends." },
            { name: "slideSize", type: "number", default: "260", description: "Slide size in px (clamped to >= 120)." },
            { name: "rotationStep", type: "number", default: "24", description: "Rotation degrees applied per slide of distance from the active card." },
            { name: "verticalStep", type: "number", default: "100", description: "Vertical offset in px per slide of distance from the active card." },
            { name: "inactiveScale", type: "number", default: "0.65", description: "Scale of inactive slides (clamped 0.35-1)." },
            { name: "transition", type: "Transition", default: "DEFAULT_TRANSITION", description: "Framer Motion transition (spring, bounce 0.16, duration 0.85)." },
            { name: "showControls", type: "boolean", default: "true", description: "Show the prev/next control bar." },
            { name: "showDots", type: "boolean", default: "true", description: "Show dot pagination inside the control bar." },
            { name: "viewportClassName", type: "string", default: "undefined", description: "Extra classes for the viewport." },
            { name: "slideClassName", type: "string", default: "undefined", description: "Extra classes for each slide." },
            { name: "imageClassName", type: "string", default: "undefined", description: "Extra classes for slide images." },
            { name: "labelClassName", type: "string", default: "undefined", description: "Extra classes for slide title labels." },
            { name: "controlsClassName", type: "string", default: "undefined", description: "Extra classes for the control bar." }
        ],
        vibeMeta: {
            behavior: "A diagonal 3D carousel: slides march down an angled line with each neighbour offset vertically by verticalStep, rotated by rotationStep and scaled down, while the active square card sits sharp and bright. The track translates horizontally to centre the active slide. Navigation via card click, prev/next buttons, dots and ArrowLeft/ArrowRight; loop wraps. Supports controlled or uncontrolled activeIndex and returns null when there are no items.",
            states: { from: "slides stepped down the diagonal", to: "active card centred at the apex with its label scaled in" },
            cssProperties: ["translate", "rotate", "scale", "will-change-transform", "backdrop-blur", "framer-motion-spring"],
            description: "A diagonal stepped image carousel with vertical offset, rotation, loop and keyboard navigation.",
            libraries: ["react", "framer-motion", "lucide-react"],
            requirements: ["Diagonal step math (x track + y = distance*verticalStep + rotation)", "Controlled/uncontrolled activeIndex", "Keyboard ArrowLeft/ArrowRight handling", "ARIA carousel region + aria-current slides", "Inherits HTMLAttributes"]
        }
    },

    "testimonials-card": {
        props: [
            { name: "items", type: "TestimonialItem[]", default: "DEFAULT_TESTIMONIALS", description: "Testimonials as { id, title, description, image }." },
            { name: "className", type: "string", default: "undefined", description: "Extra classes for the outer container." },
            { name: "width", type: "number", default: "560", description: "Max width of the card stack in px." },
            { name: "showNavigation", type: "boolean", default: "true", description: "Show the previous/next arrow controls." },
            { name: "showCounter", type: "boolean", default: "true", description: "Show the active/total counter label." },
            { name: "autoPlay", type: "boolean", default: "false", description: "Advance automatically on an interval." },
            { name: "autoPlayInterval", type: "number", default: "3500", description: "Auto-play interval in ms." }
        ],
        vibeMeta: {
            behavior: "A 3D testimonial card stack: the active portrait pops forward out of a fanned stack of image cards (rotateZ offsets, z depth, scale) while its name and quote animate in; direction-aware enter/exit slides the card in from the off-screen side. A counter shows position, arrow buttons navigate with disabled ends, and optional autoplay advances on an interval cleared on unmount. Collapses to a single column under md.",
            states: { from: "stacked portrait cards with the first active", to: "active portrait pulled forward and its testimonial text cross-faded in" },
            cssProperties: ["3d-transform", "perspective", "z-index-stacking", "AnimatePresence", "ease-[0.22,1,0.36,1]"],
            description: "A 3D stacked portrait testimonial slider with cross-faded quote, counter and optional autoplay.",
            libraries: ["react", "framer-motion", "lucide-react"],
            requirements: ["Direction-aware AnimatePresence enter/exit", "Fanned stack transforms (rotateZ/z/scale per offset)", "Autoplay interval cleared on unmount", "ARIA labels on nav buttons", "Responsive single-column layout under md"]
        }
    },

    "image-collage": {
        props: [
            { name: "images", type: "CollageImage[]", default: "DEFAULT_COLLAGE_IMAGES", description: "Images as { src, x, y, rotate, alt? }." },
            { name: "containerClassName", type: "string", default: "undefined", description: "Extra classes for the inner card row." },
            { name: "imageClassName", type: "string", default: "undefined", description: "Extra classes for each image card." }
        ],
        vibeMeta: {
            behavior: "An interactive image collage that toggles between a scattered cluster and an organised row on click/tap. Each card springs between its authored x/y/rotate offsets and a flat aligned row using a stiff spring (stiffness 350, damping 25, bounce 0.4); the caption switches between 'Dynamic Collage Cluster' and 'Organized Row View'. Forwards refs and spreads HTML attributes so it can be placed anywhere.",
            states: { from: "scattered rotated cluster of overlapping cards", to: "flat evenly overlapped aligned row" },
            cssProperties: ["negative-margin-overlap", "framer-motion-spring", "aspect-ratio", "object-fit", "cursor-pointer"],
            description: "A click-to-toggle image collage that springs between a scattered cluster and an aligned row.",
            libraries: ["react", "framer-motion"],
            requirements: ["Per-card spring animate between authored offsets and zeroed row", "React.forwardRef + HTMLAttributes passthrough", "Click toggle of the isOrganized state", "Responsive card widths + negative overlap", "No rAF or event listeners"]
        }
    },

    "image-compare": {
        props: [
            { name: "before", type: "ImageSource", default: "IMAGE_COMPARE_DEFAULTS.before", description: "\"Before\" image { src, alt? } shown under the reveal layer." },
            { name: "after", type: "ImageSource", default: "IMAGE_COMPARE_DEFAULTS.after", description: "\"After\" image { src, alt? } shown as the base layer." },
            { name: "initialPosition", type: "number", default: "50", description: "Starting divider position 0-100 (%)." },
            { name: "orientation", type: "'horizontal' | 'vertical'", default: "'horizontal'", description: "Drag axis; horizontal splits left/right, vertical splits top/bottom." },
            { name: "showLabels", type: "boolean", default: "true", description: "Show the Before/After chips." },
            { name: "labelBefore", type: "string", default: "'Before'", description: "Chip text + alt fallback for the before image." },
            { name: "labelAfter", type: "string", default: "'After'", description: "Chip text + alt fallback for the after image." },
            { name: "ariaLabel", type: "string", default: "'Before and after image comparison'", description: "Accessible name of the slider widget." },
            { name: "className", type: "string", default: "''", description: "Extra classes for the wrapper." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." },
            { name: "onPositionChange", type: "(pos: number) => void", default: "undefined", description: "Called with the rounded 0-100 position while the divider moves." }
        ],
        vibeMeta: {
            behavior: "A before/after slider: a full-size after image sits on top of a clip-path-inset masked before copy; the divider edge and grip follow the pointer (or arrow keys) through a stiffness-900/damping-55 spring, so the reveal decelerates into place instead of snapping.",
            states: { from: "divider at start position over a still image", to: "divider slides to reveal the other state" },
            cssProperties: ["clip-path: inset()", "object-fit: cover", "framer-motion spring", "aspect-ratio", "touch-action: none"],
            description: "A draggable divider that peels between before/after image states with spring physics and ARIA slider semantics.",
            libraries: ["react", "framer-motion"],
            requirements: ["clip-path inset() reveal, no image re-layout", "stiff 900/55 spring on divider + edge", "pointer + arrow-key control, Home/End jump", "role=slider with live aria-valuenow", "prefers-reduced-motion jumps instead of springs", "no state writes per pointer frame"]
        }
    },

    "image-lens": {
        props: [
            { name: "image", type: "ImageSource", default: "IMAGE_LENS_DEFAULTS.image", description: "Source image { src, alt? } to magnify." },
            { name: "zoom", type: "number", default: "3", description: "Magnification power, clamped 1.5-6." },
            { name: "lensSize", type: "number", default: "160", description: "Lens diameter in px (min 48)." },
            { name: "cornerRadius", type: "number", default: "999", description: "Lens corner radius in px; near-full circle by default, 0 for a square lens." },
            { name: "borderColor", type: "string", default: "rgba(255,255,255,0.35)", description: "Color of the crisp box-shadow lens ring." },
            { name: "followSmoothing", type: "number", default: "80", description: "Lens follow lag in ms; 0 = instant." },
            { name: "alwaysOn", type: "boolean", default: "false", description: "Keep the lens visible even before hover." },
            { name: "disabled", type: "boolean", default: "false", description: "Disable the lens entirely and hide it." },
            { name: "className", type: "string", default: "''", description: "Extra classes for the wrapper." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." }
        ],
        vibeMeta: {
            behavior: "A hover lens: a circular, pointer-events-none overlay tracks the clamped cursor; an inner copy of the base image is scaled ~3x (1.5-6) and translated so the pixel under the lens centre lands on the lens centre; a shared CSS transform transition gives the follower a short lag with zero JS animation loop; leaving fades the lens out. The lens ring is rendered as a box-shadow so it stays crisp on the rounded clip while following, and the magnified layer opts into will-change transform to avoid shimmer. The default preview image is a supplied lava artwork URL shared by the base image and the magnified layer.",
            states: { from: "pristine image, no lens", to: "circular lens tracks the pointer, magnifying the region beneath it" },
            cssProperties: ["transform: translate + scale", "background-image cover layer", "box-shadow lens ring + border-radius clip", "overflow-hidden", "touch-action: none"],
            description: "A hover-following circular lens that magnifies an image region up to 6x with zero per-frame state.",
            libraries: ["react"],
            requirements: ["POINTER-follow with clamped lens position", "magnified inner layer pinned under lens centre", "ResizeObserver sizing, disconnected on unmount", "no state writes per pointer frame", "prefers-reduced-motion disables the easing transition", "lens ring is a box-shadow (crisp on rounded clip, no dotted edge)", "lens + inner layers use will-change transform to prevent shimmer", "default preview image URL is shared by the base <img> and the lens background layer"]
        }
    },

    "border-beam": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the container." },
            { name: "size", type: "number", default: "300", description: "Size of the glowing beam in pixels." },
            { name: "duration", type: "number", default: "15", description: "Seconds for one full orbit of the beam." },
            { name: "anchor", type: "number", default: "90", description: "Starting angle of the beam on the border (0–360 degrees)." },
            { name: "borderWidth", type: "number", default: "1.5", description: "Width of the border in pixels." },
            { name: "colorFrom", type: "string", default: '"#ffaa40"', description: "Start color of the beam gradient." },
            { name: "colorTo", type: "string", default: '"#9c40ff"', description: "End color of the beam gradient." },
            { name: "delay", type: "number", default: "0", description: "Delay in seconds before the beam animation starts." }
        ],
        vibeMeta: {
            behavior: "A glowing light beam that orbits continuously around the border of any container element. Uses a conic gradient mask to create a traveling spotlight effect.",
            states: { from: "static border", to: "continuously orbiting glow beam" },
            cssProperties: ["background: conic-gradient", "mask", "border-radius", "animation"],
            description: "Magical orbiting border glow beam for any container.",
            libraries: ["framer-motion"],
            requirements: ["CSS conic-gradient for beam shape", "Continuous rotation animation", "Configurable speed, anchor, and colors", "Responsive border-radius inheritance"]
        }
    },

    "glow-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Glow"', description: "Button content." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "glowColor", type: "string", default: '"#00ff9f"', description: "Color of the glow halo effect." },
            { name: "glowSize", type: "number", default: "40", description: "Spread radius of the glow in pixels." },
            { name: "glowOpacity", type: "number", default: "0.6", description: "Opacity of the glow (0–1)." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler." },
            { name: "disabled", type: "boolean", default: "false", description: "Disables the button and suppresses glow." }
        ],
        vibeMeta: {
            behavior: "A button with a radial glow that intensifies on hover. The glow tracks the mouse within the button for a liquid-light feel.",
            states: { from: "subtle ambient glow", to: "intense mouse-tracked radial glow" },
            cssProperties: ["box-shadow", "radial-gradient", "transition", "filter"],
            description: "Premium glow-on-hover button with mouse-tracking light.",
            libraries: ["framer-motion"],
            requirements: ["Mouse position tracking relative to button", "Radial gradient that follows cursor", "Configurable glow color and radius", "Smooth opacity transition"]
        }
    },

    "interactive-hover-button": {
        props: [
            { name: "text", type: "string", default: '"Button"', description: "Label text shown in the idle button." },
            { name: "loadingText", type: "string", default: '"Processing..."', description: "Text shown during the loading state." },
            { name: "successText", type: "string", default: '"Complete!"', description: "Text shown during the success state." },
            { name: "variant", type: "'default' | 'neon' | 'dark' | 'sparkle'", default: "'default'", description: "Styling variant of the button (matches Explore Components, View Source, Sign In from user design)." },
            { name: "icon", type: "React.ReactNode", default: "undefined", description: "Custom icon displayed next to the text on hover." },
            { name: "classes", type: "string", default: "undefined", description: "Additional tailwind classes for custom positioning or sizing." }
        ],
        vibeMeta: {
            behavior: "An interactive button featuring a dot-scaling hover animation. On hover, the background dot scales up to fill the container, while text shifts and fades to reveal centered text and an action icon with smooth transition springs.",
            states: { from: "pill button with colored dot", to: "solid colored button with shifting text + sliding icon" },
            cssProperties: ["transform", "opacity", "scale", "overflow: hidden", "transition-all"],
            description: "High-performance interactive hover button with expandable dot background and sliding icon animations.",
            libraries: ["framer-motion", "clsx", "tailwind-merge"],
            requirements: ["Spring physics layout constraints", "AnimatePresence client transitions", "Overflow hidden button container", "Dynamic icon support"]
        }
    },

    "marquee-hover-button": {
        props: [
            { name: "label", type: "string", default: '"Hover Me"', description: "The text shown at rest." },
            { name: "marqueeText", type: "string", default: '"★ Marquee Text ★"', description: "The scrolling text revealed on hover." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "speed", type: "number", default: "20", description: "Marquee scroll speed in pixels per second." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler." }
        ],
        vibeMeta: {
            behavior: "At rest the button shows a static label. On hover, the label slides up and a continuously scrolling marquee of text slides in from below.",
            states: { from: "static label", to: "scrolling marquee text on hover" },
            cssProperties: ["overflow: hidden", "transform: translateY", "animation: marquee"],
            description: "Hover-reveal marquee text button.",
            libraries: ["framer-motion"],
            requirements: ["Overflow hidden container", "Framer Motion y-axis translate on hover", "Looping CSS marquee animation", "Configurable speed and text"]
        }
    },

    "payment-transaction-button": {
        props: [
            { name: "amount", type: "string | number", default: '"$99.00"', description: "The payment amount to display on the button." },
            { name: "currency", type: "string", default: '"USD"', description: "Currency code shown alongside the amount." },
            { name: "onSuccess", type: "() => void", default: "undefined", description: "Callback fired when the simulated payment succeeds." },
            { name: "onError", type: "() => void", default: "undefined", description: "Callback fired when the simulated payment fails." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "loadingDuration", type: "number", default: "2000", description: "Milliseconds the loading spinner shows before resolving." }
        ],
        vibeMeta: {
            behavior: "A multi-phase button that transitions through idle, loading (spinner), success (checkmark), and error states. Each phase has dedicated micro-animations.",
            states: { from: "idle payment button", to: "loading → success / error state" },
            cssProperties: ["transform", "opacity", "border", "transition"],
            description: "Multi-state animated payment button with success/error feedback.",
            libraries: ["framer-motion"],
            requirements: ["State machine: idle → loading → success/error", "Spinner animation during loading", "AnimatePresence for icon transitions", "Color shift per state (neutral → green / red)"]
        }
    },

    "magic-card-effect": {
        props: [
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the card container." },
            { name: "gradientSize", type: "number", default: "200", description: "Size of the radial gradient spotlight in pixels." },
            { name: "gradientColor", type: "string", default: '"#262626"', description: "Color of the mouse-tracked gradient spotlight." },
            { name: "gradientOpacity", type: "number", default: "0.8", description: "Opacity of the spotlight gradient (0–1)." },
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Content rendered inside the card." }
        ],
        vibeMeta: {
            behavior: "A card with a radial gradient spotlight that follows the mouse cursor. Creates a premium 'magic' lighting effect that reveals depth beneath the card surface.",
            states: { from: "flat card", to: "mouse-tracked radial light reveal" },
            cssProperties: ["background: radial-gradient", "mask", "transition"],
            description: "Mouse-tracking spotlight card with premium depth effect.",
            libraries: ["framer-motion"],
            requirements: ["onMouseMove event with rect-relative coordinates", "CSS radial-gradient positioned at mouse", "Configurable gradient size and color", "Smooth transition on mouse leave"]
        }
    },

    "rainbow-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Rainbow"', description: "Button label or inner content." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "speed", type: "number", default: "3", description: "Seconds for one full rotation of the rainbow gradient." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler." },
            { name: "disabled", type: "boolean", default: "false", description: "Disables button and pauses rainbow animation." }
        ],
        vibeMeta: {
            behavior: "A button with a continuously rotating conic-gradient halo border that cycles through all hues of the rainbow. On hover, the halo intensifies.",
            states: { from: "slow rainbow rotation", to: "faster / brighter on hover" },
            cssProperties: ["background: conic-gradient", "animation: spin", "border-radius", "filter"],
            description: "Continuously rotating full-spectrum rainbow border button.",
            libraries: ["framer-motion"],
            requirements: ["CSS conic-gradient rainbow halo", "Rotation keyframe animation", "Pseudo-element or wrapper technique for inner background", "Hover speed/brightness increase"]
        }
    },

    "social-tooltip-buttons": {
        props: [
            { name: "buttons", type: "SocialButton[]", default: "default socials", description: "Array of {icon, label, color, href} objects for each social link." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes for the container." },
            { name: "tooltipPosition", type: '"top" | "bottom"', default: '"top"', description: "Direction the tooltip appears relative to the button." },
            { name: "size", type: "number", default: "44", description: "Size of each icon button in pixels." }
        ],
        vibeMeta: {
            behavior: "A row of social icon buttons. On hover, a branded color tooltip fades in above/below with the platform name. Each button has a unique background color on hover.",
            states: { from: "neutral icons", to: "branded colored hover + tooltip reveal" },
            cssProperties: ["transform: translateY", "opacity", "background-color", "border-radius"],
            description: "Social icon row with branded hover color and animated tooltip labels.",
            libraries: ["framer-motion", "lucide-react"],
            requirements: ["tooltip AnimatePresence fade/slide", "Per-button branding color", "Configurable tooltip position", "Link wrapper support (href)"]
        }
    },

    "orbit-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Orbit"', description: "Button label." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "orbitColor", type: "string", default: '"#00ff9f"', description: "Color of the orbiting particle beam." },
            { name: "orbitSize", type: "number", default: "6", description: "Size of the orbiting particle dot in pixels." },
            { name: "speed", type: "number", default: "2", description: "Seconds for one full orbit cycle." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler." }
        ],
        vibeMeta: {
            behavior: "A button with a glowing particle that orbits its border in a continuous loop. On hover, the orbit speed doubles and a secondary particle appears.",
            states: { from: "single slow orbit", to: "dual fast orbit on hover" },
            cssProperties: ["transform: rotate", "border-radius", "box-shadow", "animation"],
            description: "Button with a glowing satellite particle orbiting its border.",
            libraries: ["framer-motion"],
            requirements: ["Absolute positioned particle on border path", "CSS/Framer rotation animation", "Hover-triggered speed and count change", "Configurable orbit color and dot size"]
        }
    },

    "galaxy-button": {
        props: [
            { name: "children", type: "React.ReactNode", default: '"Galaxy"', description: "Button label." },
            { name: "className", type: "string", default: '""', description: "Additional CSS classes." },
            { name: "starCount", type: "number", default: "80", description: "Number of star particles rendered on the button surface." },
            { name: "nebulaColor", type: "string", default: '"#6366f1"', description: "Primary nebula glow color inside the button." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler." }
        ],
        vibeMeta: {
            behavior: "A button whose surface is filled with a miniature starfield and nebula glow that drifts slowly. On hover, stars increase brightness and the nebula pulses.",
            states: { from: "dim drifting starfield", to: "brightened pulsing galaxy on hover" },
            cssProperties: ["canvas", "background: radial-gradient", "opacity", "filter"],
            description: "Button with an embedded living galaxy particle effect.",
            libraries: ["framer-motion"],
            requirements: ["Canvas or DOM particle system inside button", "Star drift physics (slow floaty movement)", "Nebula radial gradient on hover", "Click ripple from center"]
        }
    },

    "scroll-expand": {
        props: [
            { name: "src", type: "string", default: '""', description: "Image or video URL shown inside the frame." },
            { name: "mediaType", type: '"image" | "video"', default: '"image"', description: "Whether the source is an image or a looping muted video." },
            { name: "poster", type: "string", default: '""', description: "Poster frame used while a video loads." },
            { name: "alt", type: "string", default: '""', description: "Alt text for the image." },
            { name: "title", type: "string", default: '""', description: "Headline held over the frame that lifts away as the media takes over." },
            { name: "scrollHint", type: "string", default: '""', description: "Small cue shown under the resting frame that fades away as soon as the scroll begins." },
            { name: "startWidth", type: "number", default: "42", description: "Frame width before expanding, as a percentage of the stage." },
            { name: "startHeight", type: "number", default: "58", description: "Frame height before expanding, as a percentage of the stage." },
            { name: "startRadius", type: "number", default: "24", description: "Corner radius of the resting frame, in px." },
            { name: "endRadius", type: "number", default: "0", description: "Corner radius once fully expanded, in px." },
            { name: "mediaZoom", type: "number", default: "1.35", description: "How far the media is zoomed in at rest. It eases back to 1 as the frame opens up." },
            { name: "scrollDistance", type: "number", default: "1.2", description: "Scroll length of the expansion, in multiples of the stage height." },
            { name: "holdDistance", type: "number", default: "0.35", description: "Extra scroll the frame stays pinned at full bleed before releasing." },
            { name: "smoothing", type: "number", default: "0.1", description: "Follow time in seconds. 0 locks the frame exactly to the scrollbar." },
            { name: "overlayScrim", type: "number", default: "0.45", description: "Strength of the gradient scrim that fades in to keep overlay content readable." },
            { name: "useWindowScroll", type: "boolean", default: "false", description: "Drive the expansion from the page scroll instead of the component's own scroller." },
            { name: "enabled", type: "boolean", default: "true", description: "Enable or disable the expansion." },
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Content that fades in over the media once it reaches full bleed." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the container." },
            { name: "style", type: "object", default: "undefined", description: "Inline styles for the container." }
        ],
        vibeMeta: {
            behavior: "A scroll-triggered media frame expansion effect. Starts as a centered, rounded frame with a title overlay. As you scroll, the frame expands to full viewport, corners sharpen, title fades out, and overlay content fades in.",
            states: { from: "centered rounded frame with title", to: "full bleed media with overlay content" },
            cssProperties: ["clip-path", "transform: scale", "opacity", "requestAnimationFrame"],
            description: "Scroll-driven image/video expansion with smooth easing, configurable dimensions, and overlay content support.",
            libraries: ["react"],
            requirements: ["ResizeObserver", "requestAnimationFrame", "smoothstep easing", "scroll progress tracking", "reduced motion support"]
        }
    },

    "option-wheel": {
        props: [
            { name: "items", type: "string[]", default: "DEFAULT_ITEMS", description: "Array of option labels rendered on the wheel." },
            { name: "defaultSelected", type: "number", default: "3", description: "Index of the option selected on mount." },
            { name: "onChange", type: "(index: number, item: string) => void", default: "undefined", description: "Called with the new index and label when the selection changes." },
            { name: "textColor", type: "string", default: '"#a6a6a6"', description: "Color of idle options." },
            { name: "activeColor", type: "string", default: '"#ffffff"', description: "Color of the centered (active) option; blended by proximity." },
            { name: "side", type: '"left" | "right"', default: '"left"', description: "Which side of the container the wheel is anchored to." },
            { name: "fontSize", type: "number", default: "3", description: "Font size of the options, in rem." },
            { name: "spacing", type: "number", default: "1.4", description: "Vertical rhythm between options, as a multiplier of font size." },
            { name: "curve", type: "number", default: "1", description: "Strength of the horizontal curl as options recede." },
            { name: "tilt", type: "number", default: "6", description: "Arc tightness in degrees; controls how tightly the wheel curls." },
            { name: "blur", type: "number", default: "2", description: "Blur applied per row of distance from the center, in px." },
            { name: "fade", type: "number", default: "0.25", description: "Opacity falloff per row of distance from the center." },
            { name: "minOpacity", type: "number", default: "0.05", description: "Floor opacity for the farthest options." },
            { name: "smoothing", type: "number", default: "200", description: "Exponential smoothing time in ms. Lower is snappier." },
            { name: "inset", type: "number", default: "80", description: "Horizontal inset of the anchored edge, in px." },
            { name: "loop", type: "boolean", default: "false", description: "Wrap around when scrolling past the ends." },
            { name: "draggable", type: "boolean", default: "true", description: "Allow dragging the wheel with pointer input." },
            { name: "soundUrl", type: "string", default: '""', description: "URL of a short click sound played on selection change. Empty disables sound." },
            { name: "soundVolume", type: "number", default: "0.5", description: "Volume for the selection tick, from 0 to 1." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A curved option picker wheel. Options arc around a tilt axis with rotation, blur, and fade as they recede from the center row. Direct manipulation via wheel, touchpad, or pointer drag, plus keyboard arrows and click-to-select, all eased with frame-rate-independent exponential smoothing.",
            states: { from: "neutral stacked options", to: "selected centered option with optional tick sound" },
            cssProperties: ["transform", "opacity", "filter", "color-mix", "CSS custom properties", "requestAnimationFrame"],
            description: "Scrollable curved option wheel with smoothed motion, blur/fade depth cueing, pointer drag, keyboard navigation, optional looping, and an optional selection tick sound.",
            libraries: ["react"],
            requirements: ["requestAnimationFrame", "exponential smoothing", "pointer events and pointer capture", "non-passive wheel listener", "keyboard navigation", "aria listbox roles"]
        }
    },

    "otp-code-input": {
        props: [
            { name: "length", type: "number", default: "6", description: "Number of digit boxes." },
            { name: "value", type: "string", default: "undefined", description: "Controlled value (string of digits)." },
            { name: "onChange", type: "(value: string) => void", default: "undefined", description: "Called with the new digit string." },
            { name: "autoFocus", type: "boolean", default: "false", description: "Focus the first box on mount." },
            { name: "disabled", type: "boolean", default: "false", description: "Disable all inputs." },
            { name: "ariaLabel", type: "string", default: '"One-time code"', description: "ARIA label for the group." },
            { name: "className", type: "string", default: '""', description: "Extra class names for the group row." }
        ],
        vibeMeta: {
            behavior: "A segmented OTP input. Users type digits that auto-advance focus to the next box; Backspace on an empty box clears and re-focuses the previous, arrows move focus, and pasting a code fills boxes left-to-right.",
            states: { from: "empty brand-blue next box", to: "filled boxes auto-advancing and glowing" },
            cssProperties: ["border-color", "focus ring", "glow shadow", "font-mono digits"],
            description: "Six-box OTP entry with auto-advance, backspace traversal, arrow keys, and paste support.",
            libraries: ["react"],
            requirements: ["per-digit refs", "keyboard navigation", "clipboard paste handling", "controlled/uncontrolled value", "aria labels per box"]
        }
    },
    "password-strength-meter": {
        props: [
            { name: "value", type: "string", default: "undefined", description: "Controlled password value (empty string hides the bar until typed)." },
            { name: "onChange", type: "(value: string) => void", default: "undefined", description: "Uncontrolled input callback." },
            { name: "showChecklist", type: "boolean", default: "true", description: "Show the live checklist under the bar." },
            { name: "label", type: "string", default: '"Password"', description: "Label rendered above the input." },
            { name: "placeholder", type: "string", default: '"Enter a password"', description: "Placeholder text." },
            { name: "criteria", type: "PasswordCriterion[]", default: "DEFAULT_CRITERIA", description: "Custom criteria; defaults to the standard 5-point rule set." },
            { name: "showStrengthLabel", type: "boolean", default: "true", description: "Show the strength label (Weak / Fair / Good / Strong)." },
            { name: "className", type: "string", default: '""', description: "Extra class names for the wrapper." }
        ],
        vibeMeta: {
            behavior: "A password input with a show/hide toggle plus a 5-segment strength bar that fills and recolors with standard semantic colors (red to emerald) as criteria pass, alongside a live checklist with check/cross icons.",
            states: { from: "empty gray segments", to: "colored segments and checklist per passed criterion" },
            cssProperties: ["segmented progress bar", "semantic color tiers", "transition-colors", "custom properties"],
            description: "Password field with segmented strength meter and a live criteria checklist.",
            libraries: ["react", "lucide-react"],
            requirements: ["criteria scoring", "controlled/uncontrolled value", "semantic status colors", "show/hide password toggle"]
        }
    },
    "signature-pad": {
        props: [
            { name: "onChange", type: "(dataUrl: string) => void", default: "undefined", description: "Called with the signature data URL whenever a stroke ends (or cleared)." },
            { name: "penColor", type: "string", default: '"#f5f5f5"', description: "Pen color." },
            { name: "minWidth", type: "number", default: "1", description: "Minimum stroke width in px (slow drawing)." },
            { name: "maxWidth", type: "number", default: "4", description: "Maximum stroke width in px (fast drawing)." },
            { name: "clearOnResize", type: "boolean", default: "false", description: "Clear the canvas when it is resized (e.g. orientation change)." },
            { name: "hint", type: "string", default: '"Sign above"', description: "Hint text shown along the baseline." },
            { name: "className", type: "string", default: '""', description: "Extra class names for the wrapper." }
        ],
        vibeMeta: {
            behavior: "A hand-drawn signature pad on canvas with variable ink weight sized by pointer speed. Undo pops the last stroke, Clear wipes all, and every stroke end exports a PNG data URL through onChange.",
            states: { from: "empty dashed canvas with baseline hint", to: "captured ink strokes with Undo/Clear enabled" },
            cssProperties: ["canvas", "devicePixelRatio scaling", "variable stroke width", "pointer capture"],
            description: "Signature pad with variable-pressure rendering, undo/clear controls, and PNG data-URL export.",
            libraries: ["react", "lucide-react"],
            requirements: ["canvas 2d", "ResizeObserver", "pointer capture", "stroke history for undo", "devicePixelRatio handling"]
        }
    },
    "drag-drop-upload": {
        props: [
            { name: "onFilesChange", type: "(files: UploadedFile[]) => void", default: "undefined", description: "Called when files are added or removed (current in-memory list)." },
            { name: "accept", type: "string", default: "undefined", description: "Optional accepted MIME types / extensions (e.g. image/*,.pdf)." },
            { name: "multiple", type: "boolean", default: "true", description: "Allow multiple files." },
            { name: "maxSizeMB", type: "number", default: "0", description: "Per-file size limit in MB (0 = unlimited)." },
            { name: "progress", type: "number", default: "undefined", description: "Upload progress 0-100. When provided the orbit ring reflects it." },
            { name: "simulateProgress", type: "boolean", default: "true", description: "Show a simulated progress animation when files are added." },
            { name: "title", type: "string", default: '"Drag & drop files"', description: "Headline text in the drop zone." },
            { name: "subtitle", type: "string", default: '"or browse from your device"', description: "Subtitle / helper text in the drop zone." },
            { name: "className", type: "string", default: '""', description: "Extra class names for the wrapper." }
        ],
        vibeMeta: {
            behavior: "A drag-and-drop upload zone with keyboard/click fallback, per-file size validation, a progress ring that orbits the cloud icon while uploading, and removable file chips listing name and size.",
            states: { from: "idle dashed zone", to: "drag-hover highlight, progress ring, and queued file chips" },
            cssProperties: ["border-dashed", "orbit ring svg", "stroke-dashoffset progress", "transition-colors"],
            description: "Drag-and-drop upload zone with a live progress ring, file chips, validation, and simulated progress.",
            libraries: ["react", "lucide-react"],
            requirements: ["drag/drop events", "hidden file input fallback", "max size validation", "progress ring via SVG stroke-dashoffset", "controlled/uncontrolled progress"]
        }
    },
    "aurora-bpm-loader": {
        props: [
            { name: "progress", type: "number", default: "0", description: "Controlled progress 0-100." },
            { name: "size", type: "number", default: "240", description: "Square footprint in px." },
            { name: "label", type: "string", default: '"Loading"', description: "Caption above the BPM readout." },
            { name: "ribbonColors", type: "string[]", default: "['#5a6a52','#6f7a50','#7d7352']", description: "Aurora ribbon gradient colors." },
            { name: "autoPlay", type: "boolean", default: "false", description: "Advance progress on a timer (48ms steps, ~1.2/step)." },
            { name: "onComplete", type: "() => void", default: "undefined", description: "Fired when progress reaches 100 (autoPlay only)." }
        ],
        vibeMeta: {
            behavior: "A dark cardio loader. The heartbeat ECG path fills via strokeDashoffset driven by the REAL path length (getTotalLength), so the draw is exact for every viewport. A travelling pulse dot rides the progress point on the trace with a fading SMIL halo, and three aurora ribbons sway continuously on their own time loop (CSS alternate timing) while brightening at totality. Counts label + BPM readout.",
            states: { from: "flat trace, dim ribbons", to: "trace drawn to progress with pulse dot, ribbons swaying, brighter at 100" },
            cssProperties: ["svg getTotalLength dash fill", "SMIL pulse halo", "CSS aurora sway alternate", "brightness on complete"],
            description: "Heartbeat trace loader with an exact dash fill, a travelling pulse dot, and swaying aurora ribbons.",
            libraries: ["react"],
            requirements: ["svg path + getTotalLength", "SMIL <animate>", "inline styles + scoped <style>", "controlled/uncontrolled progress"]
        }
    },
    "crossfade-typewriter": {
        props: [
            { name: "lines", type: "string[]", default: "[]", description: "Any number of lines cycled as a two-slot crossfade typewriter." },
            { name: "speedMs", type: "number", default: "90", description: "Milliseconds per typed/deleted character." },
            { name: "pauseMs", type: "number", default: "1700", description: "Hold after a line fully types out." },
            { name: "textClass", type: "string", default: "undefined", description: "Extra class name on the block." },
            { name: "cursorColor", type: "string", default: "'#8a6f45'", description: "Blinking caret colour." }
        ],
        vibeMeta: {
            behavior: "A two-slot racing typewriter that cycles through ALL provided lines. Slot 0 holds the previous finished line dimmed at 30%; slot 1 types the current line bright with a blinking serif caret. On a full type the state machine holds, then swaps: the finished line becomes the dim previous and the next line starts typing. Length tracking lives in refs (no stale-closure bugs), charge pauses while the tab is hidden, and prefers-reduced-motion renders all lines statically.",
            states: { from: "line N dim, line N+1 typing", to: "full line holds, blink, then swap to the next line" },
            cssProperties: ["opacity crossfade", "inline-block caret blink", "clamp() fluid type", "ref-backed lens"],
            description: "N-line crossfade typewriter: previous line dims while the next types, then swaps.",
            libraries: ["react"],
            requirements: ["inline styles + scoped <style>", "interval tick with ref state machine", "N-line cycling", "reduced-motion static mode"]
        }
    },
    "reflect-shader": {
        props: [
            { name: "background", type: "string", default: '"#020202"', description: "CSS background colour behind the canvas." },
            { name: "tint", type: "string", default: '"#ffffff"', description: "RGB multiplier applied to the final colour." },
            { name: "speed", type: "number", default: "50", description: "Animation rate (0 = frozen, 100 = fast)." },
            { name: "brightness", type: "number", default: "100", description: "Shader uniform intensity multiplier." },
            { name: "thickness", type: "number", default: "20", description: "Refractive band thickness (uLineWidth)." },
            { name: "chromatic", type: "number", default: "10", description: "Channel rotation rate (uSpread) controlling chromatic offset." },
            { name: "bandGap", type: "number", default: "20", description: "Spatial frequency of the banding (uBands)." },
            { name: "zoom", type: "number", default: "295", description: "View scale (uScale); higher = zoomed in." },
            { name: "hover", type: "number", default: "90", description: "Pointer glow intensity / reach (uHover)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." }
        ],
        vibeMeta: {
            behavior: "A chromium-refraction WebGL shader field composed of 12 thin lines whose per-channel rotations produce shifting chromatic bands that bloom brighter where the pointer rests. Pointer tracking is eased with lerp + dt so the glow follows smoothly without jumps; resize and DPR are handled with ResizeObserver + Math.min(devicePixelRatio, 2).",
            states: { from: "static chromatic field at rest", to: "pointer-following glow bloom over animated refraction bands" },
            cssProperties: ["webgl", "canvas", "fullscreen background", "additive-like glow via alpha", "lerp pointer easing"],
            description: "Chromium-refraction WebGL shader field with pointer-following glow and chromatic band rotation.",
            libraries: ["react"],
            requirements: ["WebGL 1 context", "requestAnimationFrame loop", "ResizeObserver", "devicePixelRatio scaling", "lerp pointer easing"]
        }
    },
    "infinite-tendrils": {
        props: [
            { name: "colorA", type: "string", default: '""', description: "First colour used in the per-mote gradient (defaults to gray)." },
            { name: "colorB", type: "string", default: '""', description: "Second colour used in the per-mote gradient (defaults to gray)." },
            { name: "count", type: "number", default: "18", description: "Tendril density 1-20 (maps to 90-1390 motes)." },
            { name: "scale", type: "number", default: "14", description: "Noise-field spatial scale 1-20." },
            { name: "size", type: "number", default: "5", description: "Line width 1-20." },
            { name: "trail", type: "number", default: "20", description: "Trail persistence 1-20 (higher = longer)." },
            { name: "speed", type: "number", default: "100", description: "Travel rate 0-20 (clamped, 0 = still)." },
            { name: "followPointer", type: "boolean", default: "true", description: "Whether tendrils curl toward the pointer." },
            { name: "strength", type: "number", default: "13", description: "Pointer grip reach and whirl 1-20." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." }
        ],
        vibeMeta: {
            behavior: "A swarm of motes tracing infinite tendrils through a Canvas 2D field of angles. Each heading is steered by two scrolling value-noise octaves (broad swell + fine fray) while motes move at per-mote pace and leave a fading trail via destination-out compositing. Per-mote colors mix colorA/colorB as an rgba gradient faded at trail ends; with followPointer the pointer grips nearby motes with quadratic-falloff pull so tendrils curl around the cursor.",
            states: { from: "tendrils drifting on noise currents", to: "tendrils curling around the pointer with eased grip" },
            cssProperties: ["canvas 2d", "destination-out trail fade", "value-noise flow field", "rgba gradient strokes", "dpr-capped resize"],
            description: "Canvas flow-field of glowing particle tendrils that curl toward your pointer.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "value noise (2 octaves)", "destination-out trail", "pointer grip easing", "devicePixelRatio cap"]
        }
    },
    "ocean-swell": {
        props: [
            { name: "deep", type: "string", default: '"#04222E"', description: "Deep water colour." },
            { name: "shallow", type: "string", default: '"#1E7F86"', description: "Shallow/crest water colour." },
            { name: "scatter", type: "string", default: '"#CCCFCE"', description: "Subsurface scattering colour near crests." },
            { name: "foam", type: "string", default: '"#F2FAFF"', description: "Foam colour on steep slopes." },
            { name: "zenith", type: "string", default: '"#2C5C8E"', description: "Sky zenith colour." },
            { name: "horizon", type: "string", default: '"#FAF5B4"', description: "Sky horizon colour." },
            { name: "swell", type: "number", default: "1", description: "Wave amplitude 1-20." },
            { name: "choppy", type: "number", default: "20", description: "Gerstner horizontal displacement 0-20." },
            { name: "detail", type: "number", default: "20", description: "Wave frequency base 1-20." },
            { name: "glitter", type: "number", default: "20", description: "Specular sharpness 1-20." },
            { name: "subsurface", type: "number", default: "20", description: "Scatter strength 0-20." },
            { name: "foamAmount", type: "number", default: "20", description: "Foam coverage 0-20." },
            { name: "cloud", type: "number", default: "20", description: "Cloud deck density 0-20." },
            { name: "haze", type: "number", default: "0", description: "Atmospheric haze 0-20." },
            { name: "speed", type: "number", default: "5", description: "Simulation speed 0-20." },
            { name: "drag", type: "number", default: "20", description: "Drag-sensitivity of the orbit 0-20 (0 = no drag)." },
            { name: "sizePercent", type: "number", default: "200", description: "Focal/zoom 40-200." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." }
        ],
        vibeMeta: {
            behavior: "A ray-marched procedural ocean on a fullscreen THREE shader quad. 4 gerstner-style waves drive a 68-step crest trace with adaptive stepping; 7 waves produce analytic normals for fresnel reflections of a value-noise-cloud sky, sharp glitter speculars, subsurface scattering near crests, and value-noise foam on steep slopes, closed with haze fog and a filmic tonemap. The camera auto-drifts and orbits on drag with inertia decay, clamped to a max pitch. DPR-capped at 1.25.",
            states: { from: "calm open ocean with sun glints", to: "drag-orbit camera sweeping over lit swell" },
            cssProperties: ["webgl", "shader quad", "ray-march", "fresnel", "filmic tonemap", "drag inertia"],
            description: "Ray-marched procedural ocean with sun glitter, foam crests, and drag-to-orbit camera.",
            libraries: ["react", "three"],
            requirements: ["THREE.WebGLRenderer", "ShaderMaterial", "68-step ray march", "4-wave crest + 7-wave detail traces", "gerstner displacement", "fresnel + sky reflection", "glitter specular", "subsurface + foam", "drag inertia camera", "devicePixelRatio cap"]
        }
    },
    "frost-glass-melt": {
        props: [
            { name: "background", type: "string", default: '"#060A14"', description: "Base background colour behind the glass." },
            { name: "frost", type: "string", default: '"#D9E6FF"', description: "Frost crystal colour." },
            { name: "scene", type: "number", default: "20", description: "Snow-mote density behind the glass 0-20 (maps to 0-150 motes)." },
            { name: "cell", type: "number", default: "12", description: "Frost granularity 1-20 (maps to 6-32px cells)." },
            { name: "meltRadius", type: "number", default: "14", description: "Pointer thaw reach in px 1-20." },
            { name: "meltSpeed", type: "number", default: "12", description: "How quickly frost melts under the pointer heat 1-20." },
            { name: "refreezeSpeed", type: "number", default: "8", description: "How quickly frost re-forms when idle 1-20." },
            { name: "drift", type: "number", default: "10", description: "Snow drift / wind speed 0-20 (0 = still)." },
            { name: "twinkle", type: "number", default: "12", description: "Crystal shimmer rate 0-20." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." }
        ],
        vibeMeta: {
            behavior: "A frosted-glass pane on a fullscreen Canvas 2D: a per-cell frost grid sits over an animated winter scene (radial gradient + drifting snow motes with sine sway and edge wrap). The pointer radiates heat into a diffusing 3x3 heat buffer with inverse-square falloff; heat lowers frost levels to reveal the scene and Click banks a 1.4x burst. Idle, heat decays so frost slowly re-freezes and the pane self-heals. Each frost cell renders with a twinkling value-noise alpha grain. DPR-capped at 2; prefers-reduced-motion renders one static frosted frame; touch-action none.",
            states: { from: "fully frosted pane with shimmering crystals", to: "pointer-thawed clear window revealing the drifting snow scene" },
            cssProperties: ["canvas 2d", "fullscreen background", "per-cell frost grid", "diffusive heat field", "value-noise twinkle", "dpr-capped resize"],
            description: "A frosted glass pane that melts around your pointer to reveal a winter scene and re-freezes when idle.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "per-cell frost + heat buffers", "3x3 heat diffusion", "snow-mote scene layer", "pointer heat + click burst", "value-noise twinkle", "devicePixelRatio cap", "prefers-reduced-motion support"]
        }
    },
    "star-burst": {
        props: [
            { name: "speed", type: "number", default: "10", description: "Outward travel rate 0-100." },
            { name: "starCount", type: "number", default: "100", description: "Number of spokes (each carries 15 pulses, capped at 5000 particles)." },
            { name: "color", type: "string", default: '"#FFFFFF"', description: "Star streak colour (hex or rgba)." },
            { name: "centerX", type: "number", default: "50", description: "Burst centre X 0-100 (% of width)." },
            { name: "centerY", type: "number", default: "100", description: "Burst centre Y 0-100 (% of height)." },
            { name: "starSize", type: "number", default: "12", description: "Streak length scale 0-20." },
            { name: "opacity", type: "number", default: "50", description: "Global fade 0-100." },
            { name: "flowerIntensity", type: "number", default: "10", description: "Radial bloom strength + per-particle alpha 0-20." },
            { name: "twinkleSpeed", type: "number", default: "4", description: "Sine twinkle rate 0-20." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." }
        ],
        vibeMeta: {
            behavior: "A radial flower-burst on Canvas 2D: starCount jittered spokes each launch 15 pulses that fly outward, drawn additively as rotated streak sprites (lighter compositing) so the trails fan into a star flower. Particles twinkle on a per-phase sine, fade at spawn/trail end, and respawn behind the core; a radial gradient center bloom scales with flowerIntensity/starSize. Each frame clears to black so it sits over any page. DPR-capped at 2; export/thumbnail modes render 60 static frames.",
            states: { from: "concealed core with faint bloom", to: "full radial flower of twinkling streaks" },
            cssProperties: ["canvas 2d", "additive blending", "rotated streak sprites", "radial gradient bloom", "seeded rng", "dpr-capped resize"],
            description: "Additive canvas flower-burst of twinkling star streaks blooming from a glowing core.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "seeded rng", "additive compositing", "rotated streak sprites", "twinkle/fade envelope", "devicePixelRatio cap"]
        }
    },
    "venom-button": {
        props: [
            { name: "background", type: "string", default: '"#F0F0F0"', description: "Stage background behind the pill; also decides whether the goo drop-shadow is drawn." },
            { name: "gooColor", type: "string", default: '"#020203"', description: "Base symbiote colour for strands, spikes, droplets and the hand coating." },
            { name: "textColor", type: "string", default: '"#FFFFFF"', description: "Pill label colour." },
            { name: "font", type: "React.CSSProperties", default: "undefined", description: "Overrides the pill's font family / size / weight / spacing." },
            { name: "label", type: "string", default: '"We are Venom"', description: "Pill label text." },
            { name: "size", type: "number", default: "100", description: "Pill height in px 24-240; horizontal padding scales with it." },
            { name: "strands", type: "number", default: "7", description: "Main tentacle count 2-7; each main strand spawns one thin hair strand." },
            { name: "reach", type: "number", default: "140", description: "Distance at which grabbed strands snap back, 0-2000 px." },
            { name: "cursor", type: '"glove" | "arrow" | "native"', default: '"glove"', description: "Drawn overlay hand: symbiote glove, arrow, or the OS cursor." },
            { name: "autoplay", type: "boolean", default: "true", description: "Idle ghost hand tours the button while the pointer is away." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Fired when the pill is clicked." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Outer stage style override; spreads last, so it can replace the intrinsic minWidth/minHeight." },
            { name: "advanced.hover", type: "number", default: "50", description: "Hover intensity multiplier applied to sense / reach / release, 0-100." },
            { name: "advanced.grain", type: "number", default: "0", description: "Film-grain overlay opacity, 0-100." },
            { name: "advanced.vignette", type: "number", default: "0", description: "Radial vignette darkness, 0-100." },
            { name: "advanced.sense", type: "number", default: "290", description: "Pointer distance at which strands start reaching, 0-2000 px." },
            { name: "advanced.release", type: "number", default: "215", description: "Pointer distance at which a grabbed strand snaps, 0-2000 px." },
            { name: "advanced.shine", type: "string", default: '"#EDF0F7"', description: "Specular and rim-light colour." },
            { name: "advanced.rim", type: "number", default: "100", description: "Rim-light strength, 0-300." },
            { name: "advanced.glint", type: "number", default: "100", description: "Two-lobe specular glint strength, 0-300." },
            { name: "advanced.shadow", type: "number", default: "20", description: "Goo drop-shadow strength, 0-100; skipped on dark backgrounds." },
            { name: "advanced.gloveScale", type: "number", default: "155", description: "Drawn hand scale as a percentage, 50-400." },
            { name: "advanced.pressScale", type: "number", default: "96", description: "Pill squash factor while pressed, 50-100." },
            { name: "advanced.strandWidth", type: "number", default: "100", description: "Tentacle thickness multiplier, 20-300." },
            { name: "advanced.pulse", type: "number", default: "24", description: "Thickness pulse travelling along held strands, 0-100." },
            { name: "advanced.stretchThin", type: "number", default: "50", description: "How much strands thin out as they stretch, 0-90." },
            { name: "advanced.gravity", type: "number", default: "260", description: "Downward acceleration applied to strand joints, 0-2000." },
            { name: "advanced.damping", type: "number", default: "92", description: "Verlet velocity retention while reaching, 0-99." },
            { name: "advanced.snapDamping", type: "number", default: "86", description: "Verlet velocity retention during the snap-back, 0-99." },
            { name: "advanced.sway", type: "number", default: "14", description: "Idle sine sway amplitude, 0-100." },
            { name: "advanced.dart", type: "number", default: "28", description: "Probabilistic tip darts while seeking, 0-100." },
            { name: "advanced.lungeMs", type: "number", default: "300", description: "Grab lunge duration, 50-3000 ms." },
            { name: "advanced.coil", type: "number", default: "13", description: "Pre-grab coil radius in px, 0-60." },
            { name: "advanced.coilAngle", type: "number", default: "468", description: "Coil rotation during the lunge, 0-1440 degrees." },
            { name: "advanced.mound", type: "number", default: "100", description: "Metaball mound bulge at the grab point, 0-300." },
            { name: "advanced.recoil", type: "number", default: "90", description: "Impulse applied to the mound on a violent snap, 0-400." },
            { name: "advanced.spikes", type: "number", default: "100", description: "Spike burst count and size on snap, 0-300." },
            { name: "advanced.drops", type: "number", default: "0", description: "Droplet spray probability on snap, 0-100." },
            { name: "advanced.skinInMs", type: "number", default: "2000", description: "Time for goo to crawl over a gripped hand, 100-20000 ms." },
            { name: "advanced.skinOutMs", type: "number", default: "700", description: "Time for the goo coating to retreat, 50-20000 ms." },
            { name: "advanced.lingerMs", type: "number", default: "1700", description: "How long a touch pointer stays 'inside' after lift, 0-10000 ms." },
            { name: "advanced.fingerLift", type: "number", default: "52", description: "Y offset lifting the grab point above a touch pointer, 0-200 px." },
            { name: "advanced.ghostDelayMs", type: "number", default: "2500", description: "Idle delay before the ghost hand resumes, 0-30000 ms." },
            { name: "advanced.hairs", type: "boolean", default: "true", description: "Draw the thin hair strands between main tentacles." },
            { name: "advanced.webs", type: "boolean", default: "true", description: "Draw web threads between held strands." }
        ],
        vibeMeta: {
            behavior: "A WebGL1 metaball goo button. A signed-distance field (rounded pill merged with smooth-min cone capsules for every strand segment, plus spikes and droplets) is converted to a height field (z = sqrt(s * (2B - s))) so normals come from finite differences; shading is a procedural env map with fresnel rim, two specular lobes and an offset soft shadow. Up to 7 main strands are 12-point Verlet chains rooted on the pill perimeter and tip-pinned to grip points on a drawn glove hand (or arrow, or the OS cursor), solved with 14 relaxation iterations plus 2 smoothing passes, cycling idle -> seek -> grow -> hold -> snap. On release the mound recoils, spikes burst and droplets spray. A Canvas 2D overlay draws the hand, hair strands, web threads and a goo coating that creeps over each grip.",
            states: { from: "idle pill with a ghost hand touring around it", to: "strands lunged out, hand skinned in symbiote, violent snap-back with spikes and droplets" },
            cssProperties: ["webgl1", "signed distance field", "smooth-min metaballs", "verlet chains", "canvas 2d overlay", "radial gradient coating"],
            description: "A symbiote pill button whose goo tentacles lunge at a drawn hand, crawl over it as venom, and snap back with spikes and droplets.",
            libraries: ["react"],
            requirements: ["WebGL1 fragment shader (SDF metaballs)", "Canvas 2D overlay", "requestAnimationFrame loop", "Verlet strand simulation with relaxation", "ResizeObserver", "pointer and keyboard event handling", "prefers-reduced-motion support", "devicePixelRatio cap of 2", "adaptive GL buffer downscale on slow frames", "WebGL failure fallback pill"]
        }
    },
    "holo-ring-button": {
        props: [
            { name: "label", type: "string", default: '"Get Started"', description: "Button label text." },
            { name: "icon", type: "ReactNode", default: "undefined", description: "Optional icon rendered before the label (uses currentColor)." },
            { name: "image", type: "string", default: "undefined", description: "Optional image URL (SVG/PNG) rendered instead of icon." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Click handler for the button." },
            { name: "glare", type: "boolean", default: "true", description: "Shows white glare hotspots on the holographic ring." },
            { name: "speed", type: "number", default: "10", description: "Seconds for one full ring rotation (minimum 1s)." },
            { name: "size", type: "number", default: "64", description: "Button height in px (minimum 40)." },
            { name: "paddingX", type: "number", default: "size * 0.75", description: "Horizontal padding in px." },
            { name: "buttonColor", type: "string", default: '"#1C1C1F"', description: "Base button surface color." },
            { name: "textColor", type: "string", default: '"#F4F4F5"', description: "Label/icon color." },
            { name: "iconSize", type: "number", default: "0.36", description: "Icon size as a share of button height (clamped 0.1-0.8)." },
            { name: "className", type: "string", default: "undefined", description: "Additional class names for the button." },
            { name: "style", type: "CSSProperties", default: "undefined", description: "Inline style overrides merged onto the button." }
        ],
        vibeMeta: {
            behavior: "A single premium pill button wrapped by a continuously rotating holographic spectrum ring border. The ring uses a conic-gradient (blue/cyan/red/magenta/green/gold bands with dark gaps) masked to the button edge and can show white glare hotspots. Hover brightens the surface; press scales down slightly.",
            states: { from: "idle button with rotating spectrum border ring", to: "hover-brightened / pressed-scaled button with same animated ring" },
            cssProperties: ["conic-gradient", "CSS mask (content-box exclude)", "rotate animation", "border-radius", "box-shadow", "prefers-reduced-motion"],
            description: "Single-button adaptation of the Dot Nav Dock holographic ring effect, keeping the visible animated border around one action button.",
            libraries: ["react"],
            requirements: ["CSS @keyframes rotation", "prefers-reduced-motion disables animation/transitions", "No external animation libraries"]
        }
    },
    "realism-button": {
        props: [
            { name: "label", type: "string", default: '"Realism"', description: "Text displayed inside the button." },
            { name: "className", type: "string", default: '""', description: "Additional classes for the root button." },
            { name: "type", type: '"button" | "submit" | "reset"', default: '"button"', description: "Native button type." },
            { name: "...buttonProps", type: "React.ButtonHTMLAttributes<HTMLButtonElement>", default: "-", description: "All standard button props/events are forwarded." }
        ],
        vibeMeta: {
            behavior: "A tactile dark-glass button with radial highlight, cyan blob glow, and layered inner panel.",
            states: { from: "Idle", to: "Hover/active via native button states" },
            cssProperties: ["radial-gradient", "box-shadow", "border-radius", "pseudo-elements"],
            description: "Premium realism-style button using scoped CSS classes and layered gradients for depth.",
            libraries: ["react"],
            requirements: ["Include RealismButton.css alongside the component"]
        }
    },
    "spider-button": {
        props: [
            { name: "background", type: "string", default: '"#000000"', description: "Stage background behind the pill; also decides whether the GL drop-shadow is drawn." },
            { name: "suitColor", type: "string", default: '"#C8121C"', description: "Base lacquered red of the pill body and its fallback gradient." },
            { name: "webColor", type: "string", default: '"#F5F5F7"', description: "Colour of the strands, cobwebs, sense lines and webbing splats." },
            { name: "cobwebs", type: "boolean", default: "true", description: "Master switch for the pill's cobweb border and thread rings." },
            { name: "textColor", type: "string", default: '"#F4F4F4"', description: "Pill label colour." },
            { name: "font", type: "React.CSSProperties", default: "Inter 700 / 20px / -0.02em", description: "Overrides the pill's font family / size / weight / spacing; spreads after the built-in type styles." },
            { name: "label", type: "string", default: '"let’s collaborate"', description: "Pill label text." },
            { name: "size", type: "number", default: "64", description: "Pill height in px 24-240; horizontal padding is 0.5625x the height." },
            { name: "strands", type: "number", default: "7", description: "Main strand count 2-7; each main strand spawns one thin hair strand." },
            { name: "reach", type: "number", default: "140", description: "Distance at which grabbed strands snap back, 0-2000 px." },
            { name: "cursor", type: '"glove" | "arrow" | "native"', default: '"arrow"', description: "Drawn overlay pointer: white glove, arrow cursor, or the OS cursor." },
            { name: "autoplay", type: "boolean", default: "false", description: "Idle ghost hand tours the stage while the pointer is away." },
            { name: "onClick", type: "() => void", default: "undefined", description: "Fired when the pill is clicked." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Outer stage style override; spreads last, so it can replace the intrinsic minWidth/minHeight." },
            { name: "advanced.hover", type: "number", default: "50", description: "Hover intensity multiplier applied to sense / reach / release, 0-100." },
            { name: "advanced.grain", type: "number", default: "0", description: "Film-grain overlay opacity, 0-100." },
            { name: "advanced.vignette", type: "number", default: "0", description: "Radial vignette darkness, 0-100." },
            { name: "advanced.sense", type: "number", default: "290", description: "Pointer distance at which strands start reaching, 0-2000 px." },
            { name: "advanced.release", type: "number", default: "215", description: "Pointer distance at which a grabbed strand snaps, 0-2000 px." },
            { name: "advanced.cobwebSize", type: "number", default: "34", description: "Radius of the four procedural cobwebs on the border, 10-120 px." },
            { name: "advanced.threadBorder", type: "boolean", default: "true", description: "Draw the two inset thread rings that run the whole pill perimeter." },
            { name: "advanced.senseLines", type: "boolean", default: "true", description: "Draw the flickering sense lines that radiate toward the pointer while seeking." },
            { name: "advanced.shine", type: "string", default: '"#EDF0F7"', description: "Specular and rim-light colour of the suit material." },
            { name: "advanced.rim", type: "number", default: "100", description: "Rim-light strength, 0-300." },
            { name: "advanced.glint", type: "number", default: "100", description: "Two-lobe specular glint strength, 0-300." },
            { name: "advanced.shadow", type: "number", default: "20", description: "Drop-shadow strength, 0-100; skipped on dark backgrounds." },
            { name: "advanced.gloveScale", type: "number", default: "155", description: "Drawn hand scale as a percentage, 50-400." },
            { name: "advanced.pressScale", type: "number", default: "96", description: "Pill squash factor while pressed, 50-100." },
            { name: "advanced.strandWidth", type: "number", default: "100", description: "Strand thickness multiplier, 20-300." },
            { name: "advanced.stretchThin", type: "number", default: "50", description: "How much strands thin out as they stretch, 0-90." },
            { name: "advanced.gravity", type: "number", default: "65", description: "Downward acceleration applied to strand joints, 0-2000." },
            { name: "advanced.damping", type: "number", default: "92", description: "Verlet velocity retention while reaching, 0-99." },
            { name: "advanced.snapDamping", type: "number", default: "86", description: "Verlet velocity retention during the snap-back, 0-99." },
            { name: "advanced.sway", type: "number", default: "5", description: "Idle sine sway amplitude, 0-100." },
            { name: "advanced.lungeMs", type: "number", default: "140", description: "Grab lunge duration, 50-3000 ms." },
            { name: "advanced.splatInMs", type: "number", default: "900", description: "Time for webbing to creep over a caught grip, 100-20000 ms." },
            { name: "advanced.splatOutMs", type: "number", default: "600", description: "Time for the webbing to retreat, 50-20000 ms." },
            { name: "advanced.lingerMs", type: "number", default: "1700", description: "How long a touch pointer stays 'inside' after lift, 0-10000 ms." },
            { name: "advanced.fingerLift", type: "number", default: "52", description: "Y offset lifting the grab point above a touch pointer, 0-200 px." },
            { name: "advanced.ghostDelayMs", type: "number", default: "2500", description: "Idle delay before the ghost hand resumes, 0-30000 ms." },
            { name: "advanced.hairs", type: "boolean", default: "true", description: "Draw the thin hair strands between main strands." },
            { name: "advanced.webs", type: "boolean", default: "true", description: "Draw cross-link web threads between held strands." }
        ],
        vibeMeta: {
            behavior: "A WebGL1 lacquered pill button. A signed-distance field for the rounded pill is converted to a height field (z = sqrt(max(1e-3, s * (2B - s)))) so normals come from finite differences; shading is a procedural env map (rim band, top sheen, two side reflections) scaled by fresnel, plus two sharp specular glints and an offset soft shadow suppressed on dark backgrounds. Up to 7 main strands are 12-point Verlet chains rooted on the pill perimeter and tip-pinned to eight grip points on a drawn glove (or arrow, or the OS cursor), solved with 14 relaxation iterations plus 2 smoothing passes, cycling idle -> seek -> grow -> hold -> snap with gravity 65. A Canvas 2D overlay draws the cobweb border and thread rings, four procedural cobwebs (one draped), flickering sense lines, the strand web with cross-links, a webbing splat that creeps over each caught grip, and the hand with its cuff and seam lines.",
            states: { from: "idle red pill wrapped in cobwebs and thread, ghost hand approaching", to: "strands lunged out, webbing splatted across the glove, violent snap-back under gravity" },
            cssProperties: ["webgl1", "signed distance field", "verlet chains", "canvas 2d overlay", "procedural cobwebs", "lacquered specular shading"],
            description: "A lacquered red pill button strung with spider-web strands that sense a drawn glove, lunge to grab it, splat webbing across it and snap back under gravity.",
            libraries: ["react"],
            requirements: ["WebGL1 fragment shader (SDF pill)", "Canvas 2D overlay", "requestAnimationFrame loop", "Verlet strand simulation with relaxation", "ResizeObserver", "pointer and keyboard event handling", "prefers-reduced-motion support", "devicePixelRatio cap of 2", "WebGL failure fallback pill"]
        }
    },
    "earth": {
        props: [
            { name: "map", type: "string | { src?: string }", default: "undefined", description: "Custom equirectangular day-map URL (or { src }); falls back to the bundled blue-marble texture when it fails to load." },
            { name: "background", type: "string", default: '"#02040A"', description: "CSS background painted behind the globe and the starfield." },
            { name: "stars", type: "number", default: "5", description: "Starfield density 0-10; 0 removes the stars entirely." },
            { name: "size", type: "number", default: "auto", description: "Globe diameter in px around the container centre (clamped to a 40px minimum). Omit it and the globe auto-fits 86% of the shorter stage edge, so it never clips in cards, popovers or full pages." },
            { name: "look", type: "Partial<EarthLook>", default: '{ clouds: 5, lights: 5, atmosphere: "#4F9BFF" }', description: "Partial override merged over the default look; any omitted key keeps its default." },
            { name: "look.clouds", type: "number", default: "5", description: "Cloud-deck opacity 0-5+, where 5 is the full painted coverage." },
            { name: "look.lights", type: "number", default: "5", description: "City-light brightness on the night side 0-5+." },
            { name: "look.atmosphere", type: "string", default: '"#4F9BFF"', description: "Atmosphere and limb-glow colour (hex, rgb or var())." },
            { name: "drag", type: "boolean", default: "true", description: "Enables pointer drag to spin the globe on both axes with momentum; also switches the cursor to grab." },
            { name: "hover", type: "number", default: "6.8", description: "Pointer lean and lift strength 0-10; 0 disables the hover reaction." },
            { name: "sun", type: "\"fixed\" | \"cursor\"", default: '"cursor"', description: "Light source: the pointer position, or a fixed direction from sunAngle and daylight." },
            { name: "sunAngle", type: "number", default: "181", description: "Sun azimuth in degrees, used when sun is fixed." },
            { name: "daylight", type: "number", default: "87", description: "Terminator bias 0-100; 50 is half lit, higher pushes the day side toward the viewer." },
            { name: "speed", type: "number", default: "9.4", description: "Rotation speed multiplier where 5 is one turn every 60 seconds." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Merged onto the root stage last, so it can replace the intrinsic width/height." }
        ],
        vibeMeta: {
            behavior: "A single raw-WebGL1 fragment shader raytraces the Earth over one full-stage quad. Five image assets load through an Image + Canvas2D pass into module-level caches: the day map, night lights (sampled at 4096x2048), water mask, topology height map and cloud sheet. Colour maps upload as HTMLCanvasElement textures, while the three single-channel masks are extracted into Uint8Array byte planes and packed once into one RGBA aux texture (water in R, topology in G, clouds in B), so the shader needs only three samplers. Per fragment the shader unprojects the pixel to a unit-sphere normal, rotates it by a 3x3 matrix composed of yaw, pitch, the -23.44 degree axial tilt and a damped hover view matrix, then maps it to equirectangular UVs. Shading combines a pow-2.2 albedo with warm-to-neutral sun colour and wrapped diffuse, a cloud layer sampled with a sun-offset lookup so clouds cast shadows on the deck below, bump-mapped normals from neighbouring topology taps, two specular water lobes driven by the water mask, a night-side city-light ramp gated by cloud cover, a fresnel atmospheric rim and halo, ACES-style tonemapping, and a hash-grid parallax starfield. Every frame eases in the light vector, the cloud drift, the spin (drag momentum with a spring return on pitch) and a four-channel fade-in as each texture becomes ready.",
            states: { from: "deep-space blue marble lit by a cursor-driven sun while the cloud deck drifts and city lights bloom on the night side", to: "user-spun globe turning on both axes with inertia, the terminator swinging across continents and the starfield parallaxing with the pointer" },
            cssProperties: ["webgl1", "raytraced sphere", "equirectangular texture sampling", "packed RGBA aux texture", "fresnel atmosphere rim", "aces tonemapping", "hash-grid starfield", "premultiplied alpha canvas"],
            description: "A photoreal, endlessly rotating Earth on a raw WebGL1 canvas: a real blue-marble day map, city lights on the night side, a drifting cloud deck that casts shadows, water specular, bump-mapped relief and a blue atmospheric limb, over a parallax starfield. Drag to spin the globe, move to lean it toward the cursor and steer the sun.",
            libraries: ["react"],
            requirements: ["WebGL1 fragment shader (sphere raytrace)", "Remote equirectangular textures with crossOrigin anonymous", "Image + Canvas2D pixel extraction", "ResizeObserver", "requestAnimationFrame loop", "Pointer events with inertia", "prefers-reduced-motion support", "devicePixelRatio cap with a 5MP pixel budget", "WebGL loss-context teardown"]
        }
    },

    "svg-particle": {
        props: [
            { name: "imageConfig", type: "object", default: "see nested rows", description: "Sampling box: how the source image is fitted and scaled before its pixels are read." },
            { name: "imageConfig.image", type: "string", default: "/assets/svg-particle/particle-art.jpg", description: "Source image URL. Defaults to a local asset shipped in public/assets so the first frame needs no network round trip. Loaded with crossOrigin anonymous and retried without CORS if that fails; the decoded image and the sampled dot set are cached across mounts." },
            { name: "imageConfig.mode", type: "\"fit\" | \"box\"", default: "\"fit\"", description: "\"fit\" contain-fits the image and scales it by imageConfig.scale; anything else samples a fixed px (sizeUnit \"px\") or percent (sizeUnit \"%\") box." },
            { name: "imageConfig.sizeUnit", type: "\"%\" | \"px\"", default: "\"%\"", description: "Unit for widthPx/heightPx versus widthPct/heightPct when mode is not \"fit\"." },
            { name: "imageConfig.widthPx", type: "number", default: "400", description: "Sampling-box width in px when mode is \"box\" and sizeUnit is \"px\"; clamped to the stage width." },
            { name: "imageConfig.heightPx", type: "number", default: "400", description: "Sampling-box height in px when mode is \"box\" and sizeUnit is \"px\"; clamped to the stage height." },
            { name: "imageConfig.widthPct", type: "number", default: "100", description: "Sampling-box width as a percentage of the stage when sizeUnit is \"%\"." },
            { name: "imageConfig.heightPct", type: "number", default: "100", description: "Sampling-box height as a percentage of the stage when sizeUnit is \"%\"." },
            { name: "imageConfig.scale", type: "number", default: "5", description: "Zoom on the contain-fitted image in tenths (5 = 0.5x, 20 = 2x) when mode is \"fit\"." },
            { name: "particleCount", type: "number", default: "20", description: "Sampling density driver. Larger values shrink the pixel gap (gap = max(2, round(150 / particleCount))), so this sets dot spacing rather than a hard cap." },
            { name: "particleSize", type: "number", default: "5", description: "Dot size. The drawn square is ceil(particleSize / 4) device pixels, so 4 = 1px and 20 = 5px." },
            { name: "particleShape", type: "\"circle\" | \"square\" | \"both\"", default: "\"circle\"", description: "Dot shape; \"both\" alternates circles and squares per particle." },
            { name: "particleColor", type: "\"original\" | \"single\" | \"multi\"", default: "\"original\"", description: "Colour source: the sampled pixel, one override colour, or a cycling palette." },
            { name: "singleColor", type: "string", default: "\"#ffffff\"", description: "Override colour used when particleColor is \"single\" (hex, rgb() or rgba())." },
            { name: "multiColors", type: "string[]", default: "[\"#ffffff\", \"#aaaaaa\", \"#555555\"]", description: "Palette used when particleColor is \"multi\"; each particle pins to one palette index." },
            { name: "hoverEnabled", type: "boolean", default: "true", description: "Enables the hover state machine: pointermove assembles the image, pointerleave scatters it." },
            { name: "hoverConfig.hoverType", type: "\"roam\" | \"hide\"", default: "\"roam\"", description: "Idle behaviour: the cloud roams at roamOpacity, or fades out completely until hovered." },
            { name: "hoverConfig.transition", type: "{ duration?: number; ease?: string; type?: \"spring\"; stiffness?: number; damping?: number; mass?: number }", default: "{ duration: 0.8, ease: \"easeInOut\" }", description: "Assemble/scatter timing. A spring type is approximated as backOut with a duration derived from stiffness, damping and mass (clamped to 300-3000 ms)." },
            { name: "hoverConfig.roamWidth", type: "number", default: "0", description: "Width of the roam area in px; 0 uses the whole stage (minimum 80)." },
            { name: "hoverConfig.roamHeight", type: "number", default: "0", description: "Height of the roam area in px; 0 uses the whole stage (minimum 80)." },
            { name: "hoverConfig.roamShape", type: "\"rectangle\" | \"circle\" | \"oval\"", default: "\"rectangle\"", description: "Shape the idle cloud is confined to." },
            { name: "hoverConfig.roamOpacity", type: "number", default: "0.5", description: "Particle alpha multiplier while roaming, 0-1." },
            { name: "hoverConfig.hideType", type: "\"scatter\" | \"in-place\"", default: "\"scatter\"", description: "How far particles sit when hidden: a full scatter, or a near-static in-place offset." },
            { name: "repulsionEnabled", type: "boolean", default: "true", description: "Enables the pointer repulsion field." },
            { name: "repulsionConfig.repulsionMode", type: "\"outside\" | \"random\"", default: "\"outside\"", description: "\"outside\" pushes dots radially away from the pointer; \"random\" throws them in random directions." },
            { name: "repulsionConfig.repulsionForce", type: "number", default: "10", description: "Repulsion push strength." },
            { name: "repulsionConfig.repulsionRadius", type: "number", default: "50", description: "Repulsion radius in px." },
            { name: "width", type: "string | number", default: "undefined", description: "Root stage width; pass 100% (or a px value) so the component fills a host container." },
            { name: "height", type: "string | number", default: "undefined", description: "Root stage height; pass 100% (or a px value) so the component fills a host container." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Merged onto the root stage last, so it can replace the intrinsic width/height." },
        ],
        vibeMeta: {
            behavior: "An image is decoded once into an offscreen canvas, scanned on a pixel grid and turned into a particle array where each dot keeps the exact RGBA of its pixel. One requestAnimationFrame loop writes into a single persistent ImageData buffer and blits it, so thousands of dots cost one putImageData. A four-state machine (active, assembling, scattering, idle) eases each particle between its scatter position and its home position, either roaming inside a rectangle, circle or oval at roamOpacity while idle or hiding entirely, and a smoothed pointer repulsion field pushes dots out of the cursor with velocity-scaled falloff. Dot size, shape, palette and sampling density are all props.",
            states: { from: "a drifting half-opacity cloud of coloured dots inside the roam shape", to: "the cloud snapping back into the source photograph dot by dot while the pointer clears a hole around the cursor" },
            cssProperties: ["canvas 2d","getImageData sampling","ImageData buffer blit","contain-fit","shuffle","ease table","spring approximation","radial repulsion field","ResizeObserver"],
            description: "A photograph dissolved into a cloud of coloured particles that drift at half opacity, then snap back into the picture as you move across it. Every dot keeps the exact RGB of the pixel it was sampled from, the pointer pushes them away, and the dot count, size, shape and palette are all props.",
            libraries: ["react"],
            requirements: ["Canvas 2D ImageData buffer","Local bundled default image","crossOrigin anonymous image load with no-CORS retry","Module-level decoded-image and sampled-dot caches","Image + offscreen Canvas2D pixel sampling with willReadFrequently","Particle-count cap of 24000 via adaptive sampling gap","ResizeObserver","requestAnimationFrame loop","Pointer events for assemble/scatter and repulsion","devicePixelRatio-aware drawing"]
        }
    },
    "rain-storm": {
        props: [
            { name: "density", type: "number", default: "45", description: "Drop count scale (0-100)." },
            { name: "speed", type: "number", default: "35", description: "Fall speed multiplier (0-100)." },
            { name: "wind", type: "number", default: "18", description: "Horizontal drift, -100..100." },
            { name: "intensity", type: "number", default: "30", description: "Streak length/width + lightning flash & bolt strength (0-100)." },
            { name: "lightning", type: "boolean", default: "true", description: "Master switch for the lightning system (flash + bolts)." },
            { name: "bolts", type: "boolean", default: "true", description: "Draw branching bolt strokes; false keeps a glow-only flash." },
            { name: "flashMin", type: "number", default: "7", description: "Minimum seconds between strikes (>=2)." },
            { name: "flashMax", type: "number", default: "15", description: "Maximum seconds between strikes." },
            { name: "interactive", type: "boolean", default: "true", description: "Click/tap the canvas to fire a lightning strike on demand (previews)." },
            { name: "splash", type: "boolean", default: "true", description: "Faint ripples where drops land." },
            { name: "parallax", type: "boolean", default: "true", description: "Gentle pointer parallax." },
            { name: "colors", type: "string[]", default: '["#A8C2E8", "#6F8FB8", "#445577"]', description: "Streak tint ramp." },
            { name: "seed", type: "number", default: "1", description: "Deterministic drop layout." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." }
        ],
        vibeMeta: {
            behavior: "A Canvas 2D storm on two depth layers (soft far rain + sharp near rain) that gust with the wind; landing near drops burst into splash flecks; every 7-15s - or any click/tap - a seeded strike fires 1-3 branching bolts with a hard flash, a single echo and a cached radial glow that lights the rain via an additive pass, then decays; a parity-eased pointer nudges the field.",
            states: { from: "two-depth rain streaks gusting over a dark navy gradient", to: "a click fires branching lightning bolts across lit rain, then decays" },
            cssProperties: ["canvas 2d", "animation", "requestAnimationFrame", "pointermove", "intersection observer", "resize observer", "prefers-reduced-motion"],
            description: "Decorative Canvas 2D storm layer: two-depth gusting rain, landing splash flecks and cinematic branching lightning you can trigger with a click/tap (hard flash + echo + radial glow) over a dark navy gradient; aria-hidden canvas behind hero content, static frame under prefers-reduced-motion."
        }
    },
    "sky": {
        props: [
            { name: "palette", type: '"day" | "dusk" | "night"', default: '"dusk"', description: "Colour mood of the sky: day (bright blue, faint stars), dusk (violet + orange horizon, visible stars), night (deep navy, bright stars)." },
            { name: "stars", type: "boolean", default: "true", description: "Whether twinkling stars render in the upper sky." },
            { name: "starCount", type: "number", default: "130", description: "Number of stars (0-400)." },
            { name: "twinkleSpeed", type: "number", default: "6", description: "Star twinkle rate 0-20." },
            { name: "clouds", type: "boolean", default: "true", description: "Whether drifting cumulus clouds render." },
            { name: "cloudCount", type: "number", default: "5", description: "Number of clouds (0-12)." },
            { name: "cloudSpeed", type: "number", default: "8", description: "Downwind cloud drift speed 0-20." },
            { name: "parallax", type: "boolean", default: "true", description: "Whether the pointer eases a parallax between layers." },
            { name: "parallaxStrength", type: "number", default: "16", description: "Parallax offset strength in px 0-80." },
            { name: "seed", type: "number", default: "1", description: "Seed for reproducible star/cloud placement." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional outer wrapper style override." },
            { name: "className", type: "string", default: '""', description: "Optional extra Tailwind classes for the wrapper." }
        ],
        vibeMeta: {
            behavior: "A Canvas 2D atmospheric sky: a vertical multi-stop gradient horizon built from three palettes (day: bright blue with faint stars; dusk: violet + orange with a low warm sun; night: deep navy with a bright moon), a warm sun or pale moon rendered from a cached 560x560 offscreen radial-gradient sprite (hot white core + outer falloff haze), a seeded field of 130 twinkling stars concentrated toward the zenith (pow(rng,1.3)*0.85 high-altitude distribution; twinkle = 0.35 + 0.65 * max(0, sin(time * twinkleSpeed * 0.4 * speed + phase)) cosine curve with halo for bright stars), and soft cumulus clouds pre-baked into offscreen 480x220 puff sprites (8-12 overlapping radial-gradient blobs tinted per palette) that drift at dt * speed * (cloudSpeed*2.5 + 6), self-wrap at width + w, and draw a mirrored edge copy when overflowing. Pointer parallax uses a normalized target clamped to [-1,1] with exponential lerp (1 - exp(-4*dt)) across layers: stars 0.2x, orb 0.45x, clouds (0.5 + depth * 0.7)x. DPR capped at 2 (1.5 on canvases >1920px) with setTransform reset on ResizeObserver, cloud x positions re-homed if they pass width*1.5, IntersectionObserver parks the rAF loop off-screen, and prefers-reduced-motion cancels the loop, zeroes parallax and draws one static frame. The decorative canvas is pointer-events none and carries an aria-label describing the active palette.",
            states: { from: "calm gradient horizon with drifting clouds", to: "pointer-eased parallax shifting the cloud, star and glow layers at different depths" },
            cssProperties: ["canvas 2d", "cached 560x560 orb glow sprite", "cached 480x220 cloud puff sprites", "multi-stop vertical gradient", "seeded rng", "exponential lerp pointer parallax", "cell wrap + mirrored edge cloud draw", "dpr-capped resize", "intersection observer parking"],
            description: "A serene animated sky with a glowing sun or moon, twinkling stars and drifting cumulus clouds eased by pointer parallax.",
            libraries: ["react"],
requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "IntersectionObserver parking", "seeded rng", "cached orb + cloud sprites", "exponential lerp pointer parallax", "devicePixelRatio cap", "prefers-reduced-motion support"]
        }
    },
    "vector-wordmark": {
        props: [
            { name: "text", type: "string", default: '"UI HUB"', description: "Brand text rendered on the wordmark canvas." },
            { name: "font", type: "React.CSSProperties", default: 'Inter 800 / 200px / -0.02em', description: "Font spec: fontFamily, fontWeight, fontSize, fontStyle, letterSpacing (fontSize scales with host width)." },
            { name: "background", type: "string", default: '"#000000"', description: "Host background color behind the canvas." },
            { name: "textColor", type: "string", default: '"#FFFFFF"', description: "Text fill color (hex / rgb / hsl / var())." },
            { name: "shade", type: "string", default: '"#FFFFFF"', description: "Bottom-to-top shade tint mixed into the fill." },
            { name: "accent", type: "string", default: '"#FFFFFF"', description: "Handle/label accent color for the dashed frame, boxes and labels." },
            { name: "reach", type: "number", default: "290", description: "Pointer reach radius in px; larger = handles dart from farther away." },
            { name: "speed", type: "number", default: "50", description: "Overall motion rate (idle sweep + drift), 0-100." },
            { name: "damping", type: "number", default: "60", description: "Pointer easing damp factor, 0-100." },
            { name: "handles", type: "HandleGroup", default: '{ size: 109, spread: 27, labels: true }', description: "Handle group config: size (frame half-size), spread (cell spacing), labels (show x/y % readouts)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." }
        ],
        vibeMeta: {
            behavior: "A raw-WebGL typographic wordmark (single GL context, one fullscreen-triangle draw, live state via refs). The text is rasterized once into an offscreen font atlas: a red fill plus a dashed green perimeter stroke laid into a black RGBA canvas, scaled to fit the 4096px texture cap with a 0.12em pad, then uploaded as a texture with mipmaps (POT or WebGL2) and re-baked whenever text/font/dpr/size changes. The fragment shader samples the atlas with a 6-direction blur to soften the stem, mixes sharp and soft reads by a pointer-distance falloff (k = 1 - smoothstep(0, reach, d)^3) so the wordmark sharpens under the cursor, blends a bottom-up shade gradient into the text color, and overlays an accent dashed triangle plus three dashed bounding boxes (uV0/uV1/uV2 + uHalf) around three drifting vertices. Pointer-aware motion: without a pointer the framerate viewport sweeps left-to-right at speed with constant y at the text baseline and a tiny z-noise sway; on pointermove the target snaps to the nearest cell centers around the cursor inside a 0.6-aspect grid, two vertices hitch cells while the third holds the pointer cell, and every vertex orbits its cell with per-cell pseudo-random sine drift (frequency 1.3 / 1.69) offset by a hash of the cell coords. Easing is an exponential damp (damping/100 * 20 * dt) toward the target. The host keeps a minWidth of 1200 and minHeight of 800, canvas DPR-capped at 2, rAF loop gated on document.visibilitychange, and the active hover reach/framing readouts are drawn as monospace labels at each handle.",
            states: { from: "a softly blurred wordmark on black with three dimension handles drifting on sine currents", to: "the text sharpens and the handles dart to nearest cell centers as the pointer moves, with live % readouts" },
            cssProperties: ["raw webgl", "webgl2 with webgl1 fallback", "offscreen font atlas texture", "6-direction blur sampling", "dashed accent frames + boxes", "radial pointer-distance falloff", "cell-grid snapping", "per-cell hash noise drift", "exponential damp easing", "dpr cap", "visibility gate", "resize observer"],
            description: "A raw-WebGL typographic wordmark stage for brand text: soft-blur stems that sharpen around the pointer with three dotted dimension handles that snap, drift, and trail the cursor inside a cell grid, plus a dashed targeting frame.",
            libraries: ["react"],
            requirements: ["WebGL (WebGL2 preferred, WebGL1 fallback)", "Canvas 2D font atlas", "requestAnimationFrame loop", "ResizeObserver + devicePixelRatio cap", "document.fonts readiness", "visibilitychange rAF gate"]
        }
    },
    "ember-husk": {
        props: [
            { name: "background", type: "EmberHuskBackground", default: '{ color: "#1A0402", glowColor: "#FF2606", glow: 6 }', description: "Scene backdrop: color (clear + fog tint), glowColor (spill light), glow (radiance 0-10)." },
            { name: "size", type: "number", default: "3.7", description: "Global scale of the husk, its shards, orbits and motion." },
            { name: "structure", type: "EmberHuskStructure", default: '{ shards: 11, irregularity: 6, thickness: 5 }', description: "Husk shell: shard count, irregularity (fracture variance 0-10), thickness (shell depth 0-10)." },
            { name: "rock", type: "EmberHuskRock", default: '{ color: "#171512", weathering: 5, seam: 4 }', description: "Shard material: base color, weathering (surface noise 0-10), seam (crack glow weight 0-10)." },
            { name: "core", type: "EmberHuskCore", default: '{ color: "#FF3B00", hotColor: "#FFC46A", intensity: 6, flow: 5 }', description: "Molten core: color, hotColor, intensity (0-10), flow (fluid wobble 0-10)." },
            { name: "crosses", type: "EmberHuskCrosses", default: '{ count: 52, size: 5, thickness: 5, color: "#EDEFF5", spread: 5 }', description: "Marker crosses: orbiting beacon count, size, thickness, color, orbital spread." },
            { name: "debris", type: "EmberHuskDebris", default: '{ count: 54, size: 5, spread: 5 }', description: "Free-floating debris field: particle count, size, spread." },
            { name: "beads", type: "number", default: "5", description: "Hot bead orbs circulating the core (0-20)." },
            { name: "entrance", type: "EmberHuskEntrance", default: '{ scatter: 6, tumble: 6, stagger: 4 }', description: "Mount choreography: shard scatter force, tumble rotation, staggered per-shard timing 0-10." },
            { name: "response", type: "EmberHuskResponse", default: '{ reach: 5, strength: 5, repel: 6, settle: 5 }', description: "Pointer interaction: reach radius, strength, repel force, settle/spring back 0-10." },
            { name: "drift", type: "EmberHuskDrift", default: '{ spin: 3, bob: 4, sway: 4 }', description: "Idle motion: orbital spin, vertical bob, cardinal sway 0-10." },
            { name: "glow", type: "EmberHuskGlow", default: '{ strength: 5, radius: 5, threshold: 5 }', description: "Post glow composite: brightness, spread radius, bloom threshold 0-10." },
            { name: "quality", type: '"low" | "medium" | "high"', default: '"high"', description: "Render scale + physics quality: DPR cap and render-target resolution per tier." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." }
        ],
        vibeMeta: {
            behavior: "A raw-WebGL (three.js) scene of a fractured volcanic husk with a single fixed-timestep physics update (PHYS_STEP 1/120 with up to 5 substeps and 0.88 damping) integrated into the render loop. On mount the cracked rock shell (HULL_PLANES polyhedral shards clipped with CLIP_EPS) scatters and tumbles in via per-shard staggered entrance forces (scatter/tumble/stagger); as the shell opens, a molten core shines through with an animated flow noise (ROCK frag + LIGHT_GLSL + NOISE_GLSL) tinted by intensity and hotColor. The scene is dressed with orbiting marker crosses (CROSS_ARM geometry, WAIST/BEVEL), a free-floating debris field, and hot bead orbs. Pointer response maps pointer reach/strength into a repel force on the shell shards that springs back via settle; idle drift adds spin, bob and sway. A glow pass renders the core through down/up-sampled render targets (PREFILTER/DOWN/UP/COMPOSITE) with strength, radius and threshold, and the frame buffer is DPR-capped per quality tier. The whole loop is gated on visibility and the canvas resizes with its host.",
            states: { from: "a dark cracked rock shell frozen in place under a cold sky", to: "shards scatter and tumble in on a staggered entrance to reveal the molten ember core, ringed by crosses, beads and debris under pointer repel" },
            cssProperties: ["three.js", "webgl scene", "fixed-timestep rigid-body physics", "polyhedral hull clipping", "noise-lit rock fragment shaders", "down/up-sampled glow render targets", "pointer reach/repel", "idle spin/bob/sway drift", "quality-tier dpr cap", "visibility gate", "resize observer"],
            description: "A dark WebGL scene of a fractured volcanic husk: a cracked rock shell that tumbles open with a staggered scatter entrance to reveal a molten ember core, ringed by drifting marker crosses, hot beads and debris, responding to pointer reach with a spring-repel on the shell.",
            libraries: ["react", "three"],
            requirements: ["WebGL", "three", "requestAnimationFrame loop", "fixed-timestep physics (120hz, 5 substeps)", "RenderTarget glow compositing", "ResizeObserver + devicePixelRatio cap", "visibilitychange gate"]
        }
    },
    "particle-loader": {
        props: [
            { name: "width", type: "number", default: "0 (auto)", description: "Explicit canvas width in px; 0 falls back to the host element width." },
            { name: "height", type: "number", default: "0 (auto)", description: "Explicit canvas height in px; 0 falls back to the host element height." },
            { name: "dotColor", type: "string", default: '"#94FD00"', description: "Dot fill color (hex, rgb(), rgba(), named; also seeds the accent pass)." },
            { name: "density", type: "number", default: "300", description: "Dot count (20-300, scaled by a 150-count fibonacci field)." },
            { name: "dotSize", type: "number", default: "100", description: "Dot radius (20-300%)." },
            { name: "speed", type: "number", default: "50", description: "Cycle speed (-100 to 100; negative reverses the orbit)." },
            { name: "spinTurns", type: "number", default: "1", description: "Full turns per cycle (-3 to 3)." },
            { name: "ball", type: "Ball", default: '{ spread: 100, turn: 0, tilt: 0 }', description: "Sphere geometry: spread (shell radius 40-180%), turn (rest yaw -180..180 deg), tilt (rest pitch -90..90 deg)." },
            { name: "pointer", type: "Pointer", default: '{ drag: 100, damping: 20 }', description: "Drag interaction: drag (sensitivity 0-300%) and damping (inertia decay 1-100)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch." }
        ],
        vibeMeta: {
            behavior: "A Canvas 2D particle loader. Dots are seeded once on a fibonacci sphere (fib) and converted to polar coords; each frame a bump curve eases them from the equator shell up over the poles, then each dot is yaw/pitch-spun, perspective-projected (PERSPECTIVE 3.5 onto pv/(pv-z)) and painter-sorted by depth so nearer dots draw last. A cached autoFit probes 20 frames to scale the field into its host, and dotScaleFor sizes points by canvas size. Pointer drag reorients the shell with exponential-inertia damping (drag/damping), touchAction none enables one-finger fling on mobile. The canvas DPR-caps at 2 and re-measures the host every frame, so it resizes live without a ResizeObserver. Wrapper is 100%x100% with a 24px floor.",
            states: { from: "a low ring of dots orbiting at the equator", to: "the tether blooms up over the poles into a full converging shell, reorientable by dragging with momentum" },
            cssProperties: ["canvas 2d", "fibonacci-sphere seeded dots", "polar swell bump easing", "perspective projection + depth fade", "painter sort by depth", "cached auto-fit sizing", "size-based dot scale", "pointer drag with exponential inertia", "dpr cap", "per-frame host re-measure"],
            description: "A fluorescent particle tether loader: dots bloom up from the equator over a fibonacci-sphere shell with perspective depth and auto-fit sizing, and you can drag to spin the whole field with momentum.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "Pointer Capture API", "devicePixelRatio cap", "pointer events + touchAction none"]
        }
    },
    "neon-border": {
        props: [
            { name: "color", type: "string", default: '"#CC9149"', description: "Border arc color (hex, rgb(), rgba(), or named; converted to rgba for the gradient stops)." },
            { name: "rounded", type: "number", default: "24", description: "Border corner radius in % of the smaller side (0-100)." },
            { name: "thickness", type: "number", default: "6", description: "Border arc thickness in px (1-10)." },
            { name: "borderSize", type: "number", default: "50", description: "Arc length as % of the perimeter (0-100; short arcs get soft fade tails)." },
            { name: "glow", type: "number", default: "100", description: "Glow strength (0-100): adds layered blurred plus-lighter copies that widen the reach of the arc." },
            { name: "movement", type: '"continuous" | "step"', default: '"continuous"', description: "Motion style: continuous glide around the perimeter, or step that beats corner-to-corner with a springy ease." },
            { name: "speed", type: "number", default: "16", description: "Motion speed (0-20 scale; 0 freezes the arc)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch (merged over the 100%x100% flexShrink-0 root)." }
        ],
        vibeMeta: {
            behavior: "Two mirrored conic-gradient arc groups (A at lap 0, B at lap 0.5) are masked to the border region via content-box/border-box xor mask, then animated along the element perimeter. Each frame builds a conic gradient from samples of the arc: withAlpha converts the color to rgba so stops can fade the tail, and the perimeter helper maps a 0-1 lap position to an angle on the box border so the arc wraps corners. The layout runs in a single rAF loop, reading live props via a ref (speed/movement/borderSize/color), and only writes the --arc custom property when speed > 0. Glow is three blurred plus-lighter layers at increasing blur/reach when glow > 0. A ResizeObserver tracks the host box so the arc geometry matches the real border; the root is 100%x100% flexShrink-0 and rounded to the requested radius.",
            states: { from: "a short bright neon arc sitting on one edge of the border", to: "the arc glides around all four corners, leaving a fading tail where it has been" },
            cssProperties: ["conic-gradient built from perimeter samples", "content-box/border-box xor webkit mask", "plus-lighter blend", "blur glow layers", "custom property --arc", "resize observer", "requestAnimationFrame loop", "fade tails via rgba alpha"],
            description: "A moving neon border arc: a short glowing dash built from a per-frame conic gradient skims around the rim of any element with a fading tail and soft layered glow, gliding continuously or stepping corner to corner.",
            libraries: ["react"],
            requirements: ["React", "CSS mask (content-box/border-box xor)", "conic-gradient animation", "ResizeObserver", "requestAnimationFrame loop", "mix-blend-mode plus-lighter"]
        }
    },
    "matrix-rain": {
        props: [
            { name: "background", type: "string", default: '"#0A0A0A"', description: "Trail + canvas base colour (hex, rgb/rgba, or named)." },
            { name: "glyphs", type: "string", default: 'DEFAULT_GLYPHS', description: "Character set to rain (unicode + alnum)." },
            { name: "fontSize", type: "number", default: "18", description: "Glyph size in px (10-64)." },
            { name: "speed", type: "number", default: "55", description: "Fall speed (0-100; 0 freezes the rain)." },
            { name: "density", type: "number", default: "65", description: "Rain density 0-100 (column count + trail length)." },
            { name: "wind", type: "number", default: "0", description: "Horizontal drift (-1..1, pushed into each column's drift)." },
            { name: "color", type: "string", default: '"#3D5CFF"', description: "Primary glyph colour (hex, rgb/rgba, or named)." },
            { name: "highlightColor", type: "string", default: '"#FFFFFF"', description: "Leading glyph colour (hex, rgb/rgba, or named)." },
            { name: "fade", type: "number", default: "0.08", description: "Trail decay alpha per frame (0-0.25)." },
            { name: "interactive", type: "boolean", default: "true", description: "Pointer snap + flare on the nearest column." },
            { name: "seed", type: "number", default: "1", description: "Seeded RNG for column placement, speeds and glyphs." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Wrapper style escape hatch (merged over the 100%x100% root)." }
        ],
        vibeMeta: {
            behavior: "A Canvas 2D digital-rain simulation. Columns of glyphs are seeded once by a seeded RNG into a ResizeObserver-sized field and fall at per-column speeds. Each frame paints a translucent background rect (withColor accumulator on background at alpha = fade) to leave the comet trail, then stamps glyphs top-down with the leading cell full-alpha in highlightColor. density maps to column count (capped at 160) and trail length, speed scales the fall, wind drifts columns sideways. Pointer move/down on the wrapper snaps the nearest column's head to the cursor, injects a flash cell and speeds it up. The canvas DPR-caps at 2 and re-bakes on ResizeObserver; prefers-reduced-motion draws one static frame and the rAF loop is parked while the document is hidden.",
            states: { from: "dark canvas awaiting its first seeded frame", to: "perpetual comet streams of brand-blue glyphs with white heads, drifting under wind and flaring at the pointer" },
            cssProperties: ["canvas 2d", "seeded rng column seeding", "per-column comet trails", "translucent-trail compositing", "pointer snap + flash", "dpr cap", "resize observer", "visibilitychange park", "prefers-reduced-motion static frame"],
            description: "An interactive digital-rain backdrop: seeded streams of brand-blue glyphs fall as glowing comet trails with white leading heads, drift under wind, and flare where the pointer touches the nearest column.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "pointer events with touchAction none", "prefers-reduced-motion support", "visibilitychange gate"]
        }
    },
    "quantum-lattice": {
        props: [
            { name: "background", type: "string", default: '"#0A0A0A"', description: "Canvas background container fill color." },
            { name: "nodeColor", type: "string", default: '"#3D5CFF"', description: "Resting base color of lattice nodes." },
            { name: "activeColor", type: "string", default: '"#00E5FF"', description: "Highlight color for excited and stretched flux strings." },
            { name: "spacing", type: "number", default: "42", description: "Resting cell distance in px between lattice nodes." },
            { name: "springTension", type: "number", default: "0.08", description: "Elastic spring restitution stiffness factor." },
            { name: "damping", type: "number", default: "0.88", description: "Velocity damping friction coefficient." },
            { name: "reach", type: "number", default: "140", description: "Pointer interaction influence radius in pixels." },
            { name: "impulse", type: "number", default: "0.8", description: "Momentum injection strength from pointer motion." },
            { name: "pulseOnClick", type: "boolean", default: "true", description: "Whether clicking or tapping triggers a radial quantum shockwave." },
            { name: "showNodes", type: "boolean", default: "true", description: "Whether to draw circular particle nodes at lattice intersections." },
            { name: "className", type: "string", default: '""', description: "Extra CSS class names applied to the container." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Style escape hatch for the root container element." }
        ],
        vibeMeta: {
            behavior: "A 2D Canvas mass-spring lattice simulating quantum particle flux. Nodes oscillate with Hooke restitution and exponential velocity damping. Pointer motion transfers kinetic momentum to nearby nodes, stretching connections and shifting color from #3D5CFF to #00E5FF; pointer down fires a radial shockwave.",
            states: { from: "resting geometric lattice with subtle zero-point vacuum vibrations", to: "elastic lattice warping under cursor path and propagating circular shockwaves on click" },
            cssProperties: ["canvas 2d", "mass-spring verlet integration", "elastic line tension rendering", "damped harmonic oscillation", "radial quantum shockwave", "dpr cap", "prefers-reduced-motion fallback"],
            description: "An interactive subatomic grid of elastic nodal particles connected by quantum flux strings that dynamically deform, oscillate, and disperse color-confined energy when perturbed by pointer movement.",
            libraries: ["react"],
            requirements: ["Canvas 2D", "requestAnimationFrame loop", "ResizeObserver", "IntersectionObserver parking", "prefers-reduced-motion support"]
        }
    },
    "light-cables": {
        props: [
            { name: "background", type: "string", default: '"#000000"', description: "Background fill color for the canvas." },
            { name: "baseColor", type: "string", default: '"#000000"', description: "Base ambient glow color behind the cable bundle." },
            { name: "accentColor", type: "string", default: '"#EA53CD"', description: "Primary sheath and fiber-optic filament color." },
            { name: "highlight", type: "string", default: '"#D62EEB"', description: "High-energy core pulse and light surge color." },
            { name: "speed", type: "number", default: "34", description: "Speed of continuous light pulse flow along cables (0-100)." },
            { name: "hover", type: "number", default: "114", description: "Pointer hover responsiveness and bending attraction multiplier." },
            { name: "grab", type: "number", default: "100", description: "Pointer influence radius and magnetic displacement width." },
            { name: "direction", type: '"ltr" | "rtl" | "ttb" | "btt"', default: '"ttb"', description: "Cable layout flow axis and propagation direction." },
            { name: "positionX", type: "number", default: "-13", description: "Horizontal bundle offset percentage (-100 to 100)." },
            { name: "positionY", type: "number", default: "-21", description: "Vertical bundle offset percentage (-100 to 100)." },
            { name: "bundle", type: "BundleGroup", default: "{ count: 48, bend: 0, spread: 89, thickness: 220, widthStart: 0, widthEnd: 300 }", description: "Bundle configuration: cable count, bend curve, spread, thickness, and taper." },
            { name: "flow", type: "FlowGroup", default: "{ flow: 300, pulses: 1 }", description: "Pulse flow rate and active traveling pulse frequency." },
            { name: "width", type: "number", default: "undefined", description: "Explicit width override in pixels (defaults to 100%)." },
            { name: "height", type: "number", default: "undefined", description: "Explicit height override in pixels (defaults to 100%)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional CSS styles merged onto the root container." }
        ],
        vibeMeta: {
            behavior: "A custom WebGL fragment shader simulation rendering high-density fiber-optic light cables. Each cable is generated procedurally with FBM noise distortion, dynamic harmonic curvature, and pulsating energy packet waveforms. Pointer interaction creates an exponential magnetic displacement field that attracts the nearest cables and ignites an intense light surge along the sheath. The shader includes high-frequency procedural film grain and dynamic device-pixel-ratio scaling for ultra-crisp retina displays.",
            states: { from: "dormant glowing fiber-optic strand bundle streaming steady light pulses", to: "magnetic distortion wave where cables dynamically bend toward the cursor with intense luminescent surges" },
            cssProperties: ["webgl shader", "procedural fbm noise", "pointer-driven magnetic displacement", "high-dpr canvas rendering", "procedural film grain", "hardware accelerated 60fps raf loop"],
            description: "An interactive fiber-optic WebGL light cable simulation with dynamic pulsing energy packets, procedural noise turbulence, and fluid magnetic pointer interaction.",
            libraries: ["react"],
            requirements: ["WebGL", "requestAnimationFrame loop", "Pointer Events", "High-precision fragment shader support"]
        }
    },
    "globe": {
        props: [
            { name: "speed", type: "number", default: "2", description: "Globe auto-rotation speed (0 freezes rotation, 1-10 range)." },
            { name: "smoothing", type: "number", default: "8", description: "Inertial rotation smoothing factor (0-10) for drag and decay physics." },
            { name: "dots", type: "DotsConfig", default: '{ color: "#ffffff", size: 5, density: 8, allDots: false }', description: "Configuration for continental dot matrix (color, size, density, allDots)." },
            { name: "fill", type: '"dots" | "solid"', default: '"dots"', description: "Continent rendering style: instanced particle dots or solid continent texture." },
            { name: "fillColor", type: "string", default: '"#ffffff"', description: "Landmass fill color when fill is set to 'solid'." },
            { name: "scale", type: "number", default: "8", description: "Globe zoom and camera relative scale factor (1-20)." },
            { name: "stopOnHover", type: "boolean", default: "true", description: "Whether auto-rotation pauses while hovering over the globe surface." },
            { name: "markerConfig", type: "MarkerConfig", default: '{ markers: [], color: "#00f7ff", size: 40 }', description: "Geographic point markers (lat/lng coordinates, color, and size)." },
            { name: "direction", type: '"left" | "right"', default: '"left"', description: "Rotation direction along the equatorial axis." },
            { name: "initialLatitude", type: "number", default: "23", description: "Initial tilt angle / latitude in degrees (-90 to 90)." },
            { name: "initialLongitude", type: "number", default: "-23", description: "Initial longitude in degrees (-180 to 180)." },
            { name: "oceanColor", type: "string", default: '"#000000"', description: "Base sphere ocean/void color (hex, rgb, or rgba)." },
            { name: "outlineColor", type: "string", default: '"#ffffff"', description: "Color of coastlines and continental border lines." },
            { name: "showOutline", type: "boolean", default: "true", description: "Whether to render 3D spline tube continental coastlines." },
            { name: "graticuleColor", type: "string", default: '"#D4D4D4"', description: "Color for latitude and longitude graticule coordinate lines." },
            { name: "showGrid", type: "boolean", default: "true", description: "Whether to display the spherical latitude/longitude grid." },
            { name: "outlineWidth", type: "number", default: "1", description: "Thickness of coastline tube geometry." },
            { name: "dragSpeed", type: "number", default: "5", description: "Pointer drag rotation sensitivity (0-10)." },
            { name: "detail", type: "number", default: "5", description: "Coastline polygon curve sampling resolution (1-10)." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Optional CSS styles merged onto the root container." }
        ],
        vibeMeta: {
            behavior: "An interactive, physically-modeled 3D Earth visualization rendered in Three.js with d3-geo equirectangular map projection. GeoJSON landmass boundaries are rasterized to determine land presence vs oceans, populating thousands of instanced spherical particle dots or solid continent textures. Continental coastlines and graticules are extruded as smooth 3D CatmullRom spline tubes. Pointer dragging allows complete spherical orbital rotation with damped inertial momentum decay and raycasted hover-pause detection.",
            states: { from: "spinning orbital Earth globe with glowing continental dot matrix and coordinate grid", to: "user interactive free-spin rotation with fluid angular momentum and custom location pinpoints" },
            cssProperties: ["three.js webgl", "d3-geo projection", "instanced particle mesh", "catmull-rom 3d spline tubes", "inertial momentum physics", "raycasted pointer tracking"],
            description: "An interactive 3D WebGL Earth globe rendered with Three.js and d3-geo featuring continental landmass outlines, dotted particle grids, latitude/longitude graticules, and draggable momentum physics.",
            libraries: ["react", "three", "d3-geo"],
            requirements: ["Three.js", "d3-geo", "WebGL", "ResizeObserver", "Pointer Events"]
        }
    },
"cube-loader": {
        props: [
            { name: "variant", type: '"caustic" | "monolith"', default: '"caustic"', description: "Which cube to render: the aqua water-caustic cube or the monochrome glitch cube." },
            { name: "onVariantChange", type: "(variant: CubeLoaderVariantId) => void", default: "undefined", description: "Called with the newly selected variant whenever the built-in switcher is used." },
            { name: "showToggle", type: "boolean", default: "true", description: "Whether to render the built-in variant switcher. Set false to drive the variant from your own UI." },
            { name: "className", type: "string", default: "''", description: "Optional class applied to the root container." }
        ],
        vibeMeta: {
            behavior: "A single self-contained 3D cube loader that switches between two visual modes, both living in one component and one stylesheet, with a variant switcher moving between them. Caustic Cube: four 75px walls inside a preserve-3d wrapper, each spaced by a CSS custom property --i (0, 1, 2, 3) through transform rotateY(calc(90deg * var(--i))) translateZ(37.5px) — exactly half the edge length — so the walls close into a solid cube. Its walls carry a vertical aqua gradient from pale cyan through teal to warm yellow, and the flat top face is overlaid with an inline SVG rect displaced by an SVG filter: feTurbulence of type fractalNoise at baseFrequency 0.09 with one octave generates the field and feDisplacementMap shifts the fill through it on the R and G channels at scale 600, producing a rippling water-caustic surface. Monolith Cube: the same four-wall construction in monochrome, with hard white gradient stops at 5.5%, 27.9%, 45.6% and 71.7% reading as torn scanline glitch bands over black, a desaturated plum top face, and a base plate blurred 10px behind four stacked box-shadows alternating #323232 and white for a soft halo. Both modes pitch the form with rotateX(-30deg) and complete one full rotateY(360deg) every 4 seconds on a linear infinite loop. When showToggle is enabled the switcher buttons are 44px tall, expose aria-pressed for the active mode, and show a focus-visible outline.",
            states: { from: "a single static 3D cube with the switcher idle on Caustic Cube", to: "the selected mode swapping the wall gradient and top-face treatment while the switcher's aria-pressed state moves" },
            cssProperties: ["CSS custom property index for face rotation", "preserve-3d transform context", "half-edge translateZ for cube closure", "vertical hsl gradient walls", "hard-stop glitch gradient bands", "feTurbulence fractal noise", "feDisplacementMap caustic displacement", "stacked box-shadow base halo", "rotateY spin loop", "aria-pressed variant switcher"],
            description: "A two-mode 3D cube loader in one component: an aqua cube with an SVG water-caustic top face and a black cube banded with white glitch marks, selected with one control.",
            libraries: ["react"],
            requirements: ["CSS 3D transforms (preserve-3d)", "CSS custom properties", "CSS filter blur", "SVG filters (feTurbulence, feDisplacementMap)"]
        }
    },

    "prism-pyramid": {
        props: [
            { name: "className", type: "string", default: "''", description: "Optional class applied to the root container." }
        ],
        vibeMeta: {
            behavior: "A pure-CSS 3D pyramid spinner with no canvas and no WebGL. Four identical 70px square elements are clipped into triangles with clip-path polygon(50% 0%, 0% 100%, 100% 100%), absolutely centred inside a square stage whose width is min(300px, 100%) and which holds a 1:1 aspect ratio, and each face is filled with its own conic gradient so no two walls read the same. The two rear walls are tilted with rotateZ(-30deg)/rotateZ(30deg) followed by rotateY(90deg) and the two front walls with rotateX(30deg)/rotateX(-30deg); every wall shares transform-origin center top so the faces meet at the apex. A 60px violet plate (#8B5AD5) is laid flat beneath the form with rotateX(90deg) translateZ(-40px) and blurred 12px so it reads as a soft cast shadow. The outer stage is pitched back with rotateX(-20deg) and the inner wrapper completes one full rotateY(360deg) every 4 seconds on a linear infinite loop.",
            states: { from: "a static four-faced pyramid seen from its pitched apex", to: "the same form turned a full revolution on its vertical axis, each conic gradient face catching the light differently as it passes" },
            cssProperties: ["preserve-3d transform context", "clip-path triangle walls", "per-wall conic-gradient", "transform-origin center top", "blur cast-shadow plate", "rotateY spin loop"],
            description: "A four-faced 3D pyramid spinner where each triangular face carries its own conic gradient, turning once on its vertical axis every four seconds over a blurred violet base.",
            libraries: ["react"],
            requirements: ["CSS 3D transforms (preserve-3d)", "clip-path", "conic-gradient", "CSS filter blur"]
        }
    },

    "dots-to-solid-text": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the stage fills its container and scrubs against the nearest scrolling pane instead of the window." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "In compact mode, overlay a Live Demo pill that links to the full-screen demo." },
            { name: "headline", type: "string", default: '"UI HUB"', description: "Wordmark shown at the top of scene one that drifts left as you scroll." },
            { name: "quote", type: "string[]", default: "['I WANT PEOPLE TO','REMEMBER ME FOR','MORE THAN CODE']", description: "Exactly three lines. They arrive as a huge dot-matrix wordmark, slide in line by line, shrink to quote size, then get swapped for solid Anton text on a diagonal wipe edge." },
            { name: "sub", type: "string[]", default: "two caption lines", description: "Supporting caption that fades in under the assembled quote lines." },
            { name: "yardNumbers", type: "string[]", default: "['20','30','40','50','40','30']", description: "Large ghost numbers along the bottom edge of scene one that scroll sideways." },
            { name: "cards", type: "CardData[]", default: "five UI HUB specialty cards", description: "Artwork cards that fly in, fan around the stage and drift left in scene one. Each carries title, subtitle, monogram, gradient/beam/field colors and rotation." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A pinned, scroll-scrubbed signature section built on one deterministic 170-unit GSAP timeline (defaults ease 'none', `timeline.to({}, {duration:170})` fixes the length). Scene 1 (0-40): golden-framed brand cards labelled UI / HUB / scroll / Build by / jainil are placed with gsap.set at a fanned baseline and parallax-drift left at per-card speeds while the headline and ghost numbers scroll off. Scene 2 (33-92): the quote is first rendered into a low-resolution offscreen canvas (S = max(3, round(W/380)) cells) and sampled into a dot matrix; an alpha tween fades the dots in, the matrix centers, a dissolve edge e sweeps 1.7 to -0.3, and each line slides home on its own eased x offset (o0-34, o1-34, o2-34). 92-112 the matrix shrinks from 3.4x to the solid font size while the stage background mixes from #07050f to #1d1340. Scene 3 (112-142): bright spans are clipped by a per-line diagonal polygon(0 -5%,X% -5%,X-22% 105%,0 105%) that wipes 0% to 122% on staggered windows (112/119/126) while rowEdge hides the dots behind the revealed text. 140-163: quote icon and caption fade in. In library previews the timeline is driven by an invisible self-contained scroll column inside the card (trigger on a spacer, scroller on that column), playing only when the visitor scrolls within the preview.",
            states: { from: "scene one: fanned brand cards (UI · HUB · scroll · Build by · jainil), headline and yard numbers on the near-black stage", to: "scene three: solid Anton lines wiped in with caption, stage drifted to plum" },
            cssProperties: ["position: sticky stage inside a 1100vh runway", "clip-path polygon wipe with per-line skewed edge", "offscreen-canvas sampled dot matrix", "background-color interpolated by timeline progress", "font metrics measured via canvas measureText + fontBoundingBox"],
            description: "A scroll-stopping signature moment: specialty cards fan and drift past, the quote materializes as a dot matrix, shrinks, then wipes to solid Anton lines as the stage tints to plum.",
            libraries: ["react", "gsap", "gsap/ScrollTrigger", "canvas", "offscreen canvas"],
            requirements: ["ScrollTrigger scrub on a pinned runway", "deterministic fromTo tweens with immediateRender:false", "offscreen-canvas pixel sampling for the dot matrix", "document.fonts.load gate for Anton", "debounced rebuild on resize"]
        }
    },

    "atelier-drift": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the stage fills its container and the whole story scrubs against an inner scroll column (.ad-scroll) instead of the window, with --ad-vh1 / --ad-vw1 derived from the container's client size." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "In compact mode, float a bottom-center \"Full Preview\" pill that opens the full-screen demo (/demo/atelier-drift) in a new tab." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A pinned, scroll-scrubbed eight-stage award-style microsite for an abstract portrait franchise. Every layout length resolves through two 1% units (--ad-vh1 / --ad-vw1) written from JS: compact mode measures the inner .ad-scroll column's client size and passes it as the ScrollTrigger scroller, non-compact measures the window. gsap.context + ctx.revert() (StrictMode-safe) and a shared ScrollCtx scroll root drive all eight timelines (defaults ease 'none'). Scene 1 pin 340%: grip pattern enters (yPercent 20 -> 0), brand cards fan open and drift left at per-card xSpeeds while chips tick, headline A blurs out and headline B slides in; a progress fill scales to 'max'. Scene 2 pin 300%: the frame re-enters, a registration panel rises 34% and overshoots +6%, its art butterfly closes to a 24px rounded square and a trust row shuffles up while logos counter-rotate. Scene 3 pin 520%: hero words fade in, then a page-flip flips the backdrop to the vision frame; sample icons orbit into place, illustration tiles pop in, the sentence line whips across as the sub-sentence slides up. Scene 4 pin 300%: six avatar portraits fly in from their identity-strip positions with depth-scaled travel (near ones bigger/faster), each tagged by a name chip that tracks its drift. Scene 5 dynamic (scrollWidth - viewport + 40% viewport): a discovery track plus eight creator-graphic cards slides horizontally under a lens label; travel tracks canvas width, the hbar fills with x/.max. Scene 6 pin 340%: a 3x5 creator grid slides down, then a founder card swells from one train cell (scale 1 -> 2.45, translate to center) with its identity chip scaling to stay legible. Scene 7 pin 400%: membership plans slide in, a lime marquee ribbon rises from beneath with doubled infinitely-tiled copies translating -100% and cycling, and the quotes mark scales from 0.3 to 1. Scene 8: two finale panels (pink 'own the alt', white 'watch it live') lift 20% and butterfly art parallaxes -12% on the canvas demo while the footer inverts. reducedMotion is read via matchMedia once and swaps every scrub timeline to scrub:true. On resize (or compact scroller resize via ResizeObserver) the CSS units and ScrollTriggers refresh, and the nav/progress Live-Demo overlay stays pinned to the scroller.",
            states: { from: "the hero: grip pattern + fans of brand cards against warm paper", to: "two finale panels lifting to reveal a lime-marquee membership footer" },
            cssProperties: ["two whole-viewport 1% units (--ad-vh1/--ad-vw1) written from JS on mount/resize", "GSAP ScrollTrigger pins of 340 / 300 / 520 / 300 / dynamic / 340 / 400 (% of the scroll viewport)", "pow2.inOut overshoot ramps (14% -> -6%) for stage re-entries", "accumulating per-card xSpeed parallax drift inside the pinned runway", "chips/tags tracking their drifting avatars via absolute positioning + onclick prevention", "a profile-strip x scaleX cap derived from canvas width / scrollWidth", "the founder card scale-swell from one grid cell with inverse-scaled identity chip", "the marquee using two overlapping copies of the same tile, infinately translating -100%", "prefers-reduced-motion read via matchMedia at mount (all scrubbed timelines)"],
            description: "An eight-stage scroll-driven brand site for an abstract portrait franchise: fans of generated-portrait cards, a registration panel, a vision-frame swap, name-tagged drifting avatars, a horizontal discovery track, a founder-card swell and a lime membership marquee, all pinned and scrubbed by ScrollTrigger.",
            libraries: ["react", "gsap", "gsap/ScrollTrigger", "google fonts (Bricolage Grotesque + DM Sans)"],
            requirements: ["deterministic ScrollTrigger pins with custom scroller support", "a shared scroll root (window or an inner scroll column) with refresh on resize + document.fonts.ready", "JS-set CSS 1% units (--ad-vh1/--ad-vw1) so vh/vw layouts resize when the preview card does", "prefers-reduced-motion matchMedia", "Google Fonts Bricolage Grotesque + DM Sans"]
        }
    },

    "mostar-cinematic-scroll": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the stage fills its container and the whole story scrubs against an inner scroll column (the .site-shell element) instead of the window, with --mc-vh derived from the container height." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "In compact mode, overlay a Live Demo pill that links to the full-screen demo page." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A ~3700px scroll rig: a sticky 100vh .stage inside .cinema-scroll carries seven remote PNG scene layers (sky, back-four glow, bazaar, splitframe left/right, bridge, river close-up). A vanilla requestAnimationFrame engine reads scroll progress (lerped at 0.14, snapping under 0.08px) plus damped pointer parallax (lerp 0.12) and writes ~50 CSS custom properties per frame using clamp / smoothstep / segmentInOut helpers. Phase 1 (0-650px): the Ogg Medium MOSTAR title and intro copy exit. Phase 2 (560-1620px, segmentInOut): the bridge widens 67.2cqw->105cqw, lifts, then launches -760px while the splitframe halves part to -/+46cqw (enter^1.5), the river close-up fades in, blur ramps to 14px, brightness drops 25.5%, a blue 74,181,224 shade gradient rises to 0.465/0.42/0.51, and the bridge fact panel slides +58px->-86px. Phase 3 (1760-2700px): bazaar saturation +0.18 and the bazaar panel takes over. Phase 4 (2760-3560px): the sights slider flies in from 420cqw on enter^1.55, counter-scaled by 1/backScale so cards stay screen-true. Phase 5 (3360-3660px): round prev/next controls fade in and become clickable past 0.98, driving a 15-card (3-set) infinite slider with 640ms cubic-bezier(0.22,1,0.36,1) transitions and instant-jump normalization at the set boundaries. Responsive rules are container queries (1500/1100/640px on the root container) so the same markup fits a 296-540px library frame; vh-driven positions resolve through a --mc-vh variable set from the view height.",
            states: { from: "opening frame: MOSTAR title centered over the bridge scene with intro copy and cream pills", to: "final frame: sights slider parked mid-track with prev/next controls active over the bazaar backdrop" },
            cssProperties: ["~50 CSS custom properties written per rAF frame on the root (--back-*, --bridge-*, --split-*, --frame2-*, --panel*, --sights-*, --shade-*)", "position: sticky stage inside calc(100*var(--mc-vh) + 3700px) runway", "container queries via container: mc / inline-size", "linear-gradient shade driven by rgba(var(--blur-tint), var(--shade-*-alpha))", "mix-blend-mode: screen on the back-four layer", "transform/opacity/filter will-change layers"],
            description: "A cinematic three-screen scroll story for Mostar city built as a pure CSS-variable + requestAnimationFrame scrub engine: parallax scene layers, a bridge that widens and splits under blue haze, fact panels, then an infinite sights slider flying in from the side.",
            libraries: ["react", "react-router-dom", "lucide-react"],
            requirements: ["sticky positioning with overflow:hidden stage", "CSS custom property writes from a rAF loop", "CSS container queries", "ResizeObserver", "prefers-reduced-motion matchMedia snap", "remote font (Ogg Medium woff2) and remote PNG layers"]
        }
    },

    "antigravity-animation": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the stage fills its container and the whole sequence scrubs against an inner scroll column (the .ag-shell element) instead of the window, with --ag-vh derived from the container height." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "In compact mode, overlay a Live Demo pill that links to the full-screen demo page." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A 700vh scroll rig: a sticky 100vh .stage carries a framed quote hero, a six-layer SVG bell-glow, a black takeover section and a static loop copy. A vanilla requestAnimationFrame engine lerps the raw scroll fraction toward its target at 0.12 per frame, maps it to sequence progress p = clamp(s*T/(T-1)) and loop-reveal progress rv = clamp(s*T-(T-1)) with T = runwayHeight/viewHeight - 1, and writes inline styles per frame. Chapter 1 (p 0.02-0.12): the hero exits with -120px rise, 0.96 scale and eased fade. Chapter 2 (p 0-0.32): a bellPath math helper generates six nested bell curves (cream/yellow/amber/orange/red/black) whose width, height and exponent morph with g = ramp(p,0,0.3)^1.25 so the glow grows from a thin bottom rim to a full dome, a black veil fades in behind it, and the nav flips .dark. Chapter 3 (p 0.26-1): the black section's headline focuses from 15% opacity / 6px blur / +30px, a winding SVG timeline path draws itself via strokeDashoffset with a 70px white leading tip, the camera follows the drawing head (translate3d x/y + ±1.4° sine roll), five milestone cards positioned from getPointAtLength fade along the curve, and a side progress bar scaleY plus percent readout track the draw (world opacity fades out at p 0.95-1). The final screen slides a static copy of the opening frame up from below; hitting the bottom silently jumps the scroll to zero for an infinite loop, and wheel-up at the top jumps to the end first. Positions resolve through a --ag-vh pixel unit set from the view height; the 700px breakpoint is a container query on the root.",
            states: { from: "opening frame: framed quote card with corner ticks and side rules on white, ink nav", to: "loop frame: white opening copy revealed over the finished timeline with the nav back to light" },
            cssProperties: ["--ag-vh pixel unit set from view height on the root", "position: sticky stage inside calc(700 * var(--ag-vh)) runway", "container queries via container: ag / inline-size (700px breakpoint)", "strokeDashoffset / strokeDasharray draws on the timeline paths", "transform/opacity/filter/will-change layers (hero, veil, dark, headline, world, loop)", "cqw units for frame, rules, quote and headline sizing"],
            description: "A scroll-driven longevity timeline: a framed quote hero exits as a six-layer bell-curve glow swallows the screen into a black section, where a milestone SVG path draws itself under a scrolling camera and the sequence loops seamlessly back to the start.",
            libraries: ["react", "react-router-dom", "lucide-react"],
            requirements: ["sticky positioning with overflow:hidden stage", "SVG getTotalLength/getPointAtLength path math from a rAF loop", "CSS container queries and cqw units", "CSS custom property (--ag-vh) writes on resize", "wheel + scroll listeners with reverse-jump loop logic", "prefers-reduced-motion matchMedia static frame", "Google Fonts (Inter Tight, JetBrains Mono) via CSS @import"]
        }
    },

    "hexa-sphere": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "showControls", type: "boolean", default: "true", description: "Whether to show the bottom wave-control panel (Wave/Speed/Power sliders, Auto and Wave sphere/screen toggles)." }
        ],
        vibeMeta: {
            behavior: "A hollow sphere of thousands of thin hexagonal tiles rendered on a pure-black background via a single Three.js ShaderMaterial. Geometry is built as the dual of a 4x-subdivided icosahedron (2,562 vertices): every vertex becomes one tile (12 pentagons plus hexagons), ring points are the normalized centroids of the touching triangles sorted by angle in the tangent plane and pulled 0.88 toward the tile centre to leave thin black gaps, and each tile is extruded into a thin prism (radius 1.0 -> 1.07, top triangle-fan + side quads, no bottom) into one BufferGeometry with position, aCenter and aNormal attributes; DoubleSide with dimmed back faces reads as hollow. All animation lives on the GPU in the vertex shader: uRot (a Matrix3 converted from a trackball Quaternion) rotates geometry, wc = mix(worldCentre, objectCentre, uLocal) lets the wave either follow the sphere or stay screen-fixed, d = wc.y - uEdge + sin noise, band = exp(-d*d*55.0), hover influence m = uMouseOn * smoothstep(0.75, 0.0, distance(worldCentre, uMouse)) flares each tile by band*0.95*uAmp + m*1.1 rad and lifts it band*0.08*uAmp + m*0.18 along its centre direction via Rodrigues' rotation, the normal rotates the same way. The fragment shader flips normals and dims back faces to 0.22, keys tiles by vLit = 1 - smoothstep(-0.06, 0.1, d), adds cyan-blue band/hover glow and a per-tile hash (vH) brightness variation (0.65 + 0.7*vH) so rotation reads. Interaction is a 360° trackball: pointer drag premultiplies a quaternion about axis (dy, dx, 0) by hypot*0.011 with setPointerCapture and pointer-events handled natively; released velocity decays 0.95/frame then a slow idle Y-spin resumes (skipped under prefers-reduced-motion); hover raycasts a hidden r=1.05 sphere and eases uMouseOn (ring cursor div + grab/grabbing cursor); click pulses power 60% decaying 0.93; native non-passive wheel moves uEdge and disables auto. Wave state { auto, level, speed, amp } drives auto sine motion (phase asin-resumed on re-enable), uEdge eases 0.12, auto mode writes the controlled slider values imperatively; the panel (Tailwind glassmorphism, absolute bottom centre, stopPropagation on pointerdown) hosts Wave/Speed/Power sliders, Auto on/off and Wave sphere/screen (uLocal) toggles. Canvas fills the container with stage-relative coordinates, resize handled via window + ResizeObserver, camera z 4.6 (7.2 portrait), DPR capped 2, dt capped 0.05.",
            states: { from: "a near-black hex-tile sphere with a faint glowing wave band hugging the lower geometry", to: "a dragged/reoriented sphere with a lifted, tilted ice-blue wave band and hover-lit tiles" },
            cssProperties: ["single ShaderMaterial with uRot Matrix3 trackball rotation", "hexasphere dual-of-icosahedron tile extrusion with aCenter/aNormal attributes", "GLSL wave band exp(-d*d*55) with uLocal sphere/screen mix", "per-tile hash vH brightness variation", "native pointer trackball quaternion with inertia + idle Y-spin", "hidden-sphere raycast hover with cursor states", "non-passive wheel wave control", "imperative slider value writes from the rAF loop", "absolute glassmorphism Tailwind control panel with stopPropagation"],
            description: "An interactive hex-tile sphere with a glowing ice-blue bottom and a travelling wave band of lifted, tilted tiles you can spin 360°, light up and steer.",
            libraries: ["react", "three"],
            requirements: ["Three.js ShaderMaterial with custom GLSL", "WebGL / Float32BufferAttribute geometry", "Pointer Events with setPointerCapture", "requestAnimationFrame loop with capped delta", "ResizeObserver + devicePixelRatio cap", "non-passive wheel listener", "prefers-reduced-motion matchMedia (idle spin gating)"]
        }
    },

    "particle-sun": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." }
        ],
        vibeMeta: {
            behavior: "A single Three.js ShaderMaterial draws ~150,000 additive-blended points as a particle sun on pure black. Geometry is built once with a seeded LCG RNG so the layout is deterministic: 58% inner shell (radius 1 - pow(rnd,2.2)*0.5, biased to the surface), 14% crisp limb ring (0.985..1.015) and the rest fuzzy halo (1.0..1.42), each point carrying position, aSeed (vec4) and aType (0 shell / 1 rim / 2 halo) attributes. All motion lives in the vertex shader: a seamless loop phase a = uTime*2PI/9.0 drives a vec3(cos, sin, cos) flow field that displaces points by 3D value noise (0.10 shell, 0.02 rim, 0.16 halo) so the animation loops exactly every 9 seconds; an intro bloom scales the cloud from 0.2 to 1.0 over 1.6s. Lighting comes from one uLight direction keyframed over the loop (front, right limb, behind, left limb, front, smoothstep between keys): diffuse pow(dot,3)*front*2.6 plus a pow(1-|n.z|,2.2) rim term boosted 5x on the limb ring; halo points instead stretch radially toward the lit limb. Colour blends green vec3(.10,.60,.32) to teal vec3(.10,.70,.66) by value noise, toward yellow at high noise/glow and hot white at peak glow, with ~2.5% of points randomly red or violet, all textured by a value-noise filament ridge and dimmed 0.55 on the back side. Pointer interaction: moving the pointer steers uLight (blended with the timeline, released after 2.2s idle) and tilts the sphere (rotation.y / rotation.x eased from pointer position), the pointer repels nearby points on the xy plane with exp falloff, and pointerdown fires a gaussian shockwave ring that pushes points along their normals; prefers-reduced-motion slows time and disables pointer influence. Sizing uses a ResizeObserver on the container: sphere diameter = 72% of width clamped to 50% of height, DPR capped at 2, point size scaled to the occupied diameter; geometry, material, renderer, listeners and the rAF loop are disposed on unmount.",
            states: { from: "a compact, dim particle seed at the centre of a black panel", to: "a fully bloomed green-teal particle sun with a sweeping light, glowing limb and an expanding click shockwave" },
            cssProperties: ["position: relative full-bleed container with overflow: hidden", "canvas sized by ResizeObserver on the container", "Web Animations API opacity keyframes for the hint line", "requestAnimationFrame render loop", "AdditiveBlending with depthWrite disabled"],
            description: "A 150,000-particle sun whose light source orbits a seamless 9-second loop: green-teal shell, crisp limb, fuzzy halo, noise filaments, pointer-steered lighting and click shockwaves.",
            libraries: ["react", "three"],
            requirements: ["Three.js ShaderMaterial with custom GLSL", "WebGL / BufferGeometry point attributes (position, aSeed, aType)", "ResizeObserver on the container", "requestAnimationFrame loop with capped delta", "pointermove / pointerdown / pointerleave listeners", "Web Animations API (element.animate) for the hint fade", "prefers-reduced-motion matchMedia gating"]
        }
    },

    "streak-sphere": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "streaks", type: "number", default: "1000", description: "Number of streak lines travelling down meridians." },
            { name: "sparks", type: "number", default: "900", description: "Number of ambient sparks drifting down the shell." },
            { name: "speed", type: "number", default: "1", description: "Speed multiplier for rotation and streak flow." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the bottom interaction hint." },
            { name: "hintText", type: "string", default: '"move · press"', description: "Text for the interaction hint." }
        ],
        vibeMeta: {
            behavior: "A WebGL particle sphere with incandescent neon-purple streaks streaming down meridians, reflecting onto a specular floor plane with distance-attenuated fade, rim lighting, interactive pointer tilt spring, and pulse shockwave. Built with Three.js ShaderMaterial, custom vertex/fragment GLSL, and OrthographicCamera. The canvas is full-bleed: the authored 500-unit-tall logical frame is extended to the container's aspect ratio (horizontally in landscape, vertically in portrait) so the preview never letterboxes, with the sphere core offset into the widened frame. A scaled background quad (modelMatrix-applied PlaneGeometry) covers the whole viewport and composes the glow bowl, mirrored reflection, a violet floor haze hugging the reflection line, an edge vignette, and film grain; an ambient dust starfield of ~340 additive points is mapped in-shader over the full logical viewport with seamless integer-period drift, sway and twinkle, dimmed over the sphere core. Pointer coordinates map through the current CSS-pixels-per-logical-unit factor.",
            states: { from: "resting purple glow sphere on a dark reflective floor", to: "tilted active meridian streak flow with accelerated speeds and expanding shockwave ring" },
            cssProperties: ["position: relative full-bleed container with overflow: hidden", "cursor: crosshair", "canvas sized edge-to-edge by ResizeObserver on the container", "aspect-adaptive orthographic camera bounds with landscape core offset", "requestAnimationFrame render loop", "AdditiveBlending with depthWrite disabled"],
            description: "A glowing particle sphere with incandescent neon-purple streaks streaming down meridians, mirroring onto a specular floor plane with distance-attenuated fade, ambient dust and floor haze filling the full-bleed frame, interactive pointer tilt spring, and shockwave pulses.",
            libraries: ["react", "three"],
            requirements: ["Three.js ShaderMaterial with custom GLSL", "WebGL BufferGeometry line and point attributes", "ResizeObserver on the container", "requestAnimationFrame loop with critically-damped spring physics", "Pointer event listeners with pulse on pointerdown", "prefers-reduced-motion support"]
        }
    },

    "feather-sphere": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the bottom interaction hint." },
            { name: "hintText", type: "string", default: '"move to tilt & light · drag to spin · scroll to zoom"', description: "Text for the interaction hint." }
        ],
        vibeMeta: {
            behavior: "A procedural feather sphere rendered with Three.js ShaderMaterial: one fragment shader on a 160x120 SphereGeometry builds sawtooth feather tiers with per-tooth random heights (a five-stop deep-rose to porcelain-white radiant ramp), a luminous pole-convergence highlight and an ambient starfield, looped at a stepped 25 fps over a 0.96s reference cycle. The sphere is transformed by a fixed pole-aligned basis so the feather streaks converge at a reference screen position. Pointer movement eases a subtle tilt and steers the specular light with a soft glow term; dragging adds spin velocity with throw momentum that decays and settles back, scrolling eases an orthographic zoom between 0.55x and 1.9x, and double-click toggles the loop between 1x and 2.5x speed (dragging also slows the loop to 0.35x while held). An intro motion eases the zoom from 0.7 to 1 and fades the hint in after 1.2s.",
            states: { from: "resting feather sphere with the hint hidden", to: "tilted and lit by the pointer with momentum spin, zoomed by wheel or sped up by double-click" },
            cssProperties: ["relative full-bleed root with min-height 380px and overflow: hidden", "absolute inset-0 stage sized by a ResizeObserver", "canvas display block with touch-action none and grab/grabbing cursors", "absolute bottom hint with uppercase tracking, safe-area padding and pointer-events: none", "requestAnimationFrame render loop with capped delta", "prefers-reduced-motion freezes the shader clock"],
            description: "A procedural feather sphere built from one fragment shader: sawtooth feather tiers ramp from deep rose to porcelain white, a luminous pole glow and starfield sit on a near-black stage, and the pointer eases a tilt and steers the light while drag spins, scroll zooms and double-click toggles 2.5x speed.",
            libraries: ["react", "three", "motion"],
            requirements: ["Three.js ShaderMaterial with custom GLSL", "ResizeObserver on the stage container", "requestAnimationFrame loop with stepped shader clock", "Pointer event listeners with pointer capture for drag", "Wheel listener with preventDefault for zoom", "Motion (animate) for intro zoom and hint fade", "prefers-reduced-motion matchMedia gating"]
        }
    },

    "wave-tunnel": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "progress", type: "MotionValue<number>", default: "undefined", description: "Optional framer-motion scroll progress (0..1). When omitted the component drives its own scroll (window in full mode, internal shell in compact)." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview) the shell becomes an internal scroll container so the dive plays inside the card." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "Show the Live Demo pill linking to /demo/wave-tunnel." }
        ],
        vibeMeta: {
            behavior: "A scroll-dive through a point-cloud wave tunnel rendered with Three.js ShaderMaterial + BufferGeometry. nu=90 rings x nv=190 points are stored as aIJ index pairs (no positions); in the vertex shader u = fract((aIJ.x + uPhase + uTravel)/nu) flows by exactly one cell per 2s loop, v = aIJ.y/(nv-1), theta = v * turns(1) * 2PI. Radius is rOuter(3.4) * uShrink * (1 - 0.10*v) tapered mix(1, 0.55, smoothstep(0.35,1,u)), rippled by three traveling terms (0.10*sin(th*3 + u*18 - w) + 0.06*sin(th*7 - u*30 + 2w) + 0.18*(fractalNoise-0.5), w = uTime*2PI/loopSeconds) with intensity eased off by ease = pow(u,1.6); depth z = 1.2 + ease*length(12). p.xy -= hole[1.5,0.9] so the camera sits off-axis inside the barrel. A vanishing-point lens shift (applyLens: projectionMatrix elements[8] = -(vp[0]*(1-progress*0.9)), [9] = -(vp[1]*(1-progress))) pitches the tunnel, fov 70 (85 when portrait). Scrolling dives uTravel = progress * nu * 1.6, shrinks the barrel to 70%, rolls rotation.z by progress * 1.4 (progress smoothed 0.07 toward the raw scroll target); the pointer eases camera tilt/look through tilt 0.12 and pushes points away in screen space (dir * exp(-|d|^2/mouseRadius^2) * mouseStrength, d.x scaled by aspect) with uMouseOn lerping in on hover. Points render white (vec4(vec3(1.), vA*smoothstep(.5,.28,dist)), vA = smoothstep(1,.82,u)*smoothstep(0,.03,u)), transparent depthTest off, point size clamp(uPx*5/depth, 1, uPx*1.15) with uPx = pointPx(3)*dpr, frustumCulled false, preserveDrawingBuffer for deterministic captures. A parallax section HUD overlays four sections (01 Into the wave / 02 Depth / 03 Motion / 04 Beyond): huge outline numeral on the fast layer, title on the mid layer, tagline on the slow layer, with opacity/scale/blur keyed to scroll, plus a top progress hairline (scaleX), a bottom scroll hint fading out by 6% scroll, and a 36px spring cursor ring in mix-blend-difference with cursor:none. Layout is a 600vh scroll sequence with a sticky full-viewport stage and slow canvas parallax (y 0% -> -4%, scale 1.04 -> 1.18). Reduced motion freezes the wave clock (t = 0) while keeping the scroll dive; a ?t= query param captures a deterministic frame. compact mode swaps window scrolling for an internal overflow shell (overscroll-behavior contain); resize observer re-sizes renderer/camera; geometry, material, renderer, listeners, observer and the rAF loop are disposed on unmount.",
            states: { from: "barrel at rest with the wave rippling and hint visible at the top of the dive", to: "deep dive with the pointer pushing points back, section titles cascading past, the top hairline filling and the camera rolling" },
            cssProperties: ["relative full-bleed root, height 100vh (compact: 100%)", "600vh scroll sequence (600*var(--wt-vh)) with a sticky full-viewport stage", "canvas parallax wrapper (motion y/scale) behind the tunnel", "absolute parallax sections: outline numeral (34vw), title, tagline with opacity/scale/blur", "top progress hairline (scaleX), bottom scroll hint fading by 6%", "36px spring cursor ring with mix-blend-difference and cursor:none on the stage", "compact internal shell: overflow-y auto, overscroll-behavior contain, hidden scrollbar", "container queries tighten section sizes below 620px"],
            description: "A scroll-dive through a wave-tunnelled point cloud: 17,100 white Three.js points in rings that curl one revolution per tunnel length, rippled by sinusoids + noise in the vertex shader, with the camera inside the barrel, a lens-shifted vanishing point, pointer push-back, and a parallax section HUD over a 600vh dive.",
            libraries: ["react", "three", "framer-motion"],
            requirements: ["Three.js ShaderMaterial with custom GLSL vertex/fragment", "WebGL BufferGeometry with aIJ index attribute", "PerspectiveCamera with per-frame projectionMatrix lens shift", "requestAnimationFrame loop (THREE.Clock)", "ResizeObserver on the gl container", "Scroll listener on the internal shell (compact) or window (full)", "Pointer listeners on window feeding a lerped target + uMouseOn", "prefers-reduced-motion matchMedia (freezes wave clock, keeps scroll)", "framer-motion useMotionValue/useSpring/useTransform for parallax HUD", "React Router Link for the demo pill"]
        }
    },

    "spider-crawler": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), uses compact sizing." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "Show the Live Demo pill linking to /demo/spider-crawler." }
        ],
        vibeMeta: {
            behavior: "A cursor-following spider over a Wikipedia-style reference list. 8 legs use two-bone IK, tetrapod gait (A = L1,R2,L3,R4, B = R1,L2,R3,L4), seeded RNG, nearest word tracked by Y band. Body moves to pointer with critically damped velocity; scroll (wheel+keys+edge-follow) wraps scrollY keeping feet/tokens/glows/glitches aligned. Canvas FX renders glitch kinds with weights, spawn near crawler and on planted words, burst on pointerdown; glowing words decay. Three.js OrthographicCamera (0,720,0,1280,-10,10), LineSegments for legs, head plane+edge+dot, custom SVG arrow cursor shown after first pointermove, REDUCED motion supported.",
            states: { from: "resting on the reference grid", to: "crawling toward pointer, planting legs on words with glitch and glow" },
            cssProperties: ["relative full-bleed root with overflow:hidden, background:#000, cursor:none", "@import Outfit+JetBrains Mono", "stage/grid for 720x1280 logical view scaled via ResizeObserver", "FX and GL canvases layered (pointer-events:none)", "SVG cursor fixed, hidden until first pointermove"],
            description: "A spider that walks toward your pointer over a Wikipedia-style reference list, planting all eight legs on the words with glitch overlays and glowing text.",
            libraries: ["react", "three", "motion"],
            requirements: ["Three.js OrthographicCamera and LineSegments/Mesh materials", "2D Canvas 2D context for glitch FX", "ResizeObserver on root; toView uses root.getBoundingClientRect()", "Pointer/wheel/keydown listeners (wheel {passive:false} + preventDefault)", "requestAnimationFrame loop with dt, wrapScroll maintaining loopP", "prefers-reduced-motion matchMedia gating"]
        }
    },

    "light-beam-type": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), uses compact sizing (min-height 180px)." },
            { name: "text", type: "string", default: '"UI HUB"', description: "The word shown on the floor. Characters light up as the beam sweeps over them; spaces become gaps." },
            { name: "hint", type: "string", default: '"Hover"', description: "The hint word shown centered before the beam is aimed." }
        ],
        vibeMeta: {
            behavior: "A text animation on a pure black stage. A light fixture sits just above the top edge (ax = W*0.38, ay = -H*0.03); on pointer activity its lamp warms up (I += (want-I)*(1-exp(-(want?5:1.6)*dt))) and the beam drops from the fixture to an aim point with a cubic ease (P clamps 0..1 over 0.5s, Pe = ease(P) = 1-(1-P)^3). The aim point is a spring with weight: aimT.x = clamp(pointerX, uL-rx*0.25, uR+rx*0.25), aimT.y = uCy + clamp((pointerY-uCy)/(H*0.5),-1,1)*ry*0.7, integrated in 3 substeps (accel (aimT-aim)*60, damp exp(-9*h)) for a little overshoot. Letters are read from the DOM (.lbt-ch) with getBoundingClientRect; the row bounds give uL/uR/uW, and rx = clamp(uW*0.22, 70, 240), ry = rx*0.55. Each letter's light is g = (1 - hypot((cx-aimX)/rx,(cy-aimY)/ry))*1.5 clamped 0..1, then smoothstepped g*g*(3-2g) and scaled by Ie*reach where reach = clamp((Pe-0.75)/0.25,0,1) so letters only light once the beam reaches the floor. Per letter --g drives a color ramp of rgb and a four-layer text-shadow bloom (a crisp near-white core hugging the glyph plus progressively wider, dimmer blue halos) so the glow traces only the letters. The canvas draws a cone haze (linear gradient), 36 light streaks with per-streak jitter/flicker/edge falloff, 80 drifting dust motes that advance along the beam, and a radial glow at the fixture, all under globalCompositeOperation 'lighter'. The hint word hides (.lbt-on) while the pointer is active.",
            states: { from: "black stage with the breathing 'Hover' hint and dark letters", to: "the beam down at the pointer with the touched letters glowing blue-white and dust drifting in the cone" },
            cssProperties: ["relative full-bleed .lbt-stage, black background, min-height 480px (compact 180px), cursor crosshair, touch-action none, container-type inline-size", "@import Archivo + IBM Plex Mono", ".lbt-plane rotateX(56deg) rotateZ(6deg) perspective 1100px, clamp(2.6rem,14cqw,12rem)", ".lbt-ch --g variable driving rgb() color and a four-layer text-shadow bloom (near-white core + wide blue halos)", ".lbt-gap 0.34em inline gap", ".lbt-hint breathing hint fading via .lbt-on", ".lbt-canvas absolute inset 0, blur(0.5px), pointer-events none"],
            description: "A volumetric light beam drops from a fixture above the stage to your pointer and lights only the letters it touches — spring-weighted aim, cone haze, 36 flickering light streaks, 80 drifting dust motes, a warm-up flicker and a radial fixture glow over a pure black floor.",
            libraries: ["react"],
            requirements: ["2D Canvas 2D context (devicePixelRatio up to 2)", "requestAnimationFrame loop with dt clamped to 0.05s", "Pointer listeners (pointermove/pointerdown/pointerleave/pointercancel) on the stage", "ResizeObserver on the stage + window resize", "getBoundingClientRect per letter per frame to build the text row bounds", "CSS custom property --g written per letter for lighting", "globalCompositeOperation 'lighter' for additive beams and dust", "prefers-reduced-motion matchMedia (snaps aim, freezes flicker/motes and hint breathing, fast beam drop)"]
        }
    },

    "neon-rain": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), fills a compact card instead of a full viewport." },
            { name: "hint", type: "string", default: '"Move the cursor · click to pulse"', description: "Hint line shown briefly on mount." }
        ],
        vibeMeta: {
            behavior: "A single WebGL scene on a pure black (#000102) stage with one shared uniform block and additive blending (depthTest/depthWrite off). Three layers: (1) a full-screen floor-glow quad (PlaneGeometry 2x2, renderOrder 0) whose fragment shader reads gl_FragCoord to build neon-cyan columns — per-column height hh1 = (14 + 150*pow(h1(floor(x)),3)) * boost with slow sin flicker fl1, plus medium (floor(x/3)) and wide (floor(x/9)) height columns, a vertical falloff base = (0.72*exp(-b/34) + 0.3*exp(-b/95)) * bandNoise, a pointer glow band fm = exp(-((x-mx)/130)^2)*uActive and a click shockwave ring = exp(-((|x-pulseX| - age*380)/34)^2)*exp(-age*1.8); (2) ~175 instanced streaks (InstancedBufferGeometry from a 1x1 PlaneGeometry, renderOrder 1) that fall with head = mod(phase*travel + speed*uSc*uTime, travel) and a power(2.3) tail fading from vec3(0,.5,.72) to vec3(0,.92,1) with a white head; (3) ~900 additive Points sparkles (renderOrder 2) with a twinkle = 0.72 + 0.28*sin(uTime*7 + seed*40) and a palette of 5 neon blues/cyans. Streak/dot counts scale with area/(580*580) (streaks capped 900, dots capped 4000) and uSc = max(0.6, h/580) so the look matches the 580px reference. Pointer: everything pushed along sign(d.x) with exp(-|d|^2/r^2)*uActive (r = 150*uSc for streaks, *0.9 for dots) plus a velocity sway; the pointer is spring-smoothed each frame (k=140, damping 2*sqrt(k*0.6)*0.85, mass 0.6) and a pointerdown pulses the floor ring at that x. prefers-reduced-motion runs the clock at 0.2x.",
            states: { from: "black stage with a faint neon-cyan floor hum and the hint line", to: "a full neon downpour: 175 cyan streaks + 900 sparkles swirling away from the pointer over a pulsing floodlit floor" },
            cssProperties: ["position: relative full-bleed container, background #000102, overflow hidden, cursor crosshair, touch-action none", "opacity 0 -> 1 fade-in over 1.6s cubic-bezier(.22,1,.36,1) applied via an .nr-on class", "absolute inset-0 canvas sized by ResizeObserver on the container", "monospace .nr-hint line at top center fading in at 1.2s and out at 6s", "devicePixelRatio capped at 2"],
            description: "A neon downpour of additive light-trail rain over infinite depth: 175 glowing cyan streaks plus ~900 twinkling sparkles above a weighted neon-cyan floor that hums in flickering columns, with pointer swirl/repulsion, a spring-smoothed pointer and a click shockwave ring across the floor.",
            libraries: ["react", "three"],
            requirements: ["Three.js WebGLRenderer + ShaderMaterial with custom GLSL", "InstancedBufferGeometry + InstancedBufferAttribute for streaks, Points + BufferGeometry for sparkles", "AdditiveBlending with depthTest/depthWrite disabled", "ResizeObserver on the container (rebuilds geometry per resize)", "requestAnimationFrame render loop with capped delta", "pointermove / pointerdown / pointerleave / pointercancel listeners on the container with getBoundingClientRect-local coordinates", "spring-smoothed pointer integrator", "prefers-reduced-motion matchMedia (0.2x time scale)", "full dispose on unmount (cancel rAF, disconnect ResizeObserver, dispose geometries/materials/renderer)"]
        }
    },

    "violet-cascade": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), fills a compact card instead of a full viewport." },
            { name: "hint", type: "string", default: '"move · click"', description: "Hint line shown at the bottom." }
        ],
        vibeMeta: {
            behavior: "One Three.js scene with two additive point clouds plus a reflection plane, all driven by shared uniforms. A 14,000-point 'beam' (uFlow 1) and a 7,000-point 'ring' halo (uFlow 0) share one vertex/fragment shader. Per particle: seed = (angle, radialBiasedRadius, lifePhase, speed) where speed is (1 or 2)/2.88 so the loop is seamless. The beam's life = fract(phase + uTime*speed) makes particles fall from ringY (1.42) down by fall (1.35); its alpha = pow(1-life,1.5)*(.45+.55*twinkle) and color mixes hi vec3(.93,.85,1) to lo vec3(.36,.2,1) by smoothstep(0,.55,life). The ring is a near-static halo (life = phase*.035), full hi color, alpha = .55+.45*twinkle. Both apply a pointer repulsion f = exp(-dot(d,d)/.14)*uAct and push xy by normalize(d)*f*.38, and scale alpha by (1 + uPulse*.8 + f*1.2). gl_PointSize = aSize*uPx*(1+f*1.4)*(20/-mv.z) gives perspective sizing. The group tilts: rotation.x = tilt (.14) and parallax rotation.y toward pointer x and rotation.x toward pointer y, eased by .06. The pool mesh (PlaneGeometry 2.4x1.3 at y = poolY+0.35) is a fragment-shader field of vertical streaks: value-noise column pattern (col = p.x*48 + sin(t*9+uTime*2)*.8), smoothstep streak mask * upward env exp(-t*3.2), plus a bright surface band exp(-(t/.09)^2), an x envelope exp(-(|x|/.72)^4), a pointer glow mx = exp(-(p.x-uMouse.x)^2/.07)*uAct and a click pulse uPulse that decays (uPulse *= .04^dt). A second 2D canvas holds a quarter-scale drawImage of the WebGL frame, screen-blended and CSS-blurred into a bloom.",
            states: { from: "a violet ring of particles hovering above a faint reflective pool in a near-black stage", to: "a full violet cascade: the ring spins and particles stream down into the shimmering streak pool while the whole group tilts toward the pointer" },
            cssProperties: ["position: relative container, background #030305, overflow hidden, cursor crosshair, touch-action none", "1.4s ease-out opacity fade-in on mount applied via a vc-in keyframe", "two absolute inset-0 canvases (vc-gl WebGL, vc-glow 2D bloom)", "vc-glow uses mix-blend-mode screen, filter blur(14px) brightness(1.5), opacity .95", "centered uppercase letter-spaced .vc-hint line near the bottom", "devicePixelRatio capped at 2"],
            description: "A floating violet ring of 21,000 additive particles spins and cascades downward into a reflective pool of procedural light streaks, with pointer repulsion, a click pulse, parallax tilt toward the cursor and a CSS-blurred bloom pass.",
            libraries: ["react", "three"],
            requirements: ["Three.js WebGLRenderer + ShaderMaterial with custom GLSL (one shared particle shader + one pool shader)", "Points + BufferGeometry with custom aSeed (vec4) and aSize attributes", "PerspectiveCamera with fov derived per-resize from the visible extent", "AdditiveBlending with depthWrite disabled", "seeded deterministic RNG for particle layout", "ResizeObserver on the container + window resize (recomputes camera + bloom canvas)", "requestAnimationFrame render loop driven by THREE.Clock with capped delta", "second 2D canvas bloom (downscaled drawImage + CSS blur)", "pointermove / pointerdown / pointerleave / pointerup listeners on the container with getBoundingClientRect-local coordinates", "prefers-reduced-motion matchMedia (0.25x time scale)", "full dispose on unmount (cancel rAF, disconnect ResizeObserver, dispose geometries/materials/renderer)"]
        }
    },

    "pulse-lattice": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), fills a compact card instead of a full viewport." },
            { name: "hint", type: "string", default: '"Hover over the grid to wake it · drag to orbit · scroll / pinch to zoom · click for ripple · double-click to reset"', description: "Hint line shown briefly at the top." }
        ],
        vibeMeta: {
            behavior: "A single Three.js Mesh of hex-lattice ribbon edges. The grid is generated once: over extentX 80 and z from zFar -110 to zNear 60, hexagonal cells (hexR 1.6, horizontal step sqrt(3)*R, vertical step 1.5*R, odd rows offset) contribute their 6 edges, deduplicated by a rounded-coordinate Set, then each edge expands to a 4-vertex quad (aEnd = other endpoint, aCorner = (along 0/1, side ±1)) with an index buffer. One ShaderMaterial (additive, depthTest/depthWrite off, DoubleSide) does everything per frame. Vertex: displace both endpoints by height(xz) = uAmp*uPeak*exp(-r2/(2*uSigma^2)) - uDip*uDipDepth*exp(-r2/(2*uDipSigma^2)) plus up to 4 ripple rings (uRip arrived positions, expanding at uSpeed) using cos(x*0.8)*exp(-x^2/9)*exp(-age*0.8)/(1+0.07r); project both ends, build a screen-space normal, and offset by aCorner.y * a screen-space half-width lerped between uLine.x/uLine.y by clamp(14/dist); pass vH = wp.y/uPeak, vSide, and a distance fade vFade from uFade (+uShift). Fragment: t = clamp(vH*1.15 + uAmp*0.45), color purple->blue->cyan, alpha = (1-smoothstep(0.55,1,abs(vSide))) * vFade. The cover profile (ease/gauss) is retained. Interaction: hover ramps uAmp (0->1) with a short dip; the pointer casts onto the y=0 plane (Raycaster + Plane) to move uCenter (bump, lerped by follow 0.22) which drags the bulge under the cursor; dragging orbits yaw/pitch (rotSpeed 0.0055, clamped pitch -1.2..1.53), wheel/pinch scale R (clamped 8..60), a click spawns a ripple + speed boost, double-click/keys 0/t/u and the HUD set front/angle/top/under (goal/current orbit smoothed by damp 0.12). Camera sits at target + R*(sin yaw cos pitch, sin pitch, cos yaw cos pitch) looking at target [0,0.2,-16]; port fov widens on portrait.",
            states: { from: "a dormant violet hex grid on black with the hint and view HUD", to: "a woken lattice pulsing purple→cyan with the bulge tracking the pointer, orbiting and rippling on click" },
            cssProperties: ["position: relative full-bleed container, background #000, overflow hidden, cursor grab, touch-action none", "block full-size canvas (cursor grab / grabbing while dragging)", "absolute centered pill .pl-hud with blurred backdrop holding Front/Angle/Top/Under buttons", "absolute top-center .pl-hint line that fades out on first pointer move", "devicePixelRatio capped at 2"],
            description: "An interactive infinite hexagonal lattice of additive ribbon edges over black that breathes with a central bulge and a ring dip, tints purple→blue→cyan by height, and responds to hover, drag-orbit, zoom, click ripples and view presets.",
            libraries: ["react", "three"],
            requirements: ["Three.js WebGLRenderer + ShaderMaterial with custom GLSL", "procedurally built BufferGeometry: hex-edge lattice expanded to quads with aCorner/aEnd attributes and an index buffer", "screen-space ribbon expansion in the vertex shader (uses uRes in device pixels)", "Raycaster + Plane intersection to place the pointer bump on the y=0 floor", "Pointer Events with pointer capture + two-pointer pinch zoom", "orbit goal/current smoothing + MathUtils.clamp limits", "ResizeObserver on the container + window resize (recomputes camera aspect/fov and uRes)", "requestAnimationFrame render loop driven by THREE.Clock with capped delta", "prefers-reduced-motion matchMedia (drops the breathing term)", "full dispose on unmount (cancel rAF, disconnect ResizeObserver, dispose geometry/material/renderer, remove all listeners)"]
        }
    },

    "liquid-glass-orb": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the bottom interaction hint." },
            { name: "hintText", type: "string", default: '"move your cursor"', description: "Text for the interaction hint." },
            { name: "interactive", type: "boolean", default: "true", description: "Whether the pointer warps and lights the orb." }
        ],
        vibeMeta: {
            behavior: "A raw-WebGL fragment shader paints the full 500x500 field (glass dome + top-lit halo) on a near-black #01020a stage. The field is a five-layer warp loop (warp() adds sin/cos offsets of amplitude 0.62/fi for fi = 1..5) fed into a two-term interference field; the dome samples that field on a sphere normal (n.xy * 2.7 + (0,0.3)) and derives a numeric gradient (finite difference e = 0.02) that tilts the shaded normal, so the surface churns like liquid. Shading mixes a dark-to-blue gradient-lit dome by pow(diff,1.25), adds a fresnel blue rim and an iridescent thin-film sheen (cos of the field phase + N.L) weighted by the gradient magnitude, plus a white specular (exponent 22). The animation clock runs a seamless 5.76s loop (uA = t/DUR * 2PI) driving the warp layers and a traveling ripple term. The 500x500 buffer is contain-fitted to its stage by a ResizeObserver (largest axis-aligned square that fits — never cropped or stretched), so the full orb is always visible inside any preview box. The pointer (mouse and touch, scoped to the canvas) sets a target bump centre (px-250)/157 and -(py-232)/157 in orb space, eased by 0.2 per frame, and a hover amount eased by 0.09 that grows a gaussian bump (exp(-dd*5)) in the surface, adds a rippling specular catch and brightens the halo and rim; on pointer leave the hover eases back to rest.",
            states: { from: "a resting glass orb on near-black with a soft top-lit blue halo and slowly churning liquid refraction", to: "the pointer pressed into the surface as a soft bump with a rippling specular catch and a brightened halo" },
            cssProperties: ["relative full-bleed root, min-height 380px, background #01020a, overflow hidden, flex centered", "absolute inset-0 stage flex-centered", "block canvas, intrinsic 500x500 buffer, CSS contain-fitted to the stage by ResizeObserver (largest square, never cropped or stretched)", "touch-action none, crosshair cursor, and full mouse + touch pointer handling when interactive", "absolute bottom interaction hint, uppercase tracking, safe-area padding, pointer-events none", "requestAnimationFrame render loop with a seamless 5.76s clock"],
            description: "A raw-WebGL liquid glass orb: five stacked warp layers bend a warped-noise refraction field into a churning iridescent glass dome under a top-lit blue halo, and the pointer drags a soft gaussian bump through the surface that ripples the refraction and steers the light.",
            libraries: ["react"],
            requirements: ["Raw WebGL1 context (no library) with a vertex + fragment GLSL program", "custom fragment shader with a 5-iteration warp loop and finite-difference field gradient", "TRIANGLE_STRIP full-screen quad (attribute vec2 a)", "requestAnimationFrame loop with a seamless 5.76s clock", "Pointer Events (mouse + touch: pointermove/pointerleave/pointercancel plus touchmove/touchend/touchcancel, passive) scoped to the component canvas with getBoundingClientRect-local coordinates", "linear easing of the bump centre (0.2) and hover amount (0.09) per frame", "ResizeObserver contain-fits the 500x500 buffer inside the stage (largest axis-aligned square, never cropped or stretched)", "graceful 2D-canvas radial-gradient fallback when WebGL is unavailable", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, delete program, WEBGL_lose_context)"]
        }
    },

    "comet-trail": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the bottom interaction hint." },
            { name: "hintText", type: "string", default: '"Move to scatter the tail · click or tap for a shockwave"', description: "Text for the interaction hint." },
            { name: "interactive", type: "boolean", default: "true", description: "Whether the pointer scatters the tail/stars and clicks fire a shockwave." }
        ],
        vibeMeta: {
            behavior: "A single Canvas 2D scene on pure black, deterministic via a seeded mulberry32 RNG and periodic over a seamless 4.56 s loop (f = t * (1000/30), 152 frames). Painter order is stars → tail → head → cursor. Star field: ~805 stars in three depth layers (450/300/55) live in a periodic (u along drift, v across) field of length LU 860; per frame u = ((u0 + j*LU*t/DUR) % LU) - LU/2 and each star sits at (280 + u*SD + v*SP - FX.px*j*7, 280 + u*SD.y + v*SP.y - FX.py*j*7), so nearer layers (larger j, r and alpha) scroll faster (~190/380/570 px/s) and parallax more; twinkle alpha = a * (0.78 + 0.22*sin(2π*(k*t/DUR + ph))). Tail: 3200 dots plus 10 grey debris specks flow along a 34° axis (distance travelled u = (u0 + 2*LT*t/DUR) % LT, LT 547 → ~240 px/s); lateral Gaussian offset widens with distance (z*(2.4 + 0.075*u)) plus a per-dot sine wobble; colour is lerped through COLOR_STOPS from cyan (40,180,235) through (1,153,214)@90 to indigo (25,23,211)@330+, and dots fade in over the first 14 px. Head: fixed at (271,286), a radial gradient from white → cyan → deep blue → black drawn with globalCompositeOperation 'lighter', radius 72*(1 + 0.3*prox + 0.7*flare) so it swells near the pointer and flares on a click, plus a hard white core of radius 2.3*(1 + 0.6*flare). Interaction: the pointer (mouse or touch via Pointer Events) eases sx,sy toward a target (k = 1 - e^(-dt*12)) and a 0..1 activity (k = 1 - e^(-dt*5)) drives a 95 px repulsion with quadratic falloff (q² * 42) on both tail and stars and a ±(sx/W-0.5)*2 parallax; a click/tap pushes a shockwave {x,y,t0} onto FX.waves (max 5) so rings expand at 340 px/s, gaussian-shove nearby points (exp(-e²)*exp(-age*2.2)*34) for 1.6 s, and a small cyan ring cursor plus a dashed repulsion circle are stroked.",
            states: { from: "a resting blue comet on pure black with a still star field and a faint hint", to: "the pointer scattering the tail and stars within a soft radius, the head swelling, and a click firing an expanding cyan shockwave ring" },
            cssProperties: ["relative full-bleed root, min-height 380px, background #000, overflow hidden, flex centered", "absolute inset-0 stage flex-centered", "block canvas, intrinsic 560x560 buffer, CSS cover-fitted to the stage by ResizeObserver (scaled by the larger axis to fill the box edge-to-edge, overflow centred and cropped, never stretched)", "touch-action none and a hidden system cursor (a ring cursor is drawn when interactive)", "absolute bottom interaction hint, uppercase tracking, safe-area padding, pointer-events none, fades on first contact", "requestAnimationFrame render loop with a seamless 4.56s clock at 33.3 fps"],
            description: "A blue comet drifting through pure-black space: a fixed white head inside a wide additive cyan-to-deep-blue halo trails 3,200 distance-faded dots along a 34° axis, an 800-star three-layer field drifts and twinkles, the pointer scatters particles and stars within a soft 95px radius with parallax, and a click fires an expanding shockwave that flares the head.",
            libraries: ["react"],
            requirements: ["Canvas 2D context (no library)", "seeded deterministic RNG (mulberry32) for the star field and tail layout", "periodic, seamless 4.56s / 33.3 fps clock (152 frames)", "additive (globalCompositeOperation 'lighter') radial-gradient comet head", "per-frame gaussian repulsion + expanding click shockwaves over particles and stars", "Pointer Events (mouse + touch: pointermove/pointerdown/pointerleave/pointercancel) scoped to the component canvas with getBoundingClientRect-local coordinates", "eased pointer position and activity (1 - e^(-dt*12) / 1 - e^(-dt*5)) and canvas parallax", "ResizeObserver cover-fits the 560x560 buffer to the stage (scaled by the larger axis to fill the box edge-to-edge, overflow centred and cropped, never stretched)", "prefers-reduced-motion matchMedia (parks the loop clock; the scene still responds to the pointer)", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, clear the hint timeout)"]
        }
    },

    "moon-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), forges a smaller 1024x512 lunar texture for faster boot instead of the full 2048x1024." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the fading interaction hint." },
            { name: "hintText", type: "string", default: '"Drag to rotate the Moon 360° · scroll or double-tap to zoom · R to reset"', description: "Text for the interaction hint." }
        ],
        vibeMeta: {
            behavior: "Three stacked canvases fill the root: a 2D sky canvas (drifting Milky Way + twinkling three-depth starfield + occasional shooting star + vignette), a raw-WebGL1 canvas that raytraces the Moon sphere in a fragment shader, and a 2D overlay canvas that draws the dashed hover-feature outline. Boot forges a seeded (mulberry32 20261014) lunar texture on the CPU: a 2048x1024 (or 1024x512 compact) albedo/height/mare-mask pass with real near-side maria, ~60 named craters, 11,000 random craters and 8 bright ray systems, then bakes it to a Uint8Array (albedo, clampped nx/ny relief, mare mask) uploaded as an RGBA mipmapped texture. The GLSL sphere raytrace computes the body-space normal, samples the albedo/relief/mask, adds two octaves of level-of-detail cellular micro-craters on the sphere, applies Lommel-Seeliger shading with a bump-mapped normal, an opposition surge near full phase, earthshine on the night side and a warm/cool mare tint, plus a hover spotlight and pulsing rings that follow the cursor. The Moon plays real time-compressed motion (optical libration ±7.9°/±6.7°, a 150s phase cycle with earthshine, sky drift/parallactic roll ±14°, and a ±3% perigee-apogee size change); a trackball matrix U is stacked on top so drag spins it a full 360° with inertia. The pointer (mouse or touch) drags to spin, scrolls/pinches or double-taps to zoom 1x-3x, hover reads the nearest named feature (maria, craters, mountain ranges) and shows a label with lat/lon plus a dashed outline, and R/arrows rotate or reset.",
            states: { from: "a slowly librating, phase-cycling Moon in a still Milky Way while the lunar surface is forged (progress bar)", to: "a user-spun Moon with drag inertia and zoom, a cursor spotlight, and hover labels naming maria/craters with coordinates" },
            cssProperties: ["relative full-bleed root, min-height 380px, background #02030a, overflow hidden", "three absolute inset-0 full-size canvases (sky/gl/overlay), overlay pointer-events none", "touch-action none and grab/grabbing cursors, user-select none, dark color-scheme", "absolute glass hover label (blurred, bordered) with name / kind / coordinates, opacity transition", "centered loader with a progress track/bar (opacity transition, off class)", "absolute bottom interaction hint fading in/out, safe-area padding, pointer-events none", "requestAnimationFrame render loop (paused when document.hidden)"],
            description: "A photoreal, fully procedural Moon in a drifting Milky Way. A seeded CPU pass forges a 2048×1024 lunar surface (real near-side maria, ~60 named craters, 11k random craters, bright ray systems) and a raw-WebGL raytraced sphere renders it with Lommel-Seeliger shading, bump-mapped relief, level-of-detail micro-craters, earthshine on the night side and a cursor spotlight. Drag to spin it 360°, scroll to zoom, hover to read feature names and coordinates.",
            libraries: ["react"],
            requirements: ["Canvas 2D context for the sky/starfield and the overlay (no library)", "raw WebGL1 context (no library) with a vertex + fragment GLSL program for the raytraced sphere", "seeded deterministic RNG (mulberry32 20261014) for the maria/crater/ray tables and the 520-star field", "procedural 2048x1024 (or 1024x512 compact) lunar texture generated on the CPU and uploaded as an RGBA mipmapped texture (EXT_texture_filter_anisotropic when available)", "fragment-shader sphere raytrace with Lommel-Seeliger shading, bump-mapped relief, two cellular micro-crater LOD octaves and a hover spotlight", "optical-libration / phase / parallactic-roll motion plus a stacked trackball rotation matrix with drag inertia", "Pointer Events (mouse + touch: pointermove/pointerdown/pointerup/pointerleave/pointercancel) scoped to the component root with getBoundingClientRect-local coordinates", "wheel (passive: false) and double-tap zoom, keyboard (arrows/R) gated on pointer-over", "ResizeObserver resizes the canvases to the root and caps the device pixel ratio", "prefers-reduced-motion matchMedia (slows the clock, disables shooting stars)", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, clear hint timeouts, WEBGL_lose_context)"]
        }
    },

    "saturn-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "showHint", type: "boolean", default: "true", description: "Whether to show the fading interaction hint." },
            { name: "hintText", type: "string", default: '"move · drag · click"', description: "Text for the interaction hint." }
        ],
        vibeMeta: {
            behavior: "A single full-bleed 2D canvas holds a fixed 608x1080 stage. Boot seeds a deterministic LCG (a 256x256 value-noise lattice at seed 7, 340 twinkling stars at seed 42 and 15,000 ring particles at seed 2024 in C/B/A tone bands with Cassini and Encke gaps), precomputes per-pixel constants for a 2x-supersampled planet sprite (unit sphere x/y/z, limb-darkening + diffuse light term, edge alpha), then each frame draws the far ring half, an atmospheric glow, a black occluder disc, the CPU-raytraced planet sprite (differential-latitude spin, banded albedo, pale storm oval, dark spot, ring-shadow band, limb darkening), the near ring half with the planet's shadow cast on it, the equatorial moon (clipped behind the planet when far) and a drifting twinkling starfield. Ring opening (rho) and roll (theta) sweep on a 22s closed-form cycle, the pole tilt follows the ring (e = asin rho) and every motion term is closed-form so any time renders directly. The pointer offsets and rolls the whole scene, a drag adds a decaying spin boost, a click swells the ring/moon radii (burst), and the hint fades on first contact or after 6s.",
            states: { from: "a quietly rotating ringed planet and its moon under a still starfield, ring particles drifting at Keplerian speeds, the hint visible", to: "the pointer offsetting and rolling the scene, a drag boosting the spin, a click bursting the ring and moon outward" },
            cssProperties: ["relative full-bleed root, min-height 380px, background #000, overflow hidden, select-none, flex centered", "absolute inset-0 stage flex-centered", "block canvas, intrinsic 608x1080 buffer, CSS cover-fitted to the stage by ResizeObserver (scaled by the larger axis to fill the box edge-to-edge, overflow centred and cropped, never stretched)", "touch-action none and grab/grabbing cursors", "absolute bottom interaction hint, uppercase tracking, safe-area padding, pointer-events none, fades over 1.2s", "requestAnimationFrame render loop"],
            description: "A cinematic procedural Saturn rendered entirely in Canvas 2D — no WebGL, no libraries. A per-pixel CPU raytrace spins a true oblate sphere with differential rotation, banded albedo, a pale storm oval and a dark spot, limb-darkened and lit from a single direction, while 15,000 ring particles orbit at real Keplerian speeds across C/B/A tone bands with Cassini and Encke gaps, cast the planet's shadow and pass both behind and in front of the planet. A small moon circles on the equatorial plane under a drifting twinkling starfield. Move to offset and roll the scene, drag to boost the spin, click for a ring-sized burst — all closed-form and seekable, honouring prefers-reduced-motion.",
            libraries: ["react"],
            requirements: ["Canvas 2D context (no library)", "seeded deterministic LCG RNG (linear congruential 1664525/1013904223) for the noise lattice, starfield and ring particles", "precomputed per-pixel sphere constants and a CPU raytrace into an offscreen 2x planet sprite", "Keplerian differential ring orbit (w ~ r^-1.5) with C/B/A tone bands, Cassini and Encke gaps and the planet's shadow on the far ring", "closed-form seekable motion (ring opening/roll on a 22s cycle, differential spin, equatorial moon orbit)", "Pointer Events (mouse + touch: pointermove/pointerdown/pointerup/pointerleave/pointercancel) scoped to the component canvas with getBoundingClientRect-local coordinates and setPointerCapture", "ResizeObserver cover-fits the 608x1080 buffer to the stage (scaled by the larger axis to fill the box edge-to-edge, overflow centred and cropped, never stretched)", "prefers-reduced-motion matchMedia (parks the clock; the scene still draws a static pose)", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, clear the hint timeout)"]
        }
    },

    "mercury-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A single full-bleed WebGL canvas (three.js) holds one sphere and nothing else. Two textures are loaded from /assets/mercury-animation/ — a 2048x1024 equirectangular colour map (sRGB) and its grayscale relief (bump) map — and applied to a SphereGeometry(1,192,128) MeshStandardMaterial (map + bumpMap + emissiveMap, bumpScale 0.4, roughness 0.97, metalness 0, emissiveIntensity 0.1). A low sun from the upper left (DirectionalLight 1.25 at (-2.4,1.4,2.8) + AmbientLight 0.42) lights the crater relief and casts a soft shadow on the right limb. A thin blue-gold additive BackSide shell gives the rim glow, 170 twinkling glints (from a [lon,lat,brightness] crater-ray table) are added as children of the planet so they turn with it, and 2,400 background stars fill the field — both star and glint fields are additive point sprites with a twinkle/core+spike shader. The inner mesh spins on its own axis (one turn per 60s) while an outer group carries the user's world-space quaternion: drag in any direction to turn it 360 degrees on both axes with fading flick momentum, wheel or two-finger pinch zooms 0.6x to 2.2x, double-click resets, Space toggles pause. prefers-reduced-motion starts it paused.",
            states: { from: "a Mercury globe quietly spinning on its axis under a still starfield, its rayed craters glinting, the fading loader visible briefly while the textures load", to: "the user dragging the globe in any direction with momentum, zooming closer or further, double-clicking to snap back home, or pausing the spin with Space" },
            cssProperties: ["relative full-bleed root, width/height 100%, min-height 380px, background #03040a, overflow hidden, grab cursor", "absolute inset-0 block canvas, touch-action none, grabbing cursor while dragging", "absolute inset-0 centered monospace uppercase loader that fades out (opacity) once the planet is built", "requestAnimationFrame render loop"],
            description: "A realistic, endlessly spinning Mercury globe built with three.js on a full-bleed WebGL canvas — one sphere, nothing else. A photographic 2048x1024 equirectangular colour map and its relief (bump) map wrap a MeshStandardMaterial sphere lit by a single low sun from the upper left, edged with a thin blue-gold rim glow; 170 twinkling glints sit on the brightest crater rays as children of the planet so they turn with it, over 2,400 drifting background stars. Drag in any direction to turn it a full 360° on both axes with fading momentum, wheel or two-finger pinch to zoom 0.6x-2.2x, double-click to reset and Space to pause.",
            libraries: ["react", "three"],
            requirements: ["three.js (WebGLRenderer, Scene, PerspectiveCamera, SphereGeometry, MeshStandardMaterial, ShaderMaterial, Points, Texture, Quaternion)", "two asset textures served from /assets/mercury-animation/mercury_texture.jpg (2048x1024 colour, sRGB) and mercury_bump.jpg (2048x1024 relief, linear), each with max anisotropy", "an inlined 170-entry [lon,lat,brightness] crater-ray glint table mapped onto the sphere radius 1.004", "additive point-sprite shaders for 2,400 twinkling background stars and the 170 ray glints (twinkle from a per-point phase, core+4-point-spike falloff)", "world-space quaternion drag (premultiplied axis-angle on both axes) with fading flick momentum", "wheel and two-finger pinch zoom clamped 0.6x-2.2x, double-click reset to the home quaternion", "ResizeObserver drives renderer.setSize and camera aspect (planet ~60% of the shorter side)", "prefers-reduced-motion matchMedia (starts paused)", "Space toggles pause only while the pointer is over the canvas", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, dispose geometries/materials/textures, renderer.dispose + forceContextLoss)"]
        }
    },

    "neptune-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A single full-bleed raw-WebGL1 canvas raytraces one sphere over a procedural fragment shader — no textures, no libraries. The shader samples a domain-warped cloud deck in the planet frame: four twisting eddies (twist() curls the sampling coords around a point), two-phase differential zonal winds (equator lags, high latitudes run ahead, capped by a pair of flow-map phases), value-noise fbm3/fbm4 bands for the blue methane tone, gaussian latitude belts of bright cirrus, the Great Dark Spot (an elongated ellipse drifting west with bright companion clouds), and the faster southern Small Dark Spot. The sky behind is near-black with a faint nebula and a sparse twinkling star grid (parallax by pointer). A pointer-following light direction lights the disk (diffuse + limb + rim + inner atmosphere), the planet leans slightly toward the pointer, and hovering a storm eases an accelerating highlight (uHi) and shows a pill callout with its name. Drag in any direction to turn it 360 degrees via a re-orthonormalised 3x3 trackball with flick momentum, wheel or two-finger pinch zooms 0.7x to 1.8x, double-click resets, arrow keys turn and +/- zoom, 0 resets. prefers-reduced-motion freezes the flow.",
            states: { from: "Neptune quietly spinning under a still starfield, a slow parallax drift following the cursor, no callout visible", to: "the user dragging the planet in any direction with momentum, zooming 0.7x-1.8x, hovering a storm to reveal its named callout, or double-clicking / pressing 0 to snap back home" },
            cssProperties: ["relative full-bleed root, width/height 100%, min-height 380px, background #02040b, overflow hidden", "absolute inset-0 block canvas, touch-action none, default cursor (grab over the disk, grabbing while dragging)", "absolute pill callout (rounded-full, translucent panel, blurred) that fades in via opacity while hovering a storm", "absolute inset-0 centered WebGL fallback message (display flex)", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Neptune built on a raw WebGL1 fragment shader — one raytraced sphere, no textures, no libraries. Differential zonal winds band the blue methane deck (equator lags, high latitudes run ahead) while four domain-warped eddies twist the flow, bright cirrus belts brighten cloud tops, and the Great Dark Spot drifts west with bright companion clouds as the Small Dark Spot races south. A pointer-following light leans the planet toward the cursor with parallax stars behind. Drag in any direction to turn it a full 360° with fading momentum, wheel or two-finger pinch to zoom 0.7x-1.8x, double-click to reset, arrow keys to turn and +/- to zoom, and hover a storm for a named callout.",
            libraries: ["react"],
            requirements: ["raw WebGL1 (no three.js/gsap) — one full-screen triangle, a single fragment shader, and a mat3 'view -> planet' uniform", "hash13/hash12 value noise with fbm3 and fbm4 octave sums for the cloud deck, nebula and domain warp", "procedural planet frame: lat=asin(q.y), lon=atan(q.x,q.z) sampled after a re-orthonormalised 3x3 rotation (mul/tr/Rx/Ry/Rz/ortho + a glm column-major upload)", "twist() domain-warped eddies and two-phase differential zonal winds (wz = -0.009*cos(2*lat)+0.003*sin(9*lat))", "Great Dark Spot (drifting lat/lon ellipse + companion clouds) and a faster southern Small Dark Spot, both picked in JS with the same ell() maths for the hover callout", "pointer-following light (default [-0.55,0.42,0.72]) with lean + star parallax easing, hover highlight uniform (uHi) and a DOM pill label", "3x3 trackball drag with flick momentum, pointer-capture, two-finger pinch and wheel zoom clamped 0.7x-1.8x, double-click / key reset", "dynamic resolution guard: DPR-base * quality with a 2.4e6 px cap, dropping quality 0.8x if frames run slow", "ResizeObserver scopes sizing to the container; keyboard is guarded to fire only over the canvas", "full teardown on unmount (cancel rAF, disconnect ResizeObserver, remove listeners, WEBGL_lose_context)"]
        }
    },

    "pluto-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A single Canvas 2D software renderer — no WebGL, no libraries. A seeded CPU pass builds a 2048x1024 equirectangular surface: a warm/cool grey-white ice base, northern blue-grey patches, yellow-orange Lowell Regio and high-north terrain, greyish-pink southern blotches with red speckle, an equatorial dark-maculae belt, the reddish Cthulhu Macula (dark maroon -> brick red -> pinkish edge), a second dark patch, the bright pink-grey west lobe of Tombaugh Regio, and the cream Sputnik Planitia with worley convection cells and a blocky water-ice mountain zone along its west rim, all fractured along two axis lines. Pass 2 scatters ~4300 power-law impact craters (with ejecta, ice rims and floor shading) plus 260 brown rim pits. Pass 3 packs 5 bytes/texel (RGB + 2 slope bytes) and builds four mip levels. createRenderer pre-computes per-pixel view tables and raytraces the disc: mip + extra-tap texture fetch, slope bump against the sun direction, limb and haze, plus a thin bluish atmosphere ring and a background haze pass. Drag in any direction to turn it 360 degrees with a re-orthonormalised 3x3 trackball and flick inertia, double-click or 0 resets, arrow keys nudge, Space pauses. prefers-reduced-motion stops the auto-spin (still draggable). The software buffer is full-bleed (fills the container, disc centred on the shorter side, capped at 800px), and the whole loop is gated by an IntersectionObserver and the Page Visibility API, so the planet only rasterises while it is actually on screen.",
            states: { from: "a loading overlay counting through terrain generation, then Pluto spinning retrograde under a black sky with a faint bluish rim", to: "the user dragging the dwarf planet in any direction with momentum, double-clicking / pressing 0 to snap back home, or pausing the spin with Space" },
            cssProperties: ["relative flex-centred root, width/height 100%, min-height 380px, black background, overflow hidden", "a full-bleed software canvas that fills the container with the disc centred on the shorter side (pixel buffer capped at 800px per shorter edge) and rebuilt on an rAF-throttled ResizeObserver", "absolute hint line at the bottom that fades in then out", "absolute inset-0 loading overlay with a 220px progress track filled by generation progress", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Pluto rendered entirely in Canvas 2D — no WebGL, no libraries. A seeded CPU pass forges a 2048x1024 equirectangular surface (grey-white nitrogen-and-water ice, pink-grey southern blotches, the dark maculae belt, the reddish Cthulhu Macula and the cream Sputnik Planitia with its convection cells and blocky water-ice mountains), then scatters thousands of power-law impact craters and packs a level-of-detail mip chain. A software sphere renderer raytraces the disc per pixel with slope-based relief, a single sun, limb shading and a thin bluish atmosphere haze. Drag in any direction to turn it a full 360° (Pluto's real retrograde spin), flick for momentum, double-click or 0 to reset, arrow keys to nudge and Space to pause.",
            libraries: ["react"],
            requirements: ["Canvas 2D context (no WebGL, no three.js/gsap)", "seeded mulberry32 RNG + permuted 3D gradient value noise with fbm and hash3/worley helpers", "equirectangular terrain generator (async, yielding every 32 rows / 256 craters, cancellable) with named ellipsoidal regions (Sputnik Planitia, Tombaugh Regio west lobe, Cthulhu Macula, Lowell Regio, a dark macula)", "software sphere renderer with per-pixel precomputed view tables (u/v, light elevation/azimuth, coverage, haze), a 4-level mip chain and extra u-taps at the poles/limb", "slope-bump lighting from the packed gradient bytes plus limb, ambient and a bluish atmosphere haze pass", "3x3 trackball drag (mul/ortho/turn) with flick inertia, pointer-capture, double-click / key reset", "full-bleed render buffer that fills the container (disc centred on the shorter side, capped at 800px), rebuilt on an rAF-throttled ResizeObserver; pointer maths use getBoundingClientRect", "prefers-reduced-motion matchMedia (stops the auto-spin; still draggable)", "Space toggles pause only while the pointer is over the canvas", "IntersectionObserver + Page Visibility gate: rendering pauses off-screen or when the tab is hidden, and the one-time terrain build is deferred and paused until the box is visible", "full teardown on unmount (cancel rAFs, disconnect ResizeObserver + IntersectionObserver, clear hint/loading timers, remove listeners, abort an in-flight generation)"]
        }
    },

    "venus-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A single Canvas 2D software renderer — no WebGL, no libraries. A seeded CPU pass builds a 1024x512 equirectangular surface: dark umber/orange/gold/pale-yellow volcanic plains driven by layered value-noise fbm (warped fbm, a cubed ridge term and a low-frequency term), real Magellan highlands drawn as angular-radius ellipses on the sphere (Lakshmi Planum / Ishtar Terra, Maxwell Montes, the Aphrodite Terra spans, Thetis Regio, Alpha / Beta / Atla Regio, Artemis), a fine radar speckle, plus named volcanoes and craters stamped as radial profiles (Maat Mons, Sapas Mons, Ozza Mons, Sif Mons, Rhea Mons, Theia Mons, Idunn Mons, the Mead and Cleopatra craters), 80 random impact craters and 45 shield domes. The colours come from a 256-entry ramp LUT (dark umber -> orange -> gold -> pale yellow). buildMap pre-computes per-pixel sphere tables (u/v, latitude, sun shade, rim glow, alpha coverage) for the current tilt; retilt() refreshes them when the camera tilts. renderSphere does a bilinear texture fetch per disc pixel and applies the shade + orange atmospheric limb. drawFrame paints the near-black sky, twinkling stars, a radial orange glow, then blits the disc scaled by zoom. Drag in any direction to turn it with a flick (yaw += momentum, decaying 0.94/frame) and vertical tilt clamped to +/-1.45 rad, wheel or two-finger pinch zooms 0.5x-2.2x, +/- keys or the on-screen buttons zoom, and hovering + i/e toggles an inspect probe that reports lat/lon and the nearest named feature/highland. prefers-reduced-motion stops the auto-spin (still draggable). The whole loop is gated by an IntersectionObserver and the Page Visibility API, the one-time texture build is deferred and yields until on screen, and the raster is capped at ~40fps.",
            states: { from: "a loading overlay ('Forming Venus surface…') counting through the texture build, then Venus spinning right-to-left under a black sky with a faint orange glow and a soft atmospheric limb", to: "the user dragging the planet in any direction with momentum, zooming 0.5x-2.2x with the wheel / pinch / buttons, or hovering and pressing i to probe the surface for its real Venusian geography" },
            cssProperties: ["relative flex-centred root, width/height 100%, min-height 380px, near-black #02030a background, overflow hidden", "an absolute full-bleed canvas sized to the container (DPR capped at 2) whose disc buffer follows the container's shorter side (capped at 560px)", "absolute tooltip probe (monospace, translucent panel, bordered) shown while inspecting", "absolute bottom-right stacked circular +/- zoom buttons", "absolute inset-0 loading overlay that fades out", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Venus rendered entirely in Canvas 2D — no WebGL, no libraries. A seeded CPU pass forges a 1024x512 equirectangular surface (dark umber volcanic plains, the orange-gold highlands of Ishtar Terra / Lakshmi Planum, Maxwell Montes, the Aphrodite Terra spans, Thetis Regio, Alpha / Beta / Atla Regio and Artemis, plus named volcanoes and craters — Maat Mons, Sapas Mons, Ozza Mons, Sif Mons, Rhea Mons, Theia Mons, Idunn Mons, the Mead and Cleopatra craters — over scattered impact craters, shield domes and a fine radar speckle). A per-pixel software sphere pass maps the texture with bilinear sampling, a single directional sun, a soft terminator and a thin atmospheric limb glow. Drag in any direction to turn it, flick for momentum, wheel or two-finger pinch to zoom 0.5x-2.2x, +/- keys or the on-screen buttons to zoom, and press i to probe the surface for its real Magellan geography.",
            libraries: ["react"],
            requirements: ["Canvas 2D context (no WebGL, no three.js/gsap)", "seeded LCG RNG + 3D value noise with fbm, imul-hash H3, plus an ll() lat/lon -> unit-vector helper", "equirectangular texture generator (async, yielding every 16 rows, cancellable): layered warped fbm + cubed ridge + low-frequency term, angular-radius highland ellipses, radar speckle, and radial-profile volcanoes/impact craters/shield domes", "256-entry colour-ramp LUT (dark umber -> orange -> gold -> pale yellow)", "per-pixel software sphere mapping tables (u, v, latitude, sun shade, rim glow, alpha coverage) built once per tilt; retilt() refreshes on tilt change; renderSphere does a bilinear fetch + shade + orange limb glow", "a fixed 1024x512 texture blitted onto a container-sized canvas with a twinkling starfield and a radial orange glow", "trackball drag (yaw + tilt, tilt clamped +/-1.45) with a 0.94/frame flick, pointer-capture, wheel + two-finger pinch zoom clamped 0.5x-2.2x, +/- keys, on-screen buttons", "render disc buffer sized to the container's shorter side (capped at 560px) on an rAF-throttled ResizeObserver; pointer maths use getBoundingClientRect", "prefers-reduced-motion matchMedia (stops the auto-spin; still draggable)", "inspect probe (hover + i / Escape) that maps the hovered disc pixel back to lat/lon and the nearest named feature or highland", "IntersectionObserver + Page Visibility gate: rendering pauses off-screen or when the tab is hidden, and the one-time texture build is deferred and paused until the box is visible; the raster is capped at ~40fps", "full teardown on unmount (cancel rAFs, disconnect ResizeObserver + IntersectionObserver, clear the loading timer, remove listeners, abort an in-flight build)"]
        }
    },

    "uranus-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A full-bleed raw-WebGL1 fragment shader raytraces one sphere over a procedural atmosphere — no textures, no libraries. The shader samples a value-noise fbm/domain-warped cloud deck in the planet frame: broad soft belts plus fine latitude streaks, a slightly greener equator and bluer mid latitudes, a bright polar haze cap that is stronger on the sunlit pole, two crossfading methane cloud-streak samples that keep evolving, a thin high-altitude haze drifting a little faster than the belts, and the planet's faint 13-ring system (a dusty inner band, six narrow bright rings, the hair-thin epsilon (e) ring and a field of tiny twinkling ring particles) drawn as a procedural rotated-plane pass whose bands also cast soft shadow stripes back onto the cloud tops. A second 2D overlay canvas draws the inspect legend and a live probe. Drag in any direction to turn the planet through any angle via the same orientation trackball as the reference (planet frame U/V/pole A, re-orthonormalised after every rotation) with flick momentum, and double-click / r resets. Hovering the canvas enables the keyboard: i toggles inspect (spin-axis dashes, the pole marker and a readout of the hovered latitude/longitude or ring name), Space pauses, Escape clears, arrow keys nudge and r resets. prefers-reduced-motion starts it paused. The render loop is gated by an IntersectionObserver and the Page Visibility API so an off-screen tile never burns the GPU.",
            states: { from: "Uranus quietly spinning on its tilted axis under a black sky, its rings hazy and faint, no legend or probe visible", to: "the user dragging the planet through any angle with momentum, double-clicking / pressing r to snap back home, or hovering + pressing i to reveal the spin axis and probe the atmosphere or a ring by name" },
            cssProperties: ["relative full-bleed root, width/height 100%, min-height 380px, background #020407, overflow hidden, monospace", "two absolute inset-0 block canvases: the WebGL layer (grab/grabbing cursor, touch-action none) under a pointer-events-none 2D overlay", "absolute top-right inspect legend of rounded chips (hidden until .inspect), each with a small coloured dot", "absolute tooltip (monospace, translucent panel, blurred, bordered) shown while inspecting", "absolute inset-0 centered WebGL fallback message (display flex via the .nogl root class)", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Uranus rendered by a single raw-WebGL1 fragment shader — one raytraced sphere, no textures, no libraries. An fbm/domain-warped methane atmosphere gives broad soft belts with fine latitude streaks, a slightly greener equator and bluer mid latitudes, a bright polar haze cap (stronger on the sunlit pole), evolving methane cloud streaks and a thin high-altitude haze drifting a little faster than the belts. The planet's faint 13-ring system is drawn procedurally too — a dusty inner band, six narrow bright rings, the hair-thin epsilon ring and a field of tiny twinkling ring particles — and its bands cast soft shadows onto the cloud tops. Drag in any direction to turn it through any angle, flick for momentum, double-click or r to reset, arrow keys to nudge and Space to pause, and press i to reveal the spin axis, the pole marker and a live latitude/longitude or ring-name probe.",
            libraries: ["react"],
            requirements: ["raw WebGL1 (no three.js/gsap) — one full-screen triangle, a single fragment shader, and uU/uV/uA 'planet frame in view space' uniforms", "h21/h31 value noise with a 4-octave fbm and an ln() narrow-ring helper", "procedural planet frame (uU/uV/uA) raytraced in the shader: broad belts + fine latitude streaks, greener equator / bluer mid latitudes, a pole haze cap brighter on the sunlit pole, two crossfading methane streak samples and a faster thin high-altitude haze", "ringLayers(rr) profile (dusty band mask, six narrow rings via ln(), a hair-thin epsilon ring) plus a per-cell ring-particle pass with twinkle, and the ring bands casting shadow stripes onto the cloud tops", "orientation trackball (planet frame U/V/pole A with re-orthonormalisation) driven by drag in any direction with flick momentum", "pointer maths use getBoundingClientRect-local coordinates; drag uses pointer capture", "DPR capped at 2 with a 3.2e6 px budget; sized from the container with a ResizeObserver (the window resize became a ResizeObserver on the root)", "keyboard (i / Space / Escape / arrows / r) gated on pointer-over so page keys are never hijacked", "prefers-reduced-motion matchMedia (starts paused; still draggable)", "IntersectionObserver + Page Visibility gate: rendering pauses off-screen or when the tab is hidden", "full teardown on unmount (cancel rAF, disconnect ResizeObserver + IntersectionObserver, remove listeners, deleteProgram/deleteShader/deleteBuffer; never loseContext)"]
        }
    },

    "mars-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." },
            { name: "compact", type: "boolean", default: "false", description: "When true (library preview), forges a smaller 1024x512 surface instead of the full 2048x1024 for faster boot." }
        ],
        vibeMeta: {
            behavior: "A fully procedural, endlessly rotating Mars rendered entirely in Canvas 2D — no WebGL, no libraries. A seeded CPU pass forges a seamless equirectangular surface in slices (broad albedo features like Syrtis Major, Acidalia Planitia and the Mare belts; the bright Hellas and Argyre basins; the Tharsis bulge with Olympus Mons and the Ascraeus/Pavonis/Arsia group; the Valles Marineris, Ius Chasma, Kasei Valles and Noctis Labyrinthus canyons; the spiral-capped polar ice caps; the 71°N rings; plus ~2,300 power-law craters with ejecta rays and wind streaks) packed into albedo / east-north slope / dust-hue / cloud channels at 2048x1024, then raytraces the disc per pixel with bump-mapped relief, a dust-laned Milky Way behind it, twinkling stars, a dusty-orange limb glow and two moons (Phobos and Deimos) that circle in front and behind. Drag in any direction to turn the planet via a three-vector trackball (north axis + lon0 + east, re-projected after every rotation) with flick momentum, and double-click / r resets. Hovering the canvas enables the keyboard: i toggles inspect (rotation axis, dashed graticule, orbit ellipses and a probe that names the hovered feature, canyon, crater or moon with its latitude/longitude), Space pauses, Escape clears, arrow keys nudge and r resets. A Sun slider re-lights the whole scene. prefers-reduced-motion starts it paused. Rendering is gated by an IntersectionObserver and the Page Visibility API so an off-screen tile never burns CPU, and it auto-drops to a coarser level-of-detail if a frame runs long.",
            states: { from: "Mars quietly spinning under a deep-space Milky Way, its rust-red disc, polar caps and two moons visible, no legend or probe", to: "the user dragging the planet through any angle with momentum, double-clicking / pressing r to snap back home, sliding the Sun to re-light the scene, or hovering + pressing i to reveal the axis, graticule, orbits and a live probe that names the hovered geography" },
            cssProperties: ["relative flex-centred root, width/height 100%, min-height 380px, #04040a background, overflow hidden, monospace", "a full-bleed block canvas that fills the container with the disc centred on the shorter side (grab/grabbing cursor, touch-action none, dual-axis mask-image fade at the edges; DPR capped at 2, uniform backing-store scale, shorter edge 360–900px)", "absolute bottom-left Sun slider panel (translucent panel, blurred backdrop, accented range input)", "absolute top-right inspect legend of rounded chips (hidden until .inspect), each with a small coloured dot", "absolute tooltip probe (monospace, translucent panel, bordered) shown while inspecting", "absolute inset-0 'Forming Mars NN%' boot overlay that hides once the texture finishes", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Mars rendered entirely in Canvas 2D — no WebGL, no libraries. A seeded CPU pass forges a seamless equirectangular surface (the broad albedo features of Syrtis Major, Acidalia Planitia and the Mare belts; the bright Hellas and Argyre basins; the Tharsis bulge and Olympus Mons; the Valles Marineris and Kasei Valles canyons; the spiral-capped polar ice caps; ~2,300 power-law craters with ejecta rays and wind streaks) and raytraces the disc per pixel with bump-mapped relief, a dust-laned Milky Way behind it and two moons. Drag in any direction to turn the planet, flick for momentum, double-click or r to reset, arrow keys to nudge and Space to pause. A Sun slider re-lights the scene, and pressing i reveals the rotation axis, a graticule and a live probe that names the hovered feature, canyon, crater or moon.",
            libraries: ["react"],
            requirements: ["Canvas 2D context only (no WebGL, no three.js/gsap) — one offscreen disc buffer per level-of-detail plus the visible canvas", "seeded mulberry32 RNG + 3D Perlin value noise with fbm, plus unit()/cross()/dot()/norm() vector helpers", "an 8192-entry colour-ramp LUT (256 albedo x 32 dust-hue steps, grey basalt -> red -> yellow ochre)", "an async (generator) surface texture build in short 14ms slices so the page never freezes: a 1024x512 broad-feature pass (domain-warped fbm, angular-radius dark/bright feature blobs, volcano bumps, canyon trenches, polar caps, 71°N rings, cloud ridges) resampled to 2048x1024 with fine grain, then ~2,300 power-law craters with ejecta rays and wind streaks, then east/north slope quantisation + baked ambient occlusion", "per-pixel sphere map sets (px/py/pz + light-dependent qx/qy/qz, PL, haze, cloud-shade, uB, EL, NL, vRow, cRow) built once per size; orient() refreshes only while the user turns the planet; renderPlanet does a horizontal-wrap texture fetch + bump-shaded diffuse + cloud + haze, then putImageData", "a hand-built background canvas: a dust-laned Milky Way band (additive radial gradients), dark dust lanes, 560 multi-tint stars with glow and ~70 twinklers, rebuilt on resize", "orientation trackball (north axis AX + lon0 XP + east YP, re-projected after every rotation) driven by drag in any direction with exponential flick momentum, pointer capture, double-click / r to reset", "two moons (Phobos, Deimos) drawn as lit radial-gradient discs that pass in front of and behind the planet along dashed orbit ellipses", "full-bleed canvas that fills the container (disc centred on the shorter side) at a uniform DPR-capped scale on a rAF-throttled ResizeObserver (the window resize became a ResizeObserver on the root); pointer maths use getBoundingClientRect and scale to the backing store per axis", "adaptive level-of-detail: drops to a coarser map set if frames run long, and renders the coarse set while dragging", "a re-lightable Sun slider (light-set refresh across both map sets)", "inspect probe (hover + i / Escape) that names the hovered named feature, canyon or crater, or one of the two moons, with latitude/longitude and a drawn graticule + axis", "keyboard (i / Space / Escape / arrows / r) gated on pointer-over so page keys are never hijacked", "prefers-reduced-motion matchMedia (starts paused; still draggable)", "IntersectionObserver + Page Visibility gate: rendering pauses off-screen or when the tab is hidden", "full teardown on unmount (cancel rAF, disconnect ResizeObserver + IntersectionObserver, clear the boot timer, remove all canvas / Sun-slider / window-keyboard listeners)"]
        }
    },

    "jupiter-animation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional class applied to the root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for the root container." }
        ],
        vibeMeta: {
            behavior: "A two-pass raw-WebGL1 pipeline — no textures, no libraries. A bake fragment shader paints a 2048x1024 equirectangular surface into an FBO in 16 scissored strips (one strip per frame, so the page never stalls): a latitude colour palette (30 stops, south pole to north pole) sampled from a 1024x1 texture unit, domain-warped by two fbm stages into zones and belts, with turbulence strength driven by the Great Red Spot's longitudes; popcorn convective cells brighten the zones, diagonal festoons and dark blue-grey hot spots sit on the equatorial belt edge, a polar haze cools the poles, the swirling Great Red Spot is drawn with a white collar and a dark core, and 56 seeded ovals/dots (white ovals, brown dots and a ringed oval around the Great Belt Arc) are stamped via per-oval uniforms. A second raytraced sphere shader samples the baked map on the fly: a sparse star field, a warm horizon haze, a single sun with limb shading, a warm and a cool limb glow and a soft edge alpha. Drag in any direction to turn the planet via a tilt/yaw trackball with flick momentum, wheel or two-finger pinch zooms 0.5x-2.4x, double-click resets, and Space pauses. prefers-reduced-motion starts it paused. The render loop is gated by an IntersectionObserver and the Page Visibility API so an off-screen tile never burns the GPU.",
            states: { from: "Jupiter quietly spinning on a black sky, its zones/belts, festoons and the Great Red Spot visible, no drag", to: "the user dragging the planet in any direction with momentum, zooming 0.5x-2.4x with the wheel / pinch, double-clicking to snap back home, or pausing the spin with Space" },
            cssProperties: ["relative full-bleed root, width/height 100%, min-height 380px, background #020203, overflow hidden", "absolute inset-0 block canvas, touch-action none, cursor grab / grabbing while dragging", "absolute inset-0 centered WebGL fallback message (display flex via the .nogl root class)", "requestAnimationFrame render loop"],
            description: "A fully procedural, endlessly rotating Jupiter rendered by a two-pass raw-WebGL1 pipeline — no textures, no libraries. A bake shader paints a 2048x1024 equirectangular surface in 16 scissored strips so the page never stalls: a latitude colour palette warped by two stages of fbm domain warp, zone/belt turbulence tied to the Great Red Spot's longitudes, popcorn convective cells in the bright zones, diagonal festoons and dark blue-grey hot spots on the equatorial belt edge, a polar haze, the swirling Great Red Spot itself, plus 56 seeded small ovals and dots (white ovals, brown dots and a ringed oval around the Great Belt Arc). A second raytraced sphere shader samples that baked map with a single sun, limb shading, a warm and a cool limb glow and a sparse star field. Drag in any direction to turn the planet, flick for momentum, wheel or two-finger pinch to zoom 0.5x-2.4x, double-click to reset and Space to pause.",
            libraries: ["react"],
            requirements: ["raw WebGL1 (no three.js/gsap) — two programs (a bake shader and a raytraced-sphere shader) sharing one full-screen quad", "hash/vn value noise with a 4-octave fbm, a wrapped-angle helper wr() and an embedding emb() for the domain warp", "a latitude colour palette (30 stops, south pole to north pole) baked into a 1024x1 texture on unit 1 and sampled by the bake shader", "an FBO-backed 2048x1024 surface bake painted in 16 scissored strips (one per frame) so the page never stalls", "bake-stage maths: two fbm domain-warp passes (broad meanders + fine folds), turbulence banded by the Great Red Spot longitudes, popcorn cells, festoons, hot spots, polar haze, the Great Red Spot (spiral swirls + white collar) and 56 seeded ovals/dots passed as vec4/vec2 uniform arrays", "raytraced sphere sampling the baked map on unit 0: roll/tilt rotation, a single sun with limb shading, warm + cool limb glows, a warm horizon haze and a sparse star field", "trackball drag (yaw + tilt, tilt clamped +/-PI/2) with a 0.94/frame flick, pointer-capture, wheel + two-finger pinch zoom clamped 0.5x-2.4x, double-click reset", "sizing from the container box with a DPR cap and a 1.6e6 px budget, rebuilt on a rAF-throttled ResizeObserver (the window resize became a ResizeObserver on the root)", "prefers-reduced-motion matchMedia (stops the auto-spin; still draggable)", "Space toggles pause only while the pointer is over the canvas", "IntersectionObserver + Page Visibility gate: rendering pauses off-screen or when the tab is hidden, and the one-time strip bake is deferred and paused until the box is visible", "full teardown on unmount (cancel rAF, disconnect ResizeObserver + IntersectionObserver, remove listeners, deleteProgram/deleteShader/deleteBuffer/deleteTexture/deleteFramebuffer; never loseContext)"]
        }
    },


    "mesh-text-hover": {
        props: [
            { name: "text", type: "string", default: '"HOVER"', description: "Text content rendered onto the WebGL mesh surface." },
            { name: "color", type: "string", default: '"#ffffff"', description: "Base fill color for typography vertices." },
            { name: "colorSplit", type: "boolean", default: "true", description: "Whether to enable chromatic RGB color splitting on displacement." },
            { name: "customColors", type: "string[]", default: '["#ff40c0", "#40ff80", "#00f0ff"]', description: "Custom vertex accent colors during pointer distortion." },
            { name: "force", type: "number", default: "18", description: "Displacement force applied to mesh vertices near cursor." }
        ],
        vibeMeta: {
            behavior: "An interactive WebGL mesh text effect that deforms typography vertices based on pointer proximity and cursor velocity. Features dynamic vertex displacement, chromatic RGB channel splitting, and smooth spring-back relaxation.",
            states: { from: "flat typography grid", to: "rippling 3D mesh surface with chromatic distortion" },
            cssProperties: ["webgl", "canvas", "vertex-shader", "chromatic-aberration"],
            description: "Interactive WebGL2 mesh text component that distorts text geometry dynamically on pointer hover with chromatic RGB color splits.",
            libraries: ["react"],
            requirements: ["WebGL2 context", "Vertex and fragment shaders", "Pointer velocity tracking", "Spring physics relaxation"]
        }
    },
    "pixel-drift": {
        props: [
            { name: "text", type: "string", default: '"UI HUB"', description: "Typography string rasterized into interactive particles." },
            { name: "colors", type: "string[]", default: '["#FFFFFF", "#F9731A", "#3D5CFF"]', description: "Palette used to tint generated particle pixels." },
            { name: "fontSize", type: "number", default: "90", description: "Rendered font size in pixels." },
            { name: "particleSize", type: "number", default: "10", description: "Dimensions of individual square pixel particles." },
            { name: "particleCount", type: "number", default: "45", description: "Density multiplier for pixel sampling." },
            { name: "mouseEnabled", type: "boolean", default: "true", description: "Enables interactive cursor repulsion physics." },
            { name: "mouseRadius", type: "number", default: "65", description: "Radius around cursor that exerts repulsive force." },
            { name: "mouseForce", type: "number", default: "25", description: "Strength of particle displacement away from cursor." }
        ],
        vibeMeta: {
            behavior: "A canvas-driven particle text component where characters assemble from scattered colored pixels on entry. When hovered, nearby particles repel with physics velocity, drifting away and smoothly recombining into legible text.",
            states: { from: "dispersed particle cloud", to: "solid typography that scatters under cursor repulsion" },
            cssProperties: ["canvas", "requestAnimationFrame", "particle-physics"],
            description: "Interactive particle text assembly and cursor repulsion effect that dissolves typography into drifting colored pixels on hover.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Offscreen glyph rasterization", "Verlet or Euler particle integration", "Cursor collision detection"]
        }
    },
    "random-letter-swap": {
        props: [
            { name: "label", type: "string", default: '"LETTER SWAP"', description: "Target typography string to display." },
            { name: "mode", type: '"pingpong" | "forward" | "loop"', default: '"pingpong"', description: "Playback cycle mode for character shuffling." },
            { name: "reverse", type: "boolean", default: "false", description: "Reverses stagger animation order across characters." },
            { name: "staggerDuration", type: "number", default: "0.08", description: "Delay in seconds between adjacent character animations." },
            { name: "color", type: "string", default: '"#FFFFFF"', description: "Text color for rendered letters." }
        ],
        vibeMeta: {
            behavior: "A kinetic typography micro-interaction that rapidly cycles through randomized character sequences before settling into the final word. Staggered timing cascades across letters for an energetic cipher resolve.",
            states: { from: "random scrambling letters", to: "resolved readable text label" },
            cssProperties: ["framer-motion", "spring physics", "inline-flex"],
            description: "Kinetic typography micro-interaction that rapidly cycles random characters before resolving to the target label.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Random character pool generator", "Staggered spring timeline"]
        }
    },
    "rolling-letters": {
        props: [
            { name: "text", type: "string", default: '"UI HUB"', description: "Text content split into rolling character reels." },
            { name: "color", type: "string", default: '"#ffffff"', description: "Color of the rendered rolling text." },
            { name: "startFrom", type: '"top" | "bottom"', default: '"bottom"', description: "Vertical entry direction for rotating characters." },
            { name: "staggerFrom", type: '"first" | "last" | "center"', default: '"center"', description: "Origin point of the stagger delay cascade." }
        ],
        vibeMeta: {
            behavior: "A cascading typography reveal powered by GSAP. Each character is duplicated in a vertical reel mask, sliding vertically along the Y-axis with configurable stagger origins from the center outward.",
            states: { from: "letters masked off-screen", to: "characters rolled vertically into view" },
            cssProperties: ["gsap", "overflow-hidden", "transform3d"],
            description: "Dynamic cascading typography component that rolls letters sequentially vertically into view using GSAP timelines.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP timeline", "Overflow-masked character columns", "Stagger origin calculation"]
        }
    },
    "scramble-text": {
        props: [
            { name: "words", type: "string", default: '"SCRAMBLE TEXT"', description: "Headline text to decrypt and reveal." },
            { name: "color", type: "string", default: '"#ffffff"', description: "Color of the final decoded characters." },
            { name: "duration", type: "number", default: "2", description: "Duration in seconds of the decryption sequence." },
            { name: "speed", type: "number", default: "0.05", description: "Interval in seconds between random glyph cycles." }
        ],
        vibeMeta: {
            behavior: "A kinetic typography glitch reveal that cycles through encrypted cipher glyphs and symbol characters before progressively locking in the final text. Features hover-triggered re-scramble and cursor diffusion.",
            states: { from: "encrypted cipher symbols", to: "stabilized readable headline" },
            cssProperties: ["monospace", "requestAnimationFrame", "text-shadow"],
            description: "Kinetic typography glitch reveal that cycles through encrypted cipher glyphs before decoding into readable text.",
            libraries: ["react"],
            requirements: ["Symbol character pool", "Progressive resolve timer", "Font metrics matching"]
        }
    },
    "scroll-text-highlight": {
        props: [
            { name: "text", type: "string", default: '"Every detail matters..."', description: "Paragraph or headline text to illuminate on scroll." },
            { name: "dimColor", type: "string", default: '"rgba(255, 255, 255, 0.15)"', description: "Color of un-highlighted resting text." },
            { name: "highlightColor", type: "string", default: '"#FFFFFF"', description: "Luminance color when text is scrolled into view." },
            { name: "splitBy", type: '"words" | "characters"', default: '"words"', description: "Unit granularity for progressive illumination." },
            { name: "scrub", type: "boolean", default: "true", description: "Binds highlight progression directly to scrollbar velocity." }
        ],
        vibeMeta: {
            behavior: "A scroll-linked typography highlighter that illuminates words or sentences as they enter the viewport. Powered by GSAP ScrollTrigger scrub animations, text transitions seamlessly from dim opacity to full brightness.",
            states: { from: "dimmed resting paragraph", to: "brightly illuminated reading focus" },
            cssProperties: ["gsap", "ScrollTrigger", "sticky", "opacity transition"],
            description: "Smooth scroll-driven typography highlighter that illuminates words or characters sequentially as the reader scrolls.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP ScrollTrigger plugin", "Scroll scrub binding", "Inline word splitting"]
        }
    },
    "smoky-text": {
        props: [
            { name: "text", type: "string", default: '"SMOKY\\nTEXT"', description: "Typography string rendered with atmospheric smoke." },
            { name: "color", type: "string", default: '"#ffffff"', description: "Base fill color for typography before smoke dissipation." },
            { name: "intensity", type: "number", default: "12", description: "Blur radius and multi-layered shadow diffusion scale (1-20)." },
            { name: "animationMode", type: '"singleLine" | "multiLine"', default: '"singleLine"', description: "Text layout mode for smoke diffusion." }
        ],
        vibeMeta: {
            behavior: "An atmospheric text animation featuring cinematic condensation and smoke particle dissipation. Characters drift and blur into soft smoky vapor with dynamic blur radii, stacked text-shadow layers, and opacity easing.",
            states: { from: "sharp condensed letterforms", to: "dissipating smoke vapor" },
            cssProperties: ["filter blur", "text-shadow", "opacity", "transform"],
            description: "Atmospheric cinematic text condensation and smoke particle dissipation effect with multi-layered blur shadows.",
            libraries: ["react"],
            requirements: ["CSS filter blur", "Multi-tier text-shadow stacking", "Keyframe opacity progression"]
        }
    },
    "text-carousel": {
        props: [
            { name: "prefix", type: "string", default: '"Text"', description: "Static prefix text preceding the rotating carousel word." },
            { name: "texts", type: "string[]", default: '["components!", "interfaces!", "experiences!"]', description: "Array of rotating phrases to cycle through." },
            { name: "splitBy", type: '"words" | "characters"', default: '"characters"', description: "Stagger animation granularity between transitions." },
            { name: "badgeBackground", type: "string", default: '"#1EE7B3"', description: "Background fill color for the rotating pill badge." },
            { name: "color", type: "string", default: '"#000000"', description: "Typography color inside the rotating pill badge." }
        ],
        vibeMeta: {
            behavior: "An interactive rotating typography carousel that cycles through highlighted phrases within a badge container. Letters animate in and out with staggered 3D flip motion using GSAP timelines while maintaining container dimensions.",
            states: { from: "initial phrase in badge", to: "flipped transition to subsequent phrase" },
            cssProperties: ["gsap", "flex", "badge-pill", "rotating-text"],
            description: "Interactive rotating typography carousel that cycles through highlighted phrases with smooth character flip transitions.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP timelines and tweens", "Character stagger transitions", "Dynamic pill badge sizing"]
        }
    },
    "text-path": {
        props: [
            { name: "text", type: "string", default: '"UI HUB • INFINITE SINE WAVE MARQUEE"', description: "Repeated marquee string flowing along the curve." },
            { name: "separator", type: "string", default: '"   ★   "', description: "Decorative glyph separating repeating text iterations." },
            { name: "speed", type: "number", default: "30", description: "Path offset velocity in pixels per second." },
            { name: "waveFrequency", type: "number", default: "3", description: "Number of full sine wave oscillations across the width." },
            { name: "waveHeight", type: "number", default: "100", description: "Peak-to-trough amplitude of the undulating path." },
            { name: "textColor", type: "string", default: '"#FFFFFF"', description: "Color of the text flowing along the SVG path." }
        ],
        vibeMeta: {
            behavior: "An infinite wave marquee component that glides typography continuously along an undulating mathematical sine wave SVG path. Calculates smooth bezier curves and updates SVG textPath startOffset seamlessly.",
            states: { from: "static sine curve text", to: "continuously looping marquee along wave" },
            cssProperties: ["svg", "textPath", "requestAnimationFrame", "sinusoidal-path"],
            description: "Infinite wave marquee text component that flows typography along a smooth mathematical sine wave SVG path.",
            libraries: ["react"],
            requirements: ["SVG textPath element", "Sine wave coordinate calculation", "Offset increment loop"]
        }
    },
    "text-vaporize": {
        props: [
            { name: "texts", type: "string[]", default: '["UI HUB", "VAPORIZE", "PARTICLES"]', description: "List of words to vaporize and cycle through sequentially." },
            { name: "spread", type: "number", default: "20", description: "Dispersion distance of vaporized particles." },
            { name: "density", type: "number", default: "10", description: "Particle sampling resolution across glyph strokes." },
            { name: "color", type: "string", default: '"#FFFFFF"', description: "Color of the vaporizing particle points." }
        ],
        vibeMeta: {
            behavior: "A canvas-based typography vaporizer that decomposes text glyphs into thousands of fine particle points. Characters disintegrate into drifting vapor clouds and reconstitute into the next phrase in sequence.",
            states: { from: "solid rendered word", to: "vaporized particle cloud dispersing" },
            cssProperties: ["canvas", "requestAnimationFrame", "particle-dispersion"],
            description: "Particle text vaporization effect that dissolves words into dispersing smoke dots before reforming into the next phrase.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Pixel alpha thresholding", "Brownian particle motion", "Cycle timer"]
        }
    },
    "letter-pull-up": {
        props: [
            { name: "text", type: "string", default: '"LETTER PULL UP"', description: "Headline text to animate character by character." },
            { name: "className", type: "string", default: '""', description: "Additional Tailwind CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "Staggers each letter upward from an overflow mask using Framer Motion spring physics. Each character slides smoothly from Y: 100% and opacity: 0 to its resting baseline with a sequential delay.",
            states: { from: "letters clipped below baseline", to: "upright visible letters at baseline" },
            cssProperties: ["framer-motion", "overflow-hidden", "flex", "spring"],
            description: "Staggered letter pull-up animation that slides characters upward from an overflow mask with spring easing.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Character split array", "Staggered transition delay"]
        }
    },
    "scale-letter": {
        props: [
            { name: "text", type: "string", default: '"SCALE LETTER"', description: "Text content scaled into view character by character." },
            { name: "className", type: "string", default: '""', description: "Additional Tailwind CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "Pops letters into view one by one with a bouncy scale transform. Characters animate from scale: 0 and opacity: 0 to scale: 1 with spring easing and a 50ms sequential stagger.",
            states: { from: "zero scale characters", to: "bouncy full-scale typography" },
            cssProperties: ["framer-motion", "scale transform", "spring easing"],
            description: "Spring-driven letter scale animation that pops each character into view sequentially from zero to full scale.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Scale keyframes", "Sequential stagger delay"]
        }
    },
    "separate-away": {
        props: [
            { name: "text", type: "string", default: '"SEPARATE AWAY"', description: "Text string to divide and split outward." },
            { name: "className", type: "string", default: '""', description: "Additional Tailwind CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "A split typography micro-interaction that divides a headline down its center line. Characters in the left half animate to the left while characters in the right half animate to the right with spring physics.",
            states: { from: "unified centered word", to: "split typography parted horizontally" },
            cssProperties: ["framer-motion", "horizontal translate", "spring"],
            description: "Split typography animation where text splits down the middle and moves apart horizontally.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Midpoint index calculation", "Directional translation"]
        }
    },
    "wavy-text": {
        props: [
            { name: "text", type: "string", default: '"WAVY TEXT"', description: "Text string animated in an infinite undulating wave." },
            { name: "className", type: "string", default: '""', description: "Additional Tailwind CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "An infinite sinusoidal wave animation for typography. Each character moves up and down along the Y-axis (-8px to 0px) in a continuous loop, offset with a 100ms phase delay to create fluid ripples.",
            states: { from: "resting baseline letters", to: "continuous vertical undulating ripple" },
            cssProperties: ["framer-motion", "infinite loop", "sine wave translation"],
            description: "Continuous sinusoidal wave text animation that ripples letters vertically in an infinite fluid loop.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Infinite repeat transition", "Staggered phase delay"]
        }
    },
    "word-pull-up": {
        props: [
            { name: "text", type: "string", default: '"WORD PULL UP"', description: "Sentence or headline pulled up word by word." },
            { name: "className", type: "string", default: '""', description: "Additional Tailwind CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "A hero text reveal animation that splits sentences into full words and translates each upward from an overflow mask. Words slide smoothly from Y: 100% and opacity: 0 with a 200ms stagger.",
            states: { from: "words hidden below mask", to: "words fully revealed at baseline" },
            cssProperties: ["framer-motion", "overflow-hidden", "flex gap-2", "spring"],
            description: "Hero headline reveal animation that pulls full words upward through an overflow mask with staggered timing.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion", "Word split array", "Overflow-hidden wrapper"]
        }
    },

    "isometric-portal": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A neo-brutalist isometric diamond loader. Two offset faceted frames bounce apart on opposing keyframes while golden particles drift upward inside the portal and an animated umbral stop pulses underneath the fill.",
            states: { from: "contracted isometric frame", to: "expanded bouncing diamond with drifting particles" },
            cssProperties: ["svg", "polygon", "keyframe bounce", "radial-gradient"],
            description: "Neo-brutalist isometric diamond loader with counter-bouncing faceted polygon frames and upward-drifting golden particles.",
            libraries: ["react"],
            requirements: ["Inline SVG polygon rendering", "Keyframe bounce animations", "Animated SVG linearGradient stop-color", "CSS radial-gradient background"]
        }
    },
    "morphing-glow": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A morphing glass diamond loader. A circular glass disc is clipped by an animated SVG mask whose polygon blades blur, rotate, and round up while the whole disc breathes through hue-rotate color shifts.",
            states: { from: "sharp geometric mask", to: "rounded morphing glow with rotating color spectrum" },
            cssProperties: ["svg", "mask-image", "hue-rotate", "drop-shadow"],
            description: "Morphing glass diamond loader with dynamic SVG polygon blade masks and continuous hue-rotate color breathing.",
            libraries: ["react"],
            requirements: ["CSS mask-image with SVG polygon", "CSS hue-rotate keyframes", "Multi-tier color variable ramp", "CSS drop-shadow filter"]
        }
    },
    "gear-system": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A mechanical gears loader. Three small counter-rotating gears and one large slow gear interlock inside a dark gearbox, spinning with tooth bars that radiate around each gear axle.",
            states: { from: "static interlocking gears", to: "continuous mechanical gear mesh rotation" },
            cssProperties: ["keyframes rotate", "interlocking teeth", "radial-gradient"],
            description: "Mechanical gear system loader featuring three counter-rotating pinions interlocked with a central drive gear.",
            libraries: ["react"],
            requirements: ["Interlocking gear tooth rotation", "Clockwise and counter-clockwise keyframe animations", "Radial gradient backdrop", "CSS border-radius styling"]
        }
    },
    "hourglass": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A sand-glass loader. The glass model flips upside down while three trailing white motion curves swing clockwise around it and the sand column drains, refills, and mounds over through stroke-dashoffset animations.",
            states: { from: "top bulb filled with sand", to: "flipped hourglass draining through throat" },
            cssProperties: ["svg", "stroke-dashoffset", "flip keyframe", "motion trails"],
            description: "Minimalist SVG sandglass loader with flip inversion and stroke-dashoffset sand draining animations.",
            libraries: ["react"],
            requirements: ["SVG stroke-dashoffset animation", "SVG flip transform", "Keyframe timing coordination"]
        }
    },
    "generating-orb": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "An AI-style generating loader. The word GENERATING pulses through the middle of a spinning orb whose inset box-shadow hues cycle through violet, magenta, and indigo as the ring rotates continuously.",
            states: { from: "resting orb outline", to: "rotating multi-color shadow rings with pulsing text" },
            cssProperties: ["box-shadow", "hue-rotate", "backdrop-filter", "pulsing-text"],
            description: "AI generation indicator orb with pulsing typography and cycling violet-magenta inset box-shadow rings.",
            libraries: ["react"],
            requirements: ["Multi-layer inset box-shadows", "Rotating ring animation", "Text opacity pulsing", "Backdrop filter blur"]
        }
    },
    "trading-candles": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A trading-terminal loader: three candlestick columns (green, red, green) bounce in a staggered waltz like a live market ticker. Each candle features a top wick, a rounded body, and a bottom wick bouncing on a 1-second loop.",
            states: { from: "static market bars", to: "staggered candlestick ticker waltz" },
            cssProperties: ["candlestick bars", "staggered bounce", "color-coded financial accents"],
            description: "Trading terminal financial loader with three staggered bouncing candlestick columns and individual wicks.",
            libraries: ["react"],
            requirements: ["Staggered bounce keyframes", "Individual wick and candle body elements", "Financial ticker color coding"]
        }
    },
    "pixel-bounce": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A retro pixel-art ghost made from a CSS grid of 14x14 cells. The full body bobs up and down on a 0.5s loop, its eye holds two animated pupils that scan sideways, and a blurred shadow pulses in sync.",
            states: { from: "resting pixel character", to: "bobbing ghost with scanning pupils and shadow pulse" },
            cssProperties: ["css-grid", "pixel-art", "pupil scanning", "ground shadow pulse"],
            description: "Retro pixel-art ghost loader built from a 14x14 grid with scanning animated pupils and pulsing ground shadow.",
            libraries: ["react"],
            requirements: ["14x14 CSS grid layout", "Synchronized ground shadow pulsing", "Staggered pupil scanning keyframes"]
        }
    },
    "gradient-orb": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A liquid-gradient orb loader. A glossy sphere layers two rotating animated surfaces while a 100x100 SVG sculpts the face with wave ripple masks, softening crests and shifting through full hue-rotate spectrums.",
            states: { from: "still liquid sphere", to: "rotating wave ripple mask with continuous hue progression" },
            cssProperties: ["svg mask", "liquid gradient", "hue-rotate", "rotating-surfaces"],
            description: "Liquid gradient orb loader featuring rotating multi-layer blob surfaces and animated SVG wave ripple masks.",
            libraries: ["react"],
            requirements: ["SVG wave ripple mask", "Multi-layer rotating inset shadows", "Continuous hue-rotate color progression"]
        }
    },
    "reelmark-carousel": {
        props: [
            { name: "autoSpeed", type: "number", default: "50", description: "Continuous horizontal scrolling velocity in pixels per second." },
            { name: "dragEnabled", type: "boolean", default: "true", description: "Enables pointer drag gestures and inertia scrolling." },
            { name: "cardCount", type: "number", default: "10", description: "Number of cards projected along the parabolic curve." },
            { name: "images", type: "string[]", default: "[]", description: "Custom array of card image URLs." },
            { name: "videoSrc", type: "string", default: '"https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/04fd3d5f-99d7-476e-98a4-46c08518ffb3.mp4"', description: "Looping video texture rendered on featured card." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to carousel container." }
        ],
        vibeMeta: {
            behavior: "Arranges interactive media cards along a parabolic curve. Supports touch and pointer drag gestures, automatic inertia scrolling, and synchronized playback across active cards.",
            states: { from: "resting curved card array", to: "inertia scrolling stream with pointer drag support" },
            cssProperties: ["parabolic-curve", "drag-physics", "clip-path"],
            description: "Curved parabolic card carousel featuring smooth drag physics, auto-scrolling, and video/image playback synchronization.",
            libraries: ["react"],
            requirements: ["Parabolic curve coordinate projection", "Pointer drag tracking with inertia", "Responsive card scaling"]
        }
    },
    "super-mario": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A retro NES-style pixel interaction. Two brick tiles frame an iconic question mark block; hovering the block triggers a CSS animation launching a 1-up mushroom that scales up and floats above.",
            states: { from: "closed question mark block", to: "popped 1-up mushroom floating overhead on hover" },
            cssProperties: ["pixel-art", "hover trigger", "scale pop", "retro palette"],
            description: "NES-style pixel tooltip button where hovering the question mark block pops out an animated 1-up mushroom.",
            libraries: ["react"],
            requirements: ["Pixel-art SVG rendering", "CSS hover-triggered keyframe pop", "Classic retro gaming palette"]
        }
    },

    "point-dna-helix": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A bioluminescent 3D point-cloud double DNA helix background in raw WebGL. Two interwoven helical backbone strands 180° out of phase connected by discrete base-pair rungs, surrounded by ambient genetic mist. Shaders handle camera transform, perspective point sizing, and cursor displacement.",
            states: { from: "spinning double helix in deep space", to: "displaced helical strands interacting with cursor proximity" },
            cssProperties: ["webgl", "canvas", "point-cloud", "vertex-displacement"],
            description: "Bioluminescent 3D point-cloud double DNA helix background rendered via raw WebGL with interactive cursor displacement.",
            libraries: ["react", "motion/react"],
            requirements: ["Raw WebGL context", "Parametric helical vertex math", "Perspective point attenuation", "Screen-space cursor displacement"]
        }
    },
    "twin-galaxy-rings": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "Cosmic particle background rendering twin interlocking orbital rings. Particles cycle through elliptical trajectories with variable depth, glow attenuation, and smooth cursor-reactive perspective tilting.",
            states: { from: "counter-rotating cosmic rings", to: "tilted orbital perspective under cursor movement" },
            cssProperties: ["framer-motion", "spring-physics", "elliptical-orbits", "radial-glow"],
            description: "Cosmic twin galaxy rings background featuring counter-rotating particle orbits and interactive pointer tilt.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion spring physics", "Elliptical orbital trajectory calculation", "Radial glow blending"]
        }
    },
    "tornado": {
        props: [
            { name: "background", type: "string", default: '"#000000"', description: "Background color of the canvas." },
            { name: "topRadius", type: "number", default: "380", description: "Vortex funnel radius at top aperture in pixels." },
            { name: "bottomRadius", type: "number", default: "60", description: "Funnel ground radius at base in pixels." },
            { name: "height", type: "number", default: "800", description: "Total vertical span of the particle column." },
            { name: "particleCount", type: "number", default: "2500", description: "Total simulated particle count." }
        ],
        vibeMeta: {
            behavior: "A volumetric 3D particle tornado funnel built in Three.js. Particles spiral upward from a tight ground funnel into an expanding vortex throat, reacting to pointer position and velocity with fluid aerodynamic drag.",
            states: { from: "steady-state vortex column", to: "aerodynamically distorted funnel trailing pointer velocity" },
            cssProperties: ["three", "webgl", "points", "buffer-geometry", "vortex-math"],
            description: "Volumetric particle tornado funnel simulation built with Three.js, featuring logarithmic vortex spin and cursor velocity drag.",
            libraries: ["react", "three"],
            requirements: ["Three.js Points and BufferGeometry", "Logarithmic spiral vortex math", "Pointer collision tracking", "Reduced motion support"]
        }
    },
    "particle-sphere": {
        props: [
            { name: "particleCount", type: "number", default: "3000", description: "Number of points mapped along spherical surface." },
            { name: "radius", type: "number", default: "150", description: "Base sphere radius in world units." },
            { name: "color", type: "string", default: '"#3B82F6"', description: "Base color of spherical points." },
            { name: "interactive", type: "boolean", default: "true", description: "Enables cursor proximity expansion." }
        ],
        vibeMeta: {
            behavior: "An interactive Fibonacci point sphere rendered in Three.js. Points are mapped along spherical coordinates with per-vertex noise displacement, rotating continuously and expanding outward on pointer hover.",
            states: { from: "uniform rotating particle sphere", to: "undulating noise surface with cursor attraction" },
            cssProperties: ["three", "webgl", "fibonacci-sphere", "perlin-displacement"],
            description: "Interactive 3D particle sphere built with Three.js that pulses and deforms with cursor proximity and orbital rotation.",
            libraries: ["react", "three"],
            requirements: ["Three.js WebGLRenderer", "Fibonacci sphere distribution", "Perlin noise vertex displacement", "Pointer raycasting"]
        }
    },
    "morphing-rings": {
        props: [
            { name: "ringCount", type: "number", default: "5", description: "Number of concentric animated ring outlines." },
            { name: "baseRadius", type: "number", default: "80", description: "Initial radius in pixels of central ring." },
            { name: "stiffness", type: "number", default: "100", description: "Spring tension driving ring expansion." },
            { name: "damping", type: "number", default: "20", description: "Friction coefficient dampening ring oscillations." }
        ],
        vibeMeta: {
            behavior: "Concentric SVG rings that morph and wave under cursor influence. Motion values drive spring-interpolated radius deformation across multiple stacked layers with subtle phase offsets.",
            states: { from: "calm concentric circles", to: "waving elastic rings tracking pointer velocity" },
            cssProperties: ["framer-motion", "svg", "spring-deformation", "concentric-geometry"],
            description: "Concentric morphing rings animation featuring spring-driven elastic distortion and fluid cursor tracking.",
            libraries: ["react", "motion/react"],
            requirements: ["Framer Motion spring values", "SVG path morphing", "Pointer velocity tracking"]
        }
    },
    "lightfall": {
        props: [
            { name: "speed", type: "number", default: "1.5", description: "Vertical velocity multiplier for falling streaks." },
            { name: "density", type: "number", default: "50", description: "Particle count density across screen width." },
            { name: "colors", type: "string[]", default: '["#00F0FF", "#7000FF", "#FF007A"]', description: "Color palette interpolated along light trails." }
        ],
        vibeMeta: {
            behavior: "Renders a vertical cascade of luminous light streaks falling at variable velocities across depth planes. Streaks leave glowing phosphor decay trails and subtly divert around cursor coordinates.",
            states: { from: "calm vertical light drizzle", to: "luminous cascade parting around cursor" },
            cssProperties: ["canvas", "phosphor-trails", "depth-layers", "lightfall"],
            description: "Cascading lightfall particle stream simulating bioluminescent glowing raindrops with trail persistence.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Depth-layered particle physics", "Phosphor decay trails", "Hex to RGB color interpolation"]
        }
    },
    "block-drift": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "Sheets of 3D cubes sliding past the camera. Built with Three.js as a stack of flat layers culled by 3D noise; layers advance seamlessly with wrapped noise seeds so the flight never hitches or loops visibly.",
            states: { from: "steady forward flight through cube field", to: "infinite seamless block march into distance" },
            cssProperties: ["three", "instanced-mesh", "noise-culling", "endless-flight"],
            description: "Continuous procedural 3D block drift background with sliding cube layers marching past an internal camera.",
            libraries: ["react", "three"],
            requirements: ["Three.js InstancedMesh", "Procedural 3D noise seed wrapping", "Internal camera placement", "Fog distance attenuation"]
        }
    },
    "ascii-water": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "An incompressible FLIP fluid simulation where particles carry velocity and map to a staggered grid of ASCII glyphs that interleave diagonally. The pointer acts as a velocity brush pushing fluid waves across the character field.",
            states: { from: "calm diagonal FLUID ASCII field", to: "turbulent fluid waves rippling across characters" },
            cssProperties: ["canvas", "flip-solver", "ascii-ramp", "velocity-brush"],
            description: "Fluid FLIP simulation rendered entirely in dynamic ASCII characters, pushed and rippled by pointer velocity.",
            libraries: ["react"],
            requirements: ["FLIP fluid solver math", "Staggered velocity grid", "Dynamic ASCII glyph ramp mapping", "Velocity brush pointer coupling"]
        }
    },
    "globe-mesh": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to root container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for root container." }
        ],
        vibeMeta: {
            behavior: "A flickering ball of points inside an icosahedron wireframe cage in Three.js. Features Fibonacci spherical point distribution, single-band shimmer waves along cage edges, and cursor-directed face illumination.",
            states: { from: "revolving wireframe cage and point cloud", to: "interactive face panels lighting up under pointer" },
            cssProperties: ["three", "fibonacci-points", "icosahedron-wireframe", "panel-shimmer"],
            description: "Luminous 3D globe wireframe with Fibonacci point sphere, subdivided icosahedron cage, and cursor hover panel fills.",
            libraries: ["react", "three"],
            requirements: ["Three.js BufferGeometry", "Fibonacci sphere point math", "Subdivided icosahedron wireframe", "Pointer raycast panel highlight"]
        }
    },
    "liquid-glass": {
        props: [
            { name: "location", type: "string", default: '"Surat"', description: "Location string displayed in the weather widget." },
            { name: "temp", type: "string", default: '"+18°C"', description: "Temperature string displayed in the weather widget." },
            { name: "backgroundImage", type: "string", default: '""', description: "Background cover image url displayed behind frosted glass." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to widget container." }
        ],
        vibeMeta: {
            behavior: "A frosted glassmorphic card interface featuring multi-layered backdrop-blur, subtle specular borders, and high-contrast typography, styled for weather or status widgets.",
            states: { from: "resting frosted glass card", to: "hovered specular sheen highlighting edges" },
            cssProperties: ["backdrop-blur", "glassmorphism", "specular-borders", "flex-layout"],
            description: "Frosted liquid-glass weather card component featuring high-blur backdrop filtration and sleek translucent gradients.",
            libraries: ["react"],
            requirements: ["CSS backdrop-filter blur", "Translucent border gradients", "Responsive flex layout"]
        }
    },
    "spotlight-cards": {
        props: [
            { name: "title", type: "string", default: '"Platform Features"', description: "Heading for the features section." },
            { name: "description", type: "string", default: '"Discover the power of our high-performance component library."', description: "Subheading paragraph describing section features." },
            { name: "defaultCardColors", type: "string[]", default: '["#10b981", "#6366f1", "#f59e0b"]', description: "Array of spotlight accent colors mapped to card borders." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container grid." }
        ],
        vibeMeta: {
            behavior: "A feature card grid that tracks cursor coordinates across container boundaries, revealing a vibrant radial gradient spotlight that bleeds smoothly across card borders on hover.",
            states: { from: "subtle card border outlines", to: "vibrant radial spotlight illuminating card edges under cursor" },
            cssProperties: ["radial-gradient", "border-spotlight", "pointer-tracking", "grid"],
            description: "Interactive feature card grid with dynamic cursor-following radial gradient spotlight illumination.",
            libraries: ["react"],
            requirements: ["Mouse position state tracking", "Dynamic CSS radial-gradient coordinates", "Card border masking"]
        }
    },
    "image-reveal": {
        props: [
            { name: "hoverText", type: "string", default: '"REVEAL"', description: "Callout text displayed on floating follower badge." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "A list of portfolio or visual items that reveals a floating image preview when hovered. The preview follows the cursor with dampened spring physics and transitions smoothly between active items.",
            states: { from: "minimal text list", to: "floating spring cursor image follower revealed on row hover" },
            cssProperties: ["framer-motion", "cursor-follower", "spring-physics", "image-reveal"],
            description: "Interactive portfolio image reveal component with smooth spring-physics cursor follower and preview expansion.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion useMotionValue and useSpring", "Cursor coordinate tracking", "Dynamic image cross-fade"]
        }
    },

    "ascii-cursor": {
        props: [
            { name: "label", type: "boolean", default: "false", description: "Shows centered decorative label text inside the frame." },
            { name: "labelText", type: "string", default: '"HOVER ME"', description: "Text content displayed in centered label." },
            { name: "labelColor", type: "string", default: '"#FFFFFF"', description: "Color of centered label typography." },
            { name: "cellSize", type: "number", default: "18", description: "Grid cell dimension in pixels." },
            { name: "radius", type: "number", default: "50", description: "Active scramble radius around pointer." },
            { name: "density", type: "number", default: "20", description: "Character density probability within radius." },
            { name: "hold", type: "number", default: "12", description: "Number of frames lit cells persist before fading." },
            { name: "boxColor", type: "string", default: '"#EC5228"', description: "Background fill color for active character cells." },
            { name: "textColor", type: "string", default: '"#E9E3DF"', description: "Glyph color inside active cells." }
        ],
        vibeMeta: {
            behavior: "A character-based canvas cursor that replaces the default pointer with a scrambling ASCII character grid trail. Cells light up with randomized alphanumeric glyphs within a configurable radius and fade smoothly after pointer departure.",
            states: { from: "blank grid canvas", to: "scrambling ASCII character trail illuminating under pointer" },
            cssProperties: ["canvas", "requestAnimationFrame", "ascii-glyphs", "scoped-cursor"],
            description: "Character-based canvas cursor that trails the pointer with scrambling ASCII glyphs in an interactive grid.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "requestAnimationFrame loop", "Scoped pointer event listeners", "ASCII glyph randomization"]
        }
    },
    "aura-cursor": {
        props: [
            { name: "label", type: "boolean", default: "false", description: "Enables decorative typography label." },
            { name: "labelText", type: "string", default: '"AURA"', description: "Text displayed within the aura boundary." },
            { name: "densityDissipation", type: "number", default: "0.98", description: "Rate at which fluid color dissipates." },
            { name: "curl", type: "number", default: "30", description: "Turbulence vorticity coefficient." },
            { name: "splatRadius", type: "number", default: "0.25", description: "Radius of fluid splats emitted on cursor move." },
            { name: "splatForce", type: "number", default: "6000", description: "Impulse force applied to fluid on pointer drag." }
        ],
        vibeMeta: {
            behavior: "An ethereal fluid aura cursor simulating Navier-Stokes smoke dye dynamics. Features customizable color palettes, curl noise turbulence, and fluid density dissipation as the aura trails pointer velocity.",
            states: { from: "calm dark canvas", to: "viscous neon smoke dye trails swirling around pointer" },
            cssProperties: ["webgl", "navier-stokes", "fluid-dynamics", "curl-noise"],
            description: "Fluid aura cursor effect simulating colorful viscous smoke dye swirls following pointer movements.",
            libraries: ["react"],
            requirements: ["WebGL fluid simulation shaders", "Velocity and pressure Poisson solvers", "Pointer velocity tracking"]
        }
    },
    "confetti-cursor": {
        props: [
            { name: "colors", type: "string[]", default: '["#FF5733", "#33FF57", "#3357FF"]', description: "Color palette of spawned confetti particles." },
            { name: "particleCount", type: "number", default: "25", description: "Number of confetti particles spawned per burst." },
            { name: "particleSize", type: "number", default: "6", description: "Base size in pixels of confetti flakes." },
            { name: "particleSpeed", type: "number", default: "4", description: "Initial velocity multiplier on flake emission." }
        ],
        vibeMeta: {
            behavior: "Emits bursts of multicolored confetti particles trailing the cursor. Particles possess individual velocity, angular spin, and gravity vectors, fading out with age.",
            states: { from: "idle pointer", to: "festive stream of rotating confetti particles emitted on cursor move" },
            cssProperties: ["canvas", "requestAnimationFrame", "confetti-physics", "gravity"],
            description: "Interactive confetti particle cursor that bursts colorful gravity-affected micro-particles on pointer movement.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Rotational particle physics", "Gravity acceleration", "Color palette randomization"]
        }
    },
    "spin-cursor": {
        props: [
            { name: "cursorSize", type: "number", default: "32", description: "Diameter of rotating cursor ring in pixels." },
            { name: "fillColor", type: "string", default: '"#FFFFFF"', description: "Primary color of the spinning ring." },
            { name: "enableStretch", type: "boolean", default: "true", description: "Enables velocity-based directional stretching." },
            { name: "enableGlow", type: "boolean", default: "true", description: "Enables soft ambient neon glow around ring." },
            { name: "glowIntensity", type: "number", default: "15", description: "Blur radius of ambient drop shadow glow." }
        ],
        vibeMeta: {
            behavior: "A geometric cursor replacement that continuously rotates and stretches elastically along the axis of pointer velocity, accompanied by a soft ambient neon glow.",
            states: { from: "compact rotating circular cursor", to: "elastically stretched glowing capsule trailing movement" },
            cssProperties: ["transform rotate", "velocity stretch", "drop-shadow glow", "scoped-cursor"],
            description: "Smooth spinning geometric cursor that stretches with pointer velocity and emits an ambient neon glow.",
            libraries: ["react"],
            requirements: ["Pointer velocity tracking", "Trigonometric angle calculation", "CSS drop-shadow filter", "Spring return"]
        }
    },
    "user-cursor": {
        props: [
            { name: "name", type: "string", default: '"Anonymous"', description: "Display name shown in user pill badge." },
            { name: "color", type: "string", default: '"#3B82F6"', description: "Theme color for user pointer and badge background." }
        ],
        vibeMeta: {
            behavior: "Replaces the default cursor with a Figma-style collaborative user pointer. An arrow glyph tracks pointer coordinates via spring physics while a personalized name badge trails behind with elastic tilt.",
            states: { from: "resting user arrow and badge", to: "tilted responsive follower pill tracking cursor speed" },
            cssProperties: ["framer-motion", "spring-physics", "svg-pointer", "collaborative-badge"],
            description: "Multiplayer collaborative user cursor follower with spring physics tracking and colored name pill badges.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion useMotionValue and useSpring", "Pointer velocity tracking", "SVG cursor icon"]
        }
    },
    "hacker-background": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for container." }
        ],
        vibeMeta: {
            behavior: "Streams vertical columns of cascading green alphanumeric and katakana glyphs across a dark canvas with variable column speeds and fading phosphorescent trails.",
            states: { from: "blank black terminal screen", to: "cascading digital matrix rain stream" },
            cssProperties: ["canvas", "requestAnimationFrame", "matrix-code", "monospace"],
            description: "Classic green phosphor digital stream matrix rain background for cybersecurity and retro terminal interfaces.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Phosphor decay alpha fading", "Column stagger velocity loop"]
        }
    },
    "beam-grid-background": {
        props: [
            { name: "gridSize", type: "number", default: "40", description: "Spacing in pixels between grid guidelines." },
            { name: "gridColor", type: "string", default: '"#27272a"', description: "Color of static orthogonal grid guidelines." },
            { name: "beamColor", type: "string", default: '"#06b6d4"', description: "Luminous color of high-energy racing beams." },
            { name: "beamSpeed", type: "number", default: "3", description: "Movement velocity of beams along grid axes." },
            { name: "beamThickness", type: "number", default: "2", description: "Width in pixels of illuminated beam strokes." },
            { name: "beamGlow", type: "boolean", default: "true", description: "Enables soft laser glow around racing beam heads." }
        ],
        vibeMeta: {
            behavior: "Renders an orthogonal grid of subtle guidelines across which high-energy light beams race with glowing laser heads, illuminating grid intersections dynamically.",
            states: { from: "subtle dark grid lattice", to: "vibrant light beams racing along coordinate lines" },
            cssProperties: ["canvas", "orthogonal-grid", "laser-beams", "glow-intensity"],
            description: "Futuristic architectural grid background with pulsing light beams racing along coordinate lines.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Grid line coordinate generation", "Beam interpolation timers"]
        }
    },
    "fall-beam-background": {
        props: [
            { name: "lineCount", type: "number", default: "30", description: "Number of vertical descending beam channels." },
            { name: "beamColorClass", type: "string", default: '"cyan-400"', description: "Tailwind color class for falling beam strokes." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "Animates luminous vertical light beams falling continuously along subtle guide columns with variable velocities, glow intensities, and soft edge blurs.",
            states: { from: "dim vertical guidelines", to: "cascading vertical light beams descending with variable velocity" },
            cssProperties: ["keyframes-translate", "linear-gradient", "glow-blur", "vertical-beams"],
            description: "Vertical falling light beams background simulating atmospheric matrix streaks and data downlinks.",
            libraries: ["react"],
            requirements: ["CSS keyframe vertical translation", "Linear gradient beam heads", "Staggered animation delays"]
        }
    },
    "interactive-grid-background": {
        props: [
            { name: "gridSize", type: "number", default: "40", description: "Grid cell dimensions in pixels." },
            { name: "highlightColor", type: "string", default: '"rgba(255, 255, 255, 0.2)"', description: "Color of illuminated cells on hover." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." }
        ],
        vibeMeta: {
            behavior: "An interactive perspective grid that senses cursor coordinates, illuminating nearby cell borders and vertices with a smooth radial luminance fade.",
            states: { from: "resting perspective grid", to: "localized radial illumination following cursor coordinates" },
            cssProperties: ["canvas", "perspective-grid", "radial-illumination", "pointer-tracking"],
            description: "Responsive perspective grid background whose cells highlight and ripple on cursor proximity.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Cursor proximity distance calculation", "Radial gradient illumination"]
        }
    },
    "kinetic-grid": {
        props: [
            { name: "spacing", type: "number", default: "30", description: "Distance in pixels between adjacent grid dots." },
            { name: "radius", type: "number", default: "120", description: "Cursor attraction radius in pixels." },
            { name: "strength", type: "number", default: "5", description: "Attraction force intensity scale 1-10." },
            { name: "dotColor", type: "string", default: '"#FFFFFF"', description: "Resting color of grid dots." },
            { name: "lineColor", type: "string", default: '"#333333"', description: "Color of connective lattice lines." },
            { name: "trail", type: "boolean", default: "true", description: "Draws decaying pointer trail." }
        ],
        vibeMeta: {
            behavior: "A reactive dot grid that senses pointer proximity, pulling nearby points elastically toward the cursor coordinates while drawing a decaying pointer trail.",
            states: { from: "uniform dot lattice", to: "gravitationally warped grid points converging toward cursor" },
            cssProperties: ["canvas", "requestAnimationFrame", "elastic-grid", "cursor-attraction"],
            description: "Interactive kinetic dot grid whose points elastically displace toward the pointer with motion trails.",
            libraries: ["react"],
            requirements: ["HTML5 Canvas 2D", "Elastic spring math", "Inverse square attraction law", "Pointer trail interpolation"]
        }
    },
    "3d-hero": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to hero section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for hero section." }
        ],
        vibeMeta: {
            behavior: "A dynamic hero section with sliding 3D visual panels, smooth card transitions, and responsive mobile navigation arrows for immersive landing page headers.",
            states: { from: "first illustrated card centered", to: "animated 3D carousel slide transition on navigation" },
            cssProperties: ["flex", "transition-transform", "3d-carousel", "responsive-hero"],
            description: "Interactive 3D carousel hero section featuring responsive split cards, smooth slide transitions, and vibrant character illustrations.",
            libraries: ["react", "lucide-react"],
            requirements: ["Image preloading", "Active index state management", "CSS 3D perspective transforms", "Touch gesture navigation"]
        }
    },
    "cards-beam": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for container." }
        ],
        vibeMeta: {
            behavior: "Simulates a credit card passing through a holographic laser scanner in Three.js, emitting particle beams and alphanumeric code matrices that illuminate card edges.",
            states: { from: "sliding card entering holographic stream", to: "scanned card emitting particle bursts and matrix streams" },
            cssProperties: ["three", "webgl", "laser-beam", "particle-scanner"],
            description: "Futuristic 3D payment card scanner animation with cascading matrix code streams and laser particle beams.",
            libraries: ["react", "three"],
            requirements: ["Three.js WebGL scene", "Card stream controller", "Particle scanner system", "Canvas matrix code overlay"]
        }
    },
    "solar-system": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for container." }
        ],
        vibeMeta: {
            behavior: "A planetary solar system visualization displaying realistic textured celestial spheres, elliptical orbital paths, axial tilts, and interactive informational callouts.",
            states: { from: "revolving planetary solar system", to: "interactive planet inspection with gravitational data" },
            cssProperties: ["css-3d", "orbital-keyframes", "textured-planets", "astronomical-data"],
            description: "Interactive 3D orrery simulation rendering planetary orbits, axial tilts, gravitational data, and textured celestial bodies.",
            libraries: ["react"],
            requirements: ["CSS 3D preserve-3d context", "Planetary orbital timing", "Axial tilt transformations", "Planetary texture mapping"]
        }
    },

    "svg-page-transition": {
        props: [
            { name: "containerRef", type: "React.RefObject<HTMLDivElement | null>", default: "undefined", description: "Optional ref to the parent scroll container." }
        ],
        vibeMeta: {
            behavior: "A fluid SVG page transition using overlapping bezier path strokes. GSAP timelines animate stroke-dashoffset across dual paths, wiping between view states before revealing new page content.",
            states: { from: "active page view", to: "bezier vector stroke wipe covering and revealing new view" },
            cssProperties: ["gsap", "svg", "stroke-dashoffset", "bezier-curves"],
            description: "Fluid SVG double-stroke vector page transition with smooth stroke-dashoffset wipe reveals using GSAP.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP timeline", "SVG stroke-dashoffset animation", "Dynamic view state switching"]
        }
    },
    "section-scroll": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to scroll container." },
            { name: "showDemoButton", type: "boolean", default: "false", description: "Shows floating demo action button." }
        ],
        vibeMeta: {
            behavior: "An immersive full-screen vertical panel scroll controller. Uses GSAP ScrollTrigger with mobile resize normalization to pin sections, scrub card elevation, and transition content panels.",
            states: { from: "resting hero panel", to: "pinned section sequence with scrubbed vertical panel transitions" },
            cssProperties: ["gsap", "ScrollTrigger", "framer-motion", "pinned-panels"],
            description: "Full-screen vertical panel scroll experience with pinned sections and synchronized slide transitions.",
            libraries: ["react", "gsap", "@gsap/react", "framer-motion"],
            requirements: ["GSAP ScrollTrigger plugin", "DOM scroll container walking", "Pinned section transitions"]
        }
    },
    "infinite-marquee": {
        props: [
            { name: "speed", type: "number", default: "15", description: "Scroll velocity multiplier in seconds per cycle." },
            { name: "textColor", type: "string", default: '"#ffffff"', description: "Typography color for marquee items." },
            { name: "bgColor", type: "string", default: '"#060010"', description: "Background fill color for marquee container." },
            { name: "marqueeTextColor", type: "string", default: '"#060010"', description: "Text color inside active item pills." },
            { name: "marqueeBgColor", type: "string", default: '"#ffffff"', description: "Background fill color for highlighted pills." }
        ],
        vibeMeta: {
            behavior: "A bidirectional infinite scrolling marquee menu component. Duplicates items seamlessly and animates horizontal translation with GSAP, supporting hover image previews and speed control.",
            states: { from: "continuous horizontal marquee roll", to: "interactive speed modulation and card preview on hover" },
            cssProperties: ["gsap", "infinite-loop", "marquee", "hover-preview"],
            description: "Infinite bidirectional scrolling marquee menu with smooth GSAP velocity interpolation and image preview tiles.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP seamless loop translation", "Hover preview card state", "Bidirectional velocity control"]
        }
    },
    "cinematic-navbar": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to navigation bar." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for navigation bar." }
        ],
        vibeMeta: {
            behavior: "A dark cinematic navbar featuring a frosted liquid-glass logo mark, interactive sheen-sweep nav pills, a gradient CTA button, and an animated responsive mobile hamburger menu.",
            states: { from: "static dark header bar", to: "sheen-sweep pill highlights on link hover with mobile menu toggle" },
            cssProperties: ["backdrop-blur", "sheen-sweep", "gradient-cta", "mobile-burger"],
            description: "Dark cinematic navbar featuring a liquid-glass logo badge, sheen-sweep nav pills, and a responsive mobile menu.",
            libraries: ["react"],
            requirements: ["Tailwind CSS backdrop blur", "Sheen sweep hover transitions", "Mobile menu toggle state"]
        }
    },
    "floating-dark-capsule": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to capsule navbar." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for capsule navbar." }
        ],
        vibeMeta: {
            behavior: "A floating dark glass capsule navbar with a custom brand logo, centered pill navigation links, an elevated white CTA button, and smooth mobile drawer transitions.",
            states: { from: "floating centered capsule", to: "expanded mobile drawer on small screens" },
            cssProperties: ["fixed-capsule", "glassmorphism", "backdrop-blur", "flex-centered"],
            description: "Floating dark glass capsule navbar with center pill navigation, white CTA button, and responsive mobile links.",
            libraries: ["react"],
            requirements: ["Floating fixed capsule positioning", "Backdrop filter blur", "Responsive mobile drawer"]
        }
    },
    "minimal-ai-capsule": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to navigation container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for navigation container." }
        ],
        vibeMeta: {
            behavior: "A minimal floating AI navbar built with Framer Motion. Elements slide smoothly into view on load with spring easing, featuring a circular menu pill, brand wordmark, and live status pills.",
            states: { from: "elements hidden above viewport", to: "staggered spring entry into floating capsule layout" },
            cssProperties: ["framer-motion", "floating-capsule", "spring-slide", "status-pill"],
            description: "Minimalist floating AI navbar with spring slide-in transitions, status pills, and circular menu triggers.",
            libraries: ["react", "framer-motion"],
            requirements: ["Framer Motion spring entry", "Status indicator pulsing", "Floating glass pill layout"]
        }
    },
    "pill-navbar": {
        props: [
            { name: "logo", type: "string", default: '""', description: "URL for the circular logo image." },
            { name: "logoAlt", type: "string", default: '"Logo"', description: "Alt text for circular logo." },
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to nav bar." }
        ],
        vibeMeta: {
            behavior: "A pill navigation bar where rounded capsules expand horizontally on hover, accompanied by a spinning circular logo badge driven by per-pill GSAP timelines.",
            states: { from: "compact resting navigation pills", to: "horizontally expanding capsules with rotating logo badge on hover" },
            cssProperties: ["gsap", "pill-nav", "clip-path", "spinning-logo"],
            description: "GSAP-powered pill navbar featuring a rotating circular logo badge and expandable rounded capsules on hover.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP timeline expansion", "CSS clip-path pill borders", "Spinning logo rotation"]
        }
    },
    "modern-dark": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to navigation header." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for navigation header." }
        ],
        vibeMeta: {
            behavior: "A modern dark sticky navigation header with high-blur backdrop filtering, multi-column mega-menu dropdowns, interactive navigation links, and primary CTA buttons.",
            states: { from: "resting sticky header", to: "expanded multi-column mega-menu popover on nav item hover" },
            cssProperties: ["sticky", "backdrop-blur", "mega-menu", "dark-theme"],
            description: "Modern dark navbar with a sticky blurred header, mega-menu dropdowns, pricing links, and action buttons.",
            libraries: ["react"],
            requirements: ["Sticky header scroll threshold", "Multi-column mega-menu popovers", "Tailwind CSS backdrop blur"]
        }
    },
    "split-navigation-nav": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to split navigation bar." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for split navigation bar." }
        ],
        vibeMeta: {
            behavior: "A split navigation header featuring twin glass pills flanking a centered brand emblem, a high-contrast Book Demo button, and a collapsible mobile navigation drawer.",
            states: { from: "twin split navigation pills flanking logo", to: "unified responsive mobile menu on small screens" },
            cssProperties: ["split-layout", "glass-pills", "flex-between", "mobile-drawer"],
            description: "Clean split navigation header with dual glass pill links, centered logo mark, and responsive mobile menu.",
            libraries: ["react"],
            requirements: ["Split pill layout flexbox", "Backdrop filter glassmorphism", "Mobile collapsible menu"]
        }
    },
    "awwwards-nav": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to bottom navigation pill." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for bottom navigation pill." }
        ],
        vibeMeta: {
            behavior: "A floating bottom glass navigation pill inspired by award-winning sites. Clicking the More button expands the pill into an elevated four-column mega-menu with smooth GSAP power4 timeline animations.",
            states: { from: "compact bottom navigation pill", to: "elevated four-column mega-menu overlay on expansion" },
            cssProperties: ["gsap", "bottom-nav", "mega-menu", "glassmorphism"],
            description: "Glassmorphic bottom navigation pill that expands into a four-column mega-menu on user click.",
            libraries: ["react", "gsap"],
            requirements: ["GSAP timeline animations", "Bottom-anchored capsule positioning", "Power4 easing expansion"]
        }
    },
    "haul-footer": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer container." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer container." }
        ],
        vibeMeta: {
            behavior: "An energetic high-contrast orange editorial footer. Features a top-aligned glassmorphic card, navigation columns, a parallax foreground illustration, and hoverable circular social buttons.",
            states: { from: "static high-contrast editorial footer", to: "parallax truck movement on scroll with circular button hover glows" },
            cssProperties: ["orange-accent", "glassmorphic-card", "parallax-foreground", "editorial-footer"],
            description: "Bold orange editorial footer with a top-aligned glass card, parallax vehicle foreground, and social icon links.",
            libraries: ["react"],
            requirements: ["High-contrast brand palette", "Glassmorphic card overlay", "Parallax foreground illustration"]
        }
    },
    "omniflow-footer": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "A minimalist SaaS website CTA card and editorial footer featuring ribbed vertical fluting textures, atmospheric lavender radial glows, navigation columns, and giant cropped bottom brand typography.",
            states: { from: "resting SaaS CTA and footer layout", to: "luminous lavender glow highlights on interactive cards" },
            cssProperties: ["ribbed-fluting", "lavender-glow", "cropped-typography", "editorial-grid"],
            description: "Minimalist SaaS CTA card and editorial footer featuring vertical fluting, lavender glow, and large typography.",
            libraries: ["react"],
            requirements: ["Vertical ribbed CSS fluting pattern", "Radial atmospheric glow gradients", "Editorial brand typography"]
        }
    },
    "sora-footer": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "A futuristic dark-mode landing page CTA and frosted glassmorphic footer featuring overlapping 3D granular ribbon artwork, corner-bracket reticle buttons, and geometric brand marks.",
            states: { from: "dark-mode atmospheric CTA section", to: "reticle bracket animations on button hover" },
            cssProperties: ["corner-brackets", "glassmorphic-cards", "3d-ribbon-artwork", "dark-mode"],
            description: "Futuristic dark-mode landing page CTA and frosted glass footer with 3D granular ribbon artwork and reticle buttons.",
            libraries: ["react"],
            requirements: ["Corner-bracket reticle styling", "Layered glassmorphic card composition", "Granular artwork styling"]
        }
    },
    "alpine-footer": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "A scenic landscape footer featuring full-viewport alpine imagery, a vintage airmail postage stamp with cachet stickers, system metadata chips, and animated legal policy sheet modals.",
            states: { from: "alpine photographic landscape footer", to: "animated policy sheet modal opening on pill click" },
            cssProperties: ["scenic-background", "vintage-stamp", "system-badges", "policy-modal"],
            description: "Scenic alpine landscape footer featuring a vintage airmail postage stamp, metadata badges, and modal policy sheets.",
            libraries: ["react"],
            requirements: ["Full-bleed photographic landscape", "Vintage postage stamp styling", "Modal policy sheet transitions"]
        }
    },
    "leeuwarder-golfclub": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "A modern luxury club footer with a partner showcase section, dark charcoal shell, subtle topographic contour overlay, centered floating star emblem, and a live reservation CTA.",
            states: { from: "dark charcoal luxury footer", to: "partner badge glow on hover with reservation button focus" },
            cssProperties: ["topographic-contours", "charcoal-shell", "star-emblem", "partner-showcase"],
            description: "Modern luxury golf club footer featuring topographic contour overlays, centered star emblem, and booking CTA.",
            libraries: ["react"],
            requirements: ["Topographic contour SVG pattern", "Multi-tier sponsor grid", "Luxury brand typography"]
        }
    },
    "community-newsletter": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to subscription card." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for subscription card." }
        ],
        vibeMeta: {
            behavior: "A newsletter subscription card featuring a scenic glassmorphic container, email validation with an animated Join Now/Joined confirmation state, member avatar proof chips, and floating social icons.",
            states: { from: "email input ready for submission", to: "animated Joined! confirmation with checkmark state" },
            cssProperties: ["glassmorphism", "avatar-proof", "input-validation", "submission-state"],
            description: "High-fidelity community newsletter subscription card with glassmorphic shell, interactive state, and avatar proof.",
            libraries: ["react"],
            requirements: ["Email validation input", "Interactive submission confirmation state", "Avatar social proof stacking"]
        }
    },
    "faizur-portfolio": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "An editorial portfolio footer featuring an expressive serif brand tagline, a prominent outlined Contact pill button, 4-column navigation, and giant cropped bottom brand typography.",
            states: { from: "editorial serif footer layout", to: "contact pill fill animation on hover" },
            cssProperties: ["editorial-serif", "outlined-pill", "creative-mockup", "cropped-typography"],
            description: "Editorial portfolio footer featuring serif brand tagline, large outlined contact pill, and creative tools mockup.",
            libraries: ["react"],
            requirements: ["Editorial serif typography", "Outlined pill button styling", "Cropped brand wordmark"]
        }
    },
    "sui-foundation": {
        props: [
            { name: "className", type: "string", default: '""', description: "Optional CSS classes applied to footer section." },
            { name: "style", type: "React.CSSProperties", default: "{}", description: "Optional inline styles for footer section." }
        ],
        vibeMeta: {
            behavior: "A minimal dark terminal technical footer featuring 4-column navigation linked with ASCII tree connectors (└─), square social pills, and an ambient glowing blue stepped equalizer graphic.",
            states: { from: "dark terminal footer layout", to: "pulsing blue stepped equalizer animation with connector focus" },
            cssProperties: ["terminal-connectors", "ascii-tree", "stepped-equalizer", "dark-minimal"],
            description: "Technical terminal footer featuring ASCII tree connectors, square social pills, and a glowing blue equalizer.",
            libraries: ["react"],
            requirements: ["Terminal ASCII tree connector typography", "Stepped equalizer graphic styling", "Minimal dark developer aesthetic"]
        }
    },
    "scroll-text-reveal": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the reveal fills its container and is driven by an invisible scroll column inside the card instead of the page." },
                        { name: "paragraphs", type: "string[]", default: "two UI HUB paragraphs", description: "Copy that is split into word and character spans and revealed by scroll. Each string becomes one paragraph." },
            { name: "start", type: "number", default: "0.94", description: "Viewport fraction, from the top, where a glyph starts to light up." },
            { name: "end", type: "number", default: "0.40", description: "Viewport fraction where a glyph is fully inked." },
            { name: "stagger", type: "number", default: "0.55", description: "Extra left-to-right delay inside a line, as a fraction of the transition." },
            { name: "cell", type: "number", default: "4", description: "Halftone tile size in px. The dot radius grows until it covers the cell." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A scroll-scrubbed halftone text reveal with no animation library: one rAF-throttled scroll loop plus CSS `background-clip: text`. The copy is split into word spans (inline-block, nowrap) wrapping one inline-block span per character, with a .24em spacer span between words. Every character is transparent with `-webkit-background-clip: text` / `background-clip: text` and a 4px background tile, so a radial-gradient halftone is clipped to the glyph shape and the text itself never moves. Measure per resize: each glyph stores its vertical centre in scroller content space (rect.top - paneTop + scrollTop + rect.height / 2) and its horizontal fraction across the reveal block, x = clamp((rect.left - block.left) / block.width, 0, 1). Per frame: top = vh * END (0.40), bottom = vh * START (0.94), span = bottom - top, then for each glyph yv = charY - scrollTop, t = (bottom - yv) / span and p = clamp(t * (1 + STAGGER) - x * STAGGER, 0, 1) with STAGGER 0.55. Painting is two dithered stages: below 0.5 blend grey rgb(216,216,210) -> green rgb(107,255,58) with q = p / 0.5; at or above 0.5 blend green -> ink rgb(5,5,5) with q = (p - 0.5) / 0.5. backgroundColor takes the from-colour and backgroundImage becomes radial-gradient(circle at 50% 50%, <to-colour> Rpx, transparent R+0.7px) with R = (q * CELL * 0.72).toFixed(2), so the dot radius grows from 0 until it covers the cell. p <= 0 clears the image and restores flat grey; p >= 1 clears the image and sets solid ink. The last painted bucket (Math.round(p * 200)) is cached per glyph so unchanged characters are skipped. The first measure waits on document.fonts.ready; a ResizeObserver plus window resize re-measure, and the scroll target is listened to passively. Full mode renders a small 0.2-vh lead-in spacer (so the copy is on screen the moment the component is), the block and a 0.7-vh tail spacer (0.7 >= 1 - END, the condition for the last glyph to be able to reach full ink) and follows whichever ancestor actually scrolls (walking up the DOM checking computed overflowY for auto / scroll / overlay, falling back to window); compact mode renders an invisible 100%-height scroll column inside the card and drives everything from that column's clientHeight and scrollTop. The resolved viewport height is written to a --str-vh custom property that sizes the spacers through calc(0.2 * var(--str-vh)) and calc(0.7 * var(--str-vh)).",
            states: { from: "both paragraphs sitting in flat paper grey rgb(216,216,210) on #f1f1e8, untouched", to: "every glyph dissolved to solid ink rgb(5,5,5) through a halftone dot tile, fully reversible by scrolling back up" },
            cssProperties: ["background-clip: text with a radial-gradient halftone tile per character", "inline background-color / background-image rewritten per frame", "container-type: inline-size with cqw sizing (min(68cqw, 1180px), clamp(2.1rem, 5.2cqw, 5.7rem))", "@container (max-width: 700px) breakpoint override", "a --str-vh custom property set from JS that sizes the calc(0.2 * var(--str-vh)) / calc(0.7 * var(--str-vh)) spacers", "an invisible 100%-height scroll column with hidden scrollbar for preview mode", "prefers-reduced-motion forcing solid ink"],
            description: "A halftone scroll reveal: uppercase Anton paragraphs sit in flat grey, then every glyph dissolves through a growing dot tile, grey to acid green to solid ink, left to right and line by line as you scroll, and rewinds when you scroll back up.",
            libraries: ["react", "react-router-dom", "lucide-react", "google fonts (Anton)"],
            requirements: ["no animation library, one rAF-throttled scroll loop", "CSS background-clip: text halftone rendering", "document.fonts.ready gating the first measure", "ResizeObserver re-measure", "computed-style scroll parent resolution for embedded use", "Google Fonts Anton via CSS @import"]
        }
    },
    "scroll-text-wave": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the wave fills its container and is scrubbed by an invisible scroll column inside the card instead of the page." },
            { name: "word", type: "string", default: '"UI HUB"', description: "The big lettering drawn on the canvas. Its metrics are measured at 400px Anton and scaled into the frame." },
            { name: "phases", type: "ScrollTextWavePhase[]", default: "three UI HUB phases", description: "Copy phases, cross-faded as the scroll passes 0.12 and 0.6. Each entry is { title: [lead, accentTail], copy, hint }." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A scroll-scrubbed halftone typographic wave with no animation library: one canvas 2D pass, one rAF loop and an on-demand scheduler. A single canvas paints the whole story and either the page (full mode) or a hidden inner scroll column (compact preview) scrubs it. At progress 0 the frame is a two-tone orange poster - black field with the word in orange #f85010 across the top half, and a solid orange field carrying the same word in black across the bottom half, meeting exactly on the centre line. A bump profile SHAPE ([0,1],[60,0.924],[100,0.79],[140,0.63],[180,0.467],[220,0.26],[260,0.125],[290,0]) is interpolated with a smoothstep-biased blend and spans SHAPE_SPAN = 290 source units. Half-width hw = 0.403 * sqrt(W * H * 0.5625), ou = hw / SHAPE_SPAN, A = H * 0.254, wf = 1 + 5k, af = 1 + 2k; the envelope is e(x) = max(A * af * amp * shape((x - W/2) / ou / wf), H * 0.52 * k^5) and the outlines are H/2 -+ e(x). Trace the top outline left to right and the bottom right to left, close and clip: inside the clip fill black, draw the word in purple #9008f8 scaled from (0.011W, lerp(0.3125H, 0.011H, k)) to (0.978W, lerp(0.473H, 0.978H, k)) so the lettering grows into the frame, and lay a translucent rgba(60,0,110,.42) shadow band 58 * ou * (1 - k) under the top outline. After restore, stroke only where e(x) > 0.8: a round-joined black stroke 15 * ou * min(1, amp * 4) along the top outline and a max(2, 5 * ou) orange stroke along the bottom. Progress mapping: 0.00-0.40 the wave pops open with amp = 1 - (1 - a)^3 where a = clamp(p / 0.4, 0, 1); 0.40-0.55 hold; 0.55-0.95 purple floods outward as k = inOut(clamp((p - 0.55) / 0.4, 0, 1)); 0.95-1.00 hold on the finished purple lettering. Every frame ends by resetting the transform to device pixels and laying a repeating halftone tile (pitch = max(3, round(max(4, min(W, H) / 110) * DPR)), one black circle of radius pitch * 0.24) as a createPattern over cv.width x cv.height. Three copy phases { title: [lead, accentTail], copy, hint } cross-fade as progress passes 0.12 and 0.6 through a 220 ms .swap opacity/translate transition, with a '01 / 03' step counter, a hint arrow hidden on the last phase, and a --accent custom property rewritten on the root so the kicker, headline tail, progress bar and hint re-colour together. The loop runs on demand: cur += (target - cur) * 0.14, snap within 0.0004, render only on change, and stop the rAF entirely once cur === target, restarting from the scroll handler.",
            states: { from: "an orange two-tone poster at progress 0 - orange letters on black above the centre line, black letters on a solid orange field below it", to: "the finished purple lettering at progress 1, the bump having flooded outward until every trace of orange is gone, fully reversible by scrolling back up" },
            cssProperties: ["container-type: inline-size with cqw sizing for the compact preview type scale", "a --stw-track custom property (520vh) driving the sticky runway", "position: sticky stage at 100svh with a grid auto / 1fr / auto layout", "an invisible 100%-height scroll column with a hidden scrollbar and overscroll-behavior: contain for preview mode", "a --accent custom property rewritten from JS so the kicker, headline tail, progress bar and hint re-colour together", "a 220 ms opacity/translate .swap transition for the phase cross-fade", "prefers-reduced-motion disabling the hint nudge and the bar transitions"],
            description: "A halftone scroll wave: an orange Anton wordmark starts as a two-tone poster, then a purple bump swells out of the centre line inside a growing halftone-clipped lens, wiping orange to purple as the copy cross-fades through three phases.",
            libraries: ["react", "google fonts (Anton, Inter)"],
            requirements: ["no animation library, one canvas 2D pass and one rAF loop", "an on-demand rAF that stops when the eased value reaches the target", "document.fonts.load('400 100px Anton') gating the glyph metrics", "an rAF-throttled ResizeObserver rebuilding the canvas and the halftone dot pattern", "Google Fonts Anton and Inter via CSS @import"]
        }
    },
    "form-is-time": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the 1200vh runway becomes a hidden scroll column inside the card, scrubbed without moving the page." },
            { name: "copy", type: "Partial<FormIsTimeCopy>", default: "UI HUB copy", description: "Overrides the four editable copy slots: blue1, blue2, info and side. Info and side accept <br> line breaks." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A scroll-scrubbed seamless typography field with no animation library. A 5x5 grid of 480px tiles repeats twelve typography blocks around a zero-size world at the stage centre. Spread-able words are split into letter spans; measure() computes each letter travel from its natural slot to an even spread across the tile, with a separate local-axis calculation for the -90 degree word. The reference 4.4667s timeline drives track (two eased open/close pulses), a hard light/dark flip between #efefef/#000 and #000/#fff, a 90 degree rotation in and out, a 22 percent scale pulse, and a -120px two-step vertical drift. Scroll progress is exponentially damped with dt-aware 1-exp(-dt*9) easing; an on-demand rAF stops as soon as the eased value lands. A fixed difference-blended HUD shows a zero-padded timer, a progress bar and the UI HUB / FORM IS TIME label, with a scroll hint and brand in the opposite corners.",
            states: { from: "a light #efefef field of upright Time / Is / Form typography with the blue UI HUB and Components labels at rest", to: "letters spread across their tiles while the field rotates 90 degrees, flips to black and white, pulses in scale, then returns on scroll-back" },
            cssProperties: ["a --fit-bg / --fit-fg pair rewritten from JS for the hard palette flip", "--fit-blue fixed at #0000ff", "position: sticky 100svh stage inside a 1200vh runway", "zero-size .fit-world with scale/rotate/translate transform and will-change: transform", "inline scoped stylesheet with all selectors under .fit-root", "cqw-scaled HUD type in compact mode via container-type: inline-size", "a hidden inner scroll column with overscroll-behavior: contain and a 300% spacer in preview mode", "mix-blend-mode: difference on hint, brand and HUD", "prefers-reduced-motion disabling the hint transition"],
            description: "A scroll-driven typography field: a 5x5 seamless grid of 480px tiles repeats Time, Is and Form while every letter spreads, the field rotates 90 degrees and the palette flips between light and dark with a live timer HUD.",
            libraries: ["react", "google fonts (Jost, Oswald, Space Mono)"],
            requirements: ["no animation library, one on-demand rAF with dt-aware damping", "5x5 seamless 480px tile field built imperatively and cleaned up on unmount", "document.fonts.ready gating the letter-spread measurement", "ResizeObserver plus window resize re-measure", "compact inner scroller for library previews and a 1200vh window-scrolled runway for the demo", "scoped inline stylesheet so the embedded source is self-contained"]
        }
    },
    "kinetic-type": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: the 300vh runway becomes a hidden scroll column inside the card, scrubbed without moving the page." },
            { name: "word", type: "string", default: '"UI HUB"', description: "The large italic word that travels the sine path and pushes the text rows open." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "A scroll-driven kinetic typography canvas with no animation library. Ten rows of white italic Instrument Serif text sit on pure black with a large italic word travelling a measured sine path (y = 449.5 - 286.5*cos(2*PI*(t-1.25)/4.987)) from top to bottom as scroll progresses from 0 to 1; scrolling up reverses it. Each row computes an openness bump from the distance between the word and the row, sliding its left phrase left and right phrase right by at least 98px so the glyph always has clearance. Thin white outlines are drawn as the exact union of every text rectangle via coordinate compression, with 10px square selection handles only on outline corners, like a design-tool type-box inspection. Font sizes are fitted at runtime with measureText so no row collides, and a SCROLL hint fades once scrolling starts.",
            states: { from: "ten closed rows of italic serif text with the large word at the top of its sine path and the selection outline collapsed", to: "rows slide open around the travelling word as it reaches the bottom, outlines and handles tracking every text box, then the whole layout resets when scrolling back up" },
            cssProperties: ["720x900 canvas scaled with max-width/max-height 100% on a sticky 100svh stage inside a 300vh runway", "pure black #000 background with white italic Instrument Serif and Georgia/Times fallbacks", "inline scoped stylesheet with all selectors under .kt-root", "Figma-style thin white union outlines and 10px square black/white selection handles", "cqw-scaled SCROLL hint with a dripping-line keyframe in compact mode", "hidden inner scroll column with overscroll-behavior: contain and a 300% spacer in preview mode", "word-by-word reveal using overflow-hidden masks, translateY(112%), blur(6px) and a 55ms stagger", "prefers-reduced-motion showing all text immediately with no scroll animation"],
            description: "A scroll-driven kinetic typography canvas: a large italic word rides a measured sine path through ten rows of serif text, rows slide open around it, and Figma-style union outlines with square handles reveal how the type box is built.",
            libraries: ["react", "google fonts (Instrument Serif)"],
            requirements: ["no animation library, one on-demand rAF with dt-aware damping and a kick() restart on scroll", "Canvas 2D union-outline algorithm using coordinate compression of rectangle edges", "runtime font fitting with measureText and document.fonts refit", "ResizeObserver plus window resize re-measure", "compact inner scroller for library previews and a 300vh window-scrolled runway for the demo", "IntersectionObserver word reveal with reduced-motion support"]
        }
    },    "text-funnel": {
        props: [
            { name: "compact", type: "boolean", default: "false", description: "Preview mode: a hidden inner scroll column drives the endless warp without moving the page." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the root container." }
        ],
        vibeMeta: {
            behavior: "An endless scroll-driven kinetic typography warp with no animation library. Twenty lines of bold condensed UI HUB type scroll upward through an hourglass: each output row is rendered flat to an offscreen canvas at 3x supersample, then copied row-by-row with a per-row horizontal scale (narrow 0.55 at the throat, flaring to 1.30 at the edges), left offset and vertical stretch (1.26 through the middle) - a true continuous warp, not a CSS transform. New lines slide in from off-screen right at the bottom. Scroll position maps modulo a 640-unit block so the list loops seamlessly, with pos eased toward target at 0.16 per frame and an invisible whole-loop recentre when scroll nears either end so the run never stops.",
            states: { from: "a full line entering from off-screen right at the bottom of the funnel", to: "that line squeezed through the narrow throat and flaring out at the top before wrapping seamlessly back into the endless loop" },
            cssProperties: ["540x540 canvas at RS=3 backing store, CSS-scaled with min(100vw,100vh) on a fixed full-screen stage", "pure black #000 background with white Impact/Arial-Black type and italic '~' segments", "inline scoped stylesheet with all selectors under .tf-root", "hidden inner scroll column with overscroll-behavior contain and a 50000px spacer in preview mode", "position fixed stage in full demo, sticky stage in compact preview", "prefers-reduced-motion snaps scroll follow to 1:1 with no easing lag"],
            description: "An endless scrolling text funnel: twenty lines of bold type rise through an hourglass warp that squeezes glyphs narrow in the middle and flares them at both ends, sliding in from the right at the bottom and looping seamlessly.",
            libraries: ["react"],
            requirements: ["no animation library, one on-demand rAF with a scroll kick() restart", "cardinal-spline warp tables (SX, G, OX, TRK) sampled per output row plus a cumulative V mapping for vertical stretch", "true continuous warp by flat-offscreen drawing then row-by-row drawImage resampling", "runtime font detection with measureText cap-height fitting, widthK calibration and document.fonts refit", "endless scroll via modulo BLOCK and invisible whole-loop recentring, window.__seek for scrub testing", "ResizeObserver and window resize handling with compact inner scroller support"]
        }
    },    "ring-image": {
        props: [],
        vibeMeta: {
            behavior: "A self-contained Reelwall document rendered in an isolated iframe. React 19, ReactDOM and Motion are inlined in the supplied source. Sixteen 270x480 cards orbit a zero-size 3D rig using radius, perspective, tilt, roll and scale motion values. An intro loader preloads generated SVG data-URI covers, animates a 0-100 counter, then reveals the ring with staggered opacity and clip-path transitions. After reveal the ring auto-rotates at 14 degrees per second under a spring-damped angle and velocity model; pointer drag, wheel and arrow keys retarget the ring, with inertial flick and 45-degree arrow snapping. Front-facing cards receive an is-live class and a slow alternating CSS image drift, while the caption glitches every 3.2s.",
            states: { from: "paper loader with a blinking dot, glitching Loading Reels caption and 0 percent counter", to: "a revealed 3D card ring with fixed chrome, live front-card drift, and drag, wheel or keyboard rotation" },
            cssProperties: ["fixed full-viewport stage with touch-action:none", "3D card faces with backface-visibility:hidden and preserve-3d transforms", "--intro-persp, --intro-tilt and --intro-roll custom properties driven by Motion values", "7s alternating drift keyframes on .is-live .front img", "clip-path reveal on .frame and staggered chrome entrances", "focus-visible outline on cards and reduced-motion opt-out"],
            description: "A draggable 3D reel ring: sixteen generated cover cards orbit around a spring-damped carousel with an intro loader, hover drift, keyboard and wheel control, and a glitching Reelwall wordmark.",
            libraries: ["react", "motion (bundled in the supplied HTML source)"],
            requirements: ["single self-contained HTML document with inlined React, ReactDOM and Motion", "iframe srcdoc isolation so the supplied source stays byte-for-byte exact", "logical 1700x1250 viewport scaled to fit any preview surface", "pointer takeover bridge that freezes idle auto-rotation while hovered", "generated SVG data-URI covers with no external assets", "prefers-reduced-motion support"]
        }
    },
    "deal-wheel": {
        props: [
            { name: "className", type: "string", default: "''", description: "Extra classes on the preview container." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline style forwarded to the preview container." },
        ],
        vibeMeta: {
            behavior: "A self-contained Deal hero document rendered in an isolated iframe. Thirty-four 150x267 cards are dealt into a 3D wheel over 2.6s with outCubic stagger, then a 1.9s inOut lift raises the wheel, tilts the stage 12deg, reveals a blue sky gradient with five cloud blobs and fades in the header and headline. A 0-100 shuffle counter tracks the deal. Pointer drag, wheel scroll and inertial flick rotate the wheel; cards within 40 degrees show a looping sheen. Escape, Tab or Skip intro ends the intro immediately.",
            states: { from: "dark #0d1b3a stage with a 0 counter and hidden cards", to: "a revealed fanned 3D card wheel under a bright sky with clouds, gold-backed faces and drag, swipe or wheel rotation" },
            cssProperties: ["full-viewport hero with perspective 1400px and preserve-3d", "backface-visibility hidden card faces with per-card transform cache", "2.6s sheen keyframes on live cards", "sky opacity and cloud translateY driven by the lift value", "gold focus-visible outlines and prefers-reduced-motion opt-out"],
            description: "A dealt deck of thirty-four reel cards fans into a drag-and-scroll 3D wheel with a shuffle counter, sky and cloud reveal, gold-backed faces and inertial flick, delivered as a byte-for-byte self-contained HTML document.",
            libraries: ["vanilla HTML, CSS and JavaScript (supplied source)", "React iframe wrapper"],
            requirements: ["supplied HTML kept byte-for-byte exact via ?raw import and iframe srcDoc", "N=34 with STEP=360/N, DEAL_S=2.6 and LIFT_S=1.9", "per-card visibility and transform caches to avoid redundant style writes", "pointer capture bridge for library preview takeover", "ResizeObserver and iframe resize notification", "prefers-reduced-motion starts fully revealed", "no npm dependencies"]
        }
    },    "acoding-mesh-drift-gradient": {
        props: [
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Optional content rendered above the animated mesh gradient." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the outer container." }
        ],
        vibeMeta: {
            behavior: "A fullscreen-triangle WebGL1 fragment shader renders an animated lime-on-black mesh-drift blob gradient with domain warping, cursor swirl interaction, vignette, and grain. Animation runs via requestAnimationFrame and pauses when the tab is hidden.",
            states: { from: "static dark canvas", to: "continuously animated mesh-drift shader with pointer-reactive swirl" },
            cssProperties: ["position", "inset", "overflow", "background", "canvas"],
            description: "Acoding Mesh Drift Gradient is a full-bleed animated WebGL mesh drift gradient background for React hero sections and landing pages. It features lime and black organic blob motion, cursor swirl interaction, grain, vignette, and high-performance shader rendering. SEO-friendly for animated mesh gradient background, WebGL gradient React component, lime hero background, shader gradient landing page, and interactive gradient background.",
            libraries: ["react"],
            requirements: ["WebGL1-capable browser", "requestAnimationFrame animation loop", "ResizeObserver for responsive canvas sizing", "Pointer events for cursor swirl interaction"]
        }
    },
    "acoding-gradient-bars": {
        props: [
            { name: "numBars", type: "number", default: "7", description: "Number of vertical gradient bars." },
            { name: "gradientFrom", type: "string", default: '"rgb(255, 60, 0)"', description: "Bottom/start color of each gradient bar." },
            { name: "gradientTo", type: "string", default: '"transparent"', description: "Top/end color of each gradient bar." },
            { name: "animationDuration", type: "number", default: "2", description: "Pulse animation duration in seconds." },
            { name: "backgroundColor", type: "string", default: '"rgb(10, 10, 10)"', description: "Background color behind the bars." },
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Optional content rendered above the bars." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the outer section." }
        ],
        vibeMeta: {
            behavior: "Vertical gradient bars are generated across the container with a center-weighted height curve and pulse via a CSS scaleY keyframe animation with staggered delays.",
            states: { from: "bars at initial scale", to: "bars pulse to 70% of initial scale in alternating rhythm" },
            cssProperties: ["linear-gradient", "transform", "scaleY", "animation", "flex"],
            description: "Acoding Gradient Bars is an animated gradient bars background component for React hero sections and landing pages. It renders pulsing vertical gradient columns with configurable color, count, speed, and background for modern SaaS and startup websites. SEO-friendly for animated gradient background, gradient bars React component, hero background animation, and landing page gradient effect.",
            libraries: ["react"],
            requirements: ["CSS keyframe animation (inline style tag)", "Responsive full-bleed container"]
        }
    },
    "blue-mesh-gradient-background": {
        props: [
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Optional content rendered above the animated mesh gradient." },
            { name: "className", type: "string", default: '""', description: "Additional class names for the outer container." }
        ],
        vibeMeta: {
            behavior: "A full-bleed WebGL2 canvas renders an animated blue mesh gradient using fractal Brownian motion, sine domain warping, and swirl distortion, continuously redrawing on requestAnimationFrame.",
            states: { from: "static dark blue container", to: "continuously animated blue mesh/wave gradient shader background" },
            cssProperties: ["position", "inset", "overflow", "background", "canvas"],
            description: "Blue Mesh Gradient Background is a full-bleed animated blue mesh gradient for React hero sections and landing pages. It uses a WebGL2 fragment shader with Perlin-style noise, fbm, domain warping, and swirl distortion to create flowing ocean-blue waves. SEO-friendly for searches like animated gradient background, mesh gradient React, blue hero background, WebGL gradient background, and landing page gradient effect.",
            libraries: ["react"],
            requirements: ["WebGL2-capable browser", "requestAnimationFrame animation loop", "ResizeObserver for responsive canvas sizing"]
        }
    },
    "corner-grain-gradient": {
        props: [
            { name: "speed", type: "number", default: "1", description: "Animation speed for the shader motion." },
            { name: "scale", type: "number", default: "1", description: "Overall scale of the gradient pattern." },
            { name: "rotation", type: "number", default: "0", description: "Rotation angle in degrees." },
            { name: "offsetX", type: "number", default: "0", description: "Horizontal offset of the gradient pattern." },
            { name: "offsetY", type: "number", default: "0", description: "Vertical offset of the gradient pattern." },
            { name: "softness", type: "number", default: "0.5", description: "Softness of the gradient edges." },
            { name: "intensity", type: "number", default: "0.5", description: "Intensity of the gradient colors." },
            { name: "noise", type: "number", default: "0.25", description: "Noise/grain amount applied over the gradient." },
            { name: "shape", type: '"corners" | "wave" | "dots" | "truchet" | "ripple" | "blob" | "sphere"', default: '"corners"', description: "Shader shape mode." },
            { name: "frame", type: "number", default: "2854.5", description: "Frame value used by the shader animation." },
            { name: "colors", type: "string[]", default: '["#FFFFFF","#FC7819","#FC7819","#FFFFFF"]', description: "Gradient color stops." },
            { name: "colorBack", type: "string", default: '"#00000000"', description: "Background color behind the gradient." },
            { name: "className", type: "string", default: '"absolute inset-0 bg-black"', description: "Additional class names for the shader element." },
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Optional content rendered above the gradient." }
        ],
        vibeMeta: {
            behavior: "A full-bleed @paper-design/shaders-react GrainGradient renders warm corner-lit shader colors with animated grain noise inside a relative black container, optionally layering content above it.",
            states: { from: "static container before shader paint", to: "animated grain shader gradient with configurable corner glow and noise" },
            cssProperties: ["position", "inset", "background", "overflow", "z-index"],
            description: "Corner Grain Gradient is a standalone warm grain shader background for React hero sections and landing pages. It extracts the right-side Paper GrainGradient effect into a reusable full-bleed component with configurable colors, shape, softness, intensity, noise, and motion speed.",
            libraries: ["react", "@paper-design/shaders-react"],
            requirements: ["@paper-design/shaders-react GrainGradient", "WebGL-capable browser", "relative/absolute full-bleed container"]
        }
    },
    "acoding-gradient": {
        props: [
            { name: "startingGap", type: "number", default: "125", description: "Initial radial gradient width/size percentage." },
            { name: "Breathing", type: "boolean", default: "false", description: "Enables the breathing expansion/contraction animation." },
            { name: "gradientColors", type: "string[]", default: '["#0A0A0A","#2979FF","#FF80AB","#FF6D00","#FFD600","#00E676","#3D5AFE"]', description: "Colors used by the radial gradient stops." },
            { name: "gradientStops", type: "number[]", default: "[35, 50, 60, 70, 80, 90, 100]", description: "Percentage stops for each gradient color (0-100)." },
            { name: "animationSpeed", type: "number", default: "0.02", description: "Breathing animation speed; lower is slower." },
            { name: "breathingRange", type: "number", default: "5", description: "How far the gradient expands/contracts while breathing." },
            { name: "containerStyle", type: "React.CSSProperties", default: "{}", description: "Inline styles applied to the gradient layer." },
            { name: "containerClassName", type: "string", default: '""', description: "Additional class names for the outer container." },
            { name: "topOffset", type: "number", default: "0", description: "Extra top offset shaping the radial gradient vertical size." }
        ],
        vibeMeta: {
            behavior: "A full-bleed radial gradient background animates in with a Framer Motion fade/scale entrance and can breathe by expanding and contracting its radial size on a requestAnimationFrame loop.",
            states: { from: "scaled and faded out on mount", to: "visible animated radial gradient with optional breathing pulse" },
            cssProperties: ["background", "radial-gradient", "transform", "opacity", "position"],
            description: "Acoding Gradient is a full-bleed animated radial gradient background for React hero sections. It combines a smooth Framer Motion entrance with a configurable requestAnimationFrame radial-gradient loop, optional breathing motion, and customizable color stops for branded landing pages.",
            libraries: ["react", "framer-motion"],
            requirements: ["framer-motion for entrance animation", "requestAnimationFrame loop for gradient breathing", "gradientColors and gradientStops arrays must be same length", "absolute-positioned container for full-bleed background"]
        }
    },
    "gradient-ascii": {
        props: [
            { name: "colors", type: "string[]", default: "['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']", description: "Gradient ramp, capped at eight colours and converted to Lab space in JavaScript before shader interpolation." },
            { name: "shape", type: "'horizon' | 'pinch' | 'rise' | 'eclipse'", default: "'horizon'", description: "Field generator used by the fragment shader." },
            { name: "characters", type: "string", default: "' =+xX0S8#@'", description: "Ordered glyph ramp baked into a Canvas 2D atlas; duplicates are removed." },
            { name: "cellSize", type: "number", default: "18", description: "Glyph cell height in CSS pixels, clamped to 6-64." },
            { name: "density", type: "number", default: "0.8", description: "Probability that a glyph cell is present, clamped to 0-1." },
            { name: "glyphOpacity", type: "number", default: "0.85", description: "Glyph alpha multiplier, clamped to 0-1." },
            { name: "glow", type: "number", default: "0.2", description: "Blur-halo strength; zero skips the two-pass blur pipeline." },
            { name: "depthOfField", type: "number", default: "0", description: "Fraction of cells rendered softer and dimmer to fake depth, clamped to 0-1." },
            { name: "flicker", type: "number", default: "0.2", description: "Per-cell glyph flicker amount, clamped to 0-1; disabled under reduced motion." },
            { name: "softness", type: "number", default: "0.5", description: "Shape edge softness, clamped to 0-1." },
            { name: "scale", type: "number", default: "1", description: "Field zoom, clamped to 0.4-2.5." },
            { name: "flow", type: "number", default: "0.5", description: "Noise warp amount, clamped to 0-2." },
            { name: "speed", type: "number", default: "1", description: "Animation rate multiplier; zero freezes time." },
            { name: "gradientOpacity", type: "number", default: "0.9", description: "Gradient field contribution under the glyph layer, clamped to 0-1." },
            { name: "grain", type: "number", default: "0.08", description: "Animated film-grain strength, clamped to 0-0.4." },
            { name: "variation", type: "number", default: "0", description: "Seed for noise, glyph selection and flicker." },
            { name: "mouseInteraction", type: "boolean", default: "true", description: "Enables pointer scramble trails." },
            { name: "scrambleRadius", type: "number", default: "0.1", description: "Pointer scramble radius in field coordinates, clamped to 0.02-0.4." },
            { name: "clickEffect", type: "'none' | 'wave' | 'burst'", default: "'wave'", description: "Click reaction: expanding wave, expanding burst, or disabled." },
            { name: "intro", type: "boolean", default: "true", description: "Plays the 2.4s gradient reveal; skipped under reduced motion." },
            { name: "lightMode", type: "boolean", default: "false", description: "Switches glyph and gradient compositing for light backgrounds." },
            { name: "fontFamily", type: "string", default: "'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace'", description: "Font used when the glyph atlas is rasterised." },
            { name: "dpr", type: "number", default: "undefined", description: "Device-pixel-ratio override; the renderer caps DPR at 2." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline styles merged onto the root container." },
        ],
        vibeMeta: {
            behavior: "A WebGL2 fragment shader paints a Lab-colour gradient field into two render targets, then a glyph shader samples that field through a Canvas 2D character atlas. A half-resolution pass draws the glyphs, a separable blur builds the halo, and a composite pass blends gradient, glyphs, halo and animated grain. Pointer movement injects up to 24 decaying scramble points; clicks inject up to four wave or burst pulses. The loop is requestAnimationFrame-driven, pauses outside the viewport or hidden tab, and stops entirely for reduced motion after the intro.",
            states: { from: "a black stage with the gradient hidden behind an intro reveal", to: "a fully revealed ASCII gradient with pointer scramble trails and click waves or bursts" },
            cssProperties: ["WebGL2", "multiple render targets", "fragment shaders", "Canvas 2D glyph atlas", "textureGrad mip sampling", "separable blur", "pointer events", "ResizeObserver", "IntersectionObserver", "prefers-reduced-motion", "devicePixelRatio cap"],
            description: "A WebGL2 gradient field rendered as a reactive ASCII glyph grid with four shapes, pointer-driven scramble trails, click waves or bursts, glow, grain, depth-of-field and reduced-motion support.",
            libraries: ["react"],
            requirements: ["React 19", "WebGL2 context", "KHR_parallel_shader_compile support with fallback", "Canvas 2D glyph atlas", "ResizeObserver", "IntersectionObserver", "requestAnimationFrame loop", "Pointer events", "prefers-reduced-motion handling", "DPR cap at 2", "Full WebGL resource teardown"]
        }
    },
    "terminal-ui": {
        props: [
            { name: "onComplete", type: "() => void", default: "undefined", description: "Fired once after the final bar phase finishes." },
            { name: "className", type: "string", default: "undefined", description: "Extra class names on the terminal card root." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline styles merged over the card; pass minWidth: 0 to fit narrow preview containers." },
        ],
        vibeMeta: {
            behavior: "A nine-phase terminal intro driven by one onComplete-chained state machine. Dividers append instantly and advance after 80ms; bars mount a ShimmerLoader whose rAF fill, cycling icon/label, optional percent and token counter all finish at duration, then advance 150ms later; the lines phase mounts one TypeWritter at a time so each status line types before the next begins; messages advance after 400ms; the final bar fires onComplete once. The root is a #0f0e17 monospace card with 24px 28px padding, 10px row gap and a user-overridable 520px minWidth.",
            states: { from: "an empty dark terminal card", to: "a complete scan transcript with shimmer bars, typed status lines, the launch message and onComplete fired once" },
            cssProperties: ["inline #0f0e17 card", "Cascadia Code/Fira Code/Consolas monospace stack", "10px flex column gap", "scoped blink keyframes", "violet shimmer fill", "blinking typewriter caret"],
            description: "A sophisticated terminal-style intro sequence component that combines shimmer loaders and typewriter effects to create authentic console experiences. Features multiple animation phases, customizable sequences, and developer-themed loading animations.",
            libraries: ["react", "ShimmerLoader", "TypeWritter"],
            requirements: ["onComplete-chained phase machine", "ShimmerLoader with rAF progress", "TypeWritter with per-character timing", "inline styles only", "style prop override for responsive previews"]
        }
    },
    "flowing-blue-background": {
        props: [
            { name: "speed", type: "number", default: "0.5", description: "Flow speed multiplier applied to the shader time uniform." },
            { name: "className", type: "string", default: "undefined", description: "Optional class names merged onto the root container." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline styles merged onto the root container." },
        ],
        vibeMeta: {
            behavior: "A fullscreen WebGL quad samples an embedded blue JPEG texture with cover-fit mapping. Two value-noise fields drive a slow circular UV displacement that grows toward the lower glow, and a soft sine breathing term modulates brightness there. The animation loop uses requestAnimationFrame, caps DPR at 2, resizes from the component root and pauses under reduced motion.",
            states: { from: "a cover-fitted blue image with subtle displacement", to: "a continuously flowing blue field with stronger lower glow motion and breathing" },
            cssProperties: ["webgl", "canvas", "fragment-shader", "value-noise", "cover-fit", "dpr-cap", "reduced-motion"],
            description: "A full-surface WebGL background with noise-driven flowing displacement, cover-fit texture mapping, DPR cap and reduced-motion support.",
            libraries: ["react"],
            requirements: ["WebGL1 vertex and fragment shaders", "embedded base64 JPEG texture", "value-noise UV displacement", "cover-fit aspect mapping", "ResizeObserver and window resize", "DPR cap 2", "window.__seek/__play/__pause", "prefers-reduced-motion"]
        }
    },
    "fluid-type": {
        props: [
            { name: "lines", type: "string[]", default: "[]", description: "The words to render, one line each. The type is auto-sized so the longest line fills about nine tenths of the width." },
            { name: "colors", type: "string[]", default: '["#0a45ff", "#22d3ee", "#e8321f", "#ff8a1f"]', description: "Four chrome colours: deep and light cool, then deep and light warm, sampled by the glass refraction." },
            { name: "spill", type: "number", default: "0.16", description: "How much of the glass shows outside the letters, 0 to 1." },
            { name: "linger", type: "number", default: "1", description: "How long the trail lingers before it fades, roughly in seconds." },
            { name: "swirl", type: "number", default: "1", description: "How strongly the trail drifts along its own flow after the pointer passes." },
            { name: "aberration", type: "number", default: "50", description: "How far the glass splits light into its colour channels, 0 to 100; 50 matches the original dispersion." },
            { name: "mark", type: "{ paths: string[]; cut?: string; cutWidth?: number }", default: "undefined", description: "Optional mark drawn before the first line as SVG path data in a 100 by 100 box centred on 0; cut is stroked out and filled back in for a hairline gap." },
            { name: "outline", type: "string", default: '"rgba(255,255,255,0.2)"', description: "Colour of the letter outlines behind the glass." },
            { name: "className", type: "string", default: '""', description: "Classes applied to the root; set the font family, weight and tracking here because the canvas mask inherits them." },
        ],
        vibeMeta: {
            behavior: "A WebGL2 liquid-glass text reveal in three passes. A quarter-resolution paint target stores pointer velocity plus two weights that fade at different rates; every frame the pointer is drawn as a capsule from its last position to the current one, and a blurred copy pushes the paint along its own flow so the trail drifts like liquid. A display pass samples the paint as a height field to build a glass normal, smears a dark chrome scene along the motion in nine jittered taps, bends each colour channel by the aberration, traces the letter rims through the same lens, and shows the glass in full inside the type and faintly outside it. A resting light band sweeps the outlines while the pointer is away; a 2.6s opening sweep runs once when the component first becomes visible.",
            states: { from: "dim outlined words on black with a light band crossing them", to: "a liquid-glass trail refracting warm and cool chrome inside the letters with a lit chromatic bevel" },
            cssProperties: ["WebGL2", "half-float render targets", "quarter-resolution paint sim", "nine-tap gaussian blur", "canvas text mask", "chromatic aberration", "additive rim compositing", "pointer events", "IntersectionObserver", "ResizeObserver", "prefers-reduced-motion", "devicePixelRatio cap 1.5"],
            description: "A WebGL2 liquid-glass cursor reveal: pointer trails drift like liquid and refract a dark chrome scene through giant outlined type, with motion smear, chromatic aberration and a still resting sweep for reduced motion.",
            libraries: ["react"],
            requirements: ["React 19", "WebGL2 with EXT_color_buffer_float for the animated trail", "static sweep fallback when float render targets or reduced motion are unavailable", "Canvas 2D text mask sized to the canvas", "quarter-resolution paint and eighth-resolution blur targets", "IntersectionObserver and ResizeObserver", "requestAnimationFrame loop", "prefers-reduced-motion handling", "DPR cap at 1.5", "full WebGL resource teardown"]
        }
    },
    "coding": {
        props: [
            { name: "steps", type: "Step[]", default: "5 built-in demo steps", description: "The deck: each step carries its card face as ReactNode and a screen-reader label. Faces are drawn twice (plain and filled with the light), so colour them with --step-bg, --step-ink, --step-mute, --step-accent and --step-track." },
            { name: "marquee", type: "string", default: '"How It Works"', description: "The giant line that slides behind the deck." },
            { name: "length", type: "number", default: "5", description: "Height of the section in screens; more is slower. In contained mode it is a share of the scroll frame." },
            { name: "aspect", type: "number", default: "1.12", description: "Card height as a share of its width." },
            { name: "radius", type: "number", default: "24", description: "Corner radius of the cards, in pixels." },
            { name: "tint", type: "string", default: '"#0a45ff"', description: "The light a card rises filled with before it drains away, soft edged, as the card lands." },
            { name: "tintInk", type: "string", default: '"#ffffff"', description: "Text colour on a card while it is filled with the light." },
            { name: "curl", type: "number", default: "110", description: "How far a card is curled back as it comes up, in degrees from its bottom edge to its top edge." },
            { name: "bounce", type: "number", default: "0.5", description: "How lively the springs are: 0 settles without a wobble, 1 overshoots and sways." },
            { name: "children", type: "ReactNode", default: "undefined", description: "Layers inside the pinned screen, under the marquee and the cards; they can read --p (scroll progress, 0 to 1)." },
            { name: "marqueeClassName", type: "string", default: '""', description: "Classes for the sliding line: size, weight and colour." },
            { name: "className", type: "string", default: '""', description: "Classes for the root section." },
            { name: "contained", type: "boolean", default: "false", description: "UI HUB addition: fill a fixed-height parent and read progress from its scroller, for library previews." },
            { name: "scrollerRef", type: "RefObject<HTMLElement | null>", default: "section parent", description: "UI HUB addition: the element that scrolls the deck in contained mode." },
            { name: "initialProgress", type: "number", default: "0", description: "UI HUB addition: where the contained deck opens, 0 to 1, so an idle preview starts on a real pile of cards." },
            { name: "compact", type: "boolean", default: "false", description: "UI HUB addition on the Coding wrapper: scrub the deck inside a fixed-height frame instead of the page." },
        ],
        vibeMeta: {
            behavior: "A process told as a deck, pinned in one screen. A giant marquee drifts across the stage while cards rise from below like sheets out of a slot: each is cut into 16 horizontal strips hinged on their top edge, so it can curl back and unroll flat as it lands. A spring per card follows the scroll with substeps, overshoots and settles; the newest card lands with a radial mask filling it with the light, which drains away from the bottom up as the card flattens. Across a card, one gradient shades the curled top, and every card already landed below adds a step-up, a 5% shrink and dimming, so older steps stay readable on the pile. The deck leans on a softer spring with scroll speed, and the top card floats on a slow sine.",
            states: { from: "an empty pinned stage with a sliding marquee and the first card curled up out of the slot, filled with light", to: "a settled pile of flat cards, the newest plain, the older steps dimmed and stepped back, the marquee still sliding" },
            cssProperties: ["CSS 3D transforms", "preserve-3d strip hinge (16 segments)", "radial-gradient mask fill", "container query units (cqw)", "spring integration with substeps", "linear-gradient curl shading", "sticky pinned stage", "IntersectionObserver", "ResizeObserver", "prefers-reduced-motion"],
            description: "A scroll-pinned step deck: cards rise out of a slot, curl like sheets, land filled with the light and drain to plain while the pile steps back and a giant marquee slides behind it.",
            libraries: ["react"],
            requirements: ["React 19", "no canvas, WebGL or animation library - DOM, CSS 3D and rAF only", "a scrolling ancestor (the page, or the inner scroller in compact/contained mode)", "container-query units for the card faces", "prefers-reduced-motion resolves to the settled end state", "IntersectionObserver pauses the loop off screen"],
        },
    },
    "tunnel-scroll": {
        props: [
            { name: "images", type: "TunnelImage[]", default: "16 built-in tiles", description: "The photographs that paper the wall, as `{ src, alt }` pairs. Neighbours around the ring and along the tube never repeat, so the wall never tiles visibly." },
            { name: "mode", type: "\"scroll\" | \"auto\"", default: "\"scroll\"", description: "`scroll` dives with the page as the pinned track passes; `auto` runs the unattended loop: dive in, hold on the wall, float back out on an 11s period." },
            { name: "track", type: "string", default: "\"320svh\"", description: "Scroll length of the pinned track in `scroll` mode, as any CSS length. More track is a slower dive." },
            { name: "height", type: "string", default: "\"100svh\"", description: "Height of the pinned viewport the canvas fills." },
            { name: "spin", type: "number", default: "1.4", description: "Twist speed of the tube in turns per minute; the wall turns under the camera while the dive progress is held." },
            { name: "className", type: "string", default: "\"\"", description: "Extra classes on the root track element." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline styles merged onto the root track element." },
            { name: "scrollerRef", type: "React.RefObject<HTMLElement | null>", default: "undefined", description: "UI HUB addition: the element that scrolls the pinned track. When set, progress is read from it instead of the page, so the dive can scrub inside a preview." },
            { name: "initialProgress", type: "number", default: "0.42 in preview", description: "UI HUB addition: where a contained scroll track opens, 0 to 1, so the preview starts on a real mid-tube frame instead of the empty mouth." },
            { name: "hold", type: "number", default: "undefined", description: "UI HUB addition: hold the dive at a fixed progress instead of following scroll or the auto loop, so a frozen preview still shows a real mid-tube frame." },
            { name: "background", type: "string", default: "\"#f3f3f1\"", description: "UI HUB addition: stage and WebGL clear color behind the tube. Auth pages use a near-black value so the tunnel blends into the dark shell." },
            { name: "compact", type: "boolean", default: "false", description: "UI HUB addition on the Tunnel Scroll wrapper: fill a fixed-height library preview with its own scroll track, so the preview scrubs the dive instead of taking over the page scroll." },
        ],
        vibeMeta: {
            behavior: "A cylinder of photographs rendered with Three.js: radius 6, length 70, 14 tiles around and 28 rings, each tile 93% of its cell with a 9px rounded alpha mask. Rings are offset half a tile so the wall reads as brickwork, and `photoFor` maps (ring, i) to (i*3 + ring*5 + (ring%2)*7) % n so no neighbour repeats. A MeshBasicMaterial per photo draws one InstancedMesh, so the whole wall is 16 draw calls. Camera progress p is eased toward the scroll ratio (or the auto loop: 0 for 12% of the period, smooth dive to 50%, hold to 66%, float back out). `cameraAt(p)` glides z from -2 to -56 as the dive eases 0..0.62, then pitches the camera to PI/2 and lifts it slightly as `turn` eases 0.55..1, so you end facing the wall you were rushing past. The tube group spins around z at `spin` turns per minute. A raycaster against the instanced meshes picks the tile under the pointer, which lifts 6% off the wall and grows 8% on an eased hover amount; the cursor becomes a pointer while a tile is hovered.",
            states: { from: "a white mouth looking down a long bone-white tube, a black disc at the far end and tiny photographs on the wall", to: "a wall of full-height photographs passing in front of the camera as it turns to face the tube, one tile lifted under the pointer" },
            cssProperties: ["full-bleed WebGL canvas with a rounded alphaMap for soft tile corners", "sticky pinned stage inside a 320svh scroll track", "smoothstep dive and turn curves over a single progress value", "instance matrix basis built from theta so tiles are chords of the cylinder", "hover lift and scale on an eased per-tile amount", "prefers-reduced-motion drops the twist and the auto loop"],
            description: "A scroll-pinned dive through a cylinder papered with photographs: the camera glides down the tube, twists, then turns to face the wall, and hovering lifts the tile under the pointer.",
            libraries: ["three", "react"],
            requirements: ["React 19 and three (already installed at ^0.183)", "sixteen cross-origin webp tiles from kedhar-components.pages.dev (Access-Control-Allow-Origin: *)", "WebGL2 or WebGL1 - the renderer falls back gracefully if context creation throws", "the supplied engine kept intact; additions are the hold, scrollerRef, initialProgress, background and compact wrappers only", "prefers-reduced-motion resolves to a still frame", "IntersectionObserver stops the loop off screen"],
        },
    },

    "cosmic-rosette": {
        props: [
            { name: "core", type: "boolean", default: "true", description: "Draws the bright centre the gas rings sit around. Turning it off leaves only the outer filaments." },
            { name: "coreColor", type: "string", default: '"#6823C3"', description: "Colour of the nebula core, as hex or an rgb()/rgba() string. It is multiplied up to 2x inside the core mask plus a 1.5x exponential glow." },
            { name: "midColor", type: "string", default: '"#007BFF"', description: "Inner filament colour: the base of the three-stop gradient and the tint of the ring light that follows the core." },
            { name: "accentColor", type: "string", default: '"#9900FF"', description: "Second filament stop. The gas blends mid -> accent as the fbm value rises." },
            { name: "outerColor", type: "string", default: '"#F9F9F9"', description: "Outermost filament stop, reached at the highest fbm values, so the ribbons cool toward white at their peaks." },
            { name: "detail", type: "number", default: "20", description: "1-20. How fine the gas filaments break up: mapped to a 1.8x-5x multiplier on the noise domain before it is domain-warped." },
            { name: "brightness", type: "number", default: "32", description: "0-100. Overall exposure; 100 drives the shader up to 3x neutral, where the gas is still legible instead of blowing out." },
            { name: "speed", type: "number", default: "30", description: "0-30. How fast the gas churns: mapped to a 0-3x rate on the shader clock, so the nebula still evolves at the top of the range." },
            { name: "rotation", type: "number", default: "15", description: "0-20. How fast the whole field turns on the spot, on top of the noise churn." },
            { name: "style", type: "React.CSSProperties", default: "undefined", description: "Inline styles merged onto the canvas, which is 100% x 100% of its parent by default." },
        ],
        vibeMeta: {
            behavior: "A rosette nebula built entirely in one fragment shader on a full-screen quad. The fragment is re-centred on the shorter axis and scaled into normalised space, then rotated by u_time * rotation, so the whole field spins around its own middle. Seven octaves of value-noise fbm (each octave rotated 0.5 rad and scaled 2.1x) are sampled three times: once on the raw position, once as q, and once as r reading q, so the domain is warped twice before the final f = fbm(p + 4r) that every other term reads. f drives the core mask, the filament density, the three-stop mid -> accent -> outer gradient and the dust mask (which fades to 1 away from the centre, so the middle stays misted and the rim stays sharp). A radial distance term, distorted by fbm so the core edge is ragged rather than circular, builds the ring band and the exponential core glow; the core is multiplied 2x and glows 1.5x inside its mask. All light is additive (ONE, ONE), and the final alpha is the max channel of the colour, so the canvas is transparent in the dark gaps and the stage behind it reads as the sky. Props are read through a ref each frame, so every control is live without restarting the WebGL context, and the canvas is re-sized from clientWidth/clientHeight at a DPR cap of 2 on every frame.",
            states: { from: "a smooth, low-contrast blue-violet haze with a soft glowing centre", to: "crisp multi-coloured filaments spiralling out of a bright core, the ribbon peaks cooling to white and the gaps clearing to the stage behind" },
            cssProperties: ["full-bleed WebGL canvas", "one fragment shader on a triangle-strip quad", "seven-octave value-noise fbm", "double domain warping (q, then r, then f)", "additive blending (ONE, ONE)", "alpha carries the light, so no backdrop is painted", "premultiplied alpha context", "per-frame clientWidth/clientHeight resize", "devicePixelRatio capped at 2", "WebGL program and buffer teardown on unmount"],
            description: "A raw-WebGL rosette nebula: domain-warped fbm filaments spiral around a glowing core, additively blended onto a transparent canvas so the stage behind it is the sky.",
            libraries: ["react"],
            requirements: ["React 19", "WebGL 1 with alpha and premultipliedAlpha; if the context cannot be created the component renders nothing", "no animation library - one GLSL fragment shader drawn on a full-screen quad", "a positioned parent with real width and height, since the canvas fills 100% x 100% of it", "devicePixelRatio capped at 2 to keep a phone from paying 3x the fill rate", "continuous rotation with no prefers-reduced-motion branch"],
        },
    },

    "smoke-wind-footer": {
        props: [
            { name: "height", type: "number | string", default: "760", description: "Stage height in px (number) or any CSS length string; the WebGL canvas fills this area." },
            { name: "heading", type: "string", default: '"Build stunning interfaces with UI HUB."', description: "Large CTA headline rendered above the smoke stage." },
            { name: "cta", type: "string", default: '"Explore components on UI HUB."', description: "Supporting line under the heading." },
            { name: "email", type: "string", default: '"uihub.design@gmail.com"', description: "Contact address shown in the connect column and used as the newsletter placeholder." },
            { name: "columns", type: "FooterColumn[]", default: "DEFAULT_COLUMNS", description: "Footer link columns with a title and an array of { label, href } links." },
            { name: "onSubscribe", type: "(email: string) => void", default: "undefined", description: "Called with the submitted newsletter email; when omitted the form just confirms locally." },
            { name: "className", type: "string", default: "undefined", description: "Optional class applied to the footer root." },
        ],
        vibeMeta: {
            behavior: "A full-bleed footer whose WebGL fluid simulation continuously forms the word UIHUB out of drifting smoke; pointer movement injects a wind gust that scatters the smoke, which then curls and re-forms into the wordmark. A headline, animated subscribe pill, link columns and legal row sit above the canvas. Reduced-motion users get a static wordmark with no simulation loop.",
            states: { from: "smoke settling into the UIHUB wordmark over the dark stage", to: "a pointer gust blowing the letters apart before they curl back and reform" },
            cssProperties: ["full-bleed WebGL canvas", "fluid advection with curl noise", "pointer-driven wind force", "smoke mask from an offscreen text texture", "container-query responsive link columns", "animated subscribe pill", "prefers-reduced-motion static fallback"],
            description: "A UI HUB-branded footer with a WebGL smoke simulation that writes UIHUB, reacts to pointer wind and reforms, plus CTA, newsletter pill, link columns and legal row.",
            libraries: ["react"],
            requirements: ["React 18+", "WebGL 1 with float/half-float textures for the fluid buffers; falls back to a static wordmark if unsupported", "no animation library - a GLSL fluid solver driven by requestAnimationFrame", "a positioned parent with real width and height; stage defaults to 760px tall", "devicePixelRatio capped to keep phones from paying extra fill rate", "prefers-reduced-motion respected"],
        },
    },

    "animated-flow": {
        props: [
            { name: "variant", type: '"blue" | "purple" | "emerald" | "solar" | "aurora" | "monochrome" | "custom" | "silk" | "abyss"', default: '"blue"', description: "Preset light/dark 5-stop color palette." },
            { name: "theme", type: '"light" | "dark" | "auto"', default: "undefined", description: "Explicit theme override for palette and vignette adaptation." },
            { name: "isDark", type: "boolean", default: "undefined", description: "Explicit dark mode indicator boolean overriding theme detection." },
            { name: "flowSpeed", type: "number", default: "1.0", description: "Velocity multiplier for the fluid animation clock." },
            { name: "zoomScale", type: "number", default: "1.15", description: "Zoom scale of the procedural noise pattern." },
            { name: "distortionWarp", type: "number", default: "2.6", description: "Domain warping intensity of the fluid field." },
            { name: "colorContrast", type: "number", default: "1.35", description: "Color vibrancy and contrast multiplier." },
            { name: "filmGrain", type: "number", default: "0.35", description: "Analog film grain opacity from 0.0 to 1.0." },
            { name: "vignetteStrength", type: "number", default: "0.0 light / 0.45 dark", description: "Corner dark vignette strength; auto-adapts by theme when omitted." },
            { name: "rotationAngle", type: "number", default: "0", description: "Rotation angle of the fluid field in degrees." },
            { name: "colors", type: "string[]", default: "undefined", description: "Up to 5 custom HEX color stops." },
            { name: "color1..color5", type: "string", default: "undefined", description: "Individual HEX color stop overrides." },
            { name: "interactive", type: "boolean", default: "true", description: "Whether the fluid responds to cursor and touch movement." },
            { name: "className", type: "string", default: "undefined", description: "Optional class applied to the root container." },
            { name: "children", type: "React.ReactNode", default: "undefined", description: "Optional foreground content rendered above the WebGL canvas." },
        ],
        vibeMeta: {
            behavior: "A full-bleed WebGL1 domain-warping fluid gradient. A full-screen quad runs a 4-octave value-noise fbm twice (q, then r) before sampling f = fbm(p + warp * r), mapping the result through a 5-stop palette with smoothstep transitions, corner vignette and procedural film grain. Cursor/touch position warps the field and is smoothed with a 0.08 lerp. DPR is capped at 1.25, the render loop pauses via IntersectionObserver when off-screen, and props update through a mutable ref at 60fps without recreating the WebGL context. Theme is resolved from explicit props, document classes/data attributes, localStorage and system preference, with a safe next-themes try/catch.",
            states: { from: "a dark, low-contrast blue haze with soft drifting filaments", to: "a bright electric-blue fluid field that bends around the cursor with fine film grain" },
            cssProperties: ["full-bleed WebGL1 canvas", "single full-screen quad", "four-octave value-noise fbm with double domain warping", "five-stop palette smoothstep", "corner vignette", "procedural film grain", "DPR capped at 1.25", "IntersectionObserver render gating", "zero-tear ref uniform sync"],
            description: "A high-performance WebGL domain-warping fluid gradient background with multi-variant palettes, film grain, rotation, light/dark switching and pointer-reactive flow.",
            libraries: ["react"],
            requirements: ["React 18+", "WebGL 1; when unavailable the canvas renders nothing", "no animation library - one GLSL fragment shader driven by requestAnimationFrame", "a positioned parent with real width and height", "@paper-design/shaders-react is not required", "next-themes is optional (safely caught if absent)"],
        },
    },

    "liquid-glass-control-center": {
        props: [
            { name: "material", type: '"regular" | "clear" | "solid"', default: "undefined", description: "Glass material: frosted, almost transparent, or opaque." },
            { name: "tint", type: "number", default: "0.5", description: "Frost intensity of regular glass from 0 to 1." },
            { name: "specular", type: "boolean", default: "true", description: "Pointer-following rim light along the glass." },
            { name: "Control: label", type: "string", default: "-", description: "Control name shown beside wide icons and read by screen readers." },
            { name: "Control: icon", type: "React.ReactNode", default: "-", description: "The symbol rendered inside the round or wide glass control." },
            { name: "Control: checked / onChange", type: "boolean / (checked: boolean) => void", default: "undefined", description: "On/off state; omit for a plain button." },
            { name: "Control: color", type: '"primary" | "accent" | "cyan" | "emerald" | "gold" | "danger" | "aurora" | "purple" | "yellow" | "black"', default: '"primary"', description: "Icon colour while on." },
            { name: "Control: wide / disc / detail / chevron", type: "boolean / string", default: "false", description: "Two-cell capsule layout, disc while off, subtitle, and up/down chevron." },
            { name: "Slider: label / icon / value / defaultValue / onChange", type: "various", default: "50", description: "Vertical glass slider from 0 to 100 with drag and keyboard control." },
            { name: "NowPlaying: title / artist / artwork / playing", type: "various", default: '"Not Playing"', description: "Two-by-two glass music card with transport buttons." },
        ],
        vibeMeta: {
            behavior: "An iPhone-style four-column Control Center grid rendered on real Apple liquid glass. LiquidGlassProvider boots a shared WebGL2 engine that captures the live page behind each surface and bends it through a lens with edge refraction, colour dispersion, frost, specular rim lighting and spring press motion. Every dimension uses container query units (cqw) so proportions hold at any width. Controls fade a white disc over dark glass, sliders follow the pointer with overscroll stretch and spring-back, and radios toggle groups. Falls back to frosted CSS where WebGL2 or workers are unavailable.",
            states: { from: "dark glass tiles floating over the animated background", to: "white-lit toggles, filled upright sliders and pointer-tracked specular highlights" },
            cssProperties: ["container-type: inline-size", "cqw-based four-column grid", "WebGL2 refraction worker", "edge refraction and colour dispersion", "pointer-following specular rim light", "spring press motion", "frosted CSS fallback", "reduced-motion support"],
            description: "An iPhone-style Control Center for React on liquid glass with round toggles, upright brightness and volume sliders, a network radio group and a music player.",
            libraries: ["react", "framer-motion", "clsx", "tailwind-merge"],
            requirements: ["React 18+", "framer-motion", "clsx + tailwind-merge", "liquid-glass-core and liquid-glass-engine (included in the source)", "WebGL2 + Web Workers for real refraction; frosted CSS fallback otherwise", "a live animated background behind the glass for the refraction to show"],
        },
    },

};
