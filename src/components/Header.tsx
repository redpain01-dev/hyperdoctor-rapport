import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-5xl px-5 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-mono text-[0.7rem] tracking-wider text-ink-faint uppercase">
            Hyperdoctor
          </span>
          <span className="text-lg font-bold text-ink">Rapport</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/daily"
            className="text-sm text-ink-muted hover:text-accent transition-colors"
          >
            오늘의 표현
          </Link>
          <Link
            href="/chunks"
            className="text-sm text-ink-muted hover:text-accent transition-colors"
          >
            청크 학습
          </Link>
          <a
            href="https://briefing.hyperdoctor.app"
            className="text-sm text-ink-muted hover:text-accent transition-colors"
          >
            데일리 브리핑 →
          </a>
        </div>
      </div>
    </header>
  );
}
