"use client";

import { useEffect, useState } from "react";
import {
  getSavedVoiceURI,
  isSpeechSupported,
  saveVoiceURI,
  speak,
  waitForVoices,
} from "@/lib/voice";

const PREVIEW_TEXT = "What brings you in today?";

function shortLabel(voice: SpeechSynthesisVoice): string {
  return voice.name.replace(/^Microsoft\s|^Google\s/, "");
}

export default function VoiceSelector() {
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (!isSpeechSupported()) {
      setSupported(false);
      return;
    }
    waitForVoices().then((list) => {
      // en-US / en-GB 우선, 그 외 영어는 뒤로. 최대 8개까지만 보여준다.
      const priority = (v: SpeechSynthesisVoice) =>
        v.lang === "en-US" ? 0 : v.lang === "en-GB" ? 1 : 2;
      const sorted = [...list].sort((a, b) => priority(a) - priority(b)).slice(0, 8);
      setVoices(sorted);
      const saved = getSavedVoiceURI();
      const initial = saved && sorted.find((v) => v.voiceURI === saved) ? saved : sorted[0]?.voiceURI ?? null;
      if (initial) {
        setSelected(initial);
        saveVoiceURI(initial);
      }
    });
  }, []);

  if (!supported) {
    return (
      <div className="rounded-md border border-line bg-surface px-4 py-3 text-sm text-ink-muted">
        이 브라우저는 음성 합성을 지원하지 않습니다. Chrome이나 Edge에서 열어보세요.
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {voices.length === 0 && (
        <p className="text-sm text-ink-muted">사용 가능한 음성을 불러오는 중...</p>
      )}
      {voices.map((voice) => {
        const isSelected = voice.voiceURI === selected;
        return (
          <button
            key={voice.voiceURI}
            type="button"
            onClick={() => {
              setSelected(voice.voiceURI);
              saveVoiceURI(voice.voiceURI);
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
  );
}
