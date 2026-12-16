"use client";

import React, { useState } from "react";
import { Flame, Music, Pause, Sparkles, Volume2 } from "lucide-react";
import { useAudio } from "@/features/audio/AudioProvider";
import { useMotionPreferences } from "@/lib/preferences";

type HearthMood = "pine-cedar" | "golden-embers" | "quiet-glow";

const HEARTH_MOODS: ReadonlyArray<{
  id: HearthMood;
  label: string;
  description: string;
}> = [
  {
    id: "pine-cedar",
    label: "Pine & Cedar",
    description: "Steady warm hearthlight framed in evergreen trim",
  },
  {
    id: "golden-embers",
    label: "Golden Embers",
    description: "Bright amber cedar glow across the study floor",
  },
  {
    id: "quiet-glow",
    label: "Midnight Quiet",
    description: "Restrained late-evening candlelit hearth",
  },
];

export function FireplaceRoom() {
  const [hearthLit, setHearthLit] = useState(true);
  const [mood, setMood] = useState<HearthMood>("pine-cedar");
  const { isPlaying, toggleAudio } = useAudio();
  const { reducedMotion } = useMotionPreferences();

  const activeMood =
    HEARTH_MOODS.find((item) => item.id === mood) ?? HEARTH_MOODS[0];

  return (
    <section
      aria-label="Cozy Christmas Fireplace and Music Room"
      data-hearth-lit={hearthLit ? "true" : "false"}
      data-hearth-mood={mood}
      className="wonder-card overflow-hidden bg-[var(--color-surface)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Hearth Glow Stage */}
        <div
          className={`relative flex flex-col justify-between gap-6 border-b border-[var(--color-border)] p-6 sm:p-8 lg:col-span-7 lg:border-b-0 lg:border-r ${
            hearthLit
              ? "bg-[var(--color-surface-warm)]"
              : "bg-[var(--color-page)]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Hearthside Corner
              </p>
              <h3 className="mt-1 font-display text-3xl text-[var(--color-green)]">
                Cozy Christmas Fireplace
              </h3>
            </div>

            <button
              type="button"
              aria-pressed={hearthLit}
              onClick={() => setHearthLit((prev) => !prev)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                hearthLit
                  ? "border-[var(--color-red)] bg-[var(--color-red)] text-white"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-green)] hover:border-[var(--color-green)]"
              }`}
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              <span>
                {hearthLit
                  ? "Cozy Fireplace: Lit"
                  : "Cozy Fireplace: Resting"}
              </span>
            </button>
          </div>

          {/* Illustrated White-First Hearth Mantle */}
          <div className="relative flex min-h-[210px] items-end justify-center overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-6 pt-8 pb-5">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-10 bottom-4 h-28 rounded-full blur-2xl transition-opacity duration-500 ${
                hearthLit
                  ? mood === "golden-embers"
                    ? "bg-[var(--color-gold-bright)]/45 opacity-100"
                    : mood === "quiet-glow"
                      ? "bg-[var(--color-gold)]/25 opacity-75"
                      : "bg-[var(--color-red-soft)] opacity-90"
                  : "opacity-0"
              }`}
            />

            <div className="relative z-10 flex w-full max-w-sm flex-col items-center gap-3">
              <div className="flex w-full items-center justify-between border-b-2 border-[var(--color-green)] pb-2 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-green)]">
                <span>North Pole Hearth</span>
                <span>{hearthLit ? activeMood.label : "Unlit"}</span>
              </div>

              <div className="flex items-end justify-center gap-3 py-2">
                <span
                  aria-hidden="true"
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-full border transition-all ${
                    hearthLit
                      ? `border-[var(--color-gold)] bg-[var(--color-red-soft)] text-[var(--color-red)] ${
                          reducedMotion ? "" : "animate-pulse"
                        }`
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]"
                  }`}
                >
                  <Flame className="h-7 w-7" />
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all ${
                    hearthLit
                      ? "border-[var(--color-gold)] bg-[var(--color-surface-warm)] text-[var(--color-gold)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-muted)]"
                  }`}
                >
                  <Sparkles className="h-5 w-5" />
                </span>
              </div>

              <p className="text-center text-xs text-[var(--color-muted)]">
                {hearthLit
                  ? activeMood.description
                  : "Tap Cozy Fireplace above to light the hearth ember glow."}
              </p>
            </div>
          </div>

          {/* Hearth Ember Presets */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {HEARTH_MOODS.map((item) => {
              const active = mood === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active && hearthLit}
                  onClick={() => {
                    setMood(item.id);
                    if (!hearthLit) setHearthLit(true);
                  }}
                  className={`min-h-11 rounded-[var(--radius-input)] border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    active && hearthLit
                      ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                      : "border-[var(--color-border-strong)] bg-[var(--color-page)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Music Room Control */}
        <div className="flex flex-col justify-between gap-6 bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-5">
          <div className="space-y-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)]">
              <Music className="h-5 w-5" aria-hidden="true" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              Studio Music Room
            </p>
            <h3 className="font-display text-3xl text-[var(--color-green)]">
              Christmas Magic Radio
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-muted)]">
              Play a gentle 1850 instrumental arrangement of Jingle Bells while
              you craft snow globes or stationery. Playback only starts when you
              press play—never autoplayed.
            </p>
          </div>

          <div className="space-y-3 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  Now Ready
                </p>
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Jingle Bells (1850 arrangement)
                </p>
              </div>
              <span className="rounded-full border border-[var(--color-border-strong)] bg-[var(--color-page)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-muted)]">
                {isPlaying ? "PLAYING" : "PAUSED"}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleAudio}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? "Pause winter audio" : "Play winter audio"}
              className={`inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                isPlaying
                  ? "border border-[var(--color-green)] bg-[var(--color-green)] text-white"
                  : "btn-wonder-primary"
              }`}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {isPlaying
                  ? "Pause Christmas Magic Radio"
                  : "Play Christmas Magic Radio"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
