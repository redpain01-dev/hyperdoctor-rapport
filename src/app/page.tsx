import VoiceSelector from "@/components/VoiceSelector";
import StreakBadge from "@/components/StreakBadge";
import SpecialtyGrid from "@/components/SpecialtyGrid";
import PronunciationSpotlight from "@/components/PronunciationSpotlight";
import AdPlaceholder from "@/components/AdPlaceholder";
import DailyTeaser from "@/components/DailyTeaser";

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-12 flex flex-col gap-16">
      <section className="flex flex-col gap-4">
        <p className="font-mono text-xs uppercase tracking-wider text-accent">
          Hyperdoctor Rapport
        </p>
        <h1 className="text-3xl sm:text-4xl font-black text-ink leading-tight text-balance">
          당신의 리딩 실력은 이미 충분합니다.
        </h1>
        <p className="text-ink-muted max-w-[60ch]">
          이제 그 표현이 입에서도 자연스럽게 나오도록, 매일 5분 마이크로 따라
          말하며 연습하세요. 진료 표현부터 가벼운 스몰토크까지.
        </p>
        <StreakBadge />
      </section>

      <section>
        <DailyTeaser />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">
          연습할 목소리를 먼저 골라주세요
        </h2>
        <VoiceSelector />
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-ink">진료과를 선택하세요</h2>
        <SpecialtyGrid />
      </section>

      <section className="flex flex-col gap-4">
        <div>
          <h2 className="text-lg font-bold text-ink">발음 재발견</h2>
          <p className="text-sm text-ink-muted mt-1">
            모르는 단어가 아닙니다. 이미 아는 단어를, 다르게 들어보세요.
          </p>
        </div>
        <PronunciationSpotlight />
      </section>

      <section className="grid gap-4 sm:grid-cols-4">
        {[
          { n: "1", en: "LISTEN", ko: "듣기" },
          { n: "2", en: "SHADOW", ko: "따라 말하기" },
          { n: "3", en: "APPLY", ko: "상황 적용" },
          { n: "4", en: "EXTEND", ko: "스토리 확장" },
        ].map((step) => (
          <div key={step.n} className="border-t border-line pt-3">
            <p className="font-mono text-xs text-ink-faint">STAGE {step.n}</p>
            <p className="font-mono text-[0.68rem] text-accent tracking-wider">
              {step.en}
            </p>
            <p className="font-bold text-ink mt-0.5">{step.ko}</p>
          </div>
        ))}
      </section>

      <AdPlaceholder />
    </div>
  );
}
