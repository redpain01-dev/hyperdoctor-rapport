"use client";

import { useEffect, useState } from "react";
import { Scenario, DialogueTurn } from "@/lib/types";
import { speak } from "@/lib/voice";
import { isRecognitionSupported, listenOnce } from "@/lib/recognition";
import { matchScore, matchTier } from "@/lib/match";
import { markPracticed } from "@/lib/progress";

const TIER_LABEL: Record<ReturnType<typeof matchTier>, string> = {
  great: "정확해요",
  ok: "비슷해요, 한 번 더",
  retry: "다시 도전해보세요",
};

function PatientBubble({ turn }: { turn: DialogueTurn }) {
  return (
    <div className="flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={() => speak(turn.en)}
        className="max-w-[85%] rounded-2xl rounded-bl-sm bg-paper border border-line px-4 py-2.5 text-left hover:border-accent transition-colors"
      >
        <span className="block text-sm text-ink">{turn.en}</span>
      </button>
      <span className="text-xs text-ink-faint pl-1">{turn.ko}</span>
    </div>
  );
}

function DoctorBubble({ turn }: { turn: DialogueTurn }) {
  const [score, setScore] = useState<number | null>(null);
  const [listening, setListening] = useState(false);
  const [recognitionOk, setRecognitionOk] = useState(false);

  useEffect(() => {
    setRecognitionOk(isRecognitionSupported());
  }, []);

  async function handleRecord() {
    setListening(true);
    try {
      const heard = await listenOnce();
      const s = matchScore(turn.en, heard);
      setScore(s);
      markPracticed(turn.id, s);
    } catch {
      markPracticed(turn.id);
    } finally {
      setListening(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-accent-tint border border-accent/30 px-4 py-2.5">
        <span className="block text-sm font-semibold text-ink">{turn.en}</span>
      </div>
      <span className="text-xs text-ink-faint pr-1">{turn.ko}</span>
      <div className="flex items-center gap-2 pr-1">
        <button
          type="button"
          onClick={() => speak(turn.en)}
          className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white hover:bg-accent-strong transition-colors"
        >
          🔊 듣기
        </button>
        {recognitionOk && (
          <button
            type="button"
            onClick={handleRecord}
            disabled={listening}
            className="rounded-full border border-clay px-3 py-1 text-xs font-semibold text-clay hover:bg-clay-tint transition-colors disabled:opacity-60"
          >
            {listening ? "듣고 있어요…" : "🎙 따라 말하기"}
          </button>
        )}
        {score !== null && (
          <span className={`font-mono text-xs ${score >= 80 ? "text-sage" : score >= 55 ? "text-clay" : "text-ink-faint"}`}>
            {TIER_LABEL[matchTier(score)]} · {score}%
          </span>
        )}
      </div>
    </div>
  );
}

export default function ScenarioPlayer({ scenario }: { scenario: Scenario }) {
  return (
    <div className="flex flex-col gap-4">
      {scenario.turns.map((turn) =>
        turn.speaker === "doctor" ? (
          <DoctorBubble key={turn.id} turn={turn} />
        ) : (
          <PatientBubble key={turn.id} turn={turn} />
        ),
      )}
    </div>
  );
}
