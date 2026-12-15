"use client";

import React from "react";
import Link from "next/link";
import {
  BookOpen,
  Gamepad2,
  Mail,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";

export function HolidayDock() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <aside
      aria-label="North Pole Holiday Dock"
      className="relative z-30 border-t border-[var(--color-border)] bg-[var(--np-midnight-deep)]/95 backdrop-blur-md"
    >
      <div className="atlas-container flex flex-wrap items-center justify-between gap-3 py-2.5">
        {/* Christmas Magic Radio */}
        <div className="flex items-center gap-3 rounded-full border border-[var(--color-border)] bg-[var(--np-surface)] px-3 py-1.5">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause Christmas Magic Radio"
                : "Play Christmas Magic Radio"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--np-gold)] text-[var(--np-gold-ink)] transition-transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5" aria-hidden="true" />
            )}
          </button>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-[var(--np-snow)]">
              Christmas Magic Radio
            </p>
            <p className="text-[11px] text-[var(--np-snow-muted)]">
              {isPlaying ? "Playing — Jingle Bells (1850)" : "Paused — Cozy Hearth Chimes"}
            </p>
          </div>
        </div>

        {/* Quick Station Links */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/#arcade"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[var(--np-snow-muted)] transition-colors hover:text-[var(--np-gold)]"
          >
            <Gamepad2 className="h-4 w-4 text-[var(--np-gold)]" aria-hidden="true" />
            Games
          </Link>
          <Link
            href="/#almanac"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[var(--np-snow-muted)] transition-colors hover:text-[var(--np-gold)]"
          >
            <BookOpen className="h-4 w-4 text-[var(--np-gold)]" aria-hidden="true" />
            Almanac
          </Link>
          <Link
            href="/#memories"
            className="inline-flex min-h-11 items-center gap-1.5 text-xs font-semibold text-[var(--np-snow-muted)] transition-colors hover:text-[var(--np-gold)]"
          >
            <MapPin className="h-4 w-4 text-[var(--np-gold)]" aria-hidden="true" />
            Memories
          </Link>
        </div>

        {/* Primary Dock CTA */}
        <Link
          href="/#santa-letter"
          className="snow-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Send a Letter to Santa
        </Link>
      </div>
    </aside>
  );
}
