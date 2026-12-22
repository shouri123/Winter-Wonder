"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Lightbulb,
  MapPin,
  Sparkles,
  Trophy,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import {
  HISTORY_ERAS,
  SANTA_EVOLUTION_STAGES,
  type HistoryEraId,
  type SantaEvolutionId,
} from "@/data/history";
import { FIELD_STORIES } from "@/data/stories";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import { useMotionPreferences } from "@/lib/preferences";

export function HistoryExperience() {
  const { progress, exploreEra } = useWonderlandProgress();
  const { reducedMotion } = useMotionPreferences();

  const [selectedEraId, setSelectedEraId] = useState<HistoryEraId>(
    HISTORY_ERAS[0].id
  );
  const [selectedStageId, setSelectedStageId] = useState<SantaEvolutionId>(
    SANTA_EVOLUTION_STAGES[0].id
  );
  const [almanacFactStatus, setAlmanacFactStatus] = useState<
    "idle" | "correct" | "wrong"
  >("idle");
  // Standalone fallback state so renders outside WonderlandProgressProvider stay fully interactive.
  const [fallbackExploredIds, setFallbackExploredIds] = useState<string[]>([
    HISTORY_ERAS[0].id,
  ]);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const initialSyncedRef = useRef(false);

  useEffect(() => {
    if (initialSyncedRef.current) return;
    initialSyncedRef.current = true;
    const initialEraId = HISTORY_ERAS[0].id;
    if (!progress.exploredEras.includes(initialEraId)) {
      exploreEra(initialEraId);
    }
  }, [exploreEra, progress.exploredEras]);

  const exploredIdSet = new Set<string>([
    ...progress.exploredEras,
    ...fallbackExploredIds,
  ]);
  const exploredCount = HISTORY_ERAS.filter((era) =>
    exploredIdSet.has(era.id)
  ).length;
  const totalEras = HISTORY_ERAS.length;
  const allErasExplored = exploredCount === totalEras;
  const progressPercent = Math.round((exploredCount / totalEras) * 100);

  const activeEraIndex = Math.max(
    0,
    HISTORY_ERAS.findIndex((era) => era.id === selectedEraId)
  );
  const activeEra = HISTORY_ERAS[activeEraIndex] ?? HISTORY_ERAS[0];

  const activeStageIndex = Math.max(
    0,
    SANTA_EVOLUTION_STAGES.findIndex((stage) => stage.id === selectedStageId)
  );
  const activeStage =
    SANTA_EVOLUTION_STAGES[activeStageIndex] ?? SANTA_EVOLUTION_STAGES[0];

  const selectEra = useCallback(
    (eraId: HistoryEraId) => {
      setSelectedEraId(eraId);
      const result = exploreEra(eraId);
      if (!result.next.exploredEras.includes(eraId)) {
        setFallbackExploredIds((prev) =>
          prev.includes(eraId) ? prev : [...prev, eraId]
        );
      }
    },
    [exploreEra]
  );

  const handleTimelineTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let targetIndex: number | null = null;
    if (event.key === "ArrowRight") {
      targetIndex = (index + 1) % HISTORY_ERAS.length;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (index - 1 + HISTORY_ERAS.length) % HISTORY_ERAS.length;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = HISTORY_ERAS.length - 1;
    }

    if (targetIndex === null) return;
    event.preventDefault();
    const targetEra = HISTORY_ERAS[targetIndex];
    if (!targetEra) return;
    selectEra(targetEra.id);
    tabRefs.current[targetIndex]?.focus();
  };

  const handleStepEra = (delta: -1 | 1) => {
    const nextIndex = activeEraIndex + delta;
    if (nextIndex < 0 || nextIndex >= HISTORY_ERAS.length) return;
    const nextEra = HISTORY_ERAS[nextIndex];
    if (nextEra) {
      selectEra(nextEra.id);
    }
  };

  const handleStepStage = (delta: -1 | 1) => {
    const nextIndex = activeStageIndex + delta;
    if (nextIndex < 0 || nextIndex >= SANTA_EVOLUTION_STAGES.length) return;
    const nextStage = SANTA_EVOLUTION_STAGES[nextIndex];
    if (nextStage) {
      setSelectedStageId(nextStage.id);
    }
  };

  const transitionClass = reducedMotion ? "" : "transition-colors duration-200";

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="North Pole Archives & Heritage"
        title="Interactive Christmas"
        accentWord="History"
        description="Step inside the Time Machine to explore five turning points across centuries of winter tradition, trace the five-stage Evolution of Santa Claus, and test your knowledge in History Trivia."
        imageSrc="/images/gallery/hearth-study.webp"
        imageAlt="Warm lantern-lit archival study desk with parchment notebook overlooking winter pines"
        imageAspectClass="aspect-[4/3]"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
            <BookOpen
              className="h-3.5 w-3.5 text-[var(--color-gold)]"
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums">
              {exploredCount} / {totalEras} eras explored
            </span>
          </span>
        }
        actions={
          <>
            <a
              href="#timeline"
              className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <Clock className="h-4 w-4" aria-hidden="true" />
              Open Time Machine
            </a>
            <a
              href="#santa-evolution"
              className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Evolution of Santa
            </a>
          </>
        }
      />

      {/* Section 1: The Christmas Timeline + Time Machine */}
      <section id="timeline" className="py-16 md:py-20">
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Time Machine & Era Archive"
            title="The Christmas Timeline"
            description="Dial through five centuries-spanning milestones. Every era you inspect stamps your Explorer Journey toward the History Detective badge."
            action={
              <div className="wonder-card min-w-[240px] border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-4">
                <div className="flex items-center justify-between gap-3 text-xs font-semibold">
                  <span
                    aria-live="polite"
                    className="font-mono text-[var(--color-green)]"
                  >
                    {exploredCount} / {totalEras} eras explored
                  </span>
                  {allErasExplored ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-green-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--color-green)]">
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      History Detective unlocked
                    </span>
                  ) : (
                    <span className="text-[var(--color-muted)]">
                      +15 XP per era
                    </span>
                  )}
                </div>
                <div
                  role="progressbar"
                  aria-label="Christmas history eras explored"
                  aria-valuenow={exploredCount}
                  aria-valuemin={0}
                  aria-valuemax={totalEras}
                  className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[var(--color-border)]"
                >
                  <div
                    className={`h-full rounded-full bg-[var(--color-green)] ${
                      reducedMotion ? "" : "transition-all duration-300"
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>
            }
          />

          {/* Time Machine Year Selector */}
          <div className="wonder-card border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-4 md:p-5">
            <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-red-soft)] text-[var(--color-red)]">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    Time Machine Year Selector
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    Use arrow keys, year pills, or Previous / Next Era controls.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStepEra(-1)}
                  disabled={activeEraIndex === 0}
                  aria-label="Previous era"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Era
                </button>
                <button
                  type="button"
                  onClick={() => handleStepEra(1)}
                  disabled={activeEraIndex === HISTORY_ERAS.length - 1}
                  aria-label="Next era"
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                >
                  Next Era
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="Christmas Timeline eras"
              className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
            >
              {HISTORY_ERAS.map((era, index) => {
                const isSelected = era.id === activeEra.id;
                const isExplored = exploredIdSet.has(era.id);
                return (
                  <button
                    key={era.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`era-tab-${era.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls="time-machine-panel"
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => selectEra(era.id)}
                    onKeyDown={(event) => handleTimelineTabKeyDown(event, index)}
                    className={`flex min-h-11 flex-col items-start justify-between gap-1 rounded-[var(--radius-input)] border px-3.5 py-2.5 text-left ${transitionClass} ${
                      isSelected
                        ? "border-[var(--color-red)] bg-[var(--color-red)] text-[var(--on-accent)] shadow-sm"
                        : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-red)]"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold">
                        {era.year}
                      </span>
                      {isExplored ? (
                        <CheckCircle2
                          className={`h-3.5 w-3.5 shrink-0 ${
                            isSelected
                              ? "text-[var(--on-accent)]"
                              : "text-[var(--color-green)]"
                          }`}
                          aria-hidden="true"
                        />
                      ) : null}
                    </div>
                    <span
                      className={`text-xs font-medium leading-snug ${
                        isSelected
                          ? "text-[var(--on-accent)]/90"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {era.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Machine Reader Panel */}
          <article
            id="time-machine-panel"
            role="tabpanel"
            aria-labelledby={`era-tab-${activeEra.id}`}
            aria-live="polite"
            className="wonder-card overflow-hidden p-5 md:p-8"
          >
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)]">
                  <Image
                    src={activeEra.image}
                    alt={activeEra.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>

                <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                    <Sparkles
                      className="h-3.5 w-3.5 text-[var(--color-gold)]"
                      aria-hidden="true"
                    />
                    Time Machine Atmosphere
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)] md:text-sm">
                    {activeEra.timeMachineAtmosphere}
                  </p>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-[var(--color-red-soft)] px-3 py-1 font-mono text-[var(--color-red)]">
                      {activeEra.year}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--color-muted)]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {activeEra.location}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Era {activeEraIndex + 1} of {totalEras}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                  {activeEra.title}
                </h3>

                <p className="prose-measure text-base leading-relaxed text-[var(--color-ink)]">
                  {activeEra.summary}
                </p>

                <div className="border-l-2 border-[var(--color-green)] pl-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                    How Traditions Shifted
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                    {activeEra.culturalShift}
                  </p>
                </div>

                <div className="rounded-[var(--radius-input)] border border-[var(--color-gold)]/50 bg-[var(--color-surface-warm)] p-4">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    Did you know?
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
                    {activeEra.didYouKnow}
                  </p>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 2: The Evolution of Santa Claus */}
      <section
        id="santa-evolution"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 md:py-20"
      >
        <div className="atlas-container space-y-8">
          <SectionHeading
            eyebrow="Five Centuries of Folklore"
            title="The Evolution of Santa Claus"
            description="Follow the five-stage transformation from a fourth-century bishop in coastal Anatolia to the crimson-coated North Pole storyteller."
          />

          {/* 5-Stage Stepper Controls */}
          <div
            role="group"
            aria-label="Evolution of Santa Claus stages"
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
          >
            {SANTA_EVOLUTION_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`flex min-h-11 flex-col items-start justify-between gap-1 rounded-[var(--radius-card)] border px-4 py-3 text-left ${transitionClass} ${
                    isSelected
                      ? "border-[var(--color-green)] bg-[var(--color-green)] text-[var(--color-accent-ink)] shadow-sm"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] font-semibold ${
                      isSelected
                        ? "text-[var(--color-accent-ink)]/85"
                        : "text-[var(--color-red)]"
                    }`}
                  >
                    Stage 0{stage.stepNumber} · {stage.era}
                  </span>
                  <span className="text-sm font-semibold leading-snug">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Stage Dossier */}
          <article
            aria-live="polite"
            className="wonder-card overflow-hidden p-5 md:p-8"
          >
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)]">
                  <Image
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-green-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--color-green)]">
                    Stage 0{activeStage.stepNumber} of{" "}
                    {SANTA_EVOLUTION_STAGES.length}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-red)]">
                    {activeStage.era}
                  </span>
                </div>

                <h3 className="font-display text-3xl text-[var(--color-green)] md:text-4xl">
                  {activeStage.name}
                </h3>

                <p className="prose-measure text-base leading-relaxed text-[var(--color-ink)]">
                  {activeStage.story}
                </p>

                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      Origin &amp; Region
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      {activeStage.origin}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      Traditional Attire
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      {activeStage.attire}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      Cultural Role
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      {activeStage.role}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-page)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                      Signature Detail
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--color-ink)]">
                      {activeStage.signatureDetail}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleStepStage(-1)}
                    disabled={activeStageIndex === 0}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous Stage
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepStage(1)}
                    disabled={
                      activeStageIndex === SANTA_EVOLUTION_STAGES.length - 1
                    }
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-green)] disabled:cursor-not-allowed disabled:opacity-45 hover:border-[var(--color-green)] ${transitionClass}`}
                  >
                    Next Stage
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Section 3: Winter Almanac & Field Notes */}
      <section
        id="winter-almanac"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 md:py-20"
      >
        <RevealOnScroll className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="The Winter Almanac"
            title="Midwinter Field Notes"
            description="Selected archival essays from European midwinter folklore and the quick Icelandic book-flood fact check."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:col-span-8">
              {FIELD_STORIES.map((story) => (
                <article
                  key={story.id}
                  className="wonder-card flex flex-col justify-between gap-4 p-6"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-[var(--color-red)]">
                      {story.category}
                    </p>
                    <h3 className="font-display text-2xl text-[var(--color-green)] md:text-3xl">
                      {story.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                      {story.excerpt}
                    </p>
                    {story.body.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 24)}
                        className="text-sm leading-relaxed text-[var(--color-muted)]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <p className="border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-muted)]">
                    {story.sourceNote}
                  </p>
                </article>
              ))}
            </div>

            <aside className="wonder-card flex flex-col justify-between gap-5 bg-[var(--color-page)] p-6 lg:col-span-4">
              <div className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                  Quick Fact Check
                </p>
                <h3 className="font-display text-2xl text-[var(--color-ink)]">
                  What Icelandic word means &ldquo;Christmas Book Flood&rdquo; —
                  the custom of gifting books on December 24?
                </h3>
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setAlmanacFactStatus("correct")}
                    className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                      almanacFactStatus === "correct"
                        ? "border-[var(--color-green)] bg-[var(--color-green)] text-white"
                        : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)]"
                    }`}
                  >
                    Jolabokaflod
                  </button>
                  <button
                    type="button"
                    onClick={() => setAlmanacFactStatus("wrong")}
                    className="min-h-11 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-green)]"
                  >
                    Fika Winter
                  </button>
                </div>
              </div>
              <p className="border-t border-[var(--color-border)] pt-3 text-xs font-medium text-[var(--color-muted)]">
                {almanacFactStatus === "correct"
                  ? "Correct! Jolabokaflod means Christmas Book Flood."
                  : almanacFactStatus === "wrong"
                  ? "Not quite, Jolabokaflod is the Icelandic book tradition."
                  : "Tap an answer to verify."}
              </p>
            </aside>
          </div>
        </RevealOnScroll>
      </section>

      {/* Section 4: History Trivia Callout */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-14 md:py-16">
        <div className="atlas-container">
          <div className="wonder-card flex flex-col items-start justify-between gap-6 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                Put Your Lore to the Test
              </p>
              <h2
                className="font-display text-[var(--color-green)]"
                style={{ fontSize: "var(--type-section)" }}
              >
                Ready for the History Challenge?
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)] md:text-base">
                Carry what you uncovered in the Time Machine and the Evolution
                of Santa straight into our Christmas Trivia arcade challenge.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/arcade?game=trivia"
                className="btn-wonder-primary inline-flex min-h-12 items-center gap-2 px-6 py-3 text-sm font-semibold"
              >
                <Trophy className="h-4 w-4" aria-hidden="true" />
                Test Your Knowledge in History Trivia
              </Link>
              <Link
                href="/journey"
                className="btn-wonder-secondary inline-flex min-h-12 items-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                View Explorer Journey
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
