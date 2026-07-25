import Link from "next/link";
import ChunkStoryGrid from "@/components/ChunkStoryGrid";

export default function ChunksPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm text-ink-muted hover:text-accent">
          ← 홈으로
        </Link>
        <p className="font-mono text-xs uppercase tracking-wider text-accent mt-2">
          Chunk Lab
        </p>
        <h1 className="text-2xl font-black text-ink mt-1">청크로 통째로 익히기</h1>
        <p className="text-ink-muted mt-2 max-w-[60ch]">
          단어는 다 아는데 조합하면 안 들리는 이유는 phrasal verb·idiom·collocation을
          단어가 아니라 하나의 덩어리(chunk)로 익혀야 하기 때문입니다. 짧은 글 한
          편마다 자주 쓰는 청크 5개씩을 문맥과 함께 넣었습니다. 지문을 먼저 듣고,
          청크마다 정상 속도·느린 속도를 번갈아 반복해서 들어보세요.
        </p>
      </div>

      <ChunkStoryGrid />
    </div>
  );
}
