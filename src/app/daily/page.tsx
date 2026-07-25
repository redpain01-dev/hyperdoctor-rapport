"use client";

import { useState } from "react";
import Link from "next/link";
import DailyPractice from "@/components/DailyPractice";
import AIPracticeLauncher from "@/components/AIPracticeLauncher";
import { DailyItem } from "@/lib/data/daily";

export default function DailyPage() {
  const [pick, setPick] = useState<DailyItem | null>(null);

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm text-ink-muted hover:text-accent">
          ← 홈으로
        </Link>
        <p className="font-mono text-xs uppercase tracking-wider text-accent mt-2">
          Daily · 1 Minute
        </p>
        <h1 className="text-2xl font-black text-ink mt-1">하루 1분, 오늘의 표현</h1>
        <p className="text-ink-muted mt-1">
          컨퍼런스·협진에서 쓸 법한 긴 문장 하나를 듣고 따라 말한 뒤, 원하시면 AI와
          대화로 마무리해보세요.
        </p>
      </div>

      <DailyPractice onPick={setPick} />

      {pick && (
        <AIPracticeLauncher
          specialtyNameEn={pick.fieldEn}
          isSmalltalk={false}
          phrases={[pick.en]}
        />
      )}
    </div>
  );
}
