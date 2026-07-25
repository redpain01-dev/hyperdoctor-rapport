export interface PracticeContext {
  specialtyNameEn: string;
  isSmalltalk: boolean;
  phrases: string[];
}

// 대화 상대(AI)에게 오늘 표현으로 롤플레이를 시켜주는 프롬프트를 만든다.
// 앱이 직접 LLM을 호출하지 않고, 사용자가 이미 쓰는 AI 서비스에 이 텍스트를 들고 가서 대화를 시작하는 방식.
export function buildPracticePrompt(ctx: PracticeContext): string {
  const quoted = ctx.phrases.map((p) => `"${p}"`).join(", ");

  if (ctx.isSmalltalk) {
    return `I'm a Korean doctor practicing casual spoken English. Let's have a short, natural conversation — you can be a patient, a colleague, or anyone in a clinic setting. I want to practice using ${
      ctx.phrases.length > 1 ? "these phrases" : "this phrase"
    } naturally: ${quoted}. Start the conversation, respond to what I say, and if anything I say sounds unnatural or too formal, gently rephrase it back to me in a natural way. Keep your replies short and conversational.`;
  }

  return `I'm a Korean doctor practicing spoken English with patients. Let's roleplay: you are a patient at my ${
    ctx.specialtyNameEn
  } clinic, and I am the doctor. I want to practice using ${
    ctx.phrases.length > 1 ? "these phrases" : "this phrase"
  } naturally in context: ${quoted}. Start by briefly describing your reason for the visit, then respond naturally to what I say. Ask the kind of follow-up questions a real patient would ask, and if anything I say sounds unnatural, gently rephrase it back to me. Keep your replies short and conversational. Let's begin.`;
}

export type AIProviderId = "chatgpt" | "claude" | "gemini";

export const AI_PROVIDERS: { id: AIProviderId; label: string }[] = [
  { id: "chatgpt", label: "ChatGPT" },
  { id: "claude", label: "Claude" },
  { id: "gemini", label: "Gemini" },
];

function providerUrl(id: AIProviderId, prompt: string): string {
  const encoded = encodeURIComponent(prompt);
  switch (id) {
    case "chatgpt":
      return `https://chatgpt.com/?q=${encoded}`;
    case "claude":
      return `https://claude.ai/new?q=${encoded}`;
    case "gemini":
      // Gemini는 URL로 대화를 미리 채우는 공식 방법이 없어 앱만 열고,
      // 클립보드에 복사된 프롬프트를 붙여넣도록 안내한다.
      return `https://gemini.google.com/app`;
  }
}

// 클립보드 복사는 항상 시도해서, 프리필이 안 통하는 서비스에서도 붙여넣기로 이어갈 수 있게 한다.
export async function openInAI(id: AIProviderId, prompt: string): Promise<boolean> {
  let copied = false;
  try {
    await navigator.clipboard.writeText(prompt);
    copied = true;
  } catch {
    copied = false;
  }
  window.open(providerUrl(id, prompt), "_blank", "noopener,noreferrer");
  return copied;
}
