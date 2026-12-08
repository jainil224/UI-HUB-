"use client";
/**
 * StepStack - supplied `step-stack.tsx` from Jainil Patel. The supplied animation is unchanged; the only
 * additions are optional props (`contained`, `scrollerRef`, `initialProgress`), a scroll-settle window and a
 * self-contained preview hold, so the same deck can run inside a fixed-height library preview as well as full
 * page. No extra npm dependency.
 */

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";

export type Step = {
  /** The card's face. It's drawn twice, plain and filled with the light while it rises, so colour it with
   *  var(--step-bg), var(--step-ink), var(--step-mute), var(--step-accent) and var(--step-track), each with your own
   *  fallback; the filled copy swaps them for the light's colours. */
  content: ReactNode;
  /** What screen readers hear for this step. */
  label: string;
};

type Props = {
  steps: Step[];
  /** The giant line that slides behind the deck. */
  marquee?: string;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** The light: a card rises filled with it and it drains away, soft edged, as the card lands. */
  tint?: string;
  /** Text colour on a card while it's filled with the light. */
  tintInk?: string;
  /** How far a card is curled back as it comes up, in degrees from bottom edge to top edge. */
  curl?: number;
  /** How lively the springs are: 0 settles without a wobble, 1 overshoots and sways. */
  bounce?: number;
  /** Fill a fixed-height parent instead of the viewport: the section takes its height from CSS (a share of its
   *  scroll frame) and progress is read from the scrolling element, so the deck can live inside a preview. */
  contained?: boolean;
  /** The element that scrolls the section in contained mode. Defaults to the section's parent. */
  scrollerRef?: RefObject<HTMLElement | null>;
  /** Where the deck starts in contained mode, 0 to 1, so an idle preview opens on a real pile of cards. */
  initialProgress?: number;
  /** Layers inside the pinned screen, under the marquee and the cards. They can read --p (scroll progress, 0 to 1). */
  children?: ReactNode;
  marqueeClassName?: string;
  className?: string;
};

const SEG = 16; // horizontal strips per card, so it can curl like a sheet
const PREVIEW_INTERACTION_EVENT = "uihub:preview-interaction";

/**
 * Parks the deck while it sits idle inside a catalog preview: one frame is drawn, then the loop waits for the
 * pointer. Outside a preview root (a normal page) the loop always runs. Self-contained - it only reads a DOM
 * attribute and one custom event, so the copied source still works on its own.
 */
function usePreviewHold(rootRef: RefObject<HTMLElement | null>) {
  const [hold, setHold] = useState(false);
  useEffect(() => {
    const root = rootRef.current;
    const preview = root?.closest<HTMLElement>("[data-preview-root]") ?? null;
    if (!preview) return;
    setHold(preview.getAttribute("data-preview-interacting") !== "true");
    const onInteract = (event: Event) => {
      if (!(event.target instanceof Element) || !event.target.contains(root)) return;
      setHold(!(event as CustomEvent<{ active: boolean }>).detail?.active);
    };
    document.addEventListener(PREVIEW_INTERACTION_EVENT, onInteract);
    return () => document.removeEventListener(PREVIEW_INTERACTION_EVENT, onInteract);
  }, [rootRef]);
  return hold;
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** A card's face: plain, the same face filled with the light under a soft mask, and the shading of the curl. */
function Face({ step }: { step: Step }) {
  const mask = "radial-gradient(circle at 50% 0%, #000 calc(var(--fill) * 130% - 22%), transparent calc(var(--fill) * 130% - 4%))";
  return (
    <>
      <div className="absolute inset-0">{step.content}</div>
      <div
        className="absolute inset-0"
        style={{
          ["--step-bg" as string]: "var(--tint)",
          ["--step-ink" as string]: "var(--tint-ink)",
          ["--step-mute" as string]: "color-mix(in srgb, var(--tint-ink) 72%, transparent)",
          ["--step-accent" as string]: "var(--tint-ink)",
          ["--step-track" as string]: "color-mix(in srgb, var(--tint-ink) 28%, transparent)",
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {step.content}
      </div>
      {/* The curled top falls into shade; one gradient over the whole card, so it reads as one surface. */}
      <span className="pointer-events-none absolute inset-0" style={{ background: "linear-gradient(0deg, transparent 35%, #040a26)", opacity: "var(--sh)" }} />
      {/* Cards further down the stack dim a little, like the ones under a pile. */}
      <span className="pointer-events-none absolute inset-0 bg-[#040a26]" style={{ opacity: "var(--dim)" }} />
    </>
  );
}

/** One horizontal strip of a card, from the bottom up: its slice of the face, and the next strip hinged on its top. */
function Strip({ step, k }: { step: Step; k: number }) {
  // The slice this strip shows, as shares of the card's height from the top and from the bottom.
  const top = 1 - (k + 1) / SEG;
  const bottom = k / SEG;
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  return (
    <div
      className="absolute left-0 w-full [transform-style:preserve-3d]"
      style={{
        bottom: k === 0 ? 0 : "100%",
        height: k === 0 ? `${100 / SEG}%` : "100%",
        transformOrigin: "50% 100%",
        transform: k === 0 ? undefined : "rotateX(calc(var(--c) * 1deg))",
      }}
    >
      <div
        className="absolute left-0 w-full overflow-hidden"
        style={{ top: `${-(SEG - 1 - k) * 100}%`, height: `${SEG * 100}%`, borderRadius: "var(--radius)", clipPath: `inset(${pct(top)} 0 ${pct(bottom)} 0)` }}
      >
        <Face step={step} />
      </div>
      {k + 1 < SEG && <Strip step={step} k={k + 1} />}
    </div>
  );
}

/**
 * A process told as a deck. A giant line slides across a pinned screen and, as you scroll, the steps come up from
 * below one at a time like sheets out of a slot: curled back, filled with the light, unrolling flat as they land on
 * the deck with a spring, then draining to plain with a soft curved edge. Earlier steps stay on the pile, each
 * stepping up and shrinking a little, the deck floats and leans with your scroll, and the line keeps sliding.
 */
export function StepStack({ steps, marquee = "How It Works", length = 5, aspect = 1.12, radius = 24, tint = "#0a45ff", tintInk = "#ffffff", curl = 110, bounce = 0.5, contained = false, scrollerRef, initialProgress = 0, children, marqueeClassName = "", className = "" }: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const holdRef = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const hold = usePreviewHold(section);
  useEffect(() => {
    holdRef.current = hold;
    if (!hold) wakeRef.current();
  }, [hold]);
  const settings = useRef({ aspect, curl, bounce });
  useEffect(() => {
    settings.current = { aspect, curl, bounce };
  });

  // Place the deck at its intended resting frame BEFORE the browser paints, so the
  // preview never performs a visible scroll jump on mount. After this single layout
  // pass the deck stays inert until a real wheel/touch gesture moves it.
  useLayoutEffect(() => {
    if (!contained || initialProgress <= 0) return;
    const scroller = scrollerRef?.current ?? section.current?.parentElement ?? null;
    if (!scroller) return;
    const max = scroller.scrollHeight - scroller.clientHeight;
    if (max > 0) scroller.scrollTop = max * clamp(initialProgress);
  }, [contained, scrollerRef, initialProgress]);

  useEffect(() => {
    const sec = section.current!;
    const pane = panel.current!;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-step]")];
    const band = pane.querySelector<HTMLDivElement>("[data-band]");
    const unit = pane.querySelector<HTMLSpanElement>("[data-unit]");
    const deck = pane.querySelector<HTMLDivElement>("[data-deck]");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;
    const scroller = contained ? (scrollerRef?.current ?? sec.parentElement) : null;
    let primed = false;
    // A scroll is interaction: the deck keeps following it for a moment after a fling ends, then parks again.
    let settleUntil = 0;
    const spring = els.map(() => ({ x: reduced ? 1 : 0, v: 0 }));
    const lean = { x: 0, v: 0 };
    let raf = 0;
    let then = performance.now();
    let clock = 0;
    let P = -1;
    let lastP = 0;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let unitW = 1;

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { aspect } = settings.current;
      const w = W < 640 ? Math.min(W * 0.7, 320) : Math.min(W * 0.24, 340, (H * 0.52) / aspect);
      size = { w, h: w * aspect };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      unitW = unit?.offsetWidth || 1;
      if (deck) deck.style.perspective = `${Math.max(800, W * 0.9)}px`;
    };

    // `snap` paints the exact resting state once the deck parks, so a preview that stops mid-fling lands on the
    // scroll position it actually stopped at instead of freezing a few percent behind it.
    const frame = (now: number, snap = false) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      clock += dt;
      const { curl, bounce } = settings.current;

      const rect = sec.getBoundingClientRect();
      // Embedded in a preview the frame itself scrolls, so the progress comes from that scroller, never the page.
      const target = reduced
        ? 0.86
        : scroller
          ? clamp(scroller.scrollTop / Math.max(1, scroller.scrollHeight - scroller.clientHeight))
          : clamp(-rect.top / Math.max(1, rect.height - H));
      P = snap || P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 6));
      pane.style.setProperty("--p", P.toFixed(4));
      const speed = (P - lastP) / Math.max(dt, 1e-3);
      lastP = P;

      // Each step rises in its window and then holds while you read it; the last one stays on the pile.
      const FIRST = 0.07;
      const LAST = 0.9;
      const GAP = n > 1 ? (LAST - FIRST) / n : LAST - FIRST;
      const RISE = Math.min(0.1, GAP * 0.7);

      // Springs follow the scroll, so cards overshoot a touch and settle, and keep moving for a moment after you
      // stop. Substeps keep them steady on slow frames.
      const k = 110;
      const c = 2 * Math.sqrt(k) * (1 - bounce * 0.55);
      const sub = Math.ceil(dt / 0.008);
      els.forEach((_, i) => {
        const goal = reduced ? 1 : clamp((P - FIRST - i * GAP) / RISE);
        const s = spring[i];
        // The first frame lands on the pile as it stands: a preview that opens mid-deck shows real cards instead of
        // an empty stage that never rises (an idle preview may only ever get one frame).
        if (!primed || snap) {
          s.x = goal;
          s.v = 0;
          return;
        }
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          s.v += (k * (goal - s.x) - c * s.v) * h;
          s.x += s.v * h;
        }
      });
      primed = true;
      // The deck leans with how fast you scroll, on a softer spring. A parked deck leans on nothing.
      if (snap) {
        lean.x = 0;
        lean.v = 0;
      } else {
        const leanGoal = reduced ? 0 : clamp(speed * 26, -1, 1);
        for (let q = 0; q < sub; q++) {
          const h = dt / sub;
          lean.v += (40 * (leanGoal - lean.x) - 2 * Math.sqrt(40) * 0.7 * lean.v) * h;
          lean.x += lean.v * h;
        }
      }

      els.forEach((el, i) => {
        const x = clamp(spring[i].x, -0.1, 1.15);
        const up = clamp(x);
        if (x <= 0.001 && !reduced) {
          el.style.visibility = "hidden";
          return;
        }
        el.style.visibility = "visible";
        // How many cards have landed on this one: like a pile, it stays, steps up a little and shrinks from its top
        // edge for each, so every earlier step still shows above the newest.
        let over = 0;
        for (let j = i + 1; j < n; j++) over += clamp(spring[j].x);
        const back = over;
        const rest = up * (1 - Math.min(1, back)); // the top card floats; ones underneath stay put

        const sway = Math.sin(clock * 0.8 + i * 1.7);
        const y = (1 - x) * (H / 2 + size.h * 0.95) - back * size.h * 0.075 + sway * 3 * rest;
        const z = Math.sin(Math.PI * up) * 60;
        const rx = 12 * (1 - up) + lean.x * 8 * up;
        const rz = (i % 2 ? 1 : -1) * 7 * (1 - up) ** 1.5 + Math.sin(clock * 0.6 + i * 1.3) * 0.8 * rest;
        const scale = 1 - back * 0.05;
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;

        // Curled back like a sheet coming out of a slot, unrolling flat as it lands.
        const bend = reduced ? 0 : curl * (1 - up) ** 1.4;
        el.style.setProperty("--c", (bend / (SEG - 1)).toFixed(3));
        // Flat, it's one face, so no seam shows along its edges.
        const flat = bend < 0.3;
        (el.children[0] as HTMLElement).style.visibility = flat ? "hidden" : "";
        (el.children[1] as HTMLElement).style.visibility = flat ? "" : "hidden";
        el.style.setProperty("--sh", Math.min(0.55, bend / 160).toFixed(3));
        el.style.setProperty("--dim", Math.min(0.45, back * 0.12).toFixed(3));
        // Filled with the light as it rises, draining to plain from the bottom up as it lands.
        el.style.setProperty("--fill", (reduced ? 0 : 1 - smooth(clamp((x - 0.45) / 0.5))).toFixed(3));
      });

      // The line slides with the scroll and keeps drifting on its own, all the way through.
      if (band) {
        const bx = -(((P * W * 2.4 + clock * 24) % unitW) + unitW);
        band.style.transform = `translate3d(${bx.toFixed(1)}px, 0, 0)`;
      }

      // The line drifts and the top card floats, so it keeps going while it's on screen; off screen, or with reduced
      // motion, it rests (reduced motion draws one still frame).
      const gated = holdRef.current && performance.now() >= settleUntil;
      if (!visible || reduced) running = false;
      else if (gated) {
        running = false;
        if (!snap) frame(performance.now(), true);
      } else raf = requestAnimationFrame(frame);
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);

    const scrollTarget: HTMLElement | Window = scroller ?? window;
    const onScroll = () => {
      settleUntil = performance.now() + 600;
      wake();
    };
    scrollTarget.addEventListener("scroll", onScroll, { passive: true });
    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    document.fonts.ready.then(() => {
      layout();
      wake();
    });
    wake();
    return () => {
      cancelAnimationFrame(raf);
      scrollTarget.removeEventListener("scroll", onScroll);
      io.disconnect();
      ro.disconnect();
    };
  }, [steps.length, contained, scrollerRef, initialProgress]);

  return (
    <section
      ref={section}
      className={`relative ${className}`}
      style={{ height: contained ? `${length * 100}%` : `calc(${length} * 100svh)` }}
    >
      <div
        ref={panel}
        className={`sticky top-0 overflow-hidden ${contained ? "" : "h-svh"}`}
        style={
          {
            "--tint": tint,
            "--tint-ink": tintInk,
            "--radius": `${radius}px`,
            "--p": 0,
            ...(contained ? { height: `calc(100% / ${length})` } : null),
          } as CSSProperties
        }
      >
        {children}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div data-band className={`flex w-max whitespace-nowrap will-change-transform ${marqueeClassName}`}>
            {[0, 1, 2, 3, 4].map((u) => (
              <span key={u} data-unit={u === 0 ? "" : undefined} className="flex items-center">
                {marquee}
                <span className="mx-[0.35em] inline-block h-[0.16em] w-[0.16em] rounded-full bg-[var(--tint)]" />
              </span>
            ))}
          </div>
        </div>
        {/* Not one 3D scene: each card is drawn on its own, in order, so a newer card is always over an older one and
            a curling card never cuts through the pile. */}
        <div data-deck className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0" style={{ perspectiveOrigin: "0 0" }} aria-hidden="true">
          {steps.map((step, i) => (
            <div key={i} data-step className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]" style={{ visibility: "hidden", transformOrigin: "50% 0%" }}>
              <div className="absolute inset-0 [transform-style:preserve-3d]">
                <Strip step={step} k={0} />
              </div>
              <div className="absolute inset-0 overflow-hidden shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]" style={{ borderRadius: "var(--radius)", visibility: "hidden" }}>
                <Face step={step} />
              </div>
            </div>
          ))}
        </div>
        <ol className="sr-only">
          {steps.map((s, i) => (
            <li key={i}>{s.label}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------------------------------------------------
 * Coding - the supplied demo, kept as the default export. Same deck, UI HUB copy, no remote font injection (the
 * supplied demo appended a Google Fonts @import for Host Grotesk; this uses the site's sans stack instead).
 * -------------------------------------------------------------------------------------------------------------- */

const ITEMS = [
  { title: "Pick One", line: "Browse the library, previewing live." },
  { title: "Copy It", line: "One file, no hidden dependencies." },
  { title: "Prompt It", line: "Six AI prompts carry the exact code." },
  { title: "Tune It", line: "Every prop documented in place." },
  { title: "Ship It", line: "Drop it into your app and go." },
];

/** A card's face, coloured through the --step-* variables so the light-filled copy flips to white on blue. */
function CardFace({ index }: { index: number }) {
  return (
    <div className="h-full w-full bg-[var(--step-bg,#fff)] text-[var(--step-ink,#0a0a0b)] [container-type:size]">
      <div className="flex h-full flex-col px-[8cqw] pt-[11cqw] pb-[8cqw]">
        <span className="text-[30cqw] leading-[0.78] font-light tracking-[-0.07em] text-[var(--step-accent,#0a45ff)]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="mt-auto text-[9cqw] leading-[1.02] font-medium tracking-[-0.035em]">{ITEMS[index].title}</span>
        <span className="mt-[2.5cqw] text-[4.6cqw] leading-[1.35] text-[var(--step-mute,#6e6e73)]">{ITEMS[index].line}</span>
        <span className="mt-[7cqw] flex gap-[1.6cqw]">
          {ITEMS.map((_, j) => (
            <span
              key={j}
              className="h-[1.1cqw] flex-1 rounded-full"
              style={{ background: j <= index ? "var(--step-accent, #0a45ff)" : "var(--step-track, rgba(10,10,11,0.1))" }}
            />
          ))}
        </span>
      </div>
    </div>
  );
}

const STEPS: Step[] = ITEMS.map((s, i) => ({
  label: `Step ${i + 1} of ${ITEMS.length}: ${s.title}. ${s.line}`,
  content: <CardFace index={i} />,
}));

export type CodingProps = Partial<Props> & {
  /** Scrub the deck inside a fixed-height parent (library preview) instead of the page. */
  compact?: boolean;
};

/**
 * Coding - a process told as a deck of cards that rise out of a slot as you scroll. `compact` embeds the same
 * animation in its parent for the library; the default is the full-page demo.
 */
export function Coding({
  compact = false,
  steps = STEPS,
  marquee = "UI HUB",
  marqueeClassName,
  length = 5,
  className = "",
  children,
  ...rest
}: CodingProps) {
  const track = useRef<HTMLDivElement>(null);

  const night = (
    <>
      <div className="absolute inset-0 bg-[#040a26]" />
      <div className="absolute inset-x-[-20%] bottom-0 h-[70%] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(10,69,255,0.45),rgba(10,69,255,0.12)_50%,transparent_80%)]" />
      {children}
    </>
  );

  if (compact) {
    return (
      <div className={`pointer-events-auto relative h-full w-full overflow-hidden bg-[#040a26] font-sans text-white [container-type:inline-size] ${className}`}>
        <style>{`.coding-track{scrollbar-width:none;-ms-overflow-style:none}.coding-track::-webkit-scrollbar{display:none}`}</style>
        <div
          ref={track}
          className="coding-track pointer-events-auto absolute inset-0 overflow-x-hidden overflow-y-auto"
          style={{ overscrollBehavior: "contain", touchAction: "pan-y" }}
        >
          <StepStack
            {...rest}
            steps={steps}
            marquee={marquee}
            length={length}
            contained
            initialProgress={0.42}
            scrollerRef={track}
            marqueeClassName={
              marqueeClassName ?? "text-[clamp(2.4rem,17cqw,5rem)] leading-none font-light tracking-[-0.045em] text-white/90"
            }
          >
            {night}
          </StepStack>
        </div>
      </div>
    );
  }

  return (
    <main className={`w-full font-sans ${className}`}>
      <StepStack
        {...rest}
        steps={steps}
        marquee={marquee}
        length={length}
        marqueeClassName={marqueeClassName ?? "text-[clamp(5rem,13vw,13rem)] leading-none font-light tracking-[-0.045em] text-white/90"}
      >
        {night}
      </StepStack>
      <section className="flex min-h-[50svh] items-center justify-center bg-white px-5 text-center text-[#0a0a0b]">
        <p className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.09] font-medium tracking-[-0.025em]">
          Five Steps. <span className="text-[#6e6e73]">Then It Ships.</span>
        </p>
      </section>
    </main>
  );
}

export default Coding;

