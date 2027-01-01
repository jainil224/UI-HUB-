/**
 * Converts category-wise PNG component previews supplied by Jainil Patel into
 * chat-visible WebP previews for UI HUB MCP option cards.
 *
 * Layout:
 *   frontend/public/assets/component-previews/<category>/<component-id>.png
 * Output (same folder):
 *   frontend/public/assets/component-previews/<category>/<component-id>.webp
 *
 * Guarantees for AI-chat image blocks:
 *   - opaque flattened dark canvas (#0A0A0A) so transparent PNGs never vanish
 *   - 960x540 contain-fit (no cropping) so the entire component stays visible
 *   - WebP q88, validated for non-blank contrast
 *
 * Usage:
 *   node scripts/announcement/convert-category-previews.mjs
 *   node scripts/announcement/convert-category-previews.mjs --force
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = require('D:/UI-HUB-/frontend/node_modules/sharp');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const previewsDir = path.join(root, 'frontend', 'public', 'assets', 'component-previews');
const force = process.argv.includes('--force');
const WIDTH = 960;
const HEIGHT = 540;
const BG = '#0A0A0A';

const categories = fs.readdirSync(previewsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name)
  .sort();

let converted = 0, skipped = 0, lowContrast = [];
for (const category of categories) {
  const dir = path.join(previewsDir, category);
  const pngs = fs.readdirSync(dir).filter((f) => /\.png$/i.test(f)).sort();
  for (const file of pngs) {
    const id = file.replace(/\.png$/i, '');
    const src = path.join(dir, file);
    const out = path.join(dir, `${id}.webp`);
    if (!force && fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) {
      skipped++;
      continue;
    }
    const buf = await sharp(src)
      .flatten({ background: BG })
      .resize(WIDTH, HEIGHT, { fit: 'contain', background: BG })
      .webp({ quality: 88, effort: 4 })
      .toBuffer();
    const stats = await sharp(buf).stats();
    if (Math.max(...stats.channels.map((c) => c.stdev)) < 3) lowContrast.push(`${category}/${id}`);
    fs.writeFileSync(out, buf);
    converted++;
    console.log(`OK  ${category}/${id}.webp (${buf.length} bytes)`);
  }
}
console.log(`[Convert] converted=${converted} upToDate=${skipped} categories=${categories.length} lowContrast=${lowContrast.length}`, lowContrast.join(', '));
