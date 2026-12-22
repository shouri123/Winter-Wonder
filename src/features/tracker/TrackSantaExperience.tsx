"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Clock, Compass, Gift, MapPin, Pause, Play } from "lucide-react";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import {
  AnimatedAsset,
  FloatingIllustration,
  StaggerChildren,
} from "@/components/christmas/MotionPrimitives";
import { DEMO_SANTA_ROUTE } from "@/data/wonderland";
import { useStoredState } from "@/lib/useStoredState";
import { useToast } from "@/components/ui/ToastProvider";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
  type CountdownSnapshot,
} from "@/lib/countdown";
import { useMotionPreferences } from "@/lib/preferences";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

const isString = (v: unknown): v is string => typeof v === "string";

export function TrackSantaExperience() {
  const [stopIdx, setStopIdx] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [reminderNote, setReminderNote] = useStoredState<string>(
    "ww:santa-reminder",
    "",
    isString
  );
  const [reminderInput, setReminderInput] = useState("");
  const { showToast } = useToast();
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

  const handleSaveReminder = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = reminderInput.trim();
    if (!cleaned) {
      showToast({
        title: "Enter a short reminder note",
        message: "Saved locally on this device (no emails sent).",
        tone: "info",
      });
      return;
    }
    setReminderNote(cleaned.slice(0, 100));
    setReminderInput("");
    showToast({
      title: "Reminder saved on this device",
      message: "Your Christmas Eve note stays private in your browser.",
      tone: "success",
    });
  };

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      {/* Open Split Hero matching Track Santa mockup */}
      <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-page)] py-10 md:py-14">
        <div className="atlas-container space-y-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-5">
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
                className="font-hero-display font-bold leading-[1.04] tracking-[-0.025em] text-[var(--color-green-deep)]"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
              >
                Follow Santa&apos;s{" "}
                <span className="text-[var(--color-red)]">Journey</span>
              </h1>

              <p className="max-w-md text-base leading-relaxed text-[var(--color-muted)]">
                Preview Santa&apos;s December 24 sample route across northern
                time zones. Because no live radar telemetry feed is attached,
                stops are clearly labeled as an interactive demo preview.
              </p>

              {/* Christmas Eve Countdown Card matching mockup */}
              <div className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)]">
                <p className="text-center font-display text-lg font-semibold text-[var(--color-green-deep)]">
                  Christmas Eve Countdown ({snapshot.timezoneLabel})
                </p>
                {snapshot.status === "celebrating" ? (
                  <p className="mt-2 text-center font-display text-2xl text-[var(--color-red)]">
                    {snapshot.celebrationMessage}
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-4 gap-2.5 text-center">
                    {[
                      { label: "Days", value: pad(snapshot.days) },
                      { label: "Hours", value: pad(snapshot.hours) },
                      { label: "Mins", value: pad(snapshot.minutes) },
                      { label: "Secs", value: pad(snapshot.seconds) },
                    ].map((u) => (
                      <div
                        key={u.label}
                        className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]/65 py-2.5"
                      >
                        <span
                          suppressHydrationWarning
                          className="block font-mono text-2xl font-bold tabular-nums text-[var(--color-red)] sm:text-3xl"
                        >
                          {u.value}
                        </span>
                        <span className="mt-0.5 block text-[11px] font-medium text-[var(--color-muted)]">
                          {u.label}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setAutoAdvance((v) => !v)}
                  disabled={reducedMotion}
                  aria-pressed={autoAdvance}
                  className="btn-wonder-primary inline-flex min-h-12 cursor-pointer items-center gap-2 px-6 py-3 text-sm font-semibold disabled:opacity-50"
                >
                  <span>
                    {autoAdvance ? "Pause Demo Route" : "Track Santa Now"}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#how-it-works"
                  className="inline-flex min-h-12 items-center gap-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-red)]"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-red)]/35 bg-[var(--color-surface)]">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current text-[var(--color-green-deep)]" aria-hidden="true" />
                  </span>
                  <span>How It Works</span>
                </a>
              </div>
            </div>

            {/* Open Globe with Flying Sleigh & Interactive Route Pins */}
            <div className="lg:col-span-7">
              <AnimatedAsset
                immediate
                y={16}
                scale={0.94}
                duration={0.95}
                className="relative mx-auto aspect-square w-full max-w-[520px]"
              >
                <FloatingIllustration
                  distance={5}
                  duration={5.8}
                  rotate={1}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/assets/track-santa/earth-globe.webp"
                    alt="Illustrated earth globe showing continents and golden sample route arcs"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 520px"
                    className="object-contain p-4 drop-shadow-[0_20px_34px_rgba(18,59,42,0.18)]"
                  />
                </FloatingIllustration>

                {/* Layered Animated Sleigh & Reindeer Soaring Across Top-Left Horizon */}
                <FloatingIllustration
                  distance={9}
                  xDistance={10}
                  rotate={2.8}
                  duration={3.5}
                  className="pointer-events-none absolute -left-2 top-3 z-20 h-24 w-48 sm:h-28 sm:w-56"
                >
                  <Image
                    src="/assets/track-santa/santa-sleigh.webp"
                    alt=""
                    fill
                    sizes="224px"
                    className="object-contain drop-shadow-[0_8px_14px_rgba(41,39,33,0.22)]"
                  />
                </FloatingIllustration>

                {/* Interactive Route Overlay SVG with flowing dashed trail */}
                <svg
                  viewBox="0 0 100 100"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <polyline
                    fill="none"
                    stroke="#C62828"
                    strokeWidth="1.2"
                    strokeDasharray="2.5 2.5"
                    className={reducedMotion ? undefined : "animate-route-dash"}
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
                      className={`absolute -translate-x-1/2 -translate-y-1/2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-bold shadow-md transition-transform ${
                        active
                          ? "z-20 scale-110 border-white bg-[var(--color-red)] text-white"
                          : "z-10 border-[var(--color-green)] bg-white text-[var(--color-green)] hover:scale-105"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </AnimatedAsset>

              {/* Compact Route Progress & Controls Bar */}
              <div className="mx-auto mt-3 max-w-[520px] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs">
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--color-green)]">
                    Demo Stop {stopIdx + 1} of {DEMO_SANTA_ROUTE.length}:{" "}
                    {currentStop.city}
                  </span>
                  <span className="font-mono font-semibold text-[var(--color-red)]">
                    {Math.round(((stopIdx + 1) / DEMO_SANTA_ROUTE.length) * 100)}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Demo Santa route progress"
                  aria-valuenow={stopIdx + 1}
                  aria-valuemin={1}
                  aria-valuemax={DEMO_SANTA_ROUTE.length}
                  className="mb-3 h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-warm)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-red)] transition-[width] duration-300"
                    style={{
                      width: `${((stopIdx + 1) / DEMO_SANTA_ROUTE.length) * 100}%`,
                    }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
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

          {/* 4-Column Feature Cards matching Track Santa mockup */}
          <StaggerChildren
            stagger={0.08}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[
              {
                icon: Compass,
                title: "Santa's Journey",
                body: "Follow six sample preview stops curving westbound across hemispheres.",
                accent: "bg-[var(--color-red-soft)] text-[var(--color-red)]",
              },
              {
                icon: Clock,
                title: "Time Zone",
                body: "Clock adjusts automatically to your device's local timezone.",
                accent: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
              },
              {
                icon: MapPin,
                title: "Santa's Stops",
                body: "Inspect traditions from North Pole, Tokyo, Oslo, London, Montreal, and Chicago.",
                accent: "bg-[var(--color-surface-warm)] text-[var(--color-red)]",
              },
              {
                icon: Gift,
                title: "Get Ready",
                body: "Keep your honest demo schedule and holiday checklist close at hand.",
                accent: "bg-[var(--color-green-soft)] text-[var(--color-green)]",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <article
                  key={card.title}
                  className="wonder-card group flex flex-col gap-3 p-6 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 ${card.accent}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-display text-2xl font-semibold text-[var(--color-green-deep)]">
                    {card.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    {card.body}
                  </p>
                </article>
              );
            })}
          </StaggerChildren>
        </div>
      </section>

      {/* Active Destination Summary & Text Fallback Milestones */}
      <section id="how-it-works" className="bg-[var(--color-surface-warm)] py-16">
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

          {/* Accessible Schedule of All Route Milestones */}
          <div className="space-y-4">
            <SectionHeading
              eyebrow="Text Alternative & Milestones"
              title="Sample Journey Milestones"
              description="Accessible stop-by-stop schedule for keyboard and screen-reader users."
            />

            {/* Stacked card layout on mobile to prevent clipped text */}
            <div className="space-y-3 md:hidden">
              {DEMO_SANTA_ROUTE.map((stop, idx) => (
                <article
                  key={stop.id}
                  className={`rounded-[var(--radius-card)] border p-4 ${
                    idx === stopIdx
                      ? "border-[var(--color-red)]/40 bg-[var(--color-red-soft)]/40"
                      : "border-[var(--color-border)] bg-[var(--color-surface)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStopIdx(idx)}
                      className="text-left font-semibold text-[var(--color-green)] underline underline-offset-4 hover:text-[var(--color-red)]"
                    >
                      {idx + 1}. {stop.city}, {stop.country}
                    </button>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-[var(--color-red)]">
                      {stop.sampleTime}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                    {stop.fact}
                  </p>
                </article>
              ))}
            </div>

            {/* Full table on tablet & desktop */}
            <div className="hidden overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] md:block">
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

          {/* Bottom Reminder Banner matching Track Santa mockup (honest local save) */}
          <div className="flex flex-col items-center justify-between gap-5 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-5 shadow-xs sm:px-6 lg:flex-row">
            <div className="flex w-full items-center gap-4 lg:w-auto">
              <FloatingIllustration
                distance={4}
                duration={3.7}
                rotate={-2.5}
                className="relative h-14 w-14 shrink-0"
              >
                <Image
                  src="/assets/decorations/gift-left.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </FloatingIllustration>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--color-red)]">
                  Don&apos;t miss Santa!
                </h2>
                <p className="text-sm text-[var(--color-muted)]">
                  {reminderNote
                    ? `Saved locally: “${reminderNote}”`
                    : "Save a local Christmas Eve reminder note on this device."}
                </p>
              </div>
            </div>

            <div className="flex w-full items-center gap-3 lg:w-auto">
              <form
                onSubmit={handleSaveReminder}
                className="flex w-full flex-col gap-2 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface-warm)]/60 p-2 sm:flex-row sm:items-center sm:gap-1 sm:rounded-full sm:p-1 lg:min-w-[360px]"
              >
                <label htmlFor="santa-reminder-input" className="sr-only">
                  Local Christmas Eve reminder note
                </label>
                <input
                  id="santa-reminder-input"
                  type="text"
                  value={reminderInput}
                  onChange={(e) => setReminderInput(e.target.value)}
                  placeholder="Write a reminder note..."
                  className="min-h-10 min-w-0 flex-1 border-0 bg-transparent px-4 py-2 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="btn-wonder-primary inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-1.5 px-5 py-2 text-sm font-semibold"
                >
                  <span>Save Reminder</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
              <FloatingIllustration
                distance={4}
                duration={4.1}
                delay={0.35}
                rotate={2.5}
                className="relative hidden h-14 w-14 shrink-0 sm:block"
              >
                <Image
                  src="/assets/decorations/gift-right.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </FloatingIllustration>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
