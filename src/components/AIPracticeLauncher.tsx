"use client";

import { useState } from "react";
import { AI_PROVIDERS, AIProviderId, buildPracticePrompt, openInAI } from "@/lib/aiPractice";

export default function AIPracticeLauncher({
  specialtyNameEn,
  isSmalltalk,
  phrases,
}: {
  specialtyNameEn: string;
  isSmalltalk: boolean;
  phrases: string[];
}) {
  const [status, setStatus] = useState<AIProviderId | null>(null);
  const prompt = buildPracticePrompt({ specialtyNameEn, isSmalltalk, phrases });

  async function handleClick(id: AIProviderId) {
    await openInAI(id, prompt);
    setStatus(id);
    window.setTimeout(() => setStatus((s) => (s === id ? null : s)), 3000);
  }

  return (
    <div className="rounded-xl border border-line bg-surface p-5 flex flex-col gap-4">
      <div>
        <h3 className="font-bold text-ink">AI와 대화로 마무리하기</h3>
        <p className="text-sm text-ink-muted mt-1">
          평소 쓰시는 AI로 오늘 표현을 들고 가서 실제 대화를 이어가보세요. 앱은 대화 내용에 관여하지 않고, 프롬프트만 준비해드립니다.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {AI_PROVIDERS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => handleClick(p.id)}
            className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:border-accent hover:text-accent transition-colors"
          >
            {status === p.id ? "복사됨 · 새 창 열림" : `${p.label}로 대화하기`}
          </button>
        ))}
      </div>

      <p className="text-xs text-ink-faint">
        새 창이 자동으로 채워지지 않으면 붙여넣기(Cmd/Ctrl+V) 해주세요 — 프롬프트는 이미 복사되어 있습니다.
      </p>
    </div>
  );
}
