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
      className={`inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border px-3 text-sm font-medium transition-colors ${
        isPlaying
          ? "border-[var(--np-gold)] bg-[var(--np-gold)] text-[var(--np-gold-ink)]"
          : "border-[var(--color-border)] bg-[var(--np-surface)]/80 text-[var(--np-snow)] hover:border-[var(--np-gold)]/70 hover:text-[var(--np-gold)]"
      }`}
    >
      {isPlaying ? (
        <Pause className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Volume2 className="h-4 w-4" aria-hidden="true" />
      )}
      <span className="hidden xl:inline">
        {isPlaying ? "Radio On" : "Audio"}
      </span>
    </button>
  );
}
