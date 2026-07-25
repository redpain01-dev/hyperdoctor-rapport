import Link from "next/link";
import { notFound } from "next/navigation";
import { getSpecialty, SPECIALTIES } from "@/lib/data/specialties";
import ScenarioPlayer from "@/components/ScenarioPlayer";
import AIPracticeLauncher from "@/components/AIPracticeLauncher";

export function generateStaticParams() {
  return SPECIALTIES.filter((s) => s.scenario).map((s) => ({ specialty: s.id }));
}

export default async function ScenarioPage({
  params,
}: {
  params: Promise<{ specialty: string }>;
}) {
  const { specialty: specialtyId } = await params;
  const specialty = getSpecialty(specialtyId);
  if (!specialty || !specialty.scenario) notFound();

  return (
    <div className="mx-auto max-w-2xl px-5 py-12 flex flex-col gap-6">
      <div>
        <Link
          href={`/${specialty.id}`}
          className="text-sm text-ink-muted hover:text-accent"
        >
          ← {specialty.nameKo}
        </Link>
        <h1 className="text-2xl font-black text-ink mt-2">
          {specialty.scenario.title}
        </h1>
        <p className="text-ink-muted mt-1">{specialty.scenario.description}</p>
      </div>

      <ScenarioPlayer scenario={specialty.scenario} />

      <AIPracticeLauncher
        specialtyNameEn={specialty.nameEn}
        isSmalltalk={false}
        phrases={specialty.scenario.turns
          .filter((t) => t.isTarget)
          .slice(0, 5)
          .map((t) => t.en)}
      />
    </div>
  );
}
