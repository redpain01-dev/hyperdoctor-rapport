function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function levenshtein(a: string, b: string): number {
  const rows = a.length + 1;
  const cols = b.length + 1;
  const dp: number[][] = Array.from({ length: rows }, () => new Array(cols).fill(0));
  for (let i = 0; i < rows; i++) dp[i][0] = i;
  for (let j = 0; j < cols; j++) dp[0][j] = j;
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[rows - 1][cols - 1];
}

// 정밀 발음 평가가 아니라 "말이 통했는지" 수준의 1차 필터.
// 0~100 사이 유사도 점수를 반환한다.
export function matchScore(target: string, spoken: string): number {
  const a = normalize(target);
  const b = normalize(spoken);
  if (!b) return 0;
  const distance = levenshtein(a, b);
  const maxLen = Math.max(a.length, b.length) || 1;
  const score = Math.round((1 - distance / maxLen) * 100);
  return Math.max(0, Math.min(100, score));
}

export function matchTier(score: number): "great" | "ok" | "retry" {
  if (score >= 80) return "great";
  if (score >= 55) return "ok";
  return "retry";
}
