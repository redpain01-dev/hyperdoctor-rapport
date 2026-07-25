import Link from "next/link";
import { SPECIALTIES } from "@/lib/data/specialties";

export default function SpecialtyGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {SPECIALTIES.map((sp) => (
        <Link
          key={sp.id}
          href={`/${sp.id}`}
          className="group flex flex-col gap-1 rounded-lg border border-line bg-surface p-4 transition-colors hover:border-accent"
        >
          <span className="font-bold text-ink group-hover:text-accent transition-colors">
            {sp.nameKo}
          </span>
          <span className="font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
            {sp.nameEn}
          </span>
          <span className="text-xs text-ink-muted mt-1">{sp.blurb}</span>
        </Link>
      ))}
    </div>
  );
}
