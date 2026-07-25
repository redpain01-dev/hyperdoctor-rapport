export default function Footer() {
  return (
    <footer className="border-t border-line mt-16">
      <div className="mx-auto max-w-5xl px-5 py-8 flex flex-col gap-3 text-xs text-ink-faint">
        <p>Hyperdoctor Rapport · hyperdoctor.app 하위 서비스</p>
        <p>
          의학적 정확성은 원장님 감수를 거쳐 지속적으로 업데이트됩니다. 발음
          평가는 참고용이며, 정밀 진단 도구가 아닙니다.
        </p>
      </div>
    </footer>
  );
}
