import { mkdir, readFile, rename, writeFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork } from 'node:child_process';
import { getCatalog, isMp3, root, voice, version, manifestFile } from './audio-catalog.mjs';

const engine = process.argv[2];
if (!engine) throw new Error('Usage: node scripts/generate-audio.mjs <absolute node-edge-tts module path>');
const catalog = getCatalog();
const worker = fileURLToPath(new URL('./generate-audio-worker.cjs', import.meta.url));
await mkdir(join(root, 'public/audio', version), { recursive: true });
let cursor = 0, completed = 0;
const failures = [];
console.log(`Preparing ${catalog.length} unique texts (${catalog.reduce((n, item) => n + item.text.length, 0)} characters), ${voice}.`);

const makeManifest = generatedAt => JSON.stringify({
  version, voice, provider: 'Microsoft neural voice (Edge TTS)', format: 'MP3 24 kHz 96 kbps mono',
  generatedAt, entries: Object.fromEntries(catalog.map(item => [item.text, item.path])),
}, null, 2) + '\n';
// The index enables local UI work; prebuild still verifies every actual file.
await writeFile(manifestFile, makeManifest(null));

function createRunner() {
  let child;
  const close = () => { child?.kill(); child = undefined; };
  const run = request => new Promise((resolve, reject) => {
    child ??= fork(worker, [engine], { windowsHide: true, stdio: ['ignore', 'ignore', 'ignore', 'ipc'] });
    const processForRequest = child;
    let settled = false;
    const finish = error => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      processForRequest.removeListener('message', onMessage);
      processForRequest.removeListener('error', onError);
      processForRequest.removeListener('exit', onExit);
      if (error) { close(); reject(error); } else resolve();
    };
    const onMessage = message => finish(message.ok ? null : new Error(message.error));
    const onError = error => finish(error);
    const onExit = () => finish(new Error('Audio worker exited early'));
    const timer = setTimeout(() => finish(new Error('Audio worker timed out')), 45000);
    processForRequest.once('message', onMessage);
    processForRequest.once('error', onError);
    processForRequest.once('exit', onExit);
    processForRequest.send(request, error => { if (error) finish(error); });
  });
  return { run, close };
}

async function generate(item, runner) {
  const destination = join(root, 'public', item.path);
  try { if (isMp3(await readFile(destination))) return; } catch { /* not generated yet */ }
  const partial = `${destination}.part`;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      await runner.run({ text: item.text, destination: partial });
      if (!isMp3(await readFile(partial))) throw new Error('Invalid MP3 output');
      await rename(partial, destination);
      return;
    } catch (error) {
      await unlink(partial).catch(() => {});
      if (attempt === 4) throw error;
      await new Promise(resolve => setTimeout(resolve, attempt * 2000));
    }
  }
}

await Promise.all(Array.from({ length: 4 }, async () => {
  const runner = createRunner();
  try {
    while (cursor < catalog.length) {
      const item = catalog[cursor++];
      try { await generate(item, runner); } catch (error) { failures.push(item.text); console.error(`Failed: ${item.path}: ${error.message.slice(0, 200)}`); }
      completed++;
      if (completed % 25 === 0 || completed === catalog.length) console.log(`${completed}/${catalog.length}, failed ${failures.length}`);
    }
  } finally { runner.close(); }
}));
if (failures.length) throw new Error(`${failures.length} texts failed. Re-run to resume; completed files are retained.`);
await writeFile(manifestFile, makeManifest(new Date().toISOString()));
console.log('All audio and manifest ready. Playback makes no synthesis API calls.');
