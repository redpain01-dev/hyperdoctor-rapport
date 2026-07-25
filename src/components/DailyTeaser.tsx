"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { DailyItem, getDailyPick } from "@/lib/data/daily";

export default function DailyTeaser() {
  const [pick, setPick] = useState<DailyItem | null>(null);

  useEffect(() => {
    setPick(getDailyPick(new Date()));
  }, []);

  return (
    <Link
      href="/daily"
      className="group flex flex-col gap-2 rounded-xl border border-line bg-surface p-5 hover:border-accent transition-colors"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          오늘의 표현 · 1분
        </span>
        <span className="text-sm text-ink-muted group-hover:text-accent transition-colors">
          듣고 따라 말하고 AI와 대화까지 →
        </span>
      </div>
      {pick ? (
        <div>
          <p className="text-base font-bold text-ink leading-snug">{pick.en}</p>
          <p className="text-sm text-ink-muted mt-1">{pick.ko}</p>
        </div>
      ) : (
        <p className="text-sm text-ink-faint">불러오는 중...</p>
      )}
    </Link>
  );
}
