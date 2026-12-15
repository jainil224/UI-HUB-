import React, { useEffect, useMemo, useRef } from "react";
import { create } from "qrcode";

type QrMatrix = { n: number; cells: Uint8Array };

function encodeMatrix(text: string): QrMatrix {
  const payload = text.trim() || " ";
  const symbol = create(payload, { errorCorrectionLevel: "M" });
  const n = symbol.modules.size;
  const data = symbol.modules.data;
  const cells = new Uint8Array(n * n);
  for (let i = 0; i < n * n; i++) cells[i] = data[i] ? 1 : 0;
  return { n, cells };
}

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t;
  const sy = (t: number) => ((ay * t + by) * t + cy) * t;
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x;
      const d = dx(t);
      if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
      t -= e / d;
    }
    return sy(Math.min(1, Math.max(0, t)));
  };
}
const flyEase = bezier(0.42, 0, 0.22, 1);

export interface AnimatedQrCodeProps {
  value: string;
  size?: number;
  /** When false (default) the QR assembles once and stays fully scannable. */
  loop?: boolean;
  className?: string;
  /** Accessible label for the QR canvas. */
  label?: string;
}

/**
 * Animated QR code: modules fly in from a seed point and assemble into a real,
 * scannable QR. Uses the same `qrcode` matrix as the static QR for correctness.
 * Respects prefers-reduced-motion (renders the final QR immediately).
 */
export function AnimatedQrCode({ value, size = 220, loop = false, className, label }: AnimatedQrCodeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const qr = useMemo(() => encodeMatrix(value), [value]);
  const propsRef = useRef({ qr, loop, size, value });
  propsRef.current = { qr, loop, size, value };

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

    const st = {
      w: size, h: size, dpr: 1, clock: 0,
      phase: "build" as "build" | "hold" | "back" | "gap",
      tb: 0, holdT: 0, gapT: 0,
      lastQR: null as QrMatrix | null,
      modKey: "",
      mc: new Int16Array(0), mr: new Int16Array(0),
      m1: new Float32Array(0), m2: new Float32Array(0),
      solid: new Float32Array(0),
    };

    const resize = () => {
      const w = Math.max(1, root.clientWidth || size);
      const h = Math.max(1, root.clientHeight || size);
      st.w = w; st.h = h;
      const screen = Math.min(2, window.devicePixelRatio || 1);
      st.dpr = screen;
      canvas.width = Math.max(1, Math.round(w * st.dpr));
      canvas.height = Math.max(1, Math.round(h * st.dpr));
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
    };
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(root);
    resize();

    const hash = (i: number, seed: number) => {
      const x = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
      return x - Math.floor(x);
    };

    const ensureData = (q: QrMatrix) => {
      const key = q.n + ":qr";
      if (st.lastQR === q && st.modKey === key) return;
      const list: number[] = [];
      for (let i = 0; i < q.cells.length; i++) if (q.cells[i]) list.push(i);
      st.mc = new Int16Array(list.length);
      st.mr = new Int16Array(list.length);
      st.m1 = new Float32Array(list.length);
      st.m2 = new Float32Array(list.length);
      st.solid = new Float32Array(list.length);
      list.forEach((idx, k) => {
        st.mc[k] = idx % q.n;
        st.mr[k] = Math.floor(idx / q.n);
        st.m1[k] = hash(k + 1, 7);
        st.m2[k] = hash(k + 911, 7);
      });
      st.modKey = key;
      st.lastQR = q;
    };

    let raf = 0;
    let last = -1;
    let visible = true;

    const draw = (dt: number) => {
      const p = propsRef.current;
      const q = p.qr;
      ensureData(q);
      const still = !!(reduce && reduce.matches);
      const D = 1100; // build duration ms
      const hold = 1800;
      const gap = 450;
      const ms = dt * 1000;
      st.clock += ms;

      if (still) { st.phase = "hold"; st.tb = D; }
      else if (st.phase === "build") {
        st.tb += ms;
        if (st.tb >= D) { st.tb = D; st.phase = "hold"; st.holdT = 0; }
      } else if (st.phase === "hold") {
        st.holdT += ms;
        if (p.loop && st.holdT >= hold) st.phase = "back";
      } else if (st.phase === "back") {
        st.tb -= ms;
        if (st.tb <= 0) { st.tb = 0; st.phase = "gap"; st.gapT = 0; }
      } else {
        st.gapT += ms;
        if (st.gapT >= gap) st.phase = "build";
      }
      if (st.phase === "hold") st.tb = D;
      const t = st.tb;
      const mode = still || st.phase === "hold" ? "done" : st.phase === "gap" ? "empty" : "build";

      const W = st.w, H = st.h, dpr = st.dpr, n = q.n;
      // quiet zone of 4 modules (scanner-safe), like the static QR
      const quiet = 4;
      const total = n + quiet * 2;
      const m = Math.max(1, Math.floor((Math.min(W, H) * dpr) / total)) / dpr;
      const s = m * total;
      const ox = Math.round(((W - s) / 2) * dpr) / dpr;
      const oy = Math.round(((H - s) / 2) * dpr) / dpr;
      const qx = ox + quiet * m;
      const qy = oy + quiet * m;
      const Sx = ox + s / 2;
      const Sy = oy + s + m * 2; // seed below the QR

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#FFFFFF";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = st.mc.length;
      const dark = "#0B0C10";
      const drawSquare = (k: number, alpha: number) => {
        const x = Math.round((qx + st.mc[k] * m) * dpr) / dpr;
        const y = Math.round((qy + st.mr[k] * m) * dpr) / dpr;
        ctx.globalAlpha = alpha;
        ctx.fillRect(x, y, m, m);
      };

      ctx.fillStyle = dark;
      if (mode === "done") {
        for (let k = 0; k < count; k++) drawSquare(k, 1);
      } else if (mode === "build") {
        const stagD = 0.35 * D;
        const flyD = Math.max(0.25 * D, D - stagD - 30);
        const bars: number[] = [];
        for (let k = 0; k < count; k++) {
          const c = st.mc[k], r = st.mr[k];
          const rowFrac = n > 1 ? (n - 1 - r) / (n - 1) : 0;
          const tl = (t - (rowFrac * stagD + st.m1[k] * 30)) / flyD;
          if (tl >= 1) { st.solid[k] = 1; continue; }
          st.solid[k] = 0;
          if (tl <= 0) continue;
          const el = 1 - Math.pow(1 - flyEase(tl), 1);
          const Tx = qx + (c + 0.5) * m;
          const Ty = qy + (r + 0.5) * m;
          const Cx = Sx + (Tx - Sx) * 1.4;
          const Cy = Sy + (Ty - Sy) * 0.55;
          const u = 1 - el;
          const x = u * u * Sx + 2 * u * el * Cx + el * el * Tx;
          const y = u * u * Sy + 2 * u * el * Cy + el * el * Ty;
          const vx = 2 * u * (Cx - Sx) + 2 * el * (Tx - Cx);
          const vy = 2 * u * (Cy - Sy) + 2 * el * (Ty - Cy);
          const phi = Math.atan2(vy, vx);
          const shape = smooth(0.55, 1, el);
          const a1 = Math.round(phi / (Math.PI / 2)) * (Math.PI / 2);
          const ang = phi + (a1 - phi) * shape;
          const grow = smooth(0, 0.3, el);
          const len = (m * 1.8 + (m - m * 1.8) * shape) * (0.35 + 0.65 * grow);
          const wid = (m * 0.35 + (m - m * 0.35) * shape) * (0.5 + 0.5 * grow);
          const ta = 0.18 * smooth(0, 0.15, el) * (1 - smooth(0.3, 0.8, el));
          if (ta > 0.01) {
            ctx.globalAlpha = ta;
            ctx.strokeStyle = "#6E6E6E";
            ctx.lineWidth = 0.8;
            ctx.beginPath(); ctx.moveTo(Sx, Sy); ctx.lineTo(x, y); ctx.stroke();
            ctx.fillStyle = dark;
          }
          bars.push(x, y, ang, len, wid, 0.35 + 0.65 * grow);
        }
        ctx.fillStyle = dark;
        for (let k = 0; k < count; k++) if (st.solid[k] >= 1) drawSquare(k, 1);
        for (let i = 0; i < bars.length; i += 6) {
          const ca = Math.cos(bars[i + 2]), sa = Math.sin(bars[i + 2]);
          ctx.setTransform(dpr * ca, dpr * sa, -dpr * sa, dpr * ca, dpr * bars[i], dpr * bars[i + 1]);
          ctx.globalAlpha = bars[i + 5];
          ctx.fillStyle = dark;
          ctx.fillRect(-bars[i + 3] / 2, -bars[i + 4] / 2, bars[i + 3], bars[i + 4]);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      // empty phase: just white background (gap before rebuild)
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      if (!visible) { raf = 0; return; }
      const dt = last < 0 ? 0 : Math.min(1 / 20, (now - last) / 1000);
      last = now;
      draw(dt);
      raf = requestAnimationFrame(frame);
    };

    const io = typeof IntersectionObserver !== "undefined"
      ? new IntersectionObserver(([e]) => {
          visible = e.isIntersecting;
          if (visible && !raf) { last = -1; raf = requestAnimationFrame(frame); }
        })
      : null;
    io?.observe(root);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro?.disconnect();
    };
  }, [qr, size, loop]);

  return (
    <div
      ref={rootRef}
      className={className}
      style={{ width: size, height: size, position: "relative" }}
      role="img"
      aria-label={label || "QR code"}
    >
      <canvas ref={canvasRef} style={{ display: "block", width: "100%", height: "100%" }} />
    </div>
  );
}

export default AnimatedQrCode;