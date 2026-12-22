"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Gamepad2,
  Gift,
  KeyRound,
  Send,
  Sparkles,
  Trophy,
} from "lucide-react";
import { PageHero } from "@/components/christmas/PageHero";
import { SectionHeading } from "@/components/christmas/SectionHeading";
import {
  FloatingIllustration,
  RevealOnScroll,
} from "@/components/christmas/MotionPrimitives";
import { DeliveryMissionGame } from "@/features/arcade/DeliveryMissionGame";
import { SantasMysteryGame } from "@/features/arcade/SantasMysteryGame";
import { HistoryTriviaGame } from "@/features/arcade/HistoryTriviaGame";
import {
  OrnamentMemoryMatch,
  StarlightGiftCatcher,
} from "@/features/arcade/ClassicParlourGames";
import { useWonderlandProgress } from "@/features/progress/WonderlandProgressProvider";

export type ArcadeGameId =
  | "delivery"
  | "mystery"
  | "catcher"
  | "memory"
  | "trivia";

export type ArcadeCategoryId =
  | "all"
  | "missions"
  | "puzzles"
  | "classics"
  | "trivia";

interface ArcadeGameMeta {
  id: ArcadeGameId;
  category: Exclude<ArcadeCategoryId, "all">;
  categoryLabel: string;
  title: string;
  tagline: string;
  rewardLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ARCADE_CATEGORIES: ReadonlyArray<{
  id: ArcadeCategoryId;
  label: string;
}> = [
  { id: "all", label: "All Games" },
  { id: "missions", label: "Santa's Missions" },
  { id: "puzzles", label: "Puzzle Games" },
  { id: "classics", label: "Classic & Memory" },
  { id: "trivia", label: "Trivia" },
];

const ARCADE_GAMES: readonly ArcadeGameMeta[] = [
  {
    id: "delivery",
    category: "missions",
    categoryLabel: "Santa's Missions",
    title: "Santa's Delivery Mission",
    tagline: "Canvas 2D rooftop sleigh run with chimney drops & crosswind shields.",
    rewardLabel: "Santa's Helper badge (8+ gifts)",
    icon: Send,
  },
  {
    id: "mystery",
    category: "puzzles",
    categoryLabel: "Puzzle Games",
    title: "Santa's Mystery",
    tagline: "3-chapter North Pole clue & cipher story leading to the Secret Room.",
    rewardLabel: "Mystery Solver badge (+60 XP)",
    icon: KeyRound,
  },
  {
    id: "catcher",
    category: "classics",
    categoryLabel: "Classic & Memory",
    title: "Starlight Gift Catcher",
    tagline: "Catch glowing workshop parcels before the 20-second clock winds down.",
    rewardLabel: "+15 XP round bonus",
    icon: Gift,
  },
  {
    id: "memory",
    category: "classics",
    categoryLabel: "Classic & Memory",
    title: "Nordic Ornament Memory Match",
    tagline: "Pair all 4 carved wooden ornaments in the parlour matching grid.",
    rewardLabel: "+15 XP match bonus",
    icon: Sparkles,
  },
  {
    id: "trivia",
    category: "trivia",
    categoryLabel: "Trivia",
    title: "Christmas History Trivia",
    tagline: "5-question quiz across Christmas timelines & global customs.",
    rewardLabel: "History Detective (4/5+)",
    icon: BookOpen,
  },
];

function parseGameParam(value: string | null): ArcadeGameId | null {
  switch (value) {
    case "delivery":
    case "mystery":
    case "catcher":
    case "memory":
    case "trivia":
      return value;
    default:
      return null;
  }
}

export function ArcadeHub() {
  const searchParams = useSearchParams();
  const deepLinkedGame = parseGameParam(searchParams.get("game"));
  const { progress, rank, completeActivity } = useWonderlandProgress();

  const [selectionState, setSelectionState] = useState<{
    paramKey: ArcadeGameId | null;
    game: ArcadeGameId;
    category: ArcadeCategoryId;
  }>({
    paramKey: deepLinkedGame,
    game: deepLinkedGame ?? "delivery",
    category: "all",
  });

  const activeCategory: ArcadeCategoryId =
    selectionState.paramKey === deepLinkedGame
      ? selectionState.category
      : "all";
  const selectedGame: ArcadeGameId =
    selectionState.paramKey === deepLinkedGame
      ? selectionState.game
      : deepLinkedGame ?? selectionState.game;

  const visibleGames =
    activeCategory === "all"
      ? ARCADE_GAMES
      : ARCADE_GAMES.filter((game) => game.category === activeCategory);

  const handleSelectCategory = (categoryId: ArcadeCategoryId) => {
    let nextGame = selectedGame;
    if (categoryId !== "all") {
      const firstInCategory = ARCADE_GAMES.find(
        (game) => game.category === categoryId
      );
      if (firstInCategory) {
        const currentMeta = ARCADE_GAMES.find((g) => g.id === selectedGame);
        if (!currentMeta || currentMeta.category !== categoryId) {
          nextGame = firstInCategory.id;
        }
      }
    }
    setSelectionState({
      paramKey: deepLinkedGame,
      game: nextGame,
      category: categoryId,
    });
  };

  return (
    <div className="bg-[var(--color-page)] text-[var(--color-ink)]">
      <PageHero
        eyebrow="North Pole Games Parlour"
        title="Christmas Games"
        accentWord="Arcade"
        description="Fly Santa's rooftop sleigh mission, solve the three-chapter workshop mystery, play classic parlour games, and earn explorer badges."
        imageSrc="/assets/track-santa/santa-sleigh.webp"
        imageAlt="Santa Claus soaring inside his crimson sleigh pulled by four reindeer"
        imageAspectClass="aspect-[16/9]"
        imageClassName="object-contain bg-[var(--color-surface-warm)] p-4 drop-shadow-[0_14px_22px_rgba(41,39,33,0.16)]"
        badge={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1 font-mono text-xs font-semibold tabular-nums text-[var(--color-green)]">
            <Trophy className="h-3.5 w-3.5 text-[var(--color-gold)]" aria-hidden="true" />
            {progress.xp} XP · {rank.title}
          </span>
        }
        actions={
          <Link
            href="/journey"
            className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
          >
            <span>View Explorer Badges</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      <section className="py-12 md:py-16">
        <div className="atlas-container space-y-8">
          <RevealOnScroll className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Choose Your Challenge"
              title="Play & Earn Wonderland XP"
              description="Filter by game category or pick any arcade cabinet below. Your personal bests and badges save locally to My Christmas Journey."
            />
            <FloatingIllustration
              distance={6}
              duration={4}
              className="hidden h-14 w-28 shrink-0 sm:block"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-14 w-28 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-warm)] text-xs font-semibold text-[var(--color-green)] shadow-xs"
              >
                <Gamepad2 className="mr-1.5 h-4 w-4 text-[var(--color-red)]" />
                5 Games
              </span>
            </FloatingIllustration>
          </RevealOnScroll>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Arcade game categories"
            className="flex flex-wrap gap-2.5"
          >
            {ARCADE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category.id)}
                  className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "border-[var(--color-red)] bg-[var(--color-red)] text-white"
                      : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-green)] hover:text-[var(--color-green)]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          {/* Game Selector Cards (strictly phrasing content inside <button>) */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {visibleGames.map((game) => {
              const Icon = game.icon;
              const isActive =
                activeCategory === "classics"
                  ? game.category === "classics"
                  : selectedGame === game.id;

              return (
                <button
                  key={game.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    setSelectionState({
                      paramKey: deepLinkedGame,
                      game: game.id,
                      category:
                        activeCategory === "classics" ? "all" : activeCategory,
                    });
                  }}
                  className={`flex min-h-24 flex-col items-start justify-between gap-2 rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                    isActive
                      ? "border-[var(--color-red)] bg-[var(--color-surface-warm)] shadow-[var(--shadow-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-green)]"
                  }`}
                >
                  <span className="inline-flex w-full items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
                      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{game.categoryLabel}</span>
                    </span>
                  </span>
                  <span className="font-display text-xl leading-snug text-[var(--color-green)]">
                    {game.title}
                  </span>
                  <span className="text-xs font-medium text-[var(--color-muted)]">
                    {game.rewardLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Game Stage */}
          <div className="space-y-8">
            {activeCategory === "classics" ? (
              <>
                <StarlightGiftCatcher />
                <OrnamentMemoryMatch
                  onAllMatched={() =>
                    completeActivity("game-memory-match", 15)
                  }
                />
              </>
            ) : selectedGame === "delivery" ? (
              <DeliveryMissionGame />
            ) : selectedGame === "mystery" ? (
              <SantasMysteryGame />
            ) : selectedGame === "catcher" ? (
              <StarlightGiftCatcher />
            ) : selectedGame === "memory" ? (
              <OrnamentMemoryMatch
                onAllMatched={() => completeActivity("game-memory-match", 15)}
              />
            ) : (
              <HistoryTriviaGame />
            )}
          </div>
        </div>
      </section>

      {/* Connected Wonderland Destinations */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-surface-warm)] py-12">
        <div className="atlas-container flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-red)]">
              <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />
              Continue Your Wonderland Tour
            </p>
            <h2 className="font-display text-3xl text-[var(--color-green)]">
              Brush Up on Lore or Inspect Your Passport
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/history"
              className="btn-wonder-secondary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <span>Christmas History</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/village"
              className="btn-wonder-primary inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-semibold"
            >
              <span>Visit Santa&apos;s Village</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
