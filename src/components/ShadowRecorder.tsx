"use client";

import { useEffect, useState } from "react";
import { Phrase } from "@/lib/types";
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

export default function ShadowRecorder({ phrase }: { phrase: Phrase }) {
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
      const s = matchScore(phrase.en, heard);
      setTranscript(heard);
      setScore(s);
      setStatus("result");
      markPracticed(phrase.id, s);
    } catch {
      setStatus("error");
      markPracticed(phrase.id);
    }
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-5 flex flex-col gap-4">
      <div>
        <p className="text-lg font-bold text-ink leading-snug">{phrase.en}</p>
        <p className="text-sm text-ink-muted mt-1">{phrase.ko}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => speak(phrase.en)}
          className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-strong transition-colors"
        >
          🔊 듣기
        </button>

        {recognitionOk ? (
          <button
            type="button"
            onClick={handleRecord}
            disabled={status === "listening"}
            className="flex items-center gap-1.5 rounded-full border border-clay px-4 py-2 text-sm font-semibold text-clay hover:bg-clay-tint transition-colors disabled:opacity-60"
          >
            {status === "listening" ? "🎙 듣고 있어요…" : "🎙 따라 말하기"}
          </button>
        ) : (
          <span className="text-xs text-ink-faint">
            이 브라우저는 음성 인식을 지원하지 않아요. Chrome을 사용해보세요.
          </span>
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
        <p className="text-xs text-ink-faint">
          마이크를 인식하지 못했어요. 마이크 권한을 확인하고 다시 시도해보세요.
        </p>
      )}
    </div>
  );
}
