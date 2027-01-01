import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
const root = path.resolve('D:/UI-HUB-');
const previewRoot = path.join(root, 'frontend/public/assets/component-previews');
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.webm')) files.push(p);
  }
}
walk(previewRoot);
if (files.length === 0) throw new Error('No .webm previews found under ' + previewRoot);
let ok = 0, total = 0;
for (const f of files) {
  const out = f.replace(/\.webm$/, '.anim.webp');
  execFileSync('ffmpeg', ['-y','-loglevel','error','-i',f,'-vf','fps=8,scale=400:-1:flags=lanczos','-c:v','libwebp','-quality','35','-loop','0','-an',out], { stdio:'pipe' });
  total += fs.statSync(out).size; ok++;
}
console.log(`[anim-previews] generated ${ok} animated WebP loops (${(total/1048576).toFixed(2)} MB)`);


