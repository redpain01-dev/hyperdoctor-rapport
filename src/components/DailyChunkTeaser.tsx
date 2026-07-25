"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CHUNK_TYPE_LABEL, DailyChunkPick, getDailyChunk } from "@/lib/data/chunks";

export default function DailyChunkTeaser() {
  const [pick, setPick] = useState<DailyChunkPick | null>(null);

  useEffect(() => {
    setPick(getDailyChunk(new Date()));
  }, []);

  return (
    <Link
      href={pick ? `/chunks/${pick.storyId}#chunk-${pick.chunk.id}` : "/chunks"}
      className="group flex flex-col gap-2 rounded-xl border border-line bg-surface p-5 hover:border-accent transition-colors"
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-wider text-accent">
          오늘의 청크
        </span>
        <span className="text-sm text-ink-muted group-hover:text-accent transition-colors">
          문맥과 듣기 드릴 보러가기 →
        </span>
      </div>
      {pick ? (
        <div>
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-bold text-ink">{pick.chunk.chunk}</p>
            <span className="rounded-full bg-accent-tint px-2 py-0.5 text-[0.65rem] font-bold text-accent">
              {CHUNK_TYPE_LABEL[pick.chunk.type]}
            </span>
          </div>
          <p className="text-sm text-ink-muted mt-1">{pick.chunk.meaningKo}</p>
          <p className="text-xs text-ink-faint mt-1">from “{pick.storyTitle}”</p>
        </div>
      ) : (
        <p className="text-sm text-ink-faint">불러오는 중...</p>
      )}
    </Link>
  );
}
