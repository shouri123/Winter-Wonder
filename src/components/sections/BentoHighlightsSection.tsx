"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Edit3, Heart, HeartHandshake, Mail, Trees } from "lucide-react";
import { useStoredState } from "@/lib/useStoredState";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  getDeedFeedback,
  getDeedProgressPercent,
  incrementDeeds,
} from "@/lib/deeds";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";
import { useToast } from "@/components/ui/ToastProvider";

interface BentoHighlightsSectionProps {
  onOpenWishModal?: () => void;
}

const isDeedNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= MAX_DEEDS_GOAL;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function BentoHighlightsSection({
  onOpenWishModal,
}: BentoHighlightsSectionProps) {
  const [deeds, setDeeds] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    isDeedNumber
  );
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    getCountdownSnapshot(new Date(), createChristmas2026Target())
  );
  const { showToast } = useToast();

  useEffect(() => {
    const target = createChristmas2026Target();
    const timer = window.setInterval(() => {
      setSnapshot(getCountdownSnapshot(new Date(), target));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleLogDeed = () => {
    const next = incrementDeeds(deeds);
    setDeeds(next);
    showToast({
      title:
        next >= MAX_DEEDS_GOAL
          ? "The North Pole spire is glowing!"
          : "Good deed recorded",
      message: `${next} / ${MAX_DEEDS_GOAL} acts saved on this device.`,
      tone: "success",
    });
  };

  const progressPct = getDeedProgressPercent(deeds);
  const deedFeedback = getDeedFeedback(deeds);

  return (
    <section
      id="santa-letter"
      className="bg-[var(--np-midnight)] pb-16 text-[var(--np-snow)] md:pb-24"
    >
      <div className="atlas-container">
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Airmail Parchment Letter from Santa */}
          <article className="airmail-frame rounded-[var(--radius-feature)] shadow-2xl lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-5 rounded-[15px] bg-[var(--np-parchment)] p-6 text-[var(--np-parchment-ink)] md:p-7">
              <div className="space-y-4">
                <header className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--np-parchment-muted)]">
                      North Pole Post
                    </span>
                    <h3 className="mt-1 font-display text-3xl text-[var(--np-crimson)]">
                      A Letter from Santa
                    </h3>
                  </div>

                  {/* Tactile Red Wax Seal */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-[#721114] bg-[var(--np-crimson)] text-white shadow-md"
                  >
                    <Mail className="h-5 w-5" />
                  </span>
                </header>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="space-y-2.5">
                    <p className="text-sm leading-relaxed text-[var(--np-parchment-ink)] md:text-base">
                      Ho ho ho! Thank you for visiting the North Pole. Whether
                      you are 7 or 77, kindness, curiosity, and shared winter
                      stories keep our lanterns glowing all season long.
                    </p>
                    <p className="font-display text-xl italic text-[var(--np-crimson)]">
                      — Santa Claus
                    </p>
                  </div>

                  {/* Polaroid Keepsake Frame */}
                  <div className="relative h-24 w-28 shrink-0 -rotate-2 overflow-hidden rounded-md border-4 border-white shadow-md">
                    <Image
                      src="/images/characters/santa.webp"
                      alt="Santa Claus beside a wooden sleigh in fresh snow"
                      fill
                      sizes="120px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--np-parchment-muted)]/25 pt-4">
                {onOpenWishModal ? (
                  <button
                    type="button"
                    onClick={onOpenWishModal}
                    className="snow-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)]"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    Write Your Wish
                  </button>
                ) : (
                  <a
                    href="#memories"
                    className="snow-cta inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--np-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--np-crimson-hover)]"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    Write Your Wish
                  </a>
                )}
                <span className="font-mono text-xs text-[var(--np-parchment-muted)]">
                  Saved on this device
                </span>
              </footer>
            </div>
          </article>

          {/* Center: Good Deeds Tracker */}
          <article className="flex flex-col justify-between gap-5 rounded-[var(--radius-feature)] border border-[var(--color-gold-border)] bg-[var(--np-surface-mid)]/90 p-6 shadow-xl backdrop-blur-md lg:col-span-3">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--np-evergreen-bright)]">
                  Community Spirit
                </span>
                <HeartHandshake
                  className="h-5 w-5 text-[var(--np-gold)]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-2 font-display text-2xl text-[var(--np-snow)]">
                Good Deeds Tracker
              </h3>
              <p className="mt-1.5 text-sm text-[var(--np-snow-muted)]">
                Log a small act of warmth to brighten someone&apos;s winter day.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <span
                  data-testid="deed-count"
                  className="font-mono text-3xl font-bold tabular-nums text-[var(--np-gold)]"
                >
                  {deeds}
                </span>
                <span className="font-mono text-base tabular-nums text-[var(--np-snow-muted)]">
                  / {MAX_DEEDS_GOAL}
                </span>
              </div>

              <div
                role="progressbar"
                aria-valuenow={deeds}
                aria-valuemin={0}
                aria-valuemax={MAX_DEEDS_GOAL}
                aria-label="Good deeds progress toward lighting the North Pole spire"
                className="h-3 w-full overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--np-midnight-deep)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--np-evergreen-bright)] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>

              <p className="text-xs font-medium text-[var(--np-snow-muted)]">
                {deedFeedback}
              </p>
            </div>

            <button
              type="button"
              onClick={handleLogDeed}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-[var(--np-gold)]/65 bg-[var(--np-surface-high)] px-4 py-2.5 text-sm font-semibold text-[var(--np-gold)] transition-colors hover:bg-[var(--np-gold)] hover:text-[var(--np-gold-ink)]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              Log a Good Deed
            </button>
          </article>

          {/* Right: Illustrated Parchment Christmas Countdown */}
          <article className="relative flex flex-col justify-between overflow-hidden rounded-[var(--radius-feature)] border-2 border-[var(--np-gold)]/45 bg-[var(--np-parchment)] p-6 text-[var(--np-parchment-ink)] shadow-2xl md:p-7 lg:col-span-4">
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-90">
              <Image
                src="/images/bento/countdown-horizon.webp"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-bottom"
              />
            </div>

            <div className="relative z-10 space-y-5">
              <header className="flex items-start justify-between gap-2">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--np-parchment-muted)]">
                    Sleigh Launch
                  </span>
                  <h3 className="mt-1 font-display text-3xl text-[var(--np-crimson)]">
                    Christmas Countdown
                  </h3>
                </div>
                <Trees
                  className="h-6 w-6 text-[var(--np-evergreen)]"
                  aria-hidden="true"
                />
              </header>

              {snapshot.status === "celebrating" ? (
                <div
                  role="status"
                  className="rounded-[var(--radius-card)] border border-[var(--np-crimson)]/35 bg-white/65 p-4 text-center backdrop-blur-sm"
                >
                  <p className="font-display text-2xl text-[var(--np-crimson)]">
                    Merry Christmas 2026
                  </p>
                  <p className="mt-1 text-xs text-[var(--np-parchment-ink)]">
                    {snapshot.celebrationMessage}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { label: "Days", value: pad(snapshot.days), accent: false },
                    { label: "Hrs", value: pad(snapshot.hours), accent: false },
                    { label: "Mins", value: pad(snapshot.minutes), accent: false },
                    { label: "Secs", value: pad(snapshot.seconds), accent: true },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center rounded-[var(--radius-tight)] border border-[var(--np-parchment-muted)]/25 bg-[var(--np-parchment)]/90 px-2 py-3 shadow-sm"
                    >
                      <span
                        suppressHydrationWarning
                        className={`font-mono text-2xl font-bold tabular-nums md:text-[26px] ${
                          unit.accent
                            ? "text-[var(--np-crimson)]"
                            : "text-[var(--np-parchment-ink)]"
                        }`}
                      >
                        {unit.value}
                      </span>
                      <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--np-parchment-muted)]">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="relative z-10 mt-10 pt-4">
              <p
                suppressHydrationWarning
                className="rounded-md bg-[var(--np-parchment)]/80 px-2.5 py-1.5 text-xs font-medium text-[var(--np-parchment-ink)] backdrop-blur-xs"
              >
                Target: {snapshot.targetLabel} ({snapshot.timezoneLabel})
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
