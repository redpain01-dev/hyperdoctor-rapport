// Run in a short-lived process so a stalled network connection can be terminated.
// eslint-disable-next-line @typescript-eslint/no-require-imports -- Offline, externally supplied generator only.
const { EdgeTTS } = require(process.argv[2]);
const tts = new EdgeTTS({
  voice: 'en-US-AriaNeural', lang: 'en-US',
  outputFormat: 'audio-24khz-96kbitrate-mono-mp3', timeout: 30000,
});
if (process.argv[3]) {
  const request = JSON.parse(process.argv[3]);
  tts.ttsPromise(request.text, request.destination).then(
    () => process.exit(0),
    error => { console.error(String(error)); process.exit(1); },
  );
} else {
  process.on('message', async request => {
    try {
      await tts.ttsPromise(request.text, request.destination);
      process.send({ ok: true });
    } catch (error) { process.send({ ok: false, error: String(error) }); }
  });
}
