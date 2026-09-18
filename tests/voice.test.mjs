import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

// Browser-independent state-machine tests; no network or audio provider is used.
const compiled = ts.transpileModule(
  readFileSync(new URL("../src/lib/voice.ts", import.meta.url), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } },
).outputText;
const FIRST = "What brings you in today?";
const SECOND = "Take a deep breath.";
const VOICE = "rapport:voice";
const RATE = "rapport:rate";
const MODE = "rapport:audio-mode:v1";

function createHarness({ stored = {}, speech = true, blockedStorage = false, server = false } = {}) {
  const storage = new Map(Object.entries(stored));
  const audios = [];
  const utterances = [];
  const timers = new Map();
  const speechListeners = new Map();
  let nextTimer = 1;
  let cancelCount = 0;
  const voices = [
    { name: "American English", lang: "en-US", voiceURI: "us-voice" },
    { name: "British English", lang: "en-GB", voiceURI: "gb-voice" },
    { name: "Korean", lang: "ko-KR", voiceURI: "ko-voice" },
    { name: "Bubbles", lang: "en-US", voiceURI: "novelty" },
  ];
  const setTimer = (callback, delay) => {
    const id = nextTimer++;
    timers.set(id, { callback, delay });
    return id;
  };
  const clearTimer = id => timers.delete(id);
  class FakeAudio {
    constructor(path) {
      this.path = path;
      this.src = path;
      this.pauseCount = 0;
      this.loadCount = 0;
      this.playCount = 0;
      this.onplaying = this.onwaiting = this.onended = this.onerror = null;
      this.pending = new Promise((resolve, reject) => {
        this.resolvePlay = resolve;
        this.rejectPlay = reject;
      });
      audios.push(this);
    }
    play() { this.playCount++; return this.pending; }
    pause() { this.pauseCount++; }
    load() { this.loadCount++; }
    removeAttribute(name) { if (name === "src") this.src = undefined; }
    emit(name) { this[`on${name}`]?.(); }
  }
  class FakeUtterance {
    constructor(text) { this.text = text; }
  }
  const synthesis = {
    cancel() { cancelCount++; },
    getVoices() { return voices; },
    speak(utterance) { utterances.push(utterance); },
    addEventListener(name, callback) { speechListeners.set(name, callback); },
    removeEventListener(name, callback) { if (speechListeners.get(name) === callback) speechListeners.delete(name); },
  };
  const browser = {
    localStorage: {
      getItem(key) { if (blockedStorage) throw new Error("Storage blocked"); return storage.get(key) ?? null; },
      setItem(key, value) { if (blockedStorage) throw new Error("Storage blocked"); storage.set(key, value); },
    },
    setTimeout: setTimer,
    clearTimeout: clearTimer,
    ...(speech ? { speechSynthesis: synthesis } : {}),
  };
  const testModule = { exports: {} };
  const context = vm.createContext({
    module: testModule,
    exports: testModule.exports,
    require(id) {
      assert.equal(id, "./data/audio-manifest.json", "The voice module must not acquire runtime dependencies");
      return { entries: { [FIRST]: "/audio/aria-v1/first.mp3", [SECOND]: "/audio/aria-v1/second.mp3" } };
    },
    Audio: FakeAudio,
    SpeechSynthesisUtterance: FakeUtterance,
    setTimeout: setTimer,
    clearTimeout: clearTimer,
    ...(server ? {} : { window: browser }),
  });
  vm.runInContext(compiled, context, { filename: "voice.ts" });
  return {
    voice: testModule.exports, audios, utterances, timers, voices, speechListeners, storage,
    get cancelCount() { return cancelCount; },
    expireTimers() {
      for (const [id, timer] of [...timers]) {
        timers.delete(id);
        timer.callback();
      }
    },
  };
}

const flushPromises = async () => { await Promise.resolve(); await Promise.resolve(); };

test("recorded audio is the default even with a legacy device-voice preference", () => {
  const h = createHarness({ stored: { [VOICE]: "gb-voice" } });
  h.voice.speak(FIRST);
  assert.equal(h.voice.getAudioMode(), "recorded");
  assert.equal(h.voice.getSavedVoiceURI(), "gb-voice");
  assert.equal(h.audios.length, 1);
  assert.equal(h.audios[0].path, "/audio/aria-v1/first.mp3");
  assert.equal(h.audios[0].playCount, 1);
  assert.equal(h.utterances.length, 0);
  assert.equal(h.voice.getPlaybackSnapshot().status, "loading");
  assert.equal(h.voice.getPlaybackSnapshot().source, "recorded");
});

test("recorded playback works without browser speech synthesis", () => {
  const h = createHarness({ speech: false });
  assert.equal(h.voice.isSpeechSupported(), false);
  h.voice.speak(FIRST);
  h.audios[0].emit("playing");
  assert.equal(h.voice.getPlaybackSnapshot().status, "playing");
  h.audios[0].emit("ended");
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
});

test("normal and existing slow rates use the same stored asset and preserve pitch", () => {
  const h = createHarness();
  for (const rate of [0.92, 0.5, 0.6, 1, 2]) {
    h.voice.speak(FIRST, { rate });
    const audio = h.audios.at(-1);
    assert.equal(audio.path, "/audio/aria-v1/first.mp3");
    assert.equal(audio.playbackRate, rate);
    assert.equal(audio.preservesPitch, true);
    assert.equal(h.voice.getPlaybackSnapshot().rate, rate);
  }
});

test("switching releases old audio and ignores old playback events and rejected promises", async () => {
  const h = createHarness();
  h.voice.speak(FIRST);
  const first = h.audios[0];
  const stale = [first.onplaying, first.onwaiting, first.onended, first.onerror];
  h.voice.speak(SECOND, { rate: 0.6 });
  const second = h.audios[1];
  second.emit("playing");
  const latest = h.voice.getPlaybackSnapshot();
  assert.equal(first.pauseCount, 1);
  assert.equal(first.loadCount, 1);
  assert.equal(first.src, undefined);
  for (const name of ["onplaying", "onwaiting", "onended", "onerror"]) assert.equal(first[name], null);
  for (const callback of stale) callback();
  first.rejectPlay(new Error("Old playback aborted"));
  await flushPromises();
  assert.equal(h.voice.getPlaybackSnapshot(), latest);
  assert.equal(latest.status, "playing");
  assert.equal(latest.text, SECOND);
  assert.equal(second.pauseCount, 0);
});

test("explicit stop cancels playback, clears timeout, and ignores late rejection", async () => {
  const h = createHarness();
  h.voice.speak(FIRST);
  const audio = h.audios[0];
  const staleEnded = audio.onended;
  h.voice.stopSpeaking();
  assert.equal(audio.pauseCount, 1);
  assert.equal(h.timers.size, 0);
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
  audio.rejectPlay(new Error("Stopped"));
  staleEnded();
  await flushPromises();
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
  assert.ok(h.cancelCount >= 2);
});

test("network errors remain visible and never automatically use device speech", () => {
  const h = createHarness();
  h.voice.speak(FIRST);
  h.audios[0].emit("error");
  const error = h.voice.getPlaybackSnapshot();
  assert.equal(error.status, "error");
  assert.equal(error.source, "recorded");
  assert.equal(error.text, FIRST);
  assert.ok(error.message.length > 0);
  assert.equal(h.utterances.length, 0);
  assert.equal(h.timers.size, 0);
  assert.equal(h.audios[0].pauseCount, 1);
});

test("a rejected play promise is reported as a recoverable visible error", async () => {
  const h = createHarness();
  h.voice.speak(FIRST);
  h.audios[0].rejectPlay(new Error("NotAllowedError"));
  await flushPromises();
  assert.equal(h.voice.getPlaybackSnapshot().status, "error");
  assert.ok(h.voice.getPlaybackSnapshot().message.length > 0);
  assert.equal(h.utterances.length, 0);
});

test("loading and stalled streams time out without silent device fallback", () => {
  const h = createHarness();
  h.voice.speak(FIRST);
  assert.equal([...h.timers.values()][0].delay, 20000);
  h.audios[0].emit("playing");
  assert.equal(h.timers.size, 0);
  h.audios[0].emit("waiting");
  assert.equal(h.voice.getPlaybackSnapshot().status, "loading");
  assert.equal(h.timers.size, 1);
  h.expireTimers();
  assert.equal(h.voice.getPlaybackSnapshot().status, "error");
  assert.equal(h.utterances.length, 0);
});

test("retry reuses failed text, source, and rate", () => {
  const h = createHarness();
  h.voice.speak(FIRST, { rate: 0.5 });
  h.audios[0].emit("error");
  h.voice.retryPlayback();
  assert.equal(h.audios.length, 2);
  assert.equal(h.audios[1].path, "/audio/aria-v1/first.mp3");
  assert.equal(h.audios[1].playbackRate, 0.5);
  assert.equal(h.voice.getPlaybackSnapshot().status, "loading");
  h.audios[1].emit("playing");
  assert.equal(h.voice.getPlaybackSnapshot().status, "playing");
});

test("missing manifest entries show an error but support explicit device fallback", () => {
  const h = createHarness({ stored: { [VOICE]: "gb-voice" } });
  const text = "A newly added sentence without an asset.";
  h.voice.speak(text, { rate: 0.6 });
  assert.equal(h.voice.getPlaybackSnapshot().status, "error");
  assert.equal(h.audios.length, 0);
  assert.equal(h.utterances.length, 0);
  h.voice.playDeviceFallback();
  assert.equal(h.utterances.length, 1);
  const utterance = h.utterances[0];
  assert.equal(utterance.text, text);
  assert.equal(utterance.rate, 0.6);
  assert.equal(utterance.voice.voiceURI, "gb-voice");
  assert.equal(h.voice.getPlaybackSnapshot().source, "device");
  utterance.onstart();
  assert.equal(h.voice.getPlaybackSnapshot().status, "playing");
  utterance.onend();
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
  assert.equal(h.voice.getAudioMode(), "recorded", "One-time fallback must not downgrade future playback");
});

test("explicit device preference persists, and returning to recorded mode stops playback", () => {
  const h = createHarness();
  h.voice.setAudioMode("device");
  assert.equal(h.storage.get(MODE), "device");
  h.voice.speak(FIRST);
  assert.equal(h.audios.length, 0);
  assert.equal(h.utterances.length, 1);
  h.voice.setAudioMode("recorded");
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
  h.voice.speak(FIRST);
  assert.equal(h.audios.length, 1);
});

test("late device events cannot change a newer recorded session", () => {
  const h = createHarness();
  h.voice.setAudioMode("device");
  h.voice.speak(FIRST);
  const old = h.utterances[0];
  h.voice.setAudioMode("recorded");
  h.voice.speak(SECOND);
  h.audios[0].emit("playing");
  const latest = h.voice.getPlaybackSnapshot();
  old.onstart();
  old.onend();
  old.onerror();
  assert.equal(h.voice.getPlaybackSnapshot(), latest);
});

test("unsupported explicit device playback is a visible error", () => {
  const h = createHarness({ speech: false });
  h.voice.setAudioMode("device");
  h.voice.speak(FIRST);
  assert.equal(h.voice.getPlaybackSnapshot().status, "error");
  assert.ok(h.voice.getPlaybackSnapshot().message.length > 0);
  assert.equal(h.audios.length, 0);
});

test("invalid rates are normalized for saved settings and individual play calls", () => {
  const h = createHarness({ stored: { [RATE]: "not a number" } });
  assert.equal(h.voice.getSavedRate(), 0.92);
  for (const invalid of [NaN, Infinity, -Infinity, -1, 0, 0.49, 2.01]) {
    h.voice.saveRate(invalid);
    assert.equal(h.voice.getSavedRate(), 0.92);
    h.voice.speak(FIRST, { rate: invalid });
    assert.equal(h.audios.at(-1).playbackRate, 0.92);
  }
  h.voice.saveRate(1.25);
  h.voice.speak(FIRST);
  assert.equal(h.audios.at(-1).playbackRate, 1.25);
});

test("blocked localStorage does not prevent in-memory preferences or playback", () => {
  const h = createHarness({ blockedStorage: true });
  assert.equal(h.voice.getSavedVoiceURI(), null);
  h.voice.saveVoiceURI("gb-voice");
  h.voice.saveRate(0.6);
  h.voice.setAudioMode("device");
  assert.equal(h.voice.getSavedVoiceURI(), "gb-voice");
  assert.equal(h.voice.getSavedRate(), 0.6);
  assert.equal(h.voice.getAudioMode(), "device");
  h.voice.speak(FIRST);
  assert.equal(h.utterances[0].voice.voiceURI, "gb-voice");
  assert.equal(h.utterances[0].rate, 0.6);
  h.voice.setAudioMode("recorded");
  h.voice.speak(FIRST);
  assert.equal(h.audios[0].playbackRate, 0.6);
});

test("playback subscriptions update and cleanly unsubscribe", () => {
  const h = createHarness();
  let notifications = 0;
  const unsubscribe = h.voice.subscribePlayback(() => notifications++);
  const initial = h.voice.getPlaybackSnapshot();
  assert.equal(h.voice.getPlaybackSnapshot(), initial);
  assert.equal(h.voice.getServerPlaybackSnapshot().status, "idle");
  h.voice.speak(FIRST);
  assert.ok(notifications > 0);
  const before = notifications;
  unsubscribe();
  h.audios[0].emit("playing");
  assert.equal(notifications, before);
});

test("English voice selection excludes unrelated languages and novelty voices", async () => {
  const h = createHarness();
  assert.deepEqual(Array.from(h.voice.getEnglishVoices(), v => v.voiceURI), ["us-voice", "gb-voice"]);
  const result = await h.voice.waitForVoices();
  assert.equal(result.length, 2);
  assert.equal(h.timers.size, 0);
});

test("waiting for delayed voices removes event listener and timer", async () => {
  const h = createHarness();
  h.voices.length = 0;
  const pending = h.voice.waitForVoices(250);
  assert.equal(h.speechListeners.size, 1);
  assert.equal([...h.timers.values()][0].delay, 250);
  h.voices.push({ name: "English", lang: "en-US", voiceURI: "arrived" });
  h.speechListeners.get("voiceschanged")();
  const result = await pending;
  assert.equal(result[0].voiceURI, "arrived");
  assert.equal(h.speechListeners.size, 0);
  assert.equal(h.timers.size, 0);
});

test("blank text and retrying idle playback do not create audio", () => {
  const h = createHarness();
  h.voice.speak("   ");
  h.voice.retryPlayback();
  h.voice.playDeviceFallback();
  assert.equal(h.audios.length, 0);
  assert.equal(h.utterances.length, 0);
  assert.equal(h.voice.getPlaybackSnapshot().status, "idle");
});

test("server rendering can import the module and read stable defaults without a browser", () => {
  const h = createHarness({ server: true });
  assert.equal(h.voice.isSpeechSupported(), false);
  assert.equal(h.voice.getAudioMode(), "recorded");
  assert.equal(h.voice.getSavedRate(), 0.92);
  assert.equal(h.voice.getServerPlaybackSnapshot(), h.voice.getServerPlaybackSnapshot());
  h.voice.speak(FIRST);
  h.voice.stopSpeaking();
  assert.equal(h.audios.length, 0);
});
