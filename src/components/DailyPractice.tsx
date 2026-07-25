"use client";

import { useEffect, useState } from "react";
import { DailyItem, getDailyPick } from "@/lib/data/daily";
import ShadowRecorder from "@/components/ShadowRecorder";

export default function DailyPractice({
  onPick,
}: {
  onPick?: (pick: DailyItem) => void;
}) {
  const [pick, setPick] = useState<DailyItem | null>(null);
  const [dateLabel, setDateLabel] = useState("");

  useEffect(() => {
    const now = new Date();
    const today = getDailyPick(now);
    setPick(today);
    onPick?.(today);
    setDateLabel(
      now.toLocaleDateString("ko-KR", { month: "long", day: "numeric", weekday: "short" }),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!pick) {
    return (
      <div className="rounded-xl border border-line bg-surface p-5 text-sm text-ink-faint">
        오늘의 표현을 불러오는 중...
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-xs text-ink-faint">
        <span className="font-mono">{dateLabel}</span>
        <span>·</span>
        <span>{pick.fieldKo}</span>
      </div>
      <ShadowRecorder phrase={pick} />
    </div>
  );
}
