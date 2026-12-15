"use client";

import React from "react";
import Link from "next/link";
import { useAudio } from "@/features/audio/AudioProvider";

export function HolidayDock() {
  const { isPlaying, toggleAudio } = useAudio();

  return (
    <aside
      aria-label="North Pole Holiday Dock"
      className="border-t border-[var(--line)] bg-[var(--ground)] text-[var(--ink)]"
    >
      <div className="atlas-container flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={toggleAudio}
            aria-pressed={isPlaying}
            aria-label={
              isPlaying
                ? "Pause Christmas Magic Radio"
                : "Play Christmas Magic Radio"
            }
            className="np-btn-outline min-h-11 px-4 text-[14px] font-semibold"
          >
            {isPlaying ? "Pause Radio" : "Play Radio"}
          </button>
          <div className="text-[14px] leading-snug">
            <p className="font-semibold text-[var(--ink)]">
              Christmas Magic Radio
            </p>
            <p className="text-[var(--muted)]">
              {isPlaying
                ? "Playing, Jingle Bells (1850)"
                : "Paused, Cozy Hearth Chimes"}
            </p>
          </div>
        </div>

        <nav aria-label="Quick Stations" className="hidden items-center gap-6 md:flex">
          <Link
            href="/#arcade"
            className="inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            Games
          </Link>
          <Link
            href="/#almanac"
            className="inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            Almanac
          </Link>
          <Link
            href="/#memories"
            className="inline-flex min-h-11 items-center text-[14px] font-semibold text-[var(--muted)] transition-[color] duration-150 hover:text-[var(--ink)]"
          >
            Memories
          </Link>
        </nav>

        <Link
          href="/#santa-letter"
          className="np-btn-outline inline-flex min-h-11 items-center px-4 py-2 text-[14px] font-semibold"
        >
          Send a Letter to Santa
        </Link>
      </div>
    </aside>
  );
}
