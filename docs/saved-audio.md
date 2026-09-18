# Saved English audio

The existing `english.hyperdoctor.app` GitHub Pages app plays committed MP3s by default.
The daily briefing link (`/daily`), daily rotation, practice content, and progress keys are unchanged.

- Voice: Microsoft `en-US-AriaNeural`, generated with `node-edge-tts` 1.2.10.
- Format: 24 kHz / 96 kbps / mono MP3. This generation did not use a paid Google TTS account.
- Coverage: 877 unique texts (55,116 characters) at initial release: specialties,
  scenarios, daily sentences, stories, chunks, examples, pronunciation words and preview.
- Files: `public/audio/aria-v1/<content hash>.mp3`; text lookup: `src/lib/data/audio-manifest.json`.
- Normal and slow buttons use the same saved file with pitch-preserving playback speed.
- Playback never calls a synthesis service. Ordinary hosting/network costs are separate.
- Device voices remain an explicitly selected alternative; errors never silently switch voices.
- Audio is fetched on demand. This is not an offline-download guarantee.

## Add or change content

Install the offline generator separately (do not add it to the app runtime), then run:

```sh
node scripts/generate-audio.mjs /absolute/path/to/node-edge-tts/dist/edge-tts.js
npm run audio:verify
npm test
npm run build
```

The generator resumes from valid existing files and limits network concurrency to four.
It sends only these public learning texts, not learner recordings or patient data.
Use an appropriately licensed voice/provider for your distribution; do not describe
this release as a paid voice purchase. Recheck provider terms before changing distribution.
If regenerating a different voice or rendition, change `version` and voice configuration
so browser/CDN caches cannot keep an older recording at the same URL.

`prebuild` fails if any audio text is missing, stale, malformed, or truncated. Existing
learning data should not be edited merely to match an audio file. Pushes to `main`
use the existing Pages workflow; keep `public/CNAME` as `english.hyperdoctor.app`.
