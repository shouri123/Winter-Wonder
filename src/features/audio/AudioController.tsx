"use client";

import React from "react";
import { useAudio } from "@/features/audio/AudioProvider";

export function AudioController() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Pause winter audio" : "Play winter audio"}
      className={`np-btn-outline inline-flex min-h-11 items-center justify-center px-3.5 text-sm font-semibold ${
        isPlaying ? "border-[var(--ink)] text-[var(--ink)]" : "text-[var(--muted)]"
      }`}
    >
      {isPlaying ? "Pause Audio" : "Audio"}
    </button>
  );
}
