import { Phrase } from "@/lib/types";

// 과 구분 없이 공통으로 쓰는 스몰토크·라포 표현. 모든 진료과에 동일하게 연결된다.
export const SMALLTALK_PHRASES: Phrase[] = [
  { id: "st-1", en: "How are you feeling today?", ko: "오늘 컨디션은 어떠세요?" },
  {
    id: "st-2",
    en: "Did you have any trouble finding the clinic?",
    ko: "병원 찾아오시는 데 어려움은 없으셨나요?",
  },
  {
    id: "st-3",
    en: "I'm sorry to keep you waiting.",
    ko: "많이 기다리시게 해서 죄송해요.",
  },
  {
    id: "st-4",
    en: "Is this your first time visiting Korea?",
    ko: "한국은 처음 방문이신가요?",
  },
  {
    id: "st-5",
    en: "Don't hesitate to reach out if anything comes up.",
    ko: "무슨 일 있으면 언제든 연락 주세요.",
  },
  {
    id: "st-6",
    en: "Take care, and feel better soon.",
    ko: "몸조리 잘 하시고 얼른 나으세요.",
  },
];
