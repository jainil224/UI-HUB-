"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from "react";

export type DealCard = {
  /** The card's face. It fills the card, so size type with container units (cqw) if you like. It's drawn twice:
   *  plain, and filled with the light while it flies. Colour it with var(--deal-bg), var(--deal-ink) and
   *  var(--deal-mute) (with your own fallbacks) and the filled copy picks up the light's colours. */
  content: ReactNode;
  /** What screen readers hear for this card. */
  label: string;
};

type Props = {
  cards: DealCard[];
  /** Grid columns on wider screens. Phones get one, full width, and scroll through it. */
  columns?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** Height of the section, in screens. More is slower. */
  length?: number;
  /** The light: cards fill with it as they fly in and drain to plain a beat after landing, and it glows through the
   *  gaps after them, following the pointer. */
  tint?: string;
  /** Text colour on a card while it's filled with the light. */
  tintInk?: string;
  /** How far the cards curl in flight, in degrees across the card. */
  curl?: number;
  /** Share of the screen kept free above and below the grid. */
  headroom?: number;
  footroom?: number;
  /** Layers inside the pinned screen, under the cards. They can read --p (scroll progress), --form (how many have
   *  landed, 0 to 1) and --pan (how far a phone's stack has scrolled up, in pixels). */
  children?: ReactNode;
  className?: string;
  /** Read progress from this scroll container instead of the page, so an embedded preview can scrub its own column. */
  scrollerRef?: RefObject<HTMLElement | null>;
  /** Size against the parent instead of the viewport, so the section can live inside a fixed-height frame. */
  contained?: boolean;
};

const SEG = 24; // strips per card, so the curl reads as one smooth bend
const HALF = SEG / 2;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** A card's face: plain, the same face filled with the light under a soft mask, and the shading. */
function Face({ card }: { card: DealCard }) {
  return (
    <>
      <div className="absolute inset-0">{card.content}</div>
      {/* The same face filled with the light, shown through a soft round mask anchored at the top right corner: it
        grows to fill the card and shrinks back to drain it, its edge a wide soft curve. */}
      <div
        className="absolute inset-0"
        style={{
          ["--deal-bg" as string]: "var(--tint)",
          ["--deal-ink" as string]: "var(--tint-ink)",
          ["--deal-mute" as string]:
            "color-mix(in srgb, var(--tint-ink) 72%, transparent)",
          maskImage:
            "radial-gradient(circle at 100% 0%, #000 calc(var(--fill) * 150% - 40%), transparent calc(var(--fill) * 150%))",
          WebkitMaskImage:
            "radial-gradient(circle at 100% 0%, #000 calc(var(--fill) * 150% - 40%), transparent calc(var(--fill) * 150%))",
        }}
      >
        {card.content}
      </div>
      {/* The light spans the whole card in every strip, so it reads as one surface. */}
      <span
        className="pointer-events-none absolute inset-0"
        style={{ background: "var(--shade)", opacity: "var(--sh)" }}
      />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(270deg, var(--shade), transparent 45%)",
          opacity: "var(--edge-r)",
        }}
      />
      <span
        className="pointer-events-none absolute inset-0"
        style={{
          background: "linear-gradient(90deg, var(--shade), transparent 45%)",
          opacity: "var(--edge-l)",
        }}
      />
    </>
  );
}

/** One strip of a card: its slice of the face, and the next strip hinged on its far edge. */
function Strip({ card, side, k }: { card: DealCard; side: 1 | -1; k: number }) {
  const a = side > 0 ? 0.5 + k / SEG : 0.5 - (k + 1) / SEG;
  const b = 1 - a - 1 / SEG;
  // Each strip overlaps its neighbours by a pixel, so no hairline shows between them.
  const pct = (v: number) => `calc(${(v * 100).toFixed(3)}% - 1px)`;
  const turn =
    side > 0
      ? `rotateY(calc(var(--r) * ${k === 0 ? 0.5 : 1}deg))`
      : `rotateY(calc(var(--l) * ${k === 0 ? -0.5 : -1}deg))`;
  return (
    <div
      className="absolute top-0 h-full [transform-style:preserve-3d]"
      style={{
        width: k === 0 ? `${100 / SEG}%` : "100%",
        ...(side > 0
          ? { left: k === 0 ? "50%" : "100%", transformOrigin: "0 50%" }
          : { right: k === 0 ? "50%" : "100%", transformOrigin: "100% 50%" }),
        transform: turn,
      }}
    >
      <div
        className="absolute top-0 h-full overflow-hidden"
        style={{
          left: `${(-a * SEG * 100).toFixed(3)}%`,
          width: `${SEG * 100}%`,
          borderRadius: "var(--radius)",
          clipPath: `inset(0 ${pct(b)} 0 ${pct(a)})`,
        }}
      >
        <Face card={card} />
      </div>
      {k + 1 < HALF && (
        <div className="absolute inset-0 [transform-style:preserve-3d]">
          <Strip card={card} side={side} k={k + 1} />
        </div>
      )}
    </div>
  );
}

/**
 * Cards dealt into a grid on the wind. As you scroll, one card after another rises from the lower corner on its
 * side of the grid, nearly edge on, turned and curled on its inner edge like a sheet of paper, tinted by the light,
 * filling with the light as it rises, then untwists and flattens into its cell, and the light drains out of it
 * with a soft curved edge as the next one lands. The light behind the grid grows as the cards land and, once they're down, follows the pointer,
 * glowing through the gaps between them.
 */
export function CardDeal({
  cards,
  columns = 2,
  aspect = 0.6,
  radius = 24,
  length = 3.6,
  tint = "#0a45ff",
  tintInk = "#ffffff",
  curl = 100,
  headroom = 0.16,
  footroom = 0.12,
  children,
  className = "",
  scrollerRef,
  contained = false,
}: Props) {
  const section = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const settings = useRef({
    columns,
    aspect,
    length,
    curl,
    headroom,
    footroom,
    contained,
  });
  useEffect(() => {
    settings.current = { columns, aspect, length, curl, headroom, footroom, contained };
  });

  useEffect(() => {
    const sec = section.current!;
    const pane = panel.current!;
    const els = [...pane.querySelectorAll<HTMLDivElement>("[data-card]")];
    const light = pane.querySelector<HTMLDivElement>("[data-light]")!;
    // The scroll that drives progress: an embedded column when there is one, otherwise the page.
    const scroller = scrollerRef?.current ?? null;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = els.length;
    let raf = 0;
    let then = performance.now();
    let P = -1;
    let W = 0;
    let H = 0;
    let size = { w: 0, h: 0 };
    let grid: { x: number; y: number }[] = [];
    let overflow = 0;
    let side: number[] = []; // which corner each card comes from: -1 lower left, 1 lower right
    let box = { x: 0, y: 0, w: 0, h: 0 };
    const glow = { x: 0, y: 0, tx: 0, ty: 0, on: 0 };

    const layout = () => {
      W = pane.clientWidth;
      H = pane.clientHeight;
      const { columns, aspect, length, headroom, footroom } = settings.current;
      // Phones get one column at full width; when that's taller than the screen the section grows and the stack
      // scrolls up as the cards land, so every card is seen arriving.
      const phone = W < 640;
      const cols = phone ? 1 : Math.min(columns, n);
      const rows = Math.ceil(n / cols);
      const gap = phone ? 14 : Math.min(22, Math.max(12, W * 0.014));
      const availW = Math.min(W * 0.9, 1100);
      const availH = H * (1 - headroom - footroom);
      const w = phone
        ? Math.min(availW, 520)
        : Math.min(
            (availW - gap * (cols - 1)) / cols,
            (availH - gap * (rows - 1)) / rows / aspect,
          );
      size = { w, h: w * aspect };
      const totalW = cols * w + (cols - 1) * gap;
      const totalH = rows * size.h + (rows - 1) * gap;
      overflow = Math.max(0, totalH - availH);
      const top = H * headroom + Math.max(0, (availH - totalH) / 2) - H / 2;
      // Cards in the left half of the grid rise from the lower left corner, the rest from the lower right; in one
      // column they take turns.
      side = els.map((_, i) =>
        cols === 1 ? (i % 2 ? 1 : -1) : i % cols < cols / 2 ? -1 : 1,
      );
      grid = els.map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        return {
          x: -totalW / 2 + c * (w + gap) + w / 2,
          y: top + r * (size.h + gap) + size.h / 2,
        };
      });
      box = { x: -totalW / 2, y: top, w: totalW, h: totalH };
      els.forEach((el) => {
        el.style.width = `${w}px`;
        el.style.height = `${size.h}px`;
        el.style.margin = `${-size.h / 2}px 0 0 ${-w / 2}px`;
      });
      pane.style.perspective = `${Math.max(900, W * 1.1)}px`;
      // Embedded mode takes its height from CSS (a share of its frame), so the viewport never leaks in.
      if (!contained) {
        sec.style.height = `calc(${length} * 100svh + ${Math.round(overflow * 1.6)}px)`;
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const { curl } = settings.current;

      const rect = sec.getBoundingClientRect();
      const target = reduced
        ? 1
        : scroller
          ? clamp(
              scroller.scrollTop /
                Math.max(1, scroller.scrollHeight - scroller.clientHeight),
            )
          : clamp(-rect.top / Math.max(1, rect.height - H));
      P = P < 0 ? target : P + (target - P) * (1 - Math.exp(-dt * 7));
      pane.style.setProperty("--p", P.toFixed(4));

      // One card after another: each starts STEP after the last and takes FLIGHT to land.
      // Each flight is long and the next starts well before it ends, so two cards are usually in the air.
      const START = 0.04;
      const FLIGHT = n > 1 ? (0.8 - START) / (1 + (n - 1) * 0.32) : 0.76;
      const STEP = FLIGHT * 0.32;
      const pt = clamp(
        (P - (START + FLIGHT * 0.8)) / (0.95 - (START + FLIGHT * 0.8)),
      );
      const pan = overflow * smooth(pt);
      pane.style.setProperty("--pan", pan.toFixed(1));

      let landed = 0;
      els.forEach((el, i) => {
        const g = { x: grid[i].x, y: grid[i].y - pan };
        const s = side[i];
        const run = reduced ? 9 : (P - START - i * STEP) / FLIGHT;
        const t = clamp(run);
        // Rising from below its own corner, almost straight up into the cell, fast then settling.
        const e = 1 - (1 - t) ** 1.45;
        const u = 1 - e;
        const from = {
          x: g.x + s * W * 0.2,
          y: H / 2 + size.h * 0.75 + H * 0.08,
        };
        const via = { x: g.x + s * W * 0.03, y: g.y + H * 0.3 };
        const x = u * u * from.x + 2 * u * e * via.x + e * e * g.x;
        const y = u * u * from.y + 2 * u * e * via.y + e * e * g.y;
        const z = Math.sin(Math.PI * t) * 140;
        // It comes in nearly edge on and steeply turned (clockwise on the left, the other way on the right), and
        // untwists a little more slowly than it rises, so it's still turning as it lands.
        const v = (1 - t) ** 1.5;
        const rx = 28 * v;
        const ry = -s * 62 * v ** 1.3;
        const rz = -s * 58 * v ** 1.2;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        el.style.visibility = t <= 0 ? "hidden" : "visible";

        // Curled on its inner edge (the side facing the middle of the grid), bending away like a sheet caught by
        // the wind, and still a little curled until it's down.
        const bend = reduced ? 0 : curl * (1 - t) ** 1.2;
        const inner = bend / HALF;
        const outer = (bend * 0.08) / HALF;
        const flat = bend < 0.25;
        (el.children[0] as HTMLElement).style.visibility = flat ? "hidden" : "";
        (el.children[1] as HTMLElement).style.visibility = flat ? "" : "hidden";
        el.style.setProperty("--r", (s < 0 ? inner : outer).toFixed(3));
        el.style.setProperty("--l", (s < 0 ? outer : inner).toFixed(3));
        const face =
          Math.cos((ry * Math.PI) / 180) * Math.cos((rx * Math.PI) / 180);
        el.style.setProperty("--sh", (0.35 * (1 - face * face)).toFixed(3));
        const edge = Math.min(0.32, bend / 320).toFixed(3);
        el.style.setProperty("--edge-r", s < 0 ? edge : "0");
        el.style.setProperty("--edge-l", s < 0 ? "0" : edge);
        // Tinted by the light in flight, and still for a beat after landing, going clean about as the next lands.
        // The light fills it from the top right corner as it rises, then drains back into that corner, white
        // coming up from the bottom left, about as the next card lands.
        el.style.setProperty(
          "--fill",
          (reduced
            ? 0
            : smooth(clamp(t / 0.55)) * (1 - smooth(clamp((run - 0.95) / 0.4)))
          ).toFixed(3),
        );
        landed += smooth(clamp((t - 0.6) / 0.4)) / n;
      });
      pane.style.setProperty("--form", landed.toFixed(3));

      // The light behind the grid: it follows the pointer once the cards are down, and rests in the middle when
      // the pointer is away.
      const k = 1 - Math.exp(-dt * 6);
      glow.x += (glow.tx - glow.x) * k;
      glow.y += (glow.ty - glow.y) * k;
      light.style.setProperty("--gx", `${(W / 2 + glow.x).toFixed(1)}px`);
      light.style.setProperty("--gy", `${(H / 2 + glow.y).toFixed(1)}px`);

      // Rest once the scroll has eased in and the light has caught up with the pointer, or when off screen; a scroll,
      // the pointer or a resize wakes it.
      const moving = Math.abs(target - P) > 1e-4 || Math.abs(glow.tx - glow.x) + Math.abs(glow.ty - glow.y) > 0.5;
      if (visible && moving) raf = requestAnimationFrame(frame);
      else running = false;
    };

    let running = false;
    let visible = true;
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        wake();
      },
      { rootMargin: "100px" },
    );
    io.observe(sec);
    if (scroller) scroller.addEventListener("scroll", wake, { passive: true });
    else addEventListener("scroll", wake, { passive: true });

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      wake();
    });
    ro.observe(pane);
    wake();

    const onMove = (e: PointerEvent) => {
      const b = pane.getBoundingClientRect();
      glow.tx = e.clientX - b.left - b.width / 2;
      glow.ty = e.clientY - b.top - b.height / 2;
      wake();
    };
    const onLeave = () => {
      glow.tx = 0;
      glow.ty = box.y + box.h / 2;
      wake();
    };
    onLeave();
    pane.addEventListener("pointermove", onMove);
    pane.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      if (scroller) scroller.removeEventListener("scroll", wake);
      else removeEventListener("scroll", wake);
      ro.disconnect();
      pane.removeEventListener("pointermove", onMove);
      pane.removeEventListener("pointerleave", onLeave);
    };
  }, [cards.length, scrollerRef, contained]);

  return (
    <section
      ref={section}
      className={`relative ${className}`}
      style={{
        height: contained
          ? `calc(${length} * 100%)`
          : `calc(${length} * 100svh)`,
      }}
    >
      <div
        ref={panel}
        className={`sticky top-0 overflow-hidden ${contained ? "" : "h-svh"}`}
        style={
          {
            "--tint": tint,
            "--tint-ink": tintInk,
            "--shade": "#040a26",
            "--radius": `${radius}px`,
            "--p": 0,
            "--form": 0,
            "--pan": 0,
            ...(contained ? { height: `calc(100% / ${length})` } : null),
          } as CSSProperties
        }
      >
        {children}
        {/* The light behind the grid: grows as the cards land, follows the pointer, shows through the gaps. */}
        <div
          data-light
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: "var(--form)",
            background:
              "radial-gradient(circle 34vmax at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--tint) 90%, white) 0%, color-mix(in srgb, var(--tint) 45%, transparent) 38%, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute top-1/2 left-1/2 h-0 w-0 [transform-style:preserve-3d]"
          aria-hidden="true"
        >
          {cards.map((card, i) => (
            <div
              key={i}
              data-card
              className="absolute top-0 left-0 will-change-transform [transform-style:preserve-3d]"
              style={{ visibility: "hidden" }}
            >
              {/* Bent, the card is a chain of strips; flat, it's one face, so no seam shows along its edges. */}
              <div
                data-strips
                className="absolute inset-0 [transform-style:preserve-3d]"
              >
                <Strip card={card} side={1} k={0} />
                <Strip card={card} side={-1} k={0} />
              </div>
              <div
                data-flat
                className="absolute inset-0 overflow-hidden"
                style={{ borderRadius: "var(--radius)", visibility: "hidden" }}
              >
                <Face card={card} />
              </div>
            </div>
          ))}
        </div>
        <ul className="sr-only">
          {cards.map((c, i) => (
            <li key={i}>{c.label}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* -----------------------------------------------------------------------------
 * Acoding - the supplied CardDeal scroll animation, packaged for UI HUB.
 *
 * The CardDeal engine above is the supplied implementation, kept intact. It only
 * gained two optional props (scrollerRef, contained) so the same animation can be
 * embedded in a fixed-height frame. Everything below is the supplied demo, wrapped
 * as one drop-in component with the demo's copy and colours as its defaults.
 * -------------------------------------------------------------------------- */

export interface AcodingProps {
  /** The cards to deal. Defaults to the demo's four-card set. */
  cards?: DealCard[];
  /** Grid columns on wider screens. Phones always get one column. */
  columns?: number;
  /** Card height as a share of its width. */
  aspect?: number;
  /** Corner radius of the cards, in pixels. */
  radius?: number;
  /** Section length in screens. More is slower. */
  length?: number;
  /** The light: cards fill with it in flight, and it glows through the gaps. */
  tint?: string;
  /** Text colour on a card while it is filled with the light. */
  tintInk?: string;
  /** How far the cards curl in flight, in degrees across the card. */
  curl?: number;
  /** Scrub inside the parent frame instead of the page, for library previews. */
  compact?: boolean;
  className?: string;
}

const SANS = {
  className: "rh-host-grotesk",
  style: { fontFamily: "'Host Grotesk', sans-serif" },
};

/** The demo's Google Fonts, injected once per document. */
function useDemoFont() {
  useEffect(() => {
    if (document.getElementById("card-deal-fonts")) return;
    const style = document.createElement("style");
    style.id = "card-deal-fonts";
    style.textContent =
      "@import url('https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@300..800&display=swap'); .rh-host-grotesk { font-family: 'Host Grotesk', sans-serif; }";
    document.head.appendChild(style);
  }, []);
}

/** A gentle entrance: rises and fades in, a beat after `delay` seconds. */
function Rise({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <div className={className} style={{ animation: `rh-rise 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s both` }}>
      <style>{`@keyframes rh-rise { from { opacity: 0; transform: translateY(28px); } } @media (prefers-reduced-motion: reduce) { @keyframes rh-rise { from { opacity: 0; } } }`}</style>
      {children}
    </div>
  );
}

const ITEMS = [
  { title: "Design", line: "Brand, product and site, in one pass." },
  { title: "Build", line: "Fast, accessible code you can keep." },
  { title: "Launch", line: "Live on your own domain within the week." },
  { title: "Care", line: "Small fixes whenever you need them." },
];

const CARDS: DealCard[] = ITEMS.map((c) => ({
  label: `${c.title}: ${c.line}`,
  content: (
    // The card is the container and the padding sits inside, so cqw measures the whole card.
    // Coloured through the --deal-* variables, so the copy filled with the light gets white type on blue.
    <div className="h-full w-full bg-[var(--deal-bg,#fff)] text-[var(--deal-ink,#0a0a0b)] [container-type:size]">
      <div className="flex h-full flex-col justify-between p-[6cqw]">
        <span className="text-[8cqw] leading-none font-medium tracking-[-0.03em]">
          {c.title}
        </span>
        <span className="max-w-[62%] text-[3.8cqw] leading-[1.3] text-[var(--deal-mute,#6e6e73)]">
          {c.line}
        </span>
      </div>
    </div>
  ),
}));

/** The demo's stage: the night band, the blue bloom, the foot fade and the hero line. */
function StageCopy({ compact = false }: { compact?: boolean }) {
  return (
    <>
      {/* A night band: a blue bloom rises from below as the cards land, and the foot fades to the white page. */}
      <div className="absolute inset-0 bg-[#040a26]" />
      <div
        className="absolute inset-x-[-20%] bottom-0 h-[110svh]"
        style={{
          opacity: "calc(0.08 + var(--form) * 0.92)",
          translate: "0 calc((1 - var(--form)) * 18svh)",
        }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_62%_at_50%_100%,#dfe7ff_0%,#7d9bff_16%,#2f63ff_32%,#0a45ff_46%,#0a2a9e_64%,#071547_82%,transparent_96%)]" />
      </div>
      <div
        className="absolute inset-x-0 bottom-0 h-[24svh] bg-[linear-gradient(180deg,rgba(255,255,255,0)_0%,rgba(255,255,255,0.1)_25%,rgba(255,255,255,0.4)_55%,rgba(255,255,255,0.85)_82%,#fff_100%)]"
        style={{ opacity: "clamp(0, (var(--form) - 0.6) * 2.5, 1)" }}
      />
      {/* The hero line: rises in on load, then lifts, blurs and fades as the first card starts to come up. */}
      <div
        className={`pointer-events-none absolute inset-0 flex items-center justify-center px-5 text-center ${compact ? "pb-0" : "pb-[6svh]"}`}
      >
        <Rise>
          <h2
            className={`${compact ? "text-[clamp(1.05rem,7.4cqw,2.4rem)] leading-[1.04]" : "text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02]"} font-medium tracking-[-0.035em] text-balance`}
            style={{
              opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)",
              translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)",
              filter: "blur(calc(clamp(0, var(--p) - 0.01, 0.1) * 60px))",
            }}
          >
            <span className="block">Four Things, Done Well.</span>
            <span className="block text-white/55">Scroll to Deal Them.</span>
          </h2>
        </Rise>
      </div>
    </>
  );
}

/**
 * Acoding - the four card faces dealt into a grid on the wind as you scroll.
 * Pass `compact` to scrub the same animation inside its parent instead of the page.
 */
export function Acoding({
  cards = CARDS,
  columns = 2,
  aspect = 0.6,
  radius = 24,
  length = 3.6,
  tint = "#0a45ff",
  tintInk = "#ffffff",
  curl = 100,
  compact = false,
  className = "",
}: AcodingProps) {
  useDemoFont();
  const track = useRef<HTMLDivElement>(null);

  if (compact) {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#040a26] text-white [container-type:inline-size] ${SANS.className} ${className}`}
        style={SANS.style}
      >
        <style>{`.acoding-track{scrollbar-width:none;-ms-overflow-style:none}.acoding-track::-webkit-scrollbar{display:none}`}</style>
        <div
          ref={track}
          className="acoding-track absolute inset-0 overflow-x-hidden overflow-y-auto"
          style={{ overscrollBehavior: "contain" }}
        >
          <CardDeal
            cards={cards}
            columns={columns}
            aspect={aspect}
            radius={radius}
            length={length}
            tint={tint}
            tintInk={tintInk}
            curl={curl}
            contained
            scrollerRef={track}
          >
            <StageCopy compact />
          </CardDeal>
        </div>
      </div>
    );
  }

  return (
    <main className={`${SANS.className} w-full bg-white text-white ${className}`} style={SANS.style}>
      <CardDeal
        cards={cards}
        columns={columns}
        aspect={aspect}
        radius={radius}
        length={length}
        tint={tint}
        tintInk={tintInk}
        curl={curl}
      >
        <StageCopy />
      </CardDeal>
      <section className="flex min-h-[50svh] items-center justify-center px-5 text-center text-[#0a0a0b]">
        <p className="text-[clamp(2rem,4vw,2.75rem)] leading-[1.09] font-medium tracking-[-0.025em]">
          All Dealt. <span className="text-[#6e6e73]">Point at the Grid.</span>
        </p>
      </section>
    </main>
  );
}

export default Acoding;

