"use client";

import manifest from "./data/audio-manifest.json";

type AudioMode = "recorded" | "device";
type Playback = {
  status: "idle" | "loading" | "playing" | "error";
  text: string;
  source: AudioMode;
  rate: number;
  message: string;
};
const VOICE_STORAGE_KEY = "rapport:voice";
const RATE_STORAGE_KEY = "rapport:rate";
// Existing device preferences do not opt users out of the audio upgrade.
const MODE_STORAGE_KEY = "rapport:audio-mode:v1";
const entries: Record<string, string> = manifest.entries;
const IDLE: Playback = { status: "idle", text: "", source: "recorded", rate: 1, message: "" };
let snapshot = IDLE;
const listeners = new Set<() => void>();
let currentAudio: HTMLAudioElement | null = null;
let timeout: ReturnType<typeof setTimeout> | undefined;
let generation = 0;
const memoryPreferences = new Map<string, string>();

function notify() { for (const listener of listeners) listener(); }
function update(value: Playback) { snapshot = value; notify(); }
export function subscribePlayback(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}
export function getPlaybackSnapshot() { return snapshot; }
export function getServerPlaybackSnapshot() { return IDLE; }

function readStorage(key: string): string | null {
  if (typeof window === "undefined") return null;
  if (memoryPreferences.has(key)) return memoryPreferences.get(key)!;
  try { return window.localStorage.getItem(key); } catch { return null; }
}
function writeStorage(key: string, value: string) {
  if (typeof window === "undefined") return;
  memoryPreferences.set(key, value);
  try { window.localStorage.setItem(key, value); } catch { /* Storage may be disabled. */ }
  notify();
}
export function getAudioMode(): AudioMode { return readStorage(MODE_STORAGE_KEY) === "device" ? "device" : "recorded"; }
export function setAudioMode(mode: AudioMode) { stopSpeaking(); writeStorage(MODE_STORAGE_KEY, mode); }
export function getSavedVoiceURI() { return readStorage(VOICE_STORAGE_KEY); }
export function saveVoiceURI(uri: string) { writeStorage(VOICE_STORAGE_KEY, uri); }
function safeRate(rate: number) { return Number.isFinite(rate) && rate >= 0.5 && rate <= 2 ? rate : 0.92; }
export function getSavedRate() { const raw = readStorage(RATE_STORAGE_KEY); return raw ? safeRate(Number(raw)) : 0.92; }
export function saveRate(rate: number) { writeStorage(RATE_STORAGE_KEY, String(safeRate(rate))); }
export function isSpeechSupported(): boolean { return typeof window !== "undefined" && "speechSynthesis" in window; }

const NOVELTY_VOICE_NAMES = new Set([
  "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos", "deranged", "good news",
  "hysterical", "jester", "organ", "pipe organ", "superstar", "trinoids", "whisper", "wobble", "zarvox",
]);
export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  return window.speechSynthesis.getVoices()
    .filter(v => v.lang.toLowerCase().startsWith("en"))
    .filter(v => !NOVELTY_VOICE_NAMES.has(v.name.trim().toLowerCase()));
}
export function waitForVoices(timeoutMs = 2000): Promise<SpeechSynthesisVoice[]> {
  const existing = getEnglishVoices();
  if (!isSpeechSupported() || existing.length) return Promise.resolve(existing);
  return new Promise(resolve => {
    const finish = () => {
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener("voiceschanged", finish);
      resolve(getEnglishVoices());
    };
    const timer = window.setTimeout(finish, timeoutMs);
    window.speechSynthesis.addEventListener("voiceschanged", finish);
  });
}

function clearTimer() { if (timeout) clearTimeout(timeout); timeout = undefined; }
function releaseAudio() {
  if (!currentAudio) return;
  currentAudio.onplaying = currentAudio.onwaiting = currentAudio.onended = currentAudio.onerror = null;
  currentAudio.pause();
  currentAudio.removeAttribute("src");
  currentAudio.load();
  currentAudio = null;
}
export function stopSpeaking() {
  generation++;
  clearTimer();
  releaseAudio();
  if (isSpeechSupported()) window.speechSynthesis.cancel();
  update(IDLE);
}

function play(text: string, rate: number, source: AudioMode) {
  if (typeof window === "undefined") return;
  stopSpeaking();
  if (!text.trim()) return;
  const ticket = generation;
  const base = { text, rate: safeRate(rate), source, message: "" };
  const active = () => generation === ticket;
  const fail = (message: string) => {
    if (!active()) return;
    generation++;
    clearTimer();
    releaseAudio();
    if (isSpeechSupported()) window.speechSynthesis.cancel();
    update({ ...base, status: "error", message });
  };
  const armTimeout = () => {
    clearTimer();
    timeout = setTimeout(() => fail("음원을 불러오지 못했습니다. 연결을 확인하고 다시 시도해 주세요."), 20000);
  };
  const ended = () => { if (active()) stopSpeaking(); };
  update({ ...base, status: "loading" });
  if (source === "device") {
    if (!isSpeechSupported()) { fail("이 브라우저는 기기 음성을 지원하지 않습니다. 고품질 음성을 선택해 주세요."); return; }
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = getEnglishVoices();
    const voice = voices.find(v => v.voiceURI === getSavedVoiceURI()) ?? voices[0];
    if (voice) utterance.voice = voice;
    utterance.lang = "en-US";
    utterance.rate = base.rate;
    utterance.onstart = () => { if (active()) { clearTimer(); update({ ...base, status: "playing" }); } };
    utterance.onend = ended;
    utterance.onerror = () => fail("기기 음성을 재생하지 못했습니다. 고품질 음성으로 다시 시도해 주세요.");
    armTimeout();
    try { window.speechSynthesis.speak(utterance); }
    catch { fail("기기 음성을 재생하지 못했습니다. 다시 시도해 주세요."); }
    return;
  }
  const path = entries[text];
  if (!path) { fail("이 문장의 저장 음원이 아직 준비되지 않았습니다. 기기 음성으로 들을 수 있습니다."); return; }
  try {
    const audio = new Audio(path);
    currentAudio = audio;
    audio.preload = "auto";
    audio.playbackRate = base.rate;
    audio.preservesPitch = true;
    audio.onplaying = () => { if (active()) { clearTimer(); update({ ...base, status: "playing" }); } };
    audio.onwaiting = () => { if (active()) { update({ ...base, status: "loading" }); armTimeout(); } };
    audio.onended = ended;
    audio.onerror = () => fail("고품질 음원을 재생하지 못했습니다. 다시 시도하거나 기기 음성으로 들어보세요.");
    armTimeout();
    // Remain inside the user's tap: no manifest fetch before play (iOS).
    const pending = audio.play();
    pending?.catch(() => fail("재생이 중단되거나 차단되었습니다. 다시 듣기를 눌러 주세요."));
  } catch { fail("음성을 재생하지 못했습니다. 다시 시도해 주세요."); }
}

export function speak(text: string, opts?: { rate?: number }) { play(text, opts?.rate ?? getSavedRate(), getAudioMode()); }
export function retryPlayback() { if (snapshot.text) play(snapshot.text, snapshot.rate, snapshot.source); }
export function playDeviceFallback() { if (snapshot.text) play(snapshot.text, snapshot.rate, "device"); }
