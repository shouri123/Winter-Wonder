"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Music, Pause, Play } from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";

export function FloatingRadioPlayer() {
  const { isPlaying, toggleAudio } = useAudio();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Christmas Magic Radio Player"
      className="fixed bottom-4 right-4 z-40 max-w-[calc(100vw-2rem)]"
    >
      {!expanded && !isPlaying ? (
        <div className="flex items-center gap-1 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 p-1 shadow-[var(--shadow-hover)] backdrop-blur-md">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isPlaying}
            aria-label="Play Christmas Magic Radio"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green)] text-white transition-colors hover:bg-[var(--color-green-deep)]"
          >
            <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Expand Christmas Magic Radio player"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[var(--color-green)] transition-colors hover:bg-[var(--color-surface-warm)]"
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-3 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/95 py-1.5 pl-2 pr-2 shadow-[var(--shadow-hover)] backdrop-blur-md">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause Christmas Magic Radio"
                : "Play Christmas Magic Radio"
            }
            className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors ${
              isPlaying
                ? "bg-[var(--color-red)] text-white"
                : "bg-[var(--color-green)] text-white hover:bg-[var(--color-green-deep)]"
            }`}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="ml-0.5 h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0 pr-1 leading-tight">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-green)]">
              <Music className="h-3.5 w-3.5 shrink-0 text-[var(--color-red)]" aria-hidden="true" />
              <span className="truncate">Christmas Radio</span>
            </p>
            <p className="truncate text-[11px] text-[var(--color-muted)]">
              {isPlaying ? "Playing · Jingle Bells (1850)" : "Paused · Tap to play"}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded(false)}
            aria-label="Minimize Christmas Magic Radio player"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-muted)] transition-colors hover:bg-[var(--color-surface-warm)] hover:text-[var(--color-green)]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </aside>
  );
}

