import { StageMeta } from "@/lib/types";

export const STAGES: StageMeta[] = [
  { id: "history", labelKo: "문진", labelEn: "History Taking" },
  { id: "exam", labelKo: "신체검진 안내", labelEn: "Physical Exam" },
  { id: "diagnosis", labelKo: "진단·설명", labelEn: "Diagnosis" },
  { id: "plan", labelKo: "처방·치료계획", labelEn: "Treatment Plan" },
  { id: "consent", labelKo: "동의서·주의사항", labelEn: "Consent" },
  { id: "smalltalk", labelKo: "스몰토크·라포", labelEn: "Small Talk" },
];

export function stageLabel(id: string): StageMeta | undefined {
  return STAGES.find((s) => s.id === id);
}
