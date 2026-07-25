import Link from "next/link";
import { notFound } from "next/navigation";
import { CHUNK_STORIES, CHUNK_TYPE_LABEL, getChunkStory } from "@/lib/data/chunks";
import PassageListenButtons from "@/components/PassageListenButtons";
import ChunkDrill from "@/components/ChunkDrill";

export function generateStaticParams() {
  return CHUNK_STORIES.map((s) => ({ id: s.id }));
}

export default async function ChunkStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const story = getChunkStory(id);
  if (!story) notFound();

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 flex flex-col gap-10">
      <div>
        <Link href="/chunks" className="text-sm text-ink-muted hover:text-accent">
          ← 청크 학습
        </Link>
        <p className="font-mono text-xs uppercase tracking-wider text-accent mt-2">
          Chunk Lab
        </p>
        <h1 className="text-2xl font-black text-ink mt-1">{story.title}</h1>
        <p className="text-ink-muted mt-1">{story.blurb}</p>
      </div>

      <section className="rounded-xl border border-line bg-surface p-5 flex flex-col gap-4">
        <p className="text-base text-ink leading-relaxed">{story.paragraph}</p>
        <p className="text-sm text-ink-muted leading-relaxed border-t border-line pt-3">
          {story.paragraphKo}
        </p>
        <PassageListenButtons text={story.paragraph} />
      </section>

      <section className="flex flex-col gap-8">
        <h2 className="text-lg font-bold text-ink">
          이 글에 나온 청크 {story.chunks.length}개
        </h2>

        {story.chunks.map((chunk, i) => (
          <div
            key={chunk.id}
            id={`chunk-${chunk.id}`}
            className="flex flex-col gap-3 border-t border-line pt-6 first:border-t-0 first:pt-0 scroll-mt-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-black text-ink mt-0.5">{chunk.chunk}</h3>
                <p className="text-sm text-ink-muted mt-0.5">{chunk.meaningKo}</p>
              </div>
              <span className="shrink-0 rounded-full bg-accent-tint px-2.5 py-1 text-[0.68rem] font-bold text-accent">
                {CHUNK_TYPE_LABEL[chunk.type]}
              </span>
            </div>

            <p className="text-xs text-clay bg-clay-tint rounded-md px-3 py-2 leading-relaxed">
              🎧 {chunk.listeningTip}
            </p>

            <ChunkDrill id={chunk.id} en={chunk.chunk} ko={chunk.meaningKo} />

            <div className="flex flex-col rounded-lg border border-line bg-surface px-4">
              <p className="font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint pt-3">
                다른 문맥에서 한 번 더
              </p>
              {chunk.examples.map((ex) => (
                <ChunkDrill key={ex.id} id={ex.id} en={ex.en} ko={ex.ko} compact />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
