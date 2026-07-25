export type StageId =
  | "history"
  | "exam"
  | "diagnosis"
  | "plan"
  | "consent"
  | "smalltalk";

export interface Phrase {
  id: string;
  en: string;
  ko: string;
}

export interface StageContent {
  stage: StageId;
  phrases: Phrase[];
}

export interface DialogueTurn {
  id: string;
  speaker: "patient" | "doctor";
  en: string;
  ko: string;
  isTarget: boolean;
}

export interface Scenario {
  title: string;
  description: string;
  turns: DialogueTurn[];
}

export interface Specialty {
  id: string;
  nameKo: string;
  nameEn: string;
  blurb: string;
  stages: StageContent[];
  scenario?: Scenario;
}

export interface StageMeta {
  id: StageId;
  labelKo: string;
  labelEn: string;
}
