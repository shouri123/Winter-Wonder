"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  Gift,
  Globe,
  Heart,
  HeartHandshake,
  KeyRound,
  Lock,
  RotateCcw,
  Send,
  Sparkles,
  Trophy,
  Upload,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import { RevealOnScroll } from "@/components/christmas/MotionPrimitives";
import { Dialog } from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/ToastProvider";
import { useStoredState } from "@/lib/useStoredState";
import {
  DEFAULT_DEEDS_COUNT,
  MAX_DEEDS_GOAL,
  getDeedFeedback,
  getDeedProgressPercent,
  incrementDeeds,
} from "@/lib/deeds";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";
import {
  ACHIEVEMENT_BADGES,
  ELF_RANKS,
  WONDERLAND_STATIONS,
  type BadgeId,
  type ExplorerProgressState,
} from "@/lib/progress";

const BADGE_ICON: Record<
  BadgeId,
  React.ComponentType<{ className?: string }>
> = {
  "little-explorer": Compass,
  "history-detective": BookOpen,
  "world-traveler": Globe,
  "santas-helper": Send,
  "mystery-solver": KeyRound,
  "christmas-creator": Sparkles,
  "golden-bell": Bell,
  "christmas-champion": Trophy,
};

function isStationVisited(
  stationId: string,
  progress: ExplorerProgressState
): boolean {
  if (
    progress.completedActivities.some(
      (id) => id === stationId || id.startsWith(`${stationId}-`)
    )
  ) {
    return true;
  }

  switch (stationId) {
    case "village":
      return (
        progress.villagePresentsFound.length > 0 ||
        progress.completedActivities.includes("visit-village")
      );
    case "arcade":
      return (
        progress.deliveryBestScore > 0 ||
        progress.mysteryChapterSolved > 0 ||
        progress.completedActivities.some(
          (id) => id.startsWith("game-") || id === "trivia-pass"
        )
      );
    case "history":
      return progress.exploredEras.length > 0;
    case "around-the-world":
      return progress.visitedCountries.length > 0;
    case "create":
      return (
        progress.savedGlobesCount > 0 ||
        progress.completedActivities.some(
          (id) => id.startsWith("card") || id.startsWith("snow-globe")
        )
      );
    case "wish-list":
      return progress.completedActivities.includes("add-wish-item");
    case "letters":
      return progress.completedActivities.includes("write-letter");
    default:
      return false;
  }
}

const BACKUP_KEYS = [
  "ww:arcade-best",
  "ww:card-draft",
  "ww:explorer-progress",
  "ww:good-deeds",
  "ww:good-deeds-log",
  "ww:holiday-reminder",
  "ww:memories",
  "ww:quiz-result",
  "ww:santa-letters",
  "ww:santa-reminder",
  "ww:saved-picks",
  "ww:saved-snow-globes",
  "ww:snow-enabled",
  "ww:wish-draft",
  "ww:wishlist",
] as const;

export function JourneyExperience() {
  const { progress, rank, resetProgress } = useWonderlandProgress();
  const [resetDialogOpen, setResetDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();
  const [deeds, setDeeds] = useStoredState<number>(
    "ww:good-deeds",
    DEFAULT_DEEDS_COUNT,
    (v): v is number =>
      typeof v === "number" && Number.isFinite(v) && v >= 0 && v <= MAX_DEEDS_GOAL
  );

  const handleLogJourneyDeed = () => {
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
  const deedProgressPct = getDeedProgressPercent(deeds);
  const deedFeedback = getDeedFeedback(deeds);

  const foundPresentsCount = Math.min(5, progress.villagePresentsFound.length);
  const dailyChallengePercent = Math.round((foundPresentsCount / 5) * 100);

  const tierSpan =
    rank.nextXp !== null ? Math.max(1, rank.nextXp - rank.minXp) : 1;
  const tierProgress =
    rank.nextXp !== null
      ? Math.min(
          100,
          Math.max(
            0,
            Math.round(((progress.xp - rank.minXp) / tierSpan) * 100)
          )
        )
      : 100;
  const xpToNextRank =
    rank.nextXp !== null ? Math.max(0, rank.nextXp - progress.xp) : 0;

  const visitedStationsCount = WONDERLAND_STATIONS.filter((station) =>
    isStationVisited(station.id, progress)
  ).length;

  const handleConfirmReset = () => {
    resetProgress();
    setResetDialogOpen(false);
  };

  const handleExportBackup = () => {
    try {
      const data: Record<string, string> = {};
      for (const key of BACKUP_KEYS) {
        const val = window.localStorage.getItem(key);
        if (val !== null) {
          data[key] = val;
        }
      }
      const payload = JSON.stringify(
        {
          app: "winter-wonder",
          version: 1,
          exportedAt: new Date().toISOString(),
          data,
        },
        null,
        2
      );
      const blob = new Blob([payload], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `winter-wonder-backup-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
      showToast({
        title: "Backup downloaded",
        message: "Saved your Winter Wonder data as a JSON file.",
        tone: "success",
      });
    } catch {
      showToast({
        title: "Backup failed",
        message: "Could not read browser storage on this device.",
        tone: "error",
      });
    }
  };

  const handleImportBackup = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast({
        title: "Backup file too large",
        message: "Please choose a Winter Wonder backup under 2 MB.",
        tone: "error",
      });
      return;
    }

    try {
      const parsed = JSON.parse(await file.text()) as {
        app?: unknown;
        data?: unknown;
      };
      if (
        !parsed ||
        typeof parsed !== "object" ||
        parsed.app !== "winter-wonder" ||
        !parsed.data ||
        typeof parsed.data !== "object" ||
        Array.isArray(parsed.data)
      ) {
        throw new Error("Invalid backup format");
      }

      const allowed = new Set<string>(BACKUP_KEYS);
      const entries = Object.entries(parsed.data as Record<string, unknown>);
      let restored = 0;
      for (const [key, value] of entries) {
        if (!allowed.has(key) || typeof value !== "string") continue;
        // Confirm stored JSON payload parses cleanly before overwriting.
        JSON.parse(value);
        window.localStorage.setItem(key, value);
        restored += 1;
      }

      window.dispatchEvent(new Event("ww:local-storage-change"));
      showToast({
        title: restored > 0 ? "Backup restored" : "No compatible keys found",
        message:
          restored > 0
            ? `Restored ${restored} saved Winter Wonder entries. Refreshing view...`
            : "This backup contained no saved Winter Wonder entries.",
        tone: restored > 0 ? "success" : "info",
      });
      if (restored > 0) {
        window.setTimeout(() => window.location.reload(), 650);
      }
    } catch {
      showToast({
        title: "Could not restore backup",
        message: "Please select a valid JSON backup exported from Winter Wonder.",
        tone: "error",
      });
    }
  };

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="North Pole Explorer Passport"
        title="My Christmas"
        accentWord="Journey"
        description="Track your Elf Rank, Wonderland XP, achievement badges, and Today's Christmas Challenge. Everything here is saved privately on this device alongside your keepsakes."
        imageSrc="/images/wonderland/hero-snowglobe.webp"
        imageAlt="Illustrated snowy North Pole globe gleaming beneath evergreen branches"
        imageAspectClass="aspect-[4/3]"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold)]/50 bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-green)]">
            <Sparkles
              className="h-3.5 w-3.5 text-[var(--color-gold)]"
              aria-hidden="true"
            />
            <span>{rank.title}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{progress.xp} XP</span>
          </span>
        }
        actions={
          <>
            <Link
              href="/village"
              className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-6 py-3 text-sm font-semibold"
            >
              <Gift className="h-4 w-4" aria-hidden="true" />
              Explore Santa&apos;s Village
            </Link>
            <a
              href="#badges"
              className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-5 py-3 text-sm font-semibold"
            >
              <Award className="h-4 w-4" aria-hidden="true" />
              View Badges ({progress.unlockedBadges.length}/
              {ACHIEVEMENT_BADGES.length})
            </a>
          </>
        }
      />

      {/* Elf Rank & Today's Christmas Challenge */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface-warm)] py-14 md:py-16">
        <div className="atlas-container grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Rank & XP Progression Card */}
          <div className="wonder-card flex flex-col justify-between p-6 md:p-8 lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                    Current Elf Rank
                  </p>
                  <h2 className="mt-1 font-display text-3xl text-[var(--color-green)] md:text-4xl">
                    {rank.title}
                  </h2>
                </div>
                <div className="rounded-[var(--radius-input)] border border-[var(--color-border)] bg-[var(--color-surface-warm)] px-4 py-2 text-right">
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    Total Explorer XP
                  </p>
                  <p className="font-mono text-2xl font-medium tabular-nums text-[var(--color-green)]">
                    {progress.xp} XP
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-[var(--color-muted)]">
                  <span>
                    {rank.nextXp !== null
                      ? `${xpToNextRank} XP to next rank`
                      : "Highest North Pole rank achieved"}
                  </span>
                  <span className="font-mono tabular-nums">
                    {tierProgress}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Progress toward next Elf Rank"
                  aria-valuenow={tierProgress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  className="h-3 w-full overflow-hidden rounded-full bg-[var(--color-border)]"
                >
                  <div
                    className="h-full rounded-full bg-[var(--color-green)] transition-all duration-300"
                    style={{ width: `${tierProgress}%` }}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-5">
                {ELF_RANKS.map((tier) => {
                  const isReached = progress.xp >= tier.minXp;
                  const isCurrent = tier.id === rank.id;
                  return (
                    <div
                      key={tier.id}
                      className={`rounded-[var(--radius-tight)] border px-3 py-2.5 text-left transition-colors ${
                        isCurrent
                          ? "border-[var(--color-red)] bg-[var(--color-red-soft)]/60"
                          : isReached
                            ? "border-[var(--color-green)]/30 bg-[var(--color-green-soft)]/70"
                            : "border-[var(--color-border)] bg-[var(--color-page)]"
                      }`}
                    >
                      <p className="font-mono text-[11px] font-medium tabular-nums text-[var(--color-muted)]">
                        {tier.minXp} XP
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[var(--color-ink)]">
                        {tier.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--color-border)] pt-5 sm:grid-cols-4">
              <div>
                <p className="text-xs text-[var(--color-muted)]">Badges</p>
                <p className="font-mono text-lg font-medium tabular-nums text-[var(--color-ink)]">
                  {progress.unlockedBadges.length} / {ACHIEVEMENT_BADGES.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">Stations</p>
                <p className="font-mono text-lg font-medium tabular-nums text-[var(--color-ink)]">
                  {visitedStationsCount} / {WONDERLAND_STATIONS.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">World Stamps</p>
                <p className="font-mono text-lg font-medium tabular-nums text-[var(--color-ink)]">
                  {progress.visitedCountries.length} / 6
                </p>
              </div>
              <div>
                <p className="text-xs text-[var(--color-muted)]">
                  Delivery Best
                </p>
                <p className="font-mono text-lg font-medium tabular-nums text-[var(--color-ink)]">
                  {progress.deliveryBestScore}
                </p>
              </div>
            </div>
          </div>

          {/* Today's Christmas Challenge Card */}
          <div className="wonder-card flex flex-col justify-between p-6 md:p-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-red-soft)] px-3 py-1 text-xs font-semibold text-[var(--color-red)]">
                  <Gift className="h-3.5 w-3.5" aria-hidden="true" />
                  Today&apos;s Christmas Challenge
                </span>
                <span className="font-mono text-sm font-medium tabular-nums text-[var(--color-green)]">
                  {foundPresentsCount} / 5
                </span>
              </div>

              <h2 className="font-display text-3xl text-[var(--color-green)]">
                Hidden Village Presents
              </h2>

              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Five wrapped keepsake presents are tucked around Santa&apos;s
                Village. Spot all five to earn bonus XP and unlock the Golden
                Bell badge.
              </p>

              <div
                role="progressbar"
                aria-label="Today's Christmas Challenge progress"
                aria-valuenow={foundPresentsCount}
                aria-valuemin={0}
                aria-valuemax={5}
                className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--color-red)] transition-all duration-300"
                  style={{ width: `${dailyChallengePercent}%` }}
                />
              </div>

              <div
                aria-label="Hidden presents progress slots"
                className="grid grid-cols-5 gap-2 pt-2"
              >
                {[0, 1, 2, 3, 4].map((slot) => {
                  const found = slot < foundPresentsCount;
                  return (
                    <div
                      key={slot}
                      className={`flex min-h-12 flex-col items-center justify-center rounded-[var(--radius-tight)] border text-xs font-medium ${
                        found
                          ? "border-[var(--color-green)] bg-[var(--color-green-soft)] text-[var(--color-green)]"
                          : "border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-muted)]"
                      }`}
                    >
                      {found ? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Gift className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span className="sr-only">
                        Present {slot + 1} {found ? "found" : "remaining"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-6">
              <Link
                href="/village"
                className="btn-wonder-primary inline-flex min-h-11 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-semibold"
              >
                <span>
                  {foundPresentsCount === 5
                    ? "Revisit Santa's Village"
                    : "Search Santa's Village"}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Achievement Badges */}
      <section id="badges" className="py-16 md:py-20">
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="Wonderland Honors"
            title="Achievement Badges"
            description="Complete stations, master festive mini-games, explore global traditions, and unlock all 8 North Pole badges."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENT_BADGES.map((badge) => {
              const unlocked = progress.unlockedBadges.includes(badge.id);
              const Icon = BADGE_ICON[badge.id];

              return (
                <article
                  key={badge.id}
                  className={`wonder-card flex flex-col justify-between p-5 transition-colors ${
                    unlocked
                      ? "border-[var(--color-green)]/40 bg-[var(--color-green-soft)]/55"
                      : "bg-[var(--color-surface)]"
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${
                          unlocked
                            ? "border-[var(--color-green)] bg-[var(--color-green)] text-white"
                            : "border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] text-[var(--color-muted)]"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          unlocked
                            ? "bg-[var(--color-green)] text-white"
                            : "border border-[var(--color-border)] bg-[var(--color-surface-warm)] text-[var(--color-muted)]"
                        }`}
                      >
                        {unlocked ? (
                          <>
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Unlocked
                          </>
                        ) : (
                          <>
                            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                            Locked
                          </>
                        )}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-2xl text-[var(--color-green)]">
                        {badge.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 border-t border-[var(--color-border)] pt-3 font-mono text-xs font-medium text-[var(--color-ink)]">
                    +{badge.xpReward} XP reward
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Wonderland Stations Checklist */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-16 md:py-20">
        <div className="atlas-container space-y-10">
          <SectionHeading
            eyebrow="Station Directory"
            title="Wonderland Stations Checklist"
            description="Jump directly to any Wonderland destination to continue earning XP, stamps, and seasonal keepsakes."
          />

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {WONDERLAND_STATIONS.map((station) => {
              const visited = isStationVisited(station.id, progress);

              return (
                <div
                  key={station.id}
                  className="wonder-card flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-2xl text-[var(--color-green)]">
                        {station.title}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          visited
                            ? "bg-[var(--color-green-soft)] text-[var(--color-green)]"
                            : "bg-[var(--color-page)] text-[var(--color-muted)] border border-[var(--color-border)]"
                        }`}
                      >
                        {visited ? (
                          <>
                            <CheckCircle2
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Visited
                          </>
                        ) : (
                          "Ready to explore"
                        )}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                      {station.description}
                    </p>
                  </div>

                  <Link
                    href={station.href}
                    aria-label={`Visit ${station.title}`}
                    className="btn-wonder-secondary inline-flex min-h-11 shrink-0 items-center justify-center gap-2 px-4 py-2 text-sm font-semibold"
                  >
                    <span>Visit</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Kindness Tracker Summary */}
      <section
        id="kindness-tracker"
        className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-14 md:py-16"
      >
        <RevealOnScroll className="atlas-container">
          <div className="wonder-card flex flex-col justify-between gap-6 border-[var(--color-border-strong)] bg-[var(--color-surface-warm)] p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-xl space-y-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                Kindness Tracker
              </span>
              <h2 className="font-display text-3xl text-[var(--color-green)]">
                Give the Gift of Kindness
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                {deedFeedback}
              </p>
              <div className="flex items-baseline gap-2 pt-1 tabular-nums">
                <span
                  data-testid="journey-deed-count"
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
                className="h-2.5 w-full max-w-md overflow-hidden rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]"
              >
                <div
                  className="h-full rounded-full bg-[var(--color-green)] transition-[width] duration-300"
                  style={{ width: `${deedProgressPct}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleLogJourneyDeed}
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
          </div>
        </RevealOnScroll>
      </section>

      {/* Safe Explorer Progress Reset */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-page)] py-14 md:py-16">
        <div className="atlas-container">
          <div className="wonder-card flex flex-col justify-between gap-6 p-6 md:flex-row md:items-center md:p-8">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                Device-Local Progression
              </p>
              <h2 className="font-display text-3xl text-[var(--color-green)]">
                Start a Fresh Explorer Run
              </h2>
              <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                Download a private JSON backup of your Wish List, Good Deeds,
                Letters to Santa, Snow Globes, XP, and settings—or reset only
                your Explorer Progress on this device.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleExportBackup}
                className="btn-wonder-secondary inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Export Backup
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-wonder-secondary inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold"
              >
                <Upload className="h-4 w-4" aria-hidden="true" />
                Restore Backup
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportBackup}
                className="sr-only"
                aria-label="Restore Winter Wonder JSON backup file"
              />
              <button
                type="button"
                onClick={() => setResetDialogOpen(true)}
                className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--color-danger)] bg-[var(--color-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--color-danger)] transition-colors hover:bg-[var(--color-danger)] hover:text-white"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Reset Explorer Progress
              </button>
            </div>
          </div>
        </div>
      </section>

      <Dialog
        open={resetDialogOpen}
        onClose={() => setResetDialogOpen(false)}
        title="Reset Explorer Progress"
        description="Return XP, Elf Rank, badges, and Today's Challenge progress to a fresh start."
        maxWidthClass="max-w-lg"
      >
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            This clears only your Wonderland explorer progression (
            <span className="font-mono text-xs text-[var(--color-ink)]">
              0 XP
            </span>
            , Snowflake Scout rank, and unlocked badges) stored on this browser.
            Your Wish List, Good Deeds, Letters to Santa, and saved keepsakes
            will not be deleted.
          </p>

          <div className="flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setResetDialogOpen(false)}
              className="btn-wonder-secondary inline-flex min-h-11 items-center justify-center px-5 py-2 text-sm font-semibold"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirmReset}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--color-danger)] px-5 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Confirm Reset
            </button>
          </div>
        </div>
      </Dialog>
    </div>
  );
}
