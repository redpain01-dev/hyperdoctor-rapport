// 애드센스 심사/승인 전까지의 자리표시자.
// 승인 후에는 이 자리에 <ins class="adsbygoogle"> 태그와 클라이언트 스크립트를 넣는다.
export default function AdPlaceholder() {
  return (
    <div className="rounded-lg border border-dashed border-line px-4 py-6 text-center text-xs text-ink-faint">
      광고 영역 (Google AdSense)
    </div>
  );
}
