"use client";

const VOICE_STORAGE_KEY = "rapport:voice";
const RATE_STORAGE_KEY = "rapport:rate";

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

// macOS/iOS는 "Bells", "Boing", "Bubbles"처럼 실제 낭독용이 아닌 장난용
// 음성에도 en-US 태그를 붙여서 내려준다. 발음 학습에 부적합하므로 걸러낸다.
const NOVELTY_VOICE_NAMES = new Set([
  "albert",
  "bad news",
  "bahh",
  "bells",
  "boing",
  "bubbles",
  "cellos",
  "deranged",
  "good news",
  "hysterical",
  "jester",
  "organ",
  "pipe organ",
  "superstar",
  "trinoids",
  "whisper",
  "wobble",
  "zarvox",
]);

export function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang.toLowerCase().startsWith("en"))
    .filter((v) => !NOVELTY_VOICE_NAMES.has(v.name.trim().toLowerCase()));
}

// speechSynthesis.getVoices()는 브라우저에 따라 비동기로 채워지므로
// voiceschanged 이벤트를 기다렸다가 한 번 더 조회한다.
export function waitForVoices(timeoutMs = 2000): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!isSpeechSupported()) {
      resolve([]);
      return;
    }
    const existing = getEnglishVoices();
    if (existing.length > 0) {
      resolve(existing);
      return;
    }
    const timer = window.setTimeout(() => resolve(getEnglishVoices()), timeoutMs);
    window.speechSynthesis.onvoiceschanged = () => {
      window.clearTimeout(timer);
      resolve(getEnglishVoices());
    };
  });
}

export function getSavedVoiceURI(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(VOICE_STORAGE_KEY);
}

export function saveVoiceURI(uri: string) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(VOICE_STORAGE_KEY, uri);
}

export function getSavedRate(): number {
  if (typeof window === "undefined") return 0.92;
  const raw = window.localStorage.getItem(RATE_STORAGE_KEY);
  return raw ? Number(raw) : 0.92;
}

export function saveRate(rate: number) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(RATE_STORAGE_KEY, String(rate));
}

export function speak(text: string, opts?: { rate?: number }) {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const savedURI = getSavedVoiceURI();
  const voices = getEnglishVoices();
  const voice =
    (savedURI && voices.find((v) => v.voiceURI === savedURI)) || voices[0];
  if (voice) utterance.voice = voice;
  utterance.lang = "en-US";
  utterance.rate = opts?.rate ?? getSavedRate();
  window.speechSynthesis.speak(utterance);
}

export function stopSpeaking() {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
