"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Edit3, Gift, Heart, HeartHandshake } from "lucide-react";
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
          ? "Personal goal of 25 deeds reached!"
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
      className="bg-[var(--color-page)] pb-16 text-[var(--color-ink)] md:pb-24"
    >
      <div className="atlas-container space-y-8">
        {/* Dual Spotlight Panels: Christmas Red Wish List + Warm Ivory Good Deeds */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="flex flex-col justify-between gap-6 rounded-[var(--radius-feature)] bg-[var(--color-red)] p-7 text-white shadow-[var(--shadow-soft)] md:p-9 lg:col-span-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/90">
                <Gift className="h-4 w-4" aria-hidden="true" />
                Personal Gift List
              </span>
              <h2 className="font-display text-3xl text-white md:text-4xl">
                Create Your Christmas Wish List
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-white/90 md:text-base">
                Add gifts across toys, books, clothes, or electronics, edit any
                note, and keep your list organised privately on this device.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/wish-list"
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-red)] transition-colors hover:bg-[var(--color-surface-warm)]"
              >
                Create Your Wish List
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between gap-6 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-7 shadow-[var(--shadow-soft)] md:p-9 lg:col-span-6">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-7">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  Kindness Tracker
                </span>
                <h2 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                  Give the Gift of Kindness
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  Log a seasonal deed toward your personal winter milestone:
                </p>

                <div className="flex items-baseline gap-2 pt-1 tabular-nums">
                  <span
                    data-testid="deed-count"
                    className="font-display text-4xl text-[var(--color-green)]"
                  >
                    {deeds}
                  </span>
                  <span className="text-sm font-medium text-[var(--color-muted)]">
                    / {MAX_DEEDS_GOAL} personal deeds
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={deeds}
                  aria-valuemin={0}
                  aria-valuemax={MAX_DEEDS_GOAL}
                  aria-label="Personal good deeds progress"
                  className="h-2.5 w-full overflow-hidden rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-green)] transition-[width] duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
                <p className="text-xs font-medium text-[var(--color-muted)]">
                  {deedFeedback}
                </p>
              </div>

              <div className="relative mx-auto aspect-square w-40 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-white sm:col-span-5 sm:w-full">
                <Image
                  src="/images/wonderland/good-deeds-tree.webp"
                  alt="Children hanging red and gold ornaments onto a snowy Christmas tree"
                  fill
                  sizes="220px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLogDeed}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--color-green)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-green-deep)]"
              >
                <Heart className="h-4 w-4" aria-hidden="true" />
                Log a Good Deed
              </button>
              <Link
                href="/good-deeds"
                className="btn-wonder-secondary inline-flex min-h-11 items-center px-5 py-2.5 text-sm font-semibold"
              >
                Open Kindness Page
              </Link>
            </div>
          </article>
        </div>

        {/* Evergreen Accent Row: Letter Note & Honest Christmas Countdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="stationery-trim rounded-[var(--radius-feature)] shadow-[var(--shadow-soft)] lg:col-span-6">
            <div className="flex h-full flex-col justify-between gap-5 rounded-[16px] bg-[var(--color-surface-warm)] p-6 md:p-8">
              <div className="space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                  North Pole Post
                </span>
                <h3 className="font-display text-3xl text-[var(--color-green)]">
                  A Letter from Santa
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink)] md:text-base">
                  Whether you are 7 or 77, kindness, curiosity, and shared
                  stories keep the winter lanterns lit. Write your own holiday
                  note right on stationery or pin it to the Memories Wall.
                </p>
                <p className="font-display text-2xl italic text-[var(--color-red)]">
                  Signed, Santa Claus
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[var(--color-border)] pt-4">
                {onOpenWishModal ? (
                  <button
                    type="button"
                    onClick={onOpenWishModal}
                    className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <Edit3 className="h-4 w-4" aria-hidden="true" />
                    Write Your Wish
                  </button>
                ) : null}
                <Link
                  href="/letters"
                  className="btn-wonder-secondary inline-flex min-h-11 items-center px-5 py-2.5 text-sm font-semibold"
                >
                  Open Stationery Desk
                </Link>
                <span className="text-xs text-[var(--color-muted)]">
                  Saved on this device
                </span>
              </div>
            </div>
          </article>

          <article
            id="countdown"
            className="flex flex-col justify-between gap-6 rounded-[var(--radius-feature)] bg-[var(--color-green)] p-6 text-white shadow-[var(--shadow-soft)] md:p-8 lg:col-span-6"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#F4BE62]">
                Local Timezone Clock
              </span>
              <h3 className="mt-1 font-display text-3xl text-white">
                Christmas 2026 Countdown
              </h3>
            </div>

            {snapshot.status === "celebrating" ? (
              <div
                role="status"
                className="rounded-[var(--radius-card)] bg-white/15 p-5 text-center"
              >
                <p className="font-display text-3xl text-[#F4BE62]">
                  Merry Christmas 2026
                </p>
                <p className="mt-1 text-sm text-white/90">
                  {snapshot.celebrationMessage}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-3">
                {[
                  { label: "Days", value: pad(snapshot.days) },
                  { label: "Hrs", value: pad(snapshot.hours) },
                  { label: "Mins", value: pad(snapshot.minutes) },
                  { label: "Secs", value: pad(snapshot.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-[var(--radius-card)] bg-white/12 px-2 py-4"
                  >
                    <span
                      suppressHydrationWarning
                      className="font-mono text-2xl font-bold tabular-nums text-white md:text-3xl"
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1 text-xs font-medium text-white/80">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/20 pt-4 text-xs text-white/90">
              <span suppressHydrationWarning>
                Target: {snapshot.targetLabel} ({snapshot.timezoneLabel})
              </span>
              <Link
                href="/track-santa"
                className="font-semibold text-[#F4BE62] underline underline-offset-4 hover:text-white"
              >
                Explore Demo Route Map
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
