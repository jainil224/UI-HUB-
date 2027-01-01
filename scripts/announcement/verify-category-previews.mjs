/**
 * Verifies generated category-wise component preview posters (PNG/WebP).
 * Flags blank/loading-screen posters and reports coverage per category.
 *
 * Usage: node scripts/announcement/verify-category-previews.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require('D:/UI-HUB-/frontend/node_modules/sharp');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const previewsDir = path.join(root, 'frontend', 'public', 'assets', 'component-previews');
const metaPath = path.join(root, 'mcp-server', 'dist', 'data', 'components.js');

const { COMPONENT_METADATA } = await import(pathToFileURL(metaPath).href);
const byCategory = new Map();
for (const c of COMPONENT_METADATA) {
  if (!byCategory.has(c.category)) byCategory.set(c.category, []);
  byCategory.get(c.category).push(c.id);
}

async function contrast(file) {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  let nonBg = 0;
  for (let i = 0; i < data.length; i += info.channels) {
    if (Math.abs(data[i] - 10) + Math.abs(data[i + 1] - 10) + Math.abs(data[i + 2] - 10) > 30) nonBg++;
  }
  return (100 * nonBg) / (info.width * info.height);
}

let total = 0, withPoster = 0, withWebp = 0, withVideo = 0;
const missing = [], blank = [], noWebp = [];
for (const [category, ids] of byCategory) {
  const dir = path.join(previewsDir, category);
  for (const id of ids) {
    total++;
    const png = path.join(dir, id + '.png');
    const webp = path.join(dir, id + '.webp');
    const webm = path.join(dir, id + '.webm');
    const mp4 = path.join(dir, id + '.mp4');
    if (fs.existsSync(png)) {
      withPoster++;
      const pct = await contrast(png);
      if (pct < 0.3) blank.push(category + '/' + id + ' (' + pct.toFixed(2) + '%)');
    } else missing.push(category + '/' + id);
    if (fs.existsSync(webp)) withWebp++; else noWebp.push(category + '/' + id);
    if (fs.existsSync(webm) || fs.existsSync(mp4)) withVideo++;
  }
}
console.log('[Verify] components=' + total + ' posters=' + withPoster + ' webp=' + withWebp + ' videos=' + withVideo);
console.log('[Verify] missingPosters=' + missing.length + ' blankPosters=' + blank.length + ' missingWebp=' + noWebp.length);
if (missing.length) console.log('  MISSING:', missing.slice(0, 20).join(', '));
if (blank.length) console.log('  BLANK:', blank.slice(0, 20).join(', '));
if (noWebp.length) console.log('  NO_WEBP:', noWebp.slice(0, 20).join(', '));
