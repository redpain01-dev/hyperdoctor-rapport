import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCatalog, isMp3, root, voice, manifestFile } from './audio-catalog.mjs';

const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
const catalog = getCatalog();
if (manifest.voice !== voice) throw new Error('Unexpected voice');
if (Object.keys(manifest.entries).length !== catalog.length) throw new Error('Audio catalog size mismatch');
let totalBytes = 0;
for (const item of catalog) {
  if (manifest.entries[item.text] !== item.path) throw new Error(`Missing/stale audio: ${item.text}`);
  const bytes = readFileSync(join(root, 'public', item.path));
  if (!isMp3(bytes)) throw new Error(`Invalid MP3: ${item.path}`);
  totalBytes += bytes.length;
}
console.log(`Verified ${catalog.length} saved MP3s, ${(totalBytes / 1024 / 1024).toFixed(1)} MiB; all spoken content covered.`);
