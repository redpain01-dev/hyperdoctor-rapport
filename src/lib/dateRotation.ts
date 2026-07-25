// 한국 자정을 기준으로 "그 날짜가 기준일로부터 며칠째인지"를 계산한다.
// 서버 타임존과 무관하게 KST로 보정한 뒤 자정(UTC) 타임스탬프끼리 빼서 일수 차이를 구한다.
const EPOCH_KST_MIDNIGHT_UTC = Date.UTC(2024, 0, 1);

export function kstDayIndex(date: Date): number {
  const kst = new Date(date.getTime() + 9 * 60 * 60 * 1000);
  const kstMidnightUtc = Date.UTC(kst.getUTCFullYear(), kst.getUTCMonth(), kst.getUTCDate());
  return Math.floor((kstMidnightUtc - EPOCH_KST_MIDNIGHT_UTC) / 86_400_000);
}

// 요일 해시가 아니라 날짜 순번을 그대로 순환시킨다 — 이렇게 하면 풀 전체를
// 다 돌기 전까지는 같은 항목이 절대 반복되지 않는다는 게 보장된다.
// (해시 기반이면 풀이 커도 생일 문제 때문에 몇 주 안에 우연히 겹칠 수 있음.)
export function pickByDayRotation<T>(pool: T[], date: Date = new Date()): T {
  const len = pool.length;
  const idx = ((kstDayIndex(date) % len) + len) % len;
  return pool[idx];
}
