"use client";

import React, { useEffect, useState } from "react";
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
      className="border-b border-[var(--line)] bg-[var(--ground)] pt-20 pb-16 text-[var(--ink)] md:pt-28 md:pb-24"
    >
      <div className="atlas-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left 7 columns: North Pole Post Letter */}
          <article className="flex flex-col justify-between gap-8 border border-[var(--line)] rounded-[4px] p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <p className="text-[14px] text-[var(--muted)]">North Pole Post</p>
              <h2
                className="font-display font-extrabold text-[var(--ink)]"
                style={{
                  fontSize: "var(--type-section)",
                  lineHeight: 0.92,
                  letterSpacing: 0,
                }}
              >
                A Letter from Santa
              </h2>
              <p className="max-w-prose text-[17px] leading-[1.55] text-[var(--ink)]">
                Ho ho ho! Thank you for visiting the North Pole. Whether you are
                7 or 77, kindness, curiosity, and shared winter stories keep our
                lanterns lit all season long.
              </p>
              <p className="text-[17px] font-semibold text-[var(--muted)]">
                Signed, Santa Claus
              </p>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
              {onOpenWishModal ? (
                <button
                  type="button"
                  onClick={onOpenWishModal}
                  className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2.5 text-[14px] font-semibold"
                >
                  Write Your Wish
                </button>
              ) : (
                <a
                  href="#memories"
                  className="np-btn-outline inline-flex min-h-11 items-center px-5 py-2.5 text-[14px] font-semibold"
                >
                  Write Your Wish
                </a>
              )}
              <span className="text-[14px] text-[var(--muted)]">
                Saved on this device
              </span>
            </footer>
          </article>

          {/* Right 5 columns: Good Deeds Tracker & Christmas Countdown Ledger */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            {/* Good Deeds Tracker */}
            <article className="space-y-5 border-t border-[var(--line)] pt-6">
              <div>
                <p className="text-[14px] text-[var(--muted)]">
                  Community Spirit
                </p>
                <h3 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
                  Good Deeds Tracker
                </h3>
                <p className="mt-2 text-[17px] leading-[1.55] text-[var(--muted)]">
                  Log a small act of warmth to brighten someone&apos;s winter
                  day.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline gap-2 tabular-nums">
                  <span
                    data-testid="deed-count"
                    className="text-3xl font-bold tabular-nums text-[var(--ink)]"
                  >
                    {deeds}
                  </span>
                  <span className="text-[14px] text-[var(--muted)]">
                    / {MAX_DEEDS_GOAL}
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-valuenow={deeds}
                  aria-valuemin={0}
                  aria-valuemax={MAX_DEEDS_GOAL}
                  aria-label="Good deeds progress toward lighting the North Pole spire"
                  className="h-2.5 w-full overflow-hidden rounded-[4px] border border-[var(--line)] bg-[var(--ground)]"
                >
                  <div
                    className="h-full bg-[var(--ink)] transition-[width] duration-200"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <p className="text-[14px] text-[var(--muted)]">{deedFeedback}</p>
              </div>

              <button
                type="button"
                onClick={handleLogDeed}
                className="np-btn-outline inline-flex min-h-11 w-full items-center justify-center px-4 py-2.5 text-[14px] font-semibold"
              >
                Log a Good Deed
              </button>
            </article>

            {/* Christmas Countdown Tabular Data */}
            <article className="space-y-4 border-t border-[var(--line)] pt-6">
              <div>
                <p className="text-[14px] text-[var(--muted)]">Sleigh Launch</p>
                <h3 className="mt-1 font-display text-4xl font-extrabold leading-[0.95] text-[var(--ink)]">
                  Christmas Countdown
                </h3>
              </div>

              {snapshot.status === "celebrating" ? (
                <div
                  role="status"
                  className="rounded-[4px] border border-[var(--line)] p-4"
                >
                  <p className="font-display text-3xl font-extrabold text-[var(--ink)]">
                    Merry Christmas 2026
                  </p>
                  <p className="mt-1 text-[14px] text-[var(--muted)]">
                    {snapshot.celebrationMessage}
                  </p>
                </div>
              ) : (
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] text-[14px] text-[var(--muted)]">
                      <th className="py-2 font-normal">Days</th>
                      <th className="py-2 font-normal">Hrs</th>
                      <th className="py-2 font-normal">Mins</th>
                      <th className="py-2 font-normal">Secs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="font-mono text-2xl font-medium tabular-nums text-[var(--ink)]">
                      <td suppressHydrationWarning className="py-2">
                        {pad(snapshot.days)}
                      </td>
                      <td suppressHydrationWarning className="py-2">
                        {pad(snapshot.hours)}
                      </td>
                      <td suppressHydrationWarning className="py-2">
                        {pad(snapshot.minutes)}
                      </td>
                      <td suppressHydrationWarning className="py-2">
                        {pad(snapshot.seconds)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              )}

              <p
                suppressHydrationWarning
                className="text-[14px] text-[var(--muted)]"
              >
                Target: {snapshot.targetLabel} ({snapshot.timezoneLabel})
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
