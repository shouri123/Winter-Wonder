"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Clock, Compass, Globe2, MapPin, Pause, Play } from "lucide-react";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import {
  FloatingIllustration,
  RevealOnScroll,
} from "@/components/christmas/MotionPrimitives";
import { DEMO_SANTA_ROUTE } from "@/data/wonderland";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";
import { useMotionPreferences } from "@/lib/preferences";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function TrackSantaExperience() {
  const [stopIdx, setStopIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const { reducedMotion } = useMotionPreferences();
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

  useEffect(() => {
    if (!autoAdvance || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStopIdx((prev) => (prev + 1) % DEMO_SANTA_ROUTE.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [autoAdvance, reducedMotion]);

  const currentStop = DEMO_SANTA_ROUTE[stopIdx] ?? DEMO_SANTA_ROUTE[0];
  const polylinePoints = DEMO_SANTA_ROUTE.map(
    (stop) => `${stop.globeX},${stop.globeY}`
  ).join(" ");

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      {/* Hero with Honest Preview Distinction */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-page)] py-12 md:py-16">
        <div className="atlas-container space-y-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-red)]/30 bg-[var(--color-red-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--color-red)]">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Demo Route Preview
                </span>
                <span className="rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
                  Live Dec 25 Clock Connected
                </span>
              </div>

              <h1
                className="font-display text-[var(--color-green)]"
                style={{ fontSize: "var(--type-hero)" }}
              >
                Follow Santa&apos;s{" "}
                <span className="text-[var(--color-red)]">Journey</span>
              </h1>

              <p className="prose-measure text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                Preview how Santa&apos;s December 24 sample flight path steps
                across northern time zones. Because no live radar telemetry feed
                is attached here, route stops below are clearly labeled as an
                interactive demonstration preview.
              </p>

              {/* Honest Live Christmas 2026 Countdown Card */}
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                  Time Until Christmas 2026 ({snapshot.timezoneLabel})
                </p>
                {snapshot.status === "celebrating" ? (
                  <p className="mt-2 font-display text-2xl text-[var(--color-green)]">
                    {snapshot.celebrationMessage}
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-4 gap-3 text-center">
                    {[
                      { label: "Days", value: pad(snapshot.days) },
                      { label: "Hrs", value: pad(snapshot.hours) },
                      { label: "Mins", value: pad(snapshot.minutes) },
                      { label: "Secs", value: pad(snapshot.seconds) },
                    ].map((u) => (
                      <div
                        key={u.label}
                        className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-white py-2.5"
                      >
                        <span
                          suppressHydrationWarning
                          className="block font-mono text-xl font-bold tabular-nums text-[var(--color-green)] sm:text-2xl"
                        >
                          {u.value}
                        </span>
                        <span className="text-[11px] font-medium text-[var(--color-muted)]">
                          {u.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Stylized Globe Route Viewport */}
            <div className="lg:col-span-6">
              <div className="wonder-card overflow-hidden p-4 md:p-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--color-green)]">
                    Interactive Route Globe (Sample Preview)
                  </span>
                  <span className="rounded-full bg-[var(--color-surface-warm)] px-2.5 py-1 text-[var(--color-muted)]">
                    Stop {stopIdx + 1} of {DEMO_SANTA_ROUTE.length}
                  </span>
                </div>

                <div className="relative mx-auto aspect-square w-full max-w-[480px] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[radial-gradient(circle_at_center,#ffffff_0%,#fff8ed_65%,#f7efe2_100%)] p-3">
                  <Image
                    src="/assets/track-santa/earth-globe.webp"
                    alt="Illustrated earth globe showing continents and golden sample route arcs"
                    fill
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-contain p-4 drop-shadow-[0_18px_28px_rgba(18,59,42,0.2)]"
                  />

                  {/* Layered Animated Sleigh & Reindeer Flying Across Top Horizon */}
                  <FloatingIllustration
                    distance={7}
                    duration={3.8}
                    className="pointer-events-none absolute right-2 top-3 z-20 h-20 w-40 sm:h-24 sm:w-48"
                  >
                    <Image
                      src="/assets/track-santa/santa-sleigh.webp"
                      alt=""
                      fill
                      sizes="192px"
                      className="object-contain drop-shadow-[0_8px_14px_rgba(41,39,33,0.22)]"
                    />
                  </FloatingIllustration>

                  {/* Interactive Route Overlay SVG */}
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <polyline
                      fill="none"
                      stroke="#C62828"
                      strokeWidth="1.2"
                      strokeDasharray="2.5 2.5"
                      points={polylinePoints}
                    />
                  </svg>

                  {DEMO_SANTA_ROUTE.map((stop, idx) => {
                    const active = idx === stopIdx;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => setStopIdx(idx)}
                        aria-label={`Inspect demo stop: ${stop.city}`}
                        aria-pressed={active}
                        style={{ left: `${stop.globeX}%`, top: `${stop.globeY}%` }}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-transform ${
                          active
                            ? "z-20 scale-110 border-white bg-[var(--color-red)] text-white"
                            : "z-10 border-[var(--color-green)] bg-white text-[var(--color-green)] hover:scale-105"
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Route Progress Bar */}
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium text-[var(--color-muted)]">
                    <span>Demo Route Progress</span>
                    <span className="font-mono font-semibold text-[var(--color-green)]">
                      {Math.round(((stopIdx + 1) / DEMO_SANTA_ROUTE.length) * 100)}%
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label="Demo Santa route progress"
                    aria-valuenow={stopIdx + 1}
                    aria-valuemin={1}
                    aria-valuemax={DEMO_SANTA_ROUTE.length}
                    className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-warm)]"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--color-red)] transition-[width] duration-300"
                      style={{
                        width: `${((stopIdx + 1) / DEMO_SANTA_ROUTE.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Globe Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setStopIdx(
                          (prev) =>
                            (prev - 1 + DEMO_SANTA_ROUTE.length) %
                            DEMO_SANTA_ROUTE.length
                        )
                      }
                      className="btn-wonder-secondary min-h-11 px-4 text-xs font-semibold"
                    >
                      Previous Stop
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setStopIdx(
                          (prev) => (prev + 1) % DEMO_SANTA_ROUTE.length
                        )
                      }
                      className="btn-wonder-primary min-h-11 px-4 text-xs font-semibold"
                    >
                      Next Stop
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoAdvance((v) => !v)}
                    disabled={reducedMotion}
                    aria-pressed={autoAdvance}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] px-4 text-xs font-semibold text-[var(--color-green)] disabled:opacity-50"
                  >
                    {autoAdvance ? (
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {reducedMotion
                        ? "Autoplay off (Reduced motion)"
                        : autoAdvance
                        ? "Pause Demo Route"
                        : "Play Demo Route"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Destination Summary & Text Fallback Milestones */}
      <section className="bg-[var(--color-surface-warm)] py-16">
        <div className="atlas-container space-y-10">
          <div
            aria-live="polite"
            className="wonder-card grid grid-cols-1 items-center gap-6 p-6 md:grid-cols-12 md:p-8"
          >
            <div className="space-y-2 md:col-span-8">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                {currentStop.region}
              </span>
              <h2 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                {currentStop.city}, {currentStop.country}
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-muted)]">
                {currentStop.fact}
              </p>
            </div>
            <div className="rounded-[var(--radius-input)] bg-[var(--color-surface-warm)] p-4 text-sm md:col-span-4">
              <p className="font-semibold text-[var(--color-green)]">
                Sample Arrival Window
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--color-red)]">
                {currentStop.sampleTime}
              </p>
            </div>
          </div>

          {/* Four Preparation Cards */}
          <RevealOnScroll className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Compass,
                title: "Sample Journey Path",
                body: "Follow six preview stops curving westbound across hemispheres.",
              },
              {
                icon: Clock,
                title: "24 Time Zones",
                body: "Midnight arrives first in the East Pacific and moves gently west.",
              },
              {
                icon: MapPin,
                title: "Six Selected Stops",
                body: "Inspect traditions along North Pole, Tokyo, Oslo, London, Montreal, Chicago.",
              },
              {
                icon: Globe2,
                title: "Honest Preview Label",
                body: "Clearly marked as sample data until an official external telemetry feed connects.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article key={card.title} className="wonder-card p-5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-[var(--color-green)]">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                    {card.body}
                  </p>
                </article>
              );
            })}
          </RevealOnScroll>

          {/* Accessible Table Fallback of All Route Milestones */}
          <div className="space-y-4 pt-4">
            <SectionHeading
              eyebrow="Text Alternative & Milestones"
              title="Sample Journey Milestones"
              description="Accessible stop-by-stop schedule for keyboard and screen-reader users."
            />

            <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface-warm)] text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  <tr>
                    <th className="px-5 py-3.5">Stop</th>
                    <th className="px-5 py-3.5">Destination</th>
                    <th className="px-5 py-3.5">Sample Timing</th>
                    <th className="px-5 py-3.5">Highlight</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)]">
                  {DEMO_SANTA_ROUTE.map((stop, idx) => (
                    <tr
                      key={stop.id}
                      className={
                        idx === stopIdx ? "bg-[var(--color-red-soft)]/50" : ""
                      }
                    >
                      <td className="px-5 py-3.5 font-semibold text-[var(--color-red)]">
                        {idx + 1}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-[var(--color-green)]">
                        <button
                          type="button"
                          onClick={() => setStopIdx(idx)}
                          className="underline underline-offset-4 hover:text-[var(--color-red)]"
                        >
                          {stop.city}, {stop.country}
                        </button>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-xs text-[var(--color-muted)]">
                        {stop.sampleTime}
                      </td>
                      <td className="px-5 py-3.5 text-[var(--color-muted)]">
                        {stop.fact}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
