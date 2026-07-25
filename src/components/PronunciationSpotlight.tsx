"use client";

import { useState } from "react";
import { SPOTLIGHT_WORDS, SpotlightWord } from "@/lib/data/pronunciation-spotlight";
import { speak } from "@/lib/voice";

const LEVELS: { id: SpotlightWord["level"]; label: string }[] = [
  { id: "basic", label: "기초" },
  { id: "intermediate", label: "중급" },
  { id: "advanced", label: "심화" },
];

export default function PronunciationSpotlight() {
  const [level, setLevel] = useState<SpotlightWord["level"]>("intermediate");
  const words = SPOTLIGHT_WORDS.filter((w) => w.level === level);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        {LEVELS.map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLevel(l.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              level === l.id
                ? "bg-accent text-white"
                : "border border-line text-ink-muted hover:border-accent"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <div className="flex flex-col">
        {words.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => speak(item.word)}
            className={`group flex items-center gap-3 py-3 text-left ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent group-hover:bg-accent group-hover:text-white transition-colors">
              ▶
            </span>
            <span className="flex-1">
              <span className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-bold text-ink">{item.word}</span>
                <span className="font-mono text-xs text-ink-faint">{item.ipa}</span>
              </span>
              <span className="block text-xs text-ink-muted mt-0.5">
                <span className="text-clay">{item.konglish}</span> · {item.tip}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
