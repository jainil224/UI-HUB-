import { useEffect, useRef, type MutableRefObject } from 'react';

interface VortexCanvasProps {
  /** Target RGB color in [0..1] range */
  targetRgb: [number, number, number];
  /** Incremented whenever the active agent changes to trigger a subtle luminous surge */
  transitionKey: number;
  reducedMotion: boolean;
}

/**
 * PASS 1 — Soft atmospheric inner corona + silky 3-arm volumetric under-glow.
 * Outputs valid premultiplied alpha so the canvas blends completely invisibly
 * over #0B0B0D with zero bounding-box seam.
 */
const GLOW_VERT = `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const GLOW_FRAG = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec3 uColor;
  uniform float uPulse;
  uniform vec2 uResolution;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    p.x *= aspect;

    float r = length(p);
    float a = atan(p.y, p.x);

    // Matches center hub disc radius (66 / 320 = 0.206)
    float rHub = 0.204;
    float innerMask = smoothstep(rHub - 0.006, rHub + 0.018, r);
    float outerFade = 1.0 - smoothstep(0.56, 0.92, r);

    // Soft glowing inner corona hugging the hub rim with subtle 3-lobe asymmetry
    float lobe = 0.68 + 0.32 * cos(a * 3.0 + uTime * 0.45 - r * 4.5);
    float rimTight = exp(-pow((r - 0.224) / 0.024, 2.0)) * (0.72 + 0.26 * lobe);
    float rimSoft = exp(-pow((r - 0.258) / 0.072, 2.0)) * (0.38 + 0.16 * lobe);

    // Subtle 3-arm swirling under-glow aligned with the particle lattice
    float spiralPhase = a * 3.0 - 7.4 * log(max(r, 0.08) + 0.04) + uTime * 0.40;
    float armGlow = pow(0.5 + 0.5 * cos(spiralPhase), 2.4);
    float armSecondary = pow(0.5 + 0.5 * cos(a * 3.0 - 10.6 * log(max(r, 0.08) + 0.04) + uTime * 0.26 + 2.0), 2.8);
    float midEnv = exp(-pow(max(r - 0.24, 0.0) / 0.32, 1.45));

    // Wide subtle ambient atmospheric wash behind the vortex
    float haze = exp(-pow((r - 0.30) / 0.36, 2.0)) * 0.16;

    // Gentle expanding energy wave on agent change
    float pulseWave = uPulse * exp(-pow((r - (0.22 + (1.0 - uPulse) * 0.46)) / 0.05, 2.0)) * 0.20;

    float e = (rimTight * 0.72 + rimSoft * 0.52 + (armGlow * 0.26 + armSecondary * 0.16) * midEnv + haze + pulseWave) * innerMask * outerFade;

    vec3 deepHue = pow(max(uColor, vec3(0.04)), vec3(1.42));
    vec3 coreWhite = mix(uColor, vec3(1.0), 0.78);

    vec3 emit =
      deepHue * e * 0.88 +
      uColor * pow(max(e, 0.0), 1.18) * 0.56 +
      coreWhite * pow(max(rimTight * innerMask - 0.34, 0.0), 1.6) * 0.62;

    float peak = max(emit.r, max(emit.g, emit.b));
    vec3 col = emit / (1.0 + peak * 0.36);
    col = clamp(col * outerFade, 0.0, 1.0);

    // Valid premultiplied alpha so dark regions remain 100% transparent over #0B0B0D
    float alpha = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0) * outerFade;
    gl_FragColor = vec4(min(col, vec3(alpha)), alpha);
  }
`;

/**
 * PASS 2 — GPU-animated concentric beaded spiral particle lattice.
 */
const PARTICLE_VERT = `
  precision highp float;

  // aParam: x = along-arm progress s [0..1], y = across-ribbon strand w [0..1],
  //         z = arm index, w = layer type (0 = primary, 1 = secondary, 2 = ambient dust)
  attribute vec4 aParam;
  // aMeta: x = base arm angle (rad), y = dot size px, z = speed factor, w = random seed [0..1]
  attribute vec4 aMeta;

  uniform float uTime;
  uniform float uPulse;
  uniform float uDpr;
  uniform vec2 uResolution;

  varying float vAlpha;
  varying float vHeat;
  varying float vRadial;

  void main() {
    float s = aParam.x;
    float w = aParam.y;
    float layer = aParam.w;
    float armAngle = aMeta.x;
    float baseSize = aMeta.y;
    float speed = aMeta.z;
    float seed = aMeta.w;

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float r = 0.0;
    float theta = 0.0;
    float alpha = 0.0;
    float heat = 0.0;

    if (layer < 0.5) {
      // PRIMARY 3-ARM WIDE SWEEPING SILK LATTICE
      float spin = uTime * (0.26 + (1.0 - w) * 0.09) * speed;
      float sCurve = pow(s, 0.90);

      float breathe = sin(s * 6.28318 * 1.15 - uTime * 1.05 + armAngle) * 0.011 * s;
      float ripple = cos(w * 16.0 - uTime * 1.55 + s * 5.0) * 0.0038;

      float rBase = 0.214 + pow(s, 1.26) * 0.425;
      float ribbonWidth = mix(0.058, 0.275, pow(s, 0.80));
      r = rBase + (w - 0.14) * ribbonWidth + breathe + ripple;

      theta = armAngle - spin + sCurve * 5.42 + w * (0.52 + 0.26 * s);

      float sFade = smoothstep(0.0, 0.13, s) * pow(1.0 - smoothstep(0.32, 1.0, s), 0.95);
      float wFade = smoothstep(0.0, 0.08, w) * pow(1.0 - smoothstep(0.22, 1.0, w), 0.78);

      float shimmer = 0.64 + 0.36 * sin(s * 46.0 - uTime * 2.5 + w * 20.0 + seed * 6.28);
      float rimFocus = exp(-pow((r - 0.242) / 0.058, 2.0));

      float strandContrast = 0.62 + 0.38 * cos(w * 64.0 + seed * 2.0);

      alpha = (sFade * wFade * (0.50 + 0.50 * shimmer) * strandContrast + rimFocus * 0.18 * sFade) * 0.68;
      heat = clamp(rimFocus * 0.74 + (1.0 - w) * 0.20 * (1.0 - s * 0.7) + smoothstep(0.82, 1.0, shimmer) * 0.12, 0.0, 1.0);
    } else if (layer < 1.5) {
      // SECONDARY CROSSING 3-ARM RIBBONS
      float spin = uTime * (0.18 + w * 0.07) * speed;
      float rBase = 0.228 + pow(s, 1.15) * 0.455;
      float ribbonWidth = mix(0.052, 0.225, s);
      float sway = sin(s * 7.2 - uTime * 0.85 + armAngle * 2.0) * 0.014;
      r = rBase + (w - 0.20) * ribbonWidth + sway;

      theta = armAngle - spin + pow(s, 0.85) * 5.85 - w * 0.38;

      float sFade = smoothstep(0.0, 0.16, s) * pow(1.0 - smoothstep(0.36, 1.0, s), 1.08);
      float wFade = smoothstep(0.0, 0.14, w) * pow(1.0 - smoothstep(0.28, 1.0, w), 0.90);
      float shimmer = 0.56 + 0.44 * sin(s * 36.0 - uTime * 2.0 + w * 16.0 + seed * 6.28);

      alpha = sFade * wFade * shimmer * 0.48;
      heat = clamp(exp(-pow((r - 0.255) / 0.08, 2.0)) * 0.44 + (1.0 - s) * 0.18, 0.0, 0.85);
    } else {
      // AMBIENT MICRO-DUST SPARKLES
      float orbitSpeed = 0.07 + seed * 0.14;
      r = mix(0.225, 0.72, s) + sin(uTime * 0.55 + seed * 20.0) * 0.008;
      theta = armAngle - uTime * orbitSpeed;
      float twinkle = 0.32 + 0.68 * pow(0.5 + 0.5 * sin(uTime * (2.0 + seed * 2.8) + seed * 40.0), 2.6);
      float rFade = smoothstep(0.215, 0.26, r) * (1.0 - smoothstep(0.48, 0.74, r));
      alpha = rFade * twinkle * 0.38;
      heat = 0.24 + seed * 0.42;
    }

    r += uPulse * 0.018 * exp(-pow((r - (0.24 + (1.0 - uPulse) * 0.40)) / 0.12, 2.0));

    float hubMask = smoothstep(0.203, 0.222, r);
    float edgeMask = 1.0 - smoothstep(0.60, 0.84, r);
    alpha *= hubMask * edgeMask * (1.0 + uPulse * 0.20);

    vec2 pos = vec2(cos(theta), sin(theta)) * r;
    pos.x /= max(aspect, 0.001);

    gl_Position = vec4(pos, 0.0, 1.0);
    gl_PointSize = clamp(baseSize * uDpr * (0.85 + heat * 0.35), 1.0, 4.2);

    vAlpha = clamp(alpha, 0.0, 1.0);
    vHeat = clamp(heat, 0.0, 1.0);
    vRadial = clamp((r - 0.21) / 0.52, 0.0, 1.0);
  }
`;

const PARTICLE_FRAG = `
  precision highp float;

  uniform vec3 uColor;
  varying float vAlpha;
  varying float vHeat;
  varying float vRadial;

  void main() {
    vec2 cxy = gl_PointCoord * 2.0 - 1.0;
    float d2 = dot(cxy, cxy);
    if (d2 > 1.0) discard;

    float dotMask = pow(1.0 - d2, 1.45);

    vec3 outerHue = pow(max(uColor, vec3(0.05)), vec3(1.36)) * 0.94;
    vec3 midHue = mix(uColor, vec3(1.0), 0.10);
    vec3 hotHue = mix(uColor, vec3(1.0), 0.82);

    vec3 col = mix(outerHue, midHue, clamp((1.0 - vRadial) * 0.72 + vHeat * 0.35, 0.0, 1.0));
    col = mix(col, hotHue, smoothstep(0.46, 0.96, vHeat));

    float a = dotMask * vAlpha;
    gl_FragColor = vec4(col * a, a);
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGLRenderingContext,
  vertSrc: string,
  fragSrc: string,
): WebGLProgram | null {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vertSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const program = gl.createProgram();
  if (!program) return null;
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

interface ParticleGeometry {
  params: Float32Array;
  metas: Float32Array;
  count: number;
}

function buildSpiralParticleLattice(): ParticleGeometry {
  const rng = mulberry32(20261225);
  const paramsArr: number[] = [];
  const metasArr: number[] = [];

  const pushParticle = (
    s: number,
    w: number,
    armIdx: number,
    layer: number,
    armAngle: number,
    size: number,
    speed: number,
    seed: number,
  ) => {
    paramsArr.push(s, w, armIdx, layer);
    metasArr.push(armAngle, size, speed, seed);
  };

  // 1) PRIMARY 3-ARM WIDE SWEEPING SILK LATTICE
  const primaryArms = 3;
  const primaryStrands = 36;
  const primarySteps = 170;
  for (let arm = 0; arm < primaryArms; arm++) {
    const baseArmAngle = (arm / primaryArms) * Math.PI * 2 + 0.55;
    for (let strand = 0; strand < primaryStrands; strand++) {
      const w = strand / (primaryStrands - 1);
      const strandSpeed = 0.94 + w * 0.14;
      const strandSeed = rng();
      const strandSize = 0.98 + (strand % 3 === 0 ? 0.34 : 0.08) + (1 - w) * 0.24;
      for (let step = 0; step < primarySteps; step++) {
        const s = (step + (strand % 2) * 0.24) / (primarySteps - 1);
        pushParticle(
          Math.min(s, 1),
          w,
          arm,
          0,
          baseArmAngle,
          strandSize,
          strandSpeed,
          strandSeed * 0.65 + rng() * 0.35,
        );
      }
    }
  }

  // 2) SECONDARY CROSSING 3-ARM RIBBONS
  const secArms = 3;
  const secStrands = 18;
  const secSteps = 145;
  for (let arm = 0; arm < secArms; arm++) {
    const baseArmAngle = (arm / secArms) * Math.PI * 2 + 1.62;
    for (let strand = 0; strand < secStrands; strand++) {
      const w = strand / (secStrands - 1);
      const strandSpeed = 0.82 + w * 0.18;
      const strandSeed = rng();
      const strandSize = 0.92 + (strand % 2 === 0 ? 0.22 : 0);
      for (let step = 0; step < secSteps; step++) {
        const s = step / (secSteps - 1);
        pushParticle(s, w, arm, 1, baseArmAngle, strandSize, strandSpeed, strandSeed);
      }
    }
  }

  // 3) AMBIENT MICRO-DUST SPARKLES
  const dustCount = 850;
  for (let i = 0; i < dustCount; i++) {
    const s = Math.pow(rng(), 0.72);
    const armAngle = rng() * Math.PI * 2;
    const size = 0.8 + rng() * 1.05;
    pushParticle(s, rng(), 0, 2, armAngle, size, 1.0, rng());
  }

  return {
    params: new Float32Array(paramsArr),
    metas: new Float32Array(metasArr),
    count: paramsArr.length / 4,
  };
}

/** Graceful stippled Canvas 2D fallback if WebGL is unavailable */
function runCanvas2DFallback(
  canvas: HTMLCanvasElement,
  targetRgbRef: MutableRefObject<[number, number, number]>,
  reducedMotionRef: MutableRefObject<boolean>,
): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => { };

  let rafId = 0;
  let lastTs = performance.now();
  let time = 0;
  const cur: [number, number, number] = [...targetRgbRef.current];

  const render = (now: number) => {
    const dt = Math.min((now - lastTs) / 1000, 0.05);
    lastTs = now;
    if (!reducedMotionRef.current) time += dt;

    const lerp = 1 - Math.exp(-dt * 2.8);
    cur[0] += (targetRgbRef.current[0] - cur[0]) * lerp;
    cur[1] += (targetRgbRef.current[1] - cur[1]) * lerp;
    cur[2] += (targetRgbRef.current[2] - cur[2]) * lerp;

    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const maxR = Math.min(cx, cy);

    ctx.clearRect(0, 0, w, h);

    const r255 = Math.round(cur[0] * 255);
    const g255 = Math.round(cur[1] * 255);
    const b255 = Math.round(cur[2] * 255);

    const corona = ctx.createRadialGradient(cx, cy, maxR * 0.19, cx, cy, maxR * 0.48);
    corona.addColorStop(0, 'rgba(0,0,0,0)');
    corona.addColorStop(0.14, 'rgba(255,255,255,0.52)');
    corona.addColorStop(0.28, `rgba(${r255},${g255},${b255},0.34)`);
    corona.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = corona;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(cx, cy);
    ctx.globalCompositeOperation = 'lighter';
    for (let arm = 0; arm < 3; arm++) {
      const baseA = (arm / 3) * Math.PI * 2 + 0.55 - time * 0.26;
      for (let strand = 0; strand < 22; strand++) {
        const wNorm = strand / 21;
        for (let step = 0; step < 72; step++) {
          const s = step / 71;
          const rr = maxR * (0.214 + Math.pow(s, 1.26) * 0.42 + (wNorm - 0.14) * (0.058 + 0.27 * s));
          const aa = baseA + Math.pow(s, 0.9) * 5.4 + wNorm * 0.55;
          const fade = Math.sin(s * Math.PI) * (1 - wNorm * 0.72);
          ctx.fillStyle =
            s < 0.2 ? `rgba(255,255,255,${fade * 0.48})` : `rgba(${r255},${g255},${b255},${fade * 0.52})`;
          ctx.fillRect(Math.cos(aa) * rr, Math.sin(aa) * rr, 1.5, 1.5);
        }
      }
    }
    ctx.restore();

    rafId = requestAnimationFrame(render);
  };

  rafId = requestAnimationFrame(render);
  return () => cancelAnimationFrame(rafId);
}

export function VortexCanvas({ targetRgb, transitionKey, reducedMotion }: VortexCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRgbRef = useRef<[number, number, number]>(targetRgb);
  const pulseRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(reducedMotion);

  useEffect(() => {
    targetRgbRef.current = targetRgb;
  }, [targetRgb]);

  useEffect(() => {
    if (transitionKey > 0) {
      pulseRef.current = 1.0;
    }
  }, [transitionKey]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width * dpr));
      const height = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: 'high-performance',
    });

    if (!gl) {
      const stopFallback = runCanvas2DFallback(canvas, targetRgbRef, reducedMotionRef);
      return () => {
        stopFallback();
        ro.disconnect();
      };
    }

    const glowProg = createProgram(gl, GLOW_VERT, GLOW_FRAG);
    const partProg = createProgram(gl, PARTICLE_VERT, PARTICLE_FRAG);
    if (!glowProg || !partProg) {
      if (glowProg) gl.deleteProgram(glowProg);
      if (partProg) gl.deleteProgram(partProg);
      const stopFallback = runCanvas2DFallback(canvas, targetRgbRef, reducedMotionRef);
      return () => {
        stopFallback();
        ro.disconnect();
      };
    }

    const quadBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const glowPosLoc = gl.getAttribLocation(glowProg, 'aPosition');
    const glowUTime = gl.getUniformLocation(glowProg, 'uTime');
    const glowUColor = gl.getUniformLocation(glowProg, 'uColor');
    const glowUPulse = gl.getUniformLocation(glowProg, 'uPulse');
    const glowURes = gl.getUniformLocation(glowProg, 'uResolution');

    const lattice = buildSpiralParticleLattice();
    const paramBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, paramBuf);
    gl.bufferData(gl.ARRAY_BUFFER, lattice.params, gl.STATIC_DRAW);

    const metaBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, metaBuf);
    gl.bufferData(gl.ARRAY_BUFFER, lattice.metas, gl.STATIC_DRAW);

    const partParamLoc = gl.getAttribLocation(partProg, 'aParam');
    const partMetaLoc = gl.getAttribLocation(partProg, 'aMeta');
    const partUTime = gl.getUniformLocation(partProg, 'uTime');
    const partUPulse = gl.getUniformLocation(partProg, 'uPulse');
    const partUDpr = gl.getUniformLocation(partProg, 'uDpr');
    const partURes = gl.getUniformLocation(partProg, 'uResolution');
    const partUColor = gl.getUniformLocation(partProg, 'uColor');

    gl.clearColor(0, 0, 0, 0);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);

    let rafId = 0;
    let lastTs = performance.now();
    let elapsed = 1.6;
    const currentRgb: [number, number, number] = [...targetRgbRef.current];

    const render = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (!reducedMotionRef.current) {
        elapsed += dt;
      }

      const colorLerp = 1 - Math.exp(-dt * 3.1);
      currentRgb[0] += (targetRgbRef.current[0] - currentRgb[0]) * colorLerp;
      currentRgb[1] += (targetRgbRef.current[1] - currentRgb[1]) * colorLerp;
      currentRgb[2] += (targetRgbRef.current[2] - currentRgb[2]) * colorLerp;

      if (pulseRef.current > 0.001) {
        pulseRef.current *= Math.exp(-dt * 2.9);
      } else {
        pulseRef.current = 0;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      // PASS 1: Soft transparent premultiplied corona
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glowProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
      if (partParamLoc >= 0) gl.disableVertexAttribArray(partParamLoc);
      if (partMetaLoc >= 0) gl.disableVertexAttribArray(partMetaLoc);
      gl.enableVertexAttribArray(glowPosLoc);
      gl.vertexAttribPointer(glowPosLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(glowUTime, elapsed);
      gl.uniform3f(glowUColor, currentRgb[0], currentRgb[1], currentRgb[2]);
      gl.uniform1f(glowUPulse, pulseRef.current);
      gl.uniform2f(glowURes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // PASS 2: Crisp beaded spiral particle lattice
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(partProg);
      gl.disableVertexAttribArray(glowPosLoc);

      gl.bindBuffer(gl.ARRAY_BUFFER, paramBuf);
      gl.enableVertexAttribArray(partParamLoc);
      gl.vertexAttribPointer(partParamLoc, 4, gl.FLOAT, false, 0, 0);

      gl.bindBuffer(gl.ARRAY_BUFFER, metaBuf);
      gl.enableVertexAttribArray(partMetaLoc);
      gl.vertexAttribPointer(partMetaLoc, 4, gl.FLOAT, false, 0, 0);

      gl.uniform1f(partUTime, elapsed);
      gl.uniform1f(partUPulse, pulseRef.current);
      gl.uniform1f(partUDpr, dpr);
      gl.uniform2f(partURes, canvas.width, canvas.height);
      gl.uniform3f(partUColor, currentRgb[0], currentRgb[1], currentRgb[2]);

      gl.drawArrays(gl.POINTS, 0, lattice.count);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(paramBuf);
      gl.deleteBuffer(metaBuf);
      gl.deleteProgram(glowProg);
      gl.deleteProgram(partProg);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen"
      aria-hidden="true"
    />
  );
}
