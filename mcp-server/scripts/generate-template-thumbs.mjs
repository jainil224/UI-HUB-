import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const frontendPublic = path.join(root, '..', 'frontend', 'public');
const templatesPath = path.join(root, 'src', 'data', 'templates.json');
const outDir = path.join(frontendPublic, 'assets', 'template-previews', 'thumbs');

const POSTER_TIME = {
  'brandly-preloader-hero': '2.8',
  'distill-comparison-hero': '1.2',
  'seaRing': '1.5',
};

function run(cmd, args) {
  const r = spawnSync(cmd, args, { encoding: 'utf8' });
  return r;
}

function main() {
  if (!fs.existsSync(templatesPath)) {
    console.error('[thumbs] missing templates.json:', templatesPath);
    process.exit(1);
  }
  fs.mkdirSync(outDir, { recursive: true });
  const templates = JSON.parse(fs.readFileSync(templatesPath, 'utf8'));
  let made = 0;
  let skipped = 0;
  let missing = 0;
  const manifest = {};

  for (const t of templates) {
    const id = t.id;
    const videoRel = t.previewVideo;
    const imageRel = t.previewImage;
    const outName = `${id}.jpg`;
    const outRel = `/assets/template-previews/thumbs/${outName}`;
    const outPath = path.join(outDir, outName);

    // Prefer existing real preview image if present.
    if (imageRel) {
      const imgPath = path.join(frontendPublic, imageRel.replace(/^\//, '').replace(/\//g, path.sep));
      if (fs.existsSync(imgPath)) {
        manifest[id] = { posterImage: imageRel, source: 'previewImage' };
        skipped++;
        continue;
      }
    }

    if (!videoRel) {
      manifest[id] = { posterImage: null, source: 'none' };
      missing++;
      continue;
    }

    const videoPath = path.join(frontendPublic, videoRel.replace(/^\//, '').replace(/\//g, path.sep));
    if (!fs.existsSync(videoPath)) {
      console.warn('[thumbs] missing video for', id, videoRel);
      manifest[id] = { posterImage: null, source: 'missing-video' };
      missing++;
      continue;
    }

    if (fs.existsSync(outPath) && fs.statSync(outPath).size > 1000) {
      manifest[id] = { posterImage: outRel, source: 'cached' };
      skipped++;
      continue;
    }

    const ss = POSTER_TIME[id] || '1.0';
    // scale to 960x540 max while preserving aspect, then pad? simpler: scale to width 960.
    const args = [
      '-y',
      '-ss', ss,
      '-i', videoPath,
      '-frames:v', '1',
      '-vf', "scale=960:-2:flags=lanczos",
      '-c:v','libwebp','-quality','78',
      outPath,
    ];
    const r = run('ffmpeg', args);
    if (r.status !== 0 || !fs.existsSync(outPath)) {
      console.warn('[thumbs] ffmpeg failed for', id);
      console.warn((r.stderr || '').split(/\r?\n/).slice(-5).join('\n'));
      manifest[id] = { posterImage: null, source: 'ffmpeg-failed' };
      missing++;
      continue;
    }
    manifest[id] = { posterImage: outRel, source: 'ffmpeg' };
    made++;
    console.log('[thumbs] generated', id);
  }

  const manifestPath = path.join(outDir, 'manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`[thumbs] done. made=${made} skipped=${skipped} missing=${missing} total=${templates.length}`);
}

main();

