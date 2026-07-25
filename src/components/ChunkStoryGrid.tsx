import Link from "next/link";
import { CHUNK_STORIES } from "@/lib/data/chunks";

export default function ChunkStoryGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {CHUNK_STORIES.map((story) => (
        <Link
          key={story.id}
          href={`/chunks/${story.id}`}
          className="group flex flex-col gap-1.5 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent"
        >
          <span className="font-bold text-ink group-hover:text-accent transition-colors">
            {story.title}
          </span>
          <span className="text-xs text-ink-muted">{story.blurb}</span>
          <span className="font-mono text-[0.68rem] text-ink-faint mt-1">
            청크 {story.chunks.length}개
          </span>
        </Link>
      ))}
    </div>
  );
}
