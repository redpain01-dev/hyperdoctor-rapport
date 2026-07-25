"use client";

import { speak } from "@/lib/voice";

const SLOW_RATE = 0.6;

export default function PassageListenButtons({ text }: { text: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => speak(text)}
        className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-strong transition-colors"
      >
        🔊 전체 듣기
      </button>
      <button
        type="button"
        onClick={() => speak(text, { rate: SLOW_RATE })}
        className="flex items-center gap-1.5 rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-accent-tint transition-colors"
      >
        🐢 천천히 듣기
      </button>
    </div>
  );
}
