"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Heart,
  HeartHandshake,
  Leaf,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { EmptyState } from "@/components/christmas/EmptyState";
import {
  AnimatedAsset,
  FloatingIllustration,
  GentleSway,
  ParallaxFloat,
  StaggerChildren,
} from "@/components/christmas/MotionPrimitives";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useStoredState } from "@/lib/useStoredState";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import {
  createChristmas2026Target,
  getCountdownSnapshot,
} from "@/lib/countdown";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  getDeedFeedback,
  getDeedProgressPercent,
} from "@/lib/deeds";
import {
  DEED_MILESTONE_BADGES,
  KINDNESS_CATEGORIES,
  type GoodDeedEntry,
  type KindnessCategoryId,
} from "@/data/wonderland";

const EMPTY_DEED_LOG: GoodDeedEntry[] = [];

const isDeedEntries = (v: unknown): v is GoodDeedEntry[] =>
  Array.isArray(v) &&
  v.every(
    (item) =>
      typeof item === "object" &&
      item !== null &&
      typeof (item as GoodDeedEntry).id === "string" &&
      typeof (item as GoodDeedEntry).title === "string" &&
      typeof (item as GoodDeedEntry).category === "string"
  );

const isNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;

const CATEGORY_MINI_ICON: Record<KindnessCategoryId, string> = {
  "help-others": "/assets/decorations/gd-help.webp",
  "share-happiness": "/assets/decorations/gd-share.webp",
  "care-for-nature": "/assets/decorations/gd-nature.webp",
  "be-thankful": "/assets/decorations/gd-thankful.webp",
};

const CATEGORY_ICON: Record<KindnessCategoryId, React.ComponentType<{ className?: string }>> = {
  "help-others": HeartHandshake,
  "share-happiness": Heart,
  "care-for-nature": Leaf,
  "be-thankful": Sparkles,
};

function createDeedEntry(
  title: string,
  category: KindnessCategoryId,
  note?: string,
  completedAt?: string
): GoodDeedEntry {
  return {
    id: `deed-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    category,
    title,
    note,
    completedAt: completedAt || new Date().toISOString().slice(0, 10),
  };
}

export function GoodDeedsExperience() {
  const titleId = useId();
  const noteId = useId();
  const dateId = useId();

  const [deedCount, setDeedCount] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    isNumber
  );
  const [entries, setEntries] = useStoredState<GoodDeedEntry[]>(
    "ww:good-deeds-log",
    EMPTY_DEED_LOG,
    isDeedEntries
  );

  const [activeCategory, setActiveCategory] = useState<KindnessCategoryId>(
    "help-others"
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [note, setNote] = useState("");
  const [completedAt, setCompletedAt] = useState(() =>
    new Date().toISOString().slice(0, 10)
  );
  const [formError, setFormError] = useState<string | null>(null);
  const [celebrating, setCelebrating] = useState(false);
  const { showToast } = useToast();
  const { completeActivity } = useWonderlandProgress();

  const totalPersonal = Math.max(deedCount, entries.length);
  const progressPct = getDeedProgressPercent(
    Math.min(totalPersonal, MAX_DEEDS_GOAL)
  );
  const selectedCat =
    KINDNESS_CATEGORIES.find((c) => c.id === activeCategory) ??
    KINDNESS_CATEGORIES[0];

  const openLogDialog = (prefillTitle = "", cat?: KindnessCategoryId) => {
    if (cat) setActiveCategory(cat);
    setTitle(prefillTitle);
    setNote("");
    setFormError(null);
    setDialogOpen(true);
  };

  const recordDeed = (deedTitle: string, cat: KindnessCategoryId, deedNote?: string, dateStr?: string) => {
    const newEntry = createDeedEntry(deedTitle, cat, deedNote, dateStr);
    setEntries((prev) => [newEntry, ...prev]);
    const nextCount = Math.min(totalPersonal + 1, MAX_DEEDS_GOAL);
    setDeedCount(nextCount);
    completeActivity("log-good-deed", 15);
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 1000);
    showToast({
      title: "Good deed recorded",
      message: `${nextCount} / ${MAX_DEEDS_GOAL} personal deeds saved on this device.`,
      tone: "success",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim().slice(0, 80);
    const cleanNote = note.trim().slice(0, 140);
    if (!cleanTitle) {
      setFormError("Please describe the kind deed you performed.");
      return;
    }
    recordDeed(cleanTitle, activeCategory, cleanNote || undefined, completedAt);
    setDialogOpen(false);
  };

  const removeEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    setDeedCount((prev) => Math.max(0, prev - 1));
    showToast({
      title: "Entry removed from your personal ledger",
      tone: "info",
    });
  };

  const unlockedCount = DEED_MILESTONE_BADGES.filter(
    (badge) => totalPersonal >= badge.count
  ).length;
  const countdownSnap = getCountdownSnapshot(
    new Date(),
    createChristmas2026Target()
  );
  const daysToChristmas =
    countdownSnap.status === "celebrating" ? 0 : countdownSnap.days;

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      {/* Full-Bleed Layered Hero matching Good Deeds mockup — normal-flow grid keeps pine tops & tree star clear of navbar */}
      <section className="relative overflow-hidden bg-[var(--color-page)] pt-6 pb-8 md:pt-10 md:pb-12">
        <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1">
          {/* Layer 1: Full-bleed snowy ridge + left pine + right twin pines in normal grid flow so navbar never crosses its top */}
          <ParallaxFloat
            yOffset={6}
            className="pointer-events-none relative col-start-1 row-start-1 self-end w-full pt-10 sm:pt-16 lg:pt-20"
          >
            <div className="relative w-full">
              <Image
                src="/assets/good-deeds/snowy-ridge.webp"
                alt=""
                width={1200}
                height={566}
                priority
                sizes="100vw"
                className="block h-auto w-full object-contain object-bottom"
              />
            </div>
          </ParallaxFloat>

          <div className="atlas-container relative col-start-1 row-start-1">
            <div className="relative min-h-[380px] sm:min-h-[440px] lg:min-h-[520px] xl:min-h-[560px]">
              {/* Left Copy sitting cleanly above the snowy left ridge */}
              <div className="relative z-30 max-w-md space-y-3 pb-44 sm:pb-52 lg:pb-56 lg:pt-4">
                <h1
                  className="font-hero-display font-bold leading-[1.03] tracking-[-0.025em] text-[var(--color-green-deep)]"
                  style={{ fontSize: "clamp(2.5rem, 5vw, 4.35rem)" }}
                >
                  Small Deeds, <br />
                  <span className="text-[var(--color-red)]">Big Magic</span>
                </h1>
                <p className="max-w-sm text-base leading-relaxed text-[var(--color-muted)] md:text-lg">
                  Christmas is about kindness, love, and making the world a better
                  place—every thoughtful act saved privately on this device.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => openLogDialog()}
                    className="btn-wonder-primary inline-flex min-h-11 cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-semibold"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>I Did This — Log Deed</span>
                  </button>
                  <a
                    href="#kindness-progress"
                    className="btn-wonder-secondary inline-flex min-h-11 items-center px-4 py-2.5 text-xs font-semibold"
                  >
                    View Meter ({totalPersonal} / {MAX_DEEDS_GOAL})
                  </a>
                </div>
              </div>

              {/* Layer 2: Decorated Christmas tree anchored right-of-center */}
              <AnimatedAsset
                immediate
                y={18}
                scale={0.94}
                duration={0.9}
                className="pointer-events-none absolute bottom-3 right-[2%] z-10 h-60 w-56 sm:right-[6%] sm:h-80 sm:w-72 lg:right-[10%] lg:h-[380px] lg:w-[340px]"
              >
                <GentleSway
                  degrees={1.1}
                  duration={5.2}
                  origin="50% 95%"
                  className="relative h-full w-full"
                >
                  <Image
                    src="/assets/good-deeds/kindness-tree.webp"
                    alt="Glossy decorated Christmas tree surrounded by red and gold wrapped gifts"
                    fill
                    priority
                    sizes="(max-width: 1024px) 288px, 340px"
                    className="object-contain object-bottom drop-shadow-[0_12px_20px_rgba(41,39,33,0.12)]"
                  />
                </GentleSway>
              </AnimatedAsset>

              {/* Layer 3: Three children sharing kindness across the foreground snow */}
              <AnimatedAsset
                immediate
                delay={0.18}
                y={14}
                scale={0.95}
                duration={0.75}
                className="pointer-events-none absolute bottom-3 left-[10%] z-20 h-32 w-60 sm:left-[22%] sm:h-44 sm:w-80 lg:left-[28%] lg:h-52 lg:w-[400px]"
              >
                <FloatingIllustration
                  distance={4}
                  duration={3.3}
                  rotate={0.6}
                  className="relative h-full w-full"
                >
                  <Image
                    src="/assets/good-deeds/children-giving.webp"
                    alt="Three cheerful children wearing red and evergreen winter hats sharing kindness"
                    fill
                    sizes="(max-width: 1024px) 320px, 400px"
                    className="object-contain object-bottom"
                  />
                </FloatingIllustration>
              </AnimatedAsset>
            </div>
          </div>
        </div>

        <div className="atlas-container relative">

          {/* Floating 4-Metric White Card Strip with Extracted 3D Metric Icons */}
          <div className="relative z-30 -mt-3 grid grid-cols-2 gap-4 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[var(--shadow-soft)] lg:grid-cols-4 lg:px-8 lg:py-6">
            <div className="flex items-center gap-3.5">
              <span className="relative h-11 w-11 shrink-0">
                <Image
                  src="/assets/good-deeds/metric-deeds.webp"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <div>
                <p className="font-hero-display text-2xl font-bold tabular-nums text-[var(--color-green-deep)] md:text-3xl">
                  {totalPersonal} / {MAX_DEEDS_GOAL}
                </p>
                <p className="text-xs text-[var(--color-muted)]">Good Deeds Logged</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:border-l lg:border-[var(--color-border)] lg:pl-6">
              <span className="relative h-11 w-11 shrink-0">
                <Image
                  src="/assets/good-deeds/metric-hearts.webp"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <div>
                <p className="font-hero-display text-2xl font-bold tabular-nums text-[var(--color-green-deep)] md:text-3xl">
                  {unlockedCount} / {DEED_MILESTONE_BADGES.length}
                </p>
                <p className="text-xs text-[var(--color-muted)]">Kind Badges Lit</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:border-l lg:border-[var(--color-border)] lg:pl-6">
              <span className="relative h-11 w-11 shrink-0">
                <Image
                  src="/assets/good-deeds/metric-countries.webp"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <div>
                <p className="font-hero-display text-2xl font-bold tabular-nums text-[var(--color-green-deep)] md:text-3xl">
                  {KINDNESS_CATEGORIES.length}
                </p>
                <p className="text-xs text-[var(--color-muted)]">Kindness Paths</p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 lg:border-l lg:border-[var(--color-border)] lg:pl-6">
              <span className="relative h-11 w-11 shrink-0">
                <Image
                  src="/assets/good-deeds/metric-days.webp"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <div>
                <p
                  suppressHydrationWarning
                  className="font-hero-display text-2xl font-bold tabular-nums text-[var(--color-green-deep)] md:text-3xl"
                >
                  {daysToChristmas}
                </p>
                <p className="text-xs text-[var(--color-muted)]">Days to Christmas</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Choose a Good Deed + Suggestions + Track Your Kindness Journey (right in primary flow matching mockup) */}
      <section className="pb-16">
        <div className="atlas-container space-y-8">
          <div className="rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm md:p-8">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-hero-display text-3xl font-semibold text-[var(--color-green-deep)] md:text-4xl">
                  Choose a Good Deed
                </h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  Pick a kind act and make someone&apos;s day brighter!
                </p>
              </div>
              <button
                type="button"
                onClick={() => openLogDialog("", activeCategory)}
                className="btn-wonder-secondary min-h-11 px-4 text-xs font-semibold"
              >
                + Log Custom Deed
              </button>
            </div>

            <StaggerChildren
              stagger={0.07}
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {KINDNESS_CATEGORIES.map((cat) => {
                const miniSrc = CATEGORY_MINI_ICON[cat.id];
                const FallbackIcon = CATEGORY_ICON[cat.id];
                const isSelected = cat.id === activeCategory;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    aria-pressed={isSelected}
                    className={`group flex cursor-pointer flex-col justify-between rounded-[var(--radius-card)] border p-5 text-left transition-all ${
                      isSelected
                        ? "border-[var(--color-red)] bg-[var(--color-surface-warm)] shadow-xs"
                        : "border-[var(--color-border)] bg-[var(--color-surface-warm)]/45 hover:border-[var(--color-green)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3">
                        {miniSrc ? (
                          <span className="relative h-9 w-9 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-115 group-hover:-rotate-6">
                            <Image
                              src={miniSrc}
                              alt=""
                              fill
                              sizes="36px"
                              className="object-contain"
                            />
                          </span>
                        ) : (
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-green-soft)] text-[var(--color-green)]">
                            <FallbackIcon className="h-4 w-4" aria-hidden="true" />
                          </span>
                        )}
                        <h3 className="font-display text-xl font-semibold text-[var(--color-green-deep)]">
                          {cat.title}
                        </h3>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                        {cat.description}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-[var(--color-red)]">
                      {isSelected ? "Showing ideas below" : "View suggestions"}
                    </span>
                  </button>
                );
              })}
            </StaggerChildren>
          </div>

          <div className="wonder-card bg-[var(--color-surface-warm)] p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-border)] pb-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                  Category Suggestions
                </p>
                <h3 className="font-display text-3xl text-[var(--color-green)]">
                  {selectedCat.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => openLogDialog("", selectedCat.id)}
                className="btn-wonder-secondary min-h-11 px-4 text-xs font-semibold"
              >
                Log Custom Deed
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
              {selectedCat.suggestions.map((suggestion) => (
                <div
                  key={suggestion}
                  className="flex flex-col justify-between gap-4 rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4"
                >
                  <p className="text-sm leading-relaxed text-[var(--color-ink)]">
                    {suggestion}
                  </p>
                  <button
                    type="button"
                    onClick={() => recordDeed(suggestion, selectedCat.id)}
                    className="btn-wonder-primary inline-flex min-h-11 items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    I Did This
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Kindness Journey Banner matching Good Deeds mockup */}
          <div className="flex flex-col items-center justify-between gap-5 rounded-[var(--radius-feature)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-6 py-5 shadow-xs sm:flex-row">
            <div className="flex items-center gap-4">
              <FloatingIllustration
                distance={4}
                duration={3.9}
                rotate={-2.5}
                className="relative h-14 w-14 shrink-0"
              >
                <Image
                  src="/assets/decorations/gd-gift-left.webp"
                  alt=""
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </FloatingIllustration>
              <div>
                <h3 className="font-display text-2xl font-semibold text-[var(--color-green-deep)]">
                  Track Your Kindness Journey
                </h3>
                <p className="text-sm text-[var(--color-muted)]">
                  See your Elf Rank, achievement badges, and Wonderland XP on
                  your device passport.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/journey"
                className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 whitespace-nowrap px-6 py-2.5 text-sm font-semibold"
              >
                <span>View My Journey</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <FloatingIllustration
                distance={4}
                duration={4.2}
                delay={0.3}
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

      {/* Personal Progress Tracker & Ornament Achievements */}
      <section
        id="kindness-progress"
        className="border-y border-[var(--color-border)] bg-[var(--color-surface-warm)] py-14"
      >
        <div className="atlas-container space-y-8">
          <div className="wonder-card p-6 md:p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                  Your Device Progress
                </p>
                <h2 className="mt-1 font-display text-3xl text-[var(--color-green)] md:text-4xl">
                  Personal Kindness Meter: {totalPersonal} / {MAX_DEEDS_GOAL}
                </h2>
                <p className="mt-1 text-sm text-[var(--color-muted)]">
                  {getDeedFeedback(Math.min(totalPersonal, MAX_DEEDS_GOAL))}
                </p>
              </div>
              {celebrating ? (
                <span
                  role="status"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-green-soft)] px-4 py-2 text-xs font-semibold text-[var(--color-green)]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Ornament brightened!
                </span>
              ) : null}
            </div>

            <div
              role="progressbar"
              aria-valuenow={Math.min(totalPersonal, MAX_DEEDS_GOAL)}
              aria-valuemin={0}
              aria-valuemax={MAX_DEEDS_GOAL}
              aria-label="Personal kindness deeds progress bar"
              className="mt-5 h-3.5 w-full overflow-hidden rounded-full border border-[var(--color-border-strong)] bg-[var(--color-page)]"
            >
              <div
                className="h-full rounded-full bg-[var(--color-green)] transition-[width] duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {DEED_MILESTONE_BADGES.map((badge) => {
                const unlocked = totalPersonal >= badge.count;
                return (
                  <div
                    key={badge.count}
                    className={`rounded-[var(--radius-input)] border p-4 transition-colors ${
                      unlocked
                        ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                        : "border-[var(--color-border)] bg-[var(--color-page)] text-[var(--color-muted)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <Award
                        className={`h-5 w-5 ${
                          unlocked ? "text-[var(--color-red)]" : "opacity-40"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-xs font-semibold tabular-nums">
                        {badge.count} deeds
                      </span>
                    </div>
                    <p className="mt-2 font-display text-xl">{badge.title}</p>
                    <p className="mt-0.5 text-xs opacity-85">{badge.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Personal Journey History */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-16">
        <div className="atlas-container space-y-6">
          <SectionHeading
            eyebrow="Personal Journey History"
            title="Deeds Logged on This Device"
            description="All logged kindness entries stay privately in local browser storage."
            action={
              <button
                type="button"
                onClick={() => openLogDialog()}
                className="btn-wonder-primary min-h-11 px-5 text-sm font-semibold"
              >
                + Log a Good Deed
              </button>
            }
          />

          {entries.length === 0 ? (
            <EmptyState
              icon={<HeartHandshake className="h-6 w-6" aria-hidden="true" />}
              title="No custom entries logged in your journal yet"
              description="Tap 'I Did This' on any kindness suggestion above or log your own act of warmth to start your personal journal."
              action={
                <button
                  type="button"
                  onClick={() => openLogDialog()}
                  className="btn-wonder-primary min-h-11 px-5 text-sm font-semibold"
                >
                  Log Your First Entry
                </button>
              }
            />
          ) : (
            <div className="divide-y divide-[var(--color-border)] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              {entries.map((entry) => (
                <article
                  key={entry.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--color-green-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-green)]">
                        {KINDNESS_CATEGORIES.find((c) => c.id === entry.category)
                          ?.title ?? entry.category}
                      </span>
                      <span className="text-xs text-[var(--color-muted)]">
                        {entry.completedAt}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[var(--color-green)]">
                      {entry.title}
                    </h3>
                    {entry.note ? (
                      <p className="text-sm text-[var(--color-muted)]">
                        {entry.note}
                      </p>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEntry(entry.id)}
                    aria-label={`Remove ${entry.title}`}
                    className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-strong)] text-[var(--color-danger)] hover:border-[var(--color-danger)] hover:bg-[var(--color-red-soft)]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Log a Good Deed"
        description="Recorded privately on this device toward your winter kindness progress."
        maxWidthClass="max-w-lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor={titleId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
            >
              What Kindness Did You Do?
            </label>
            <input
              id={titleId}
              type="text"
              maxLength={80}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Shoveled a snowy walkway for a neighbor"
              className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]">
                Category
              </span>
              <select
                value={activeCategory}
                onChange={(e) =>
                  setActiveCategory(e.target.value as KindnessCategoryId)
                }
                aria-label="Kindness category"
                className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3 py-2 text-sm text-[var(--color-ink)]"
              >
                {KINDNESS_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={dateId}
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
              >
                Date
              </label>
              <input
                id={dateId}
                type="date"
                value={completedAt}
                onChange={(e) => setCompletedAt(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3 py-2 text-sm text-[var(--color-ink)]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={noteId}
              className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-green)]"
            >
              Optional Note
            </label>
            <textarea
              id={noteId}
              rows={2}
              maxLength={140}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="How did it brighten someone's day?"
              className="mt-1.5 w-full rounded-[var(--radius-input)] border border-[var(--color-border-strong)] bg-[var(--color-page)] px-3.5 py-2 text-sm text-[var(--color-ink)]"
            />
          </div>

          {formError ? (
            <p role="alert" className="text-xs font-medium text-[var(--color-danger)]">
              {formError}
            </p>
          ) : null}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className="btn-wonder-secondary min-h-11 px-4 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-wonder-primary min-h-11 px-5 py-2 text-sm font-semibold"
            >
              Save Deed
            </button>
          </div>
        </form>
      </Dialog>
    </div>
  );
}
