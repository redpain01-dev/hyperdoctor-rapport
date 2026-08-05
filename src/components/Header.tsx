import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-4">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="font-mono text-[0.7rem] tracking-wider text-ink-faint uppercase">
            Hyperdoctor
          </span>
          <span className="text-lg font-bold text-ink">Rapport</span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2" aria-label="주요 메뉴">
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
            href="https://hyperdoctor.app"
            className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-tint px-3 py-1.5 text-xs font-semibold text-accent-strong transition-colors hover:border-accent hover:bg-accent hover:text-white"
            aria-label="Hyperdoctor 실무 도구 홈으로 돌아가기"
          >
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m3 9 7-6 7 6" />
              <path d="M5.5 8v8h9V8" />
            </svg>
            실무 도구 홈
          </a>
          <a
            href="https://briefing.hyperdoctor.app"
            className="text-sm text-ink-muted hover:text-accent transition-colors"
          >
            데일리 브리핑 →
          </a>
        </nav>
      </div>
    </header>
  );
}
