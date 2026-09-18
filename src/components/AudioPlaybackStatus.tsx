"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  getPlaybackSnapshot,
  getServerPlaybackSnapshot,
  isSpeechSupported,
  playDeviceFallback,
  retryPlayback,
  stopSpeaking,
  subscribePlayback,
} from "@/lib/voice";

export default function AudioPlaybackStatus() {
  const pathname = usePathname();
  const playback = useSyncExternalStore(
    subscribePlayback,
    getPlaybackSnapshot,
    getServerPlaybackSnapshot,
  );

  useEffect(() => {
    return () => stopSpeaking();
  }, [pathname]);

  useEffect(() => {
    window.addEventListener("pagehide", stopSpeaking);
    return () => window.removeEventListener("pagehide", stopSpeaking);
  }, []);

  if (playback.status === "idle") return null;

  const hasError = playback.status === "error";
  const label = hasError
    ? "음성을 재생하지 못했어요"
    : playback.status === "loading"
      ? "음성을 불러오는 중…"
      : "음성 재생 중";

  return (
    <section
      aria-label="음성 재생 제어"
      className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-2xl rounded-xl border border-line bg-surface p-4 shadow-lg"
    >
      <div role="status" aria-live="polite" aria-atomic="true">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <p className={`text-sm font-bold ${hasError ? "text-clay" : "text-accent-strong"}`}>
            {label}
          </p>
          <span className="text-xs text-ink-muted">
            {playback.source === "recorded" ? "고품질 음성" : "기기 음성"}
            {playback.rate < 0.8 ? " · 천천히" : ""}
          </span>
        </div>
        <p lang="en" className="mt-1 line-clamp-2 break-words text-sm text-ink-muted" title={playback.text}>
          {playback.text}
        </p>
        {hasError && playback.message ? (
          <p className="mt-2 text-xs text-clay">{playback.message}</p>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {hasError ? (
          <>
            <button
              type="button"
              onClick={retryPlayback}
              className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-strong transition-colors"
            >
              다시 시도
            </button>
            {playback.source === "recorded" && isSpeechSupported() ? (
              <button
                type="button"
                onClick={playDeviceFallback}
                className="rounded-full border border-accent px-4 py-2 text-sm font-semibold text-accent hover:bg-accent-tint transition-colors"
              >
                이번 표현만 기기 음성으로 듣기
              </button>
            ) : null}
          </>
        ) : null}
        <button
          type="button"
          onClick={stopSpeaking}
          className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink-muted hover:border-accent transition-colors"
        >
          {hasError ? "닫기" : "재생 정지"}
        </button>
      </div>
    </section>
  );
}
