"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Compass } from "lucide-react";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function CountdownSection() {
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    getCountdownSnapshot(new Date(), createChristmas2026Target())
  );

  useEffect(() => {
    const target = createChristmas2026Target();
    const timer = window.setInterval(() => {
      setSnapshot(getCountdownSnapshot(new Date(), target));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="bg-[var(--color-page)] py-8 text-[var(--color-ink)] md:py-12"
    >
      <div className="atlas-container">
        <div className="relative overflow-hidden rounded-[var(--radius-feature)] border border-[var(--color-border-strong)] bg-[#f7f0e2] shadow-[var(--shadow-soft)]">
          {/* Illustrated village horizon anchored cleanly along the bottom edge */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-56 md:h-72">
            <Image
              src="/images/bento/countdown-horizon.webp"
              alt="Illustrated winter village horizon beneath an amber solstice sky"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover object-bottom"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#f7f0e2] to-transparent"
            />
          </div>

          <div className="relative z-10 flex flex-col items-center px-5 pt-12 pb-28 text-center sm:px-8 sm:pt-14 sm:pb-36 md:px-12 md:pt-16 md:pb-48">
            <p className="text-sm font-medium text-[var(--color-red)]">
              Christmas Countdown
            </p>
            <h2
              id="countdown-heading"
              className="mt-2 max-w-xl font-display text-[var(--color-green-deep)]"
              style={{ fontSize: "var(--type-section)" }}
            >
              Until the Bells Ring on Christmas Eve
            </h2>

            {snapshot.status === "celebrating" ? (
              <div
                role="status"
                className="mt-8 rounded-[var(--radius-card)] border border-[var(--color-gold)]/55 bg-[var(--color-page)]/92 px-8 py-6 shadow-[var(--shadow-soft)] backdrop-blur-xs"
              >
                <p className="font-display text-3xl text-[var(--color-red)] md:text-4xl">
                  Merry Christmas 2026
                </p>
                <p className="mt-1.5 text-sm text-[var(--color-muted)] md:text-base">
                  {snapshot.celebrationMessage}
                </p>
              </div>
            ) : (
              <div className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                {[
                  { label: "Days", value: pad(snapshot.days) },
                  { label: "Hours", value: pad(snapshot.hours) },
                  { label: "Minutes", value: pad(snapshot.minutes) },
                  { label: "Seconds", value: pad(snapshot.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center rounded-[var(--radius-card)] border border-[var(--color-border-strong)] bg-[var(--color-page)]/90 px-3 py-5 shadow-[var(--shadow-soft)] backdrop-blur-xs"
                  >
                    <span
                      suppressHydrationWarning
                      className="font-mono text-3xl font-bold tabular-nums tracking-tight text-[var(--color-green-deep)] sm:text-4xl md:text-[2.75rem]"
                    >
                      {unit.value}
                    </span>
                    <span className="mt-1.5 text-xs font-medium text-[var(--color-muted)]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-[var(--color-muted)] sm:text-sm">
              <span suppressHydrationWarning>
                Target: {snapshot.targetLabel} ({snapshot.timezoneLabel})
              </span>
              <Link
                href="/track-santa"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-[var(--color-green)] underline underline-offset-4 transition-colors hover:text-[var(--color-red)]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Preview Santa&apos;s Route</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

