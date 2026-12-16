"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Pause, Play } from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";

export function HolidayDock() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <aside
      aria-label="North Pole Holiday Dock"
      className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-ink)]"
    >
      <div className="atlas-container flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause Christmas Magic Radio"
                : "Play Christmas Magic Radio"
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--color-green)] bg-[var(--color-surface)] px-4 text-sm font-semibold text-[var(--color-green)] transition-colors hover:bg-[var(--color-green)] hover:text-white"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isPlaying ? "Pause Radio" : "Play Radio"}</span>
          </button>
          <div className="text-sm leading-snug">
            <p className="font-semibold text-[var(--color-ink)]">
              Christmas Magic Radio
            </p>
            <p className="text-xs text-[var(--color-muted)]">
              {isPlaying
                ? "Playing Jingle Bells (1850)"
                : "Paused until you click Play"}
            </p>
          </div>
        </div>

        <nav
          aria-label="Quick Destinations"
          className="hidden flex-wrap items-center gap-x-4 gap-y-1 md:flex"
        >
          <Link
            href="/village"
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Santa&apos;s Village
          </Link>
          <Link
            href="/wish-list"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            Wish List
          </Link>
          <Link
            href="/good-deeds"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            Good Deeds
          </Link>
          <Link
            href="/experiences/card-studio"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            Card Studio
          </Link>
          <Link
            href="/track-santa"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            Route Preview
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center text-sm font-medium text-[var(--color-green)] hover:text-[var(--color-red)]"
          >
            About
          </Link>
        </nav>

        <Link
          href="/letters"
          className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 text-sm font-semibold"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          Write a Letter to Santa
        </Link>
      </div>
    </aside>
  );
}
