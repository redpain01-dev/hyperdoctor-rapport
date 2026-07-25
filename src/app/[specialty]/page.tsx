import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpecialty, SPECIALTIES } from "@/lib/data/specialties";
import { stageLabel } from "@/lib/data/stages";

export function generateStaticParams() {
  return SPECIALTIES.map((s) => ({ specialty: s.id }));
}

export default async function SpecialtyPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty: specialtyId } = await params;
  const specialty = getSpecialty(specialtyId);
  if (!specialty) notFound();

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm text-ink-muted hover:text-accent">
          ← 진료과 선택으로
        </Link>
        <h1 className="text-2xl font-black text-ink mt-2">{specialty.nameKo}</h1>
        <p className="text-ink-muted mt-1">{specialty.blurb}</p>
      </div>

      <div className="flex flex-col">
        {specialty.stages.map((s) => {
          const meta = stageLabel(s.stage);
          return (
            <Link
              key={s.stage}
              href={`/${specialty.id}/${s.stage}`}
              className="flex items-center justify-between border-t border-line py-4 first:border-t-0 group"
            >
              <div>
                <p className="font-bold text-ink group-hover:text-accent transition-colors">
                  {meta?.labelKo}
                </p>
                <p className="font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
                  {meta?.labelEn}
                </p>
              </div>
              <span className="font-mono text-xs text-ink-faint">
                {s.phrases.length}개 표현 →
              </span>
            </Link>
          );
        })}

        {specialty.scenario && (
          <Link
            href={`/${specialty.id}/scenario`}
            className="flex items-center justify-between border-t border-line py-4 group"
          >
            <div>
              <p className="font-bold text-clay group-hover:text-accent transition-colors">
                {specialty.scenario.title}
              </p>
              <p className="font-mono text-[0.68rem] uppercase tracking-wide text-ink-faint">
                STAGE 4 · STORY MODE
              </p>
            </div>
            <span className="font-mono text-xs text-ink-faint">전체 진료 완주 →</span>
          </Link>
        )}
      </div>
    </div>
  );
}
