"use client";

const PROGRESS_KEY = "rapport:progress";
const STREAK_KEY = "rapport:streak";

export interface PhraseProgress {
  count: number;
  lastScore?: number;
  practicedAt: string;
}

export interface StreakState {
  current: number;
  longest: number;
  lastDate: string | null;
}

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function getProgress(): Record<string, PhraseProgress> {
  return readJSON(PROGRESS_KEY, {} as Record<string, PhraseProgress>);
}

export function isPracticed(phraseId: string): boolean {
  return Boolean(getProgress()[phraseId]);
}

export function getMasteredCount(): number {
  return Object.keys(getProgress()).length;
}

export function getStreak(): StreakState {
  return readJSON(STREAK_KEY, { current: 0, longest: 0, lastDate: null } as StreakState);
}

function bumpStreak() {
  const today = todayStr();
  const streak = getStreak();
  if (streak.lastDate === today) return streak;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const current = streak.lastDate === yesterday ? streak.current + 1 : 1;
  const next: StreakState = {
    current,
    longest: Math.max(streak.longest, current),
    lastDate: today,
  };
  writeJSON(STREAK_KEY, next);
  return next;
}

export function markPracticed(phraseId: string, score?: number) {
  const progress = getProgress();
  const prev = progress[phraseId];
  progress[phraseId] = {
    count: (prev?.count ?? 0) + 1,
    lastScore: score,
    practicedAt: new Date().toISOString(),
  };
  writeJSON(PROGRESS_KEY, progress);
  bumpStreak();
}
