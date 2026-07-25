"use client";

import { useEffect, useState } from "react";
import { speak } from "@/lib/voice";
import { isRecognitionSupported, listenOnce } from "@/lib/recognition";
import { matchScore, matchTier } from "@/lib/match";
import { markPracticed } from "@/lib/progress";

type Status = "idle" | "listening" | "result" | "error";

const TIER_LABEL: Record<ReturnType<typeof matchTier>, string> = {
  great: "정확해요",
  ok: "비슷해요, 한 번 더",
  retry: "다시 들어보고 도전해보세요",
};

const TIER_CLASS: Record<ReturnType<typeof matchTier>, string> = {
  great: "text-sage",
  ok: "text-clay",
  retry: "text-ink-muted",
};

const SLOW_RATE = 0.5;

// 단어는 아는데 연음 때문에 안 들리는 문제를 겨냥한 드릴 — 보통 속도/느린 속도를
// 몇 번이고 반복해서 들을 수 있게 하고, 그다음 마이크로 따라 말해 확인한다.
export default function ChunkDrill({
  id,
  en,
  ko,
  compact = false,
}: {
  id: string;
  en: string;
  ko: string;
  compact?: boolean;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [transcript, setTranscript] = useState("");
  const [score, setScore] = useState<number | null>(null);
  const [recognitionOk, setRecognitionOk] = useState(false);

  useEffect(() => {
    setRecognitionOk(isRecognitionSupported());
  }, []);

  async function handleRecord() {
    setStatus("listening");
    setTranscript("");
    setScore(null);
    try {
      const heard = await listenOnce();
      const s = matchScore(en, heard);
      setTranscript(heard);
      setScore(s);
      setStatus("result");
      markPracticed(id, s);
    } catch {
      setStatus("error");
      markPracticed(id);
    }
  }

  return (
    <div
      className={
        compact
          ? "flex flex-col gap-2 border-t border-line py-3 first:border-t-0 first:pt-0"
          : "rounded-xl border border-line bg-surface p-5 flex flex-col gap-4"
      }
    >
      <div>
        <p className={compact ? "font-semibold text-ink" : "text-lg font-bold text-ink leading-snug"}>{en}</p>
        <p className="text-sm text-ink-muted mt-0.5">{ko}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => speak(en)}
          className="flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-strong transition-colors"
        >
          🔊 듣기
        </button>
        <button
          type="button"
          onClick={() => speak(en, { rate: SLOW_RATE })}
          className="flex items-center gap-1.5 rounded-full border border-accent px-3.5 py-1.5 text-xs font-semibold text-accent hover:bg-accent-tint transition-colors"
        >
          🐢 천천히
        </button>

        {recognitionOk ? (
          <button
            type="button"
            onClick={handleRecord}
            disabled={status === "listening"}
            className="flex items-center gap-1.5 rounded-full border border-clay px-3.5 py-1.5 text-xs font-semibold text-clay hover:bg-clay-tint transition-colors disabled:opacity-60"
          >
            {status === "listening" ? "🎙 듣고 있어요…" : "🎙 따라 말하기"}
          </button>
        ) : (
          <span className="text-xs text-ink-faint">Chrome에서 마이크 인식을 지원해요</span>
        )}
      </div>

      {status === "result" && score !== null && (
        <div className="rounded-md bg-paper px-3 py-2 text-sm">
          <p className={`font-semibold ${TIER_CLASS[matchTier(score)]}`}>
            {TIER_LABEL[matchTier(score)]}
            <span className="font-mono text-xs text-ink-faint ml-2">{score}%</span>
          </p>
          {transcript && (
            <p className="text-ink-faint text-xs mt-1">인식된 내용: “{transcript}”</p>
          )}
        </div>
      )}

      {status === "error" && (
        <p className="text-xs text-ink-faint">마이크를 인식하지 못했어요. 다시 시도해보세요.</p>
      )}
    </div>
  );
}
