"use client";

import React from "react";
import { Pause, Volume2 } from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";

export function AudioController() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <button
      type="button"
      onClick={toggleAudio}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Pause winter audio" : "Play winter audio"}
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border px-3 text-sm font-medium transition-colors ${
        isPlaying
          ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
          : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
      }`}
    >
      {isPlaying ? (
        <Pause className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4 text-[var(--color-green)]" aria-hidden="true" />
      )}
      <span className="hidden xl:inline">{isPlaying ? "Playing" : "Music"}</span>
    </button>
  );
}
