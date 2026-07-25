"use client";

import { useEffect, useState } from "react";
import { getMasteredCount, getStreak } from "@/lib/progress";

export default function StreakBadge() {
  const [streak, setStreak] = useState(0);
  const [mastered, setMastered] = useState(0);

  useEffect(() => {
    setStreak(getStreak().current);
    setMastered(getMasteredCount());
  }, []);

  return (
    <div className="flex gap-4 font-mono text-sm">
      <div className="flex items-baseline gap-1.5">
        <span className="text-lg font-bold text-clay tabular-nums">{streak}</span>
        <span className="text-ink-faint text-xs">일 연속</span>
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-lg font-bold text-accent tabular-nums">{mastered}</span>
        <span className="text-ink-faint text-xs">표현 연습함</span>
      </div>
    </div>
  );
}
