import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpecialty, SPECIALTIES } from "@/lib/data/specialties";
import { stageLabel } from "@/lib/data/stages";
import ShadowRecorder from "@/components/ShadowRecorder";

export function generateStaticParams() {
  return SPECIALTIES.flatMap((s) =>
    s.stages.map((st) => ({ specialty: s.id, stage: st.stage })),
  );
}

export default async function StagePage({
  params,
}: {
  params: Promise<{ specialty: string; stage: string }>;
}) {
  const { specialty: specialtyId, stage: stageId } = await params;
  const specialty = getSpecialty(specialtyId);
  if (!specialty) notFound();

  const stageContent = specialty.stages.find((s) => s.stage === stageId);
  if (!stageContent) notFound();

  const meta = stageLabel(stageId);

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 flex flex-col gap-6">
      <div>
        <Link
          href={`/${specialty.id}`}
          className="text-sm text-ink-muted hover:text-accent"
        >
          ← {specialty.nameKo}
        </Link>
        <h1 className="text-2xl font-black text-ink mt-2">{meta?.labelKo}</h1>
        <p className="font-mono text-xs uppercase tracking-wide text-ink-faint">
          {specialty.nameKo} · {meta?.labelEn}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {stageContent.phrases.map((phrase) => (
          <ShadowRecorder key={phrase.id} phrase={phrase} />
        ))}
      </div>
    </div>
  );
}
