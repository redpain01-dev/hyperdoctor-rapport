"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import {
  getAudioMode,
  getSavedVoiceURI,
  isSpeechSupported,
  saveVoiceURI,
  setAudioMode,
  speak,
  subscribePlayback,
  waitForVoices,
} from "@/lib/voice";

const PREVIEW_TEXT = "What brings you in today?";
const getServerAudioMode = () => "recorded" as const;
const getServerVoiceURI = () => null;
const getServerSpeechSupport = () => false;

function shortLabel(voice: SpeechSynthesisVoice): string {
  return voice.name.replace(/^Microsoft\s|^Google\s/, "");
}

export default function VoiceSelector() {
  const mode = useSyncExternalStore(subscribePlayback, getAudioMode, getServerAudioMode);
  const selected = useSyncExternalStore(subscribePlayback, getSavedVoiceURI, getServerVoiceURI);
  const supported = useSyncExternalStore(subscribePlayback, isSpeechSupported, getServerSpeechSupport);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[] | null>(null);

  useEffect(() => {
    let active = true;
    waitForVoices().then((list) => {
      if (!active) return;
      // en-US / en-GB 우선, 그 외 영어는 뒤로. 최대 8개까지만 보여준다.
      const priority = (v: SpeechSynthesisVoice) =>
        v.lang === "en-US" ? 0 : v.lang === "en-GB" ? 1 : 2;
      const sorted = [...list].sort((a, b) => priority(a) - priority(b)).slice(0, 8);
      setVoices(sorted);
    }).catch(() => {
      if (active) setVoices([]);
    });
    return () => { active = false; };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-xl border border-accent/30 bg-surface p-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-accent-tint px-2.5 py-1 text-xs font-bold text-accent-strong">
            고품질 음성
          </span>
          <span className="text-sm font-semibold text-ink">Aria Neural · 미국 영어</span>
        </div>
        <p className="text-sm text-ink-muted">
          진료 표현부터 긴 지문까지, 어느 기기에서든 같은 자연스러운 발음으로 연습하세요.
        </p>
        <button
          type="button"
          aria-pressed={mode === "recorded"}
          onClick={() => {
            setAudioMode("recorded");
            speak(PREVIEW_TEXT);
          }}
          className={`self-start inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
            mode === "recorded"
              ? "border-accent bg-accent-tint text-accent-strong"
              : "border-line text-ink-muted hover:border-accent"
          }`}
        >
          <span aria-hidden="true">{mode === "recorded" ? "●" : "○"}</span>
          {mode === "recorded" ? "선택됨 · 고품질 음성 미리 듣기" : "고품질 음성 선택하고 듣기"}
        </button>
      </div>

      <details className="rounded-lg border border-line bg-surface px-4 py-3">
        <summary className="cursor-pointer text-sm text-ink-muted">
          기기 음성 선택 (선택 사항){mode === "device" ? " · 현재 사용 중" : ""}
        </summary>
        <div className="mt-3 flex flex-col gap-3">
          <p className="text-xs text-ink-muted">
            기기에 설치된 다른 영어 목소리를 비교할 수 있어요. 발음과 음질은 기기마다 달라요.
          </p>
          {!supported ? (
            <p className="text-sm text-ink-muted">
              이 브라우저는 기기 음성을 지원하지 않습니다. 고품질 음성으로 연습해 주세요.
            </p>
          ) : voices === null ? (
            <p className="text-sm text-ink-muted">기기 음성을 불러오는 중…</p>
          ) : voices.length === 0 ? (
            <p className="text-sm text-ink-muted">사용 가능한 영어 기기 음성이 없습니다.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {voices.map((voice) => {
                const isSelected = mode === "device" && voice.voiceURI === selected;
                return (
                  <button
                    key={voice.voiceURI}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      saveVoiceURI(voice.voiceURI);
                      setAudioMode("device");
                      speak(PREVIEW_TEXT);
                    }}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-colors ${
                      isSelected
                        ? "border-accent bg-accent-tint text-accent-strong font-semibold"
                        : "border-line text-ink-muted hover:border-accent"
                    }`}
                  >
                    <span aria-hidden="true">{isSelected ? "●" : "○"}</span>
                    {shortLabel(voice)}
                    <span className="text-xs text-ink-faint">{voice.lang}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </details>
    </div>
  );
}
