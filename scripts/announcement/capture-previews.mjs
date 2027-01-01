/**
 * UI-HUB preview capture pipeline (posters + optional short loops).
 *
 * Captures clean, full-bleed component previews (no navbar/cookies/overlays)
 * using frontend /preview-capture route. Saves category-wise assets:
 *   frontend/public/assets/component-previews/<category>/<id>.png
 * Optional short muted WEBM loop (small, off by default):
 *   frontend/public/assets/component-previews/<category>/<id>.webm
 *
 * Usage:
 *   node scripts/announcement/capture-previews.mjs --ids ascii-water,globe-mesh
 *   node scripts/announcement/capture-previews.mjs --category text --limit 10
 *   node scripts/announcement/capture-previews.mjs --all --poster-only
 *   node scripts/announcement/capture-previews.mjs --ids ascii-water --video --duration 2500
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';
import os from 'node:os';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const sharp = require('D:/UI-HUB-/frontend/node_modules/sharp');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const outRoot = path.join(repoRoot, 'frontend', 'public', 'assets', 'component-previews');
const componentsMetaPath = path.join(repoRoot, 'mcp-server', 'dist', 'data', 'components.js');

const args = process.argv.slice(2);
const getArg = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? (args[i + 1] ?? fallback) : fallback;
};
const hasFlag = (name) => args.includes(name);

const idsArg = getArg('--ids');
const categoryArg = getArg('--category');
const limit = Math.max(1, Number(getArg('--limit', '9999')) || 9999);
const devUrlArg = getArg('--dev-url');
const width = Math.max(320, Math.min(1920, Number(getArg('--width', '960')) || 960));
const height = Math.max(320, Math.min(1920, Number(getArg('--height', '540')) || 540));
const durationMs = Math.max(800, Math.min(8000, Number(getArg('--duration', '2500')) || 2500));
const settleMs = Math.max(800, Math.min(20000, Number(getArg('--settle', '4500')) || 4500));
const recordVideo = hasFlag('--video') && !hasFlag('--poster-only');
const posterOnly = hasFlag('--poster-only') || !hasFlag('--video');
const force = hasFlag('--force');
const skipExisting = hasFlag('--skip-existing');

async function loadComponentMap() {
  const mod = await import(pathToFileURL(componentsMetaPath).href);
  const list = mod.COMPONENT_METADATA || mod.default || [];
  const map = new Map();
  for (const c of list) map.set(c.id, c);
  return { list, map };
}

function pickComponents(list, map) {
  if (idsArg) {
    return idsArg.split(',').map((s) => s.trim()).filter(Boolean).map((id) => map.get(id) || { id, category: 'uncategorized', title: id });
  }
  if (!categoryArg && !hasFlag('--all')) {
    throw new Error('Refusing to capture entire catalog by default. Pass --ids <id1,id2> OR --category <slug> [--limit N] OR --all.');
  }
  let items = [...list];
  if (categoryArg) items = items.filter((c) => c.category === categoryArg);
  const shardCount = Math.max(1, Number(getArg('--shard-count', '1')) || 1);
  const shardIndex = Math.max(0, Math.min(shardCount - 1, Number(getArg('--shard-index', '0')) || 0));
  if (shardCount > 1) items = items.filter((_, i) => i % shardCount === shardIndex);
  return items.slice(0, limit);
}

const VITE_PORT = Number(getArg('--port', '3000')) || 3000;
let baseUrl = devUrlArg || `http://127.0.0.1:${VITE_PORT}`;
let devServer = null;

async function ensureDevServer() {
  try {
    const res = await fetch(`${baseUrl}/@vite/client`, { signal: AbortSignal.timeout(1500) });
    if (res) return;
  } catch {}
  if (devServer && devServer.exitCode === null) {
    try { devServer.kill('SIGKILL'); } catch {}
    devServer = null;
    console.log('[Capture] Vite dev server died - restarting...');
  }
  console.log('[Capture] Starting Vite dev server...');
  devServer = spawn(process.execPath, [path.join(repoRoot, 'frontend', 'node_modules', 'vite', 'bin', 'vite.js'), 'dev', '--host', '127.0.0.1', '--port', String(VITE_PORT)], {
    cwd: path.join(repoRoot, 'frontend'),
    stdio: ['ignore', 'pipe', 'pipe'],
    shell: false,
  });
  devServer.stdout.on('data', () => {});
  devServer.stderr.on('data', () => {});
  const deadline = Date.now() + 90_000;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(`${baseUrl}/@vite/client`, { signal: AbortSignal.timeout(1500) });
      if (res) { console.log('[Capture] Vite dev server ready.'); return; }
    } catch {}
    await new Promise((r) => setTimeout(r, 800));
  }
  throw new Error('Vite dev server failed to start within 90s');
}

function safe(id) { return String(id).replace(/[^a-zA-Z0-9._-]+/g, '-'); }

function findFfmpeg() {
  if (process.env.FFMPEG_PATH && fs.existsSync(process.env.FFMPEG_PATH)) return process.env.FFMPEG_PATH;
  const candidates = [
    'C:/Users/Admin/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.0.2-full_build/bin/ffmpeg.exe',
    '/usr/bin/ffmpeg',
  ];
  for (const c of candidates) if (fs.existsSync(c)) return c;
  try {
    const found = execFileSync('where', ['ffmpeg'], { encoding: 'utf8' }).split(/\r?\n/).map((x) => x.trim()).find(Boolean);
    if (found && fs.existsSync(found)) return found;
  } catch {}
  throw new Error('ffmpeg not found. Install ffmpeg or set FFMPEG_PATH to encode component videos.');
}

async function preparePage(page) {
  await page.addStyleTag({
    content: `
      vite-error-overlay, nextjs-portal, #webpack-dev-server-client-overlay { display: none !important; }
      * { cursor: none !important; }
      ::-webkit-scrollbar { width: 0 !important; height: 0 !important; }
    `,
  });
}

async function waitForComponentReady(page, id) {
  await page.evaluate(async ({ id, settleMs }) => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    const el = () => document.querySelector(`[data-capture-id="${id}"]`);
    if (document.fonts && document.fonts.ready) {
      try { await Promise.race([document.fonts.ready, sleep(3000)]); } catch {}
    }
    const deadline = Date.now() + Math.max(settleMs, 8000);
    let stableFrames = 0;
    while (Date.now() < deadline) {
      const node = el();
      if (!node) { await sleep(100); continue; }
      const rect = node.getBoundingClientRect();
      const hasSize = rect.width > 50 && rect.height > 50;
      const text = (node.innerText || '').toLowerCase();
      const loadingLike = text.includes('loading') || text.includes('initializing') || text.includes('please wait');
      const canvases = Array.from(node.querySelectorAll('canvas'));
      let visualsReady = true;
      if (canvases.length > 0) {
        visualsReady = canvases.some((c) => c.width > 10 && c.height > 10);
      }
      // wait for images
      const imgs = Array.from(node.querySelectorAll('img'));
      const imgsReady = imgs.every((img) => img.complete);
      if (hasSize && visualsReady && imgsReady && !loadingLike) {
        stableFrames++;
        if (stableFrames >= 3) {
          // extra settle so animation paints a visible frame (important for text animations)
          await sleep(900);
          await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          return;
        }
      } else {
        stableFrames = 0;
      }
      await sleep(250);
    }
    // final grace period
    await sleep(1000);
  }, { id, settleMs });
}

async function hoverPlan(page, id) {
  return page.evaluate((id) => {
    const root = document.querySelector(`[data-capture-id="${id}"]`);
    if (!root) return [];
    const r = root.getBoundingClientRect();
    const pts = [
      [r.x + r.width * 0.5, r.y + r.height * 0.5],
      [r.x + r.width * 0.35, r.y + r.height * 0.45],
      [r.x + r.width * 0.65, r.y + r.height * 0.45],
      [r.x + r.width * 0.65, r.y + r.height * 0.62],
      [r.x + r.width * 0.35, r.y + r.height * 0.62],
    ];
    const els = Array.from(root.querySelectorAll('button, a, input, [role="button"], [class*="hover"], [data-hover]')).slice(0, 6);
    for (const el of els) {
      const b = el.getBoundingClientRect();
      if (b.width > 8 && b.height > 8) pts.push([b.x + b.width * 0.5, b.y + b.height * 0.5]);
    }
    return pts;
  }, id);
}

async function performHoverChoreography(page, id, durationMs) {
  const points = await hoverPlan(page, id);
  if (!points.length) return;
  await page.mouse.move(points[0][0] - 30, points[0][1] - 30);
  await page.waitForTimeout(100);
  const stepDelay = Math.max(70, Math.floor((durationMs * 0.8) / points.length));
  for (const [x, y] of points) {
    await page.mouse.move(x, y, { steps: 8 });
    await page.waitForTimeout(stepDelay);
  }
}

async function captureElementFrame(page, id, filepath) {
  const box = await page.evaluate((id) => {
    const el = document.querySelector('[data-capture-id="' + id + '"]');
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: Math.max(0, r.x), y: Math.max(0, r.y), width: Math.min(window.innerWidth, r.width), height: Math.min(window.innerHeight, r.height) };
  }, id);
  if (box && box.width > 10 && box.height > 10) {
    await page.screenshot({ path: filepath, clip: box, animations: 'allow', timeout: 60_000 });
  } else {
    await page.screenshot({ path: filepath, animations: 'allow', timeout: 60_000 });
  }
}

async function capturePoster(browser, comp) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  const id = comp.id;
  const category = comp.category || 'uncategorized';
  const dir = path.join(outRoot, category);
  fs.mkdirSync(dir, { recursive: true });
  const outPng = path.join(dir, `${safe(id)}.png`);
  if (!force && skipExisting && fs.existsSync(outPng)) {
    await context.close();
    return { outPng, skipped: true };
  }
  const url = `${baseUrl}/preview-capture?ids=${encodeURIComponent(id)}&clean=1&w=${width}&h=${height}`;
  await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
  await page.waitForSelector(`[data-capture-id="${id}"]`, { timeout: 30_000 });
  await preparePage(page);
  await waitForComponentReady(page, id);
  // sample hover frames and keep the highest-contrast visible state for chat
  const points = await hoverPlan(page, id);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uihub-poster-'));
  try {
    const samplePoints = points.slice(0, 6);
    let bestScore = -1, bestFile = null;
    if (!samplePoints.length) {
      const f = path.join(tmpDir, 'p0.png');
      await captureElementFrame(page, id, f);
      bestFile = f;
    }
    for (let i = 0; i < samplePoints.length; i++) {
      const [x, y] = samplePoints[i];
      await page.mouse.move(x, y, { steps: 4 });
      await page.waitForTimeout(220);
      const f = path.join(tmpDir, 'p' + i + '.png');
      await captureElementFrame(page, id, f);
      const { data, info } = await sharp(f).raw().toBuffer({ resolveWithObject: true });
      let nonBg = 0;
      for (let j = 0; j < data.length; j += info.channels) {
        if (Math.abs(data[j] - 10) + Math.abs(data[j + 1] - 10) + Math.abs(data[j + 2] - 10) > 30) nonBg++;
      }
      const score = nonBg / (info.width * info.height);
      if (score > bestScore) { bestScore = score; bestFile = f; }
    }
    if (bestFile) fs.copyFileSync(bestFile, outPng);
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
  }
  await context.close();
  return { outPng, skipped: false };
}

async function captureVideo(browser, comp) {
  const id = comp.id;
  const category = comp.category || 'uncategorized';
  const dir = path.join(outRoot, category);
  fs.mkdirSync(dir, { recursive: true });
  const outWebm = path.join(dir, `${safe(id)}.webm`);
  if (!force && skipExisting && fs.existsSync(outWebm)) return { outWebm, skipped: true };

  const ffmpeg = findFfmpeg();
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    reducedMotion: 'no-preference',
  });
  const page = await context.newPage();
  const url = `${baseUrl}/preview-capture?ids=${encodeURIComponent(id)}&clean=1&w=${width}&h=${height}`;
  await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
  await page.waitForSelector(`[data-capture-id="${id}"]`, { timeout: 30_000 });
  await preparePage(page);
  await waitForComponentReady(page, id); // NO video frames captured during load/settle
  const points = await hoverPlan(page, id);
  const fps = Math.max(8, Math.min(24, Number(getArg('--fps', '12')) || 12));
  const frameCount = Math.max(8, Math.round((durationMs / 1000) * fps));
  const frameIntervalMs = Math.max(20, Math.floor(durationMs / frameCount));
  const framesDir = fs.mkdtempSync(path.join(os.tmpdir(), 'uihub-frames-'));
  try {
    let lastPoint = null;
    for (let i = 0; i < frameCount; i++) {
      const p = points.length ? points[Math.floor((i / frameCount) * points.length) % points.length] : null;
      if (p && (!lastPoint || p[0] !== lastPoint[0] || p[1] !== lastPoint[1])) {
        await page.mouse.move(p[0], p[1], { steps: 4 });
        lastPoint = p;
      }
      // tiny dwell on hover targets so hover animation progresses
      await page.waitForTimeout(Math.min(220, Math.floor(frameIntervalMs * 0.6)));
      await captureElementFrame(page, id, path.join(framesDir, `f${String(i).padStart(4, '0')}.png`));
    }
    // Derive poster PNG from the highest-contrast settled frame so hover-revealed
    // text/effects are visible in AI chat (frame 0 is pre-hover).
    const outPng = path.join(dir, `${safe(id)}.png`);
    let bestFrame = path.join(framesDir, 'f0000.png');
    let bestScore = -1;
    for (let i = 0; i < frameCount; i++) {
      const candidate = path.join(framesDir, `f${String(i).padStart(4, '0')}.png`);
      const { data, info } = await sharp(candidate).raw().toBuffer({ resolveWithObject: true });
      let nonBg = 0;
      for (let j = 0; j < data.length; j += info.channels) {
        if (Math.abs(data[j] - 10) + Math.abs(data[j + 1] - 10) + Math.abs(data[j + 2] - 10) > 30) nonBg++;
      }
      const score = nonBg / (info.width * info.height);
      if (score > bestScore) { bestScore = score; bestFrame = candidate; }
    }
    fs.copyFileSync(bestFrame, outPng);
    const tempWebm = path.join(framesDir, 'out.webm');
    execFileSync(ffmpeg, [
      '-y', '-loglevel', 'error', '-framerate', String(fps),
      '-i', path.join(framesDir, 'f%04d.png'),
      '-c:v', 'libvpx-vp9', '-deadline', 'realtime', '-cpu-used', '6',
      '-b:v', '0', '-crf', '36', '-pix_fmt', 'yuv420p', '-an', tempWebm,
    ], { stdio: 'pipe' });
    try { fs.rmSync(outWebm, { force: true }); } catch {}
    fs.copyFileSync(tempWebm, outWebm);
    // Animated WebP hover loop embedded inline as an MCP image block (auto-plays in chat).
    const outAnimWebp = path.join(path.dirname(outWebm), `${safe(comp.id)}.anim.webp`);
    execFileSync(ffmpeg, [
      '-y', '-loglevel', 'error', '-i', tempWebm,
      '-vf', 'fps=8,scale=400:-1:flags=lanczos',
      '-c:v', 'libwebp', '-quality', '35', '-loop', '0', '-an', outAnimWebp,
    ], { stdio: 'pipe' });
  } finally {
    await context.close();
    try { fs.rmSync(framesDir, { recursive: true, force: true }); } catch {}
  }
  return { outWebm, skipped: false };
}

async function run() {
  const { list, map } = await loadComponentMap();
  const targets = pickComponents(list, map);
  if (targets.length === 0) throw new Error('No components selected. Use --ids <id1,id2> or --category <slug> or --all.');
  await ensureDevServer();
  const { chromium } = await import('playwright');
  console.log(`[Capture] Launching Chromium for ${targets.length} component(s) (${width}x${height})...`);
  const browser = await chromium.launch({ args: ['--no-sandbox', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage'] });

  let ok = 0; let fail = 0; let skipped = 0;
  for (const comp of targets) {
    const label = `${comp.category || 'uncategorized'}/${comp.id}`;
    try {
      await ensureDevServer();
      if (recordVideo) {
        const vid = await captureVideo(browser, comp);
        if (vid.skipped) {
          console.log(`  SKIP video  ${label}.webm`);
        } else if (vid.outWebm && fs.existsSync(vid.outWebm)) {
          const vs = fs.statSync(vid.outWebm);
          console.log(`  OK video  ${label}.webm (${(vs.size / 1024).toFixed(0)} KB)`);
          const ps = fs.statSync(path.join(outRoot, comp.category || 'uncategorized', `${safe(comp.id)}.png`));
          console.log(`  OK poster ${label}.png (${(ps.size / 1024).toFixed(0)} KB)`);
        }
      } else {
        const poster = await capturePoster(browser, comp);
        if (poster.skipped) {
          skipped++;
          console.log(`  SKIP poster ${label}.png`);
        } else {
          const stats = fs.statSync(poster.outPng);
          console.log(`  OK poster ${label}.png (${(stats.size / 1024).toFixed(0)} KB)`);
        }
      }
      ok++;
    } catch (err) {
      fail++;
      console.error(`  FAIL ${label} - ${err instanceof Error ? err.message.split('\n')[0] : String(err)}`);
    }
  }

  await browser.close();
  console.log(`[Capture] Done. ok=${ok} fail=${fail} skipped=${skipped} out=${path.relative(repoRoot, outRoot)}`);
  console.log('[Capture] Next: node scripts/announcement/convert-category-previews.mjs');
}

let exitCode = 0;
run().catch((err) => {
  console.error('[Capture] Fatal error:', err);
  exitCode = 1;
}).finally(async () => {
  if (devServer && !devServer.killed) {
    try {
      devServer.kill('SIGKILL');
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  process.exit(exitCode);
});
