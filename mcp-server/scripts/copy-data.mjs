import { copyFileSync, mkdirSync, existsSync, cpSync, readdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const distDataDir = path.join(root, 'dist', 'data');
const distAssetsDir = path.join(root, 'dist', 'assets', 'template-thumbs');
const distComponentPreviewsDir = path.join(root, 'dist', 'assets', 'component-previews');

const dataFiles = [
  'sourceCode.json',
  'premiumComponents.json',
  'aiPrompts.json',
  'codexPrompts.json',
  'componentMetadata.json',
  'componentVibePrompts.json',
  'templates.json',
  'templateSourceCode.json',
  'buildWithUIHub.json',
  'stylePresets.json',
  'sectionPlaybook.json',
];

mkdirSync(distDataDir, { recursive: true });
mkdirSync(distAssetsDir, { recursive: true });
mkdirSync(distComponentPreviewsDir, { recursive: true });

for (const file of dataFiles) {
  const src = path.join(root, 'src', 'data', file);
  if (!existsSync(src)) {
    // buildWithUIHub.json may be missing on older syncs; fail hard for required files
    if (file === 'buildWithUIHub.json' || file === 'stylePresets.json' || file === 'sectionPlaybook.json') {
      console.warn(`[copy-data] Missing optional ${file} - skipping (run sync:data)`);
      continue;
    }
    console.error(`[copy-data] Missing src/data/${file}`);
    process.exit(1);
  }
  copyFileSync(src, path.join(distDataDir, file));
  console.log(`[copy-data] Copied ${file} to dist/data/`);
}

// Copy generated template thumbnails (prefer frontend public mirror; fallback to local assets for standalone MCP repo)
const thumbCandidates = [
  path.join(root, '..', 'frontend', 'public', 'assets', 'template-previews', 'thumbs'),
  path.join(root, 'assets', 'template-thumbs'),
];
const thumbSrc = thumbCandidates.find((p) => existsSync(p));
if (thumbSrc) {
  cpSync(thumbSrc, distAssetsDir, { recursive: true, force: true });
  console.log('[copy-data] Copied template thumbs to dist/assets/template-thumbs/ from', thumbSrc);
} else {
  console.warn('[copy-data] No template thumbs directory found at', thumbCandidates.join(' | '));
}

// Copy category-wise WebP component previews so MCP can embed them as base64
// image blocks in chat responses (remote URLs are not rendered as chat images).
const previewCandidates = [
  path.join(root, '..', 'frontend', 'public', 'assets', 'component-previews'),
  path.join(root, 'assets', 'component-previews'),
];
const previewSrc = previewCandidates.find((p) => existsSync(p));
if (previewSrc) {
  // MCP embeds only opaque WebP chat posters + animated WebP hover loops (~14.5 MB).
  // PNG/WebM/GIF stay in the frontend CDN output (frontend/dist/assets/component-previews)
  // and are not bundled into the serverless function.
  rmSync(distComponentPreviewsDir, { recursive: true, force: true });
  mkdirSync(distComponentPreviewsDir, { recursive: true });
  let webpCount = 0;
  const walk = (srcDir, dstDir) => {
    for (const entry of readdirSync(srcDir, { withFileTypes: true })) {
      const src = path.join(srcDir, entry.name);
      const dst = path.join(dstDir, entry.name);
      if (entry.isDirectory()) { mkdirSync(dst, { recursive: true }); walk(src, dst); continue; }
      if (!entry.name.toLowerCase().endsWith('.webp')) continue;
      copyFileSync(src, dst);
      webpCount++;
    }
  };
  walk(previewSrc, distComponentPreviewsDir);
  console.log('[copy-data] Copied ' + webpCount + ' category WebP previews to dist/assets/component-previews/ from', previewSrc);
} else {
  console.warn('[copy-data] No component previews directory found at', previewCandidates.join(' | '));
}
