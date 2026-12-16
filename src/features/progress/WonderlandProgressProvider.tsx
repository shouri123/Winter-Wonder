"use client";

import React, { createContext, useCallback, useContext, useMemo } from "react";
import { useToast } from "@/components/ui/ToastProvider";
import { useStoredState } from "@/lib/useStoredState";
import {
  type BadgeId,
  type ElfRank,
  type ExplorerProgressState,
  type ProgressTransitionResult,
  EXPLORER_PROGRESS_STORAGE_KEY,
  applyActivityProgress,
  createDefaultProgress,
  getElfRank,
  isExplorerProgressState,
  recordCountryVisit,
  recordDeliveryRun,
  recordEraExplored,
  recordMysteryChapter,
  recordSnowGlobeSaved,
  recordVillagePresent,
  unlockAchievementBadge,
} from "@/lib/progress";

export interface WonderlandProgressContextValue {
  progress: ExplorerProgressState;
  rank: ElfRank;
  completeActivity: (
    activityId: string,
    xpGain?: number
  ) => ProgressTransitionResult;
  visitCountry: (
    countryId: string,
    xpGain?: number
  ) => ProgressTransitionResult;
  exploreEra: (eraId: string, xpGain?: number) => ProgressTransitionResult;
  findVillagePresent: (
    presentId: string,
    xpGain?: number
  ) => ProgressTransitionResult;
  recordDeliveryScore: (
    score: number,
    giftsDelivered: number,
    xpGain?: number
  ) => ProgressTransitionResult;
  solveMysteryChapter: (
    chapter: number,
    xpGain?: number
  ) => ProgressTransitionResult;
  markSnowGlobeSaved: (xpGain?: number) => ProgressTransitionResult;
  unlockBadge: (badgeId: BadgeId) => ProgressTransitionResult;
  resetProgress: () => void;
}

const DEFAULT_PROGRESS = createDefaultProgress();
const DEFAULT_RANK = getElfRank(0);

function createNoopTransitionResult(): ProgressTransitionResult {
  return {
    next: DEFAULT_PROGRESS,
    addedXp: 0,
    newlyUnlocked: [],
  };
}

const WonderlandProgressContext =
  createContext<WonderlandProgressContextValue>({
    progress: DEFAULT_PROGRESS,
    rank: DEFAULT_RANK,
    completeActivity: createNoopTransitionResult,
    visitCountry: createNoopTransitionResult,
    exploreEra: createNoopTransitionResult,
    findVillagePresent: createNoopTransitionResult,
    recordDeliveryScore: createNoopTransitionResult,
    solveMysteryChapter: createNoopTransitionResult,
    markSnowGlobeSaved: createNoopTransitionResult,
    unlockBadge: createNoopTransitionResult,
    resetProgress: () => {},
  });

export function WonderlandProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [progress, setProgress, resetStoredProgress] =
    useStoredState<ExplorerProgressState>(
      EXPLORER_PROGRESS_STORAGE_KEY,
      DEFAULT_PROGRESS,
      isExplorerProgressState
    );
  const { showToast } = useToast();

  const applyTransition = useCallback(
    (
      transition: (current: ExplorerProgressState) => ProgressTransitionResult
    ): ProgressTransitionResult => {
      // Relies on useStoredState's synchronous updater semantics so `result` is populated immediately.
      let result: ProgressTransitionResult = {
        next: DEFAULT_PROGRESS,
        addedXp: 0,
        newlyUnlocked: [],
      };

      setProgress((current) => {
        result = transition(current);
        return result.next;
      });

      if (result.newlyUnlocked.length > 0) {
        if (result.newlyUnlocked.length === 1) {
          const [badge] = result.newlyUnlocked;
          showToast({
            title: `Badge unlocked: ${badge.title}`,
            message: `+${result.addedXp} XP · ${badge.description}`,
            tone: "success",
          });
        } else {
          const titles = result.newlyUnlocked.map((b) => b.title).join(" & ");
          showToast({
            title: `Badges unlocked: ${titles}`,
            message: `+${result.addedXp} XP earned on your Christmas Journey.`,
            tone: "success",
          });
        }
      }

      return result;
    },
    [setProgress, showToast]
  );

  const completeActivity = useCallback(
    (activityId: string, xpGain = 15) =>
      applyTransition((current) =>
        applyActivityProgress(current, activityId, xpGain)
      ),
    [applyTransition]
  );

  const visitCountry = useCallback(
    (countryId: string, xpGain = 15) =>
      applyTransition((current) =>
        recordCountryVisit(current, countryId, xpGain)
      ),
    [applyTransition]
  );

  const exploreEra = useCallback(
    (eraId: string, xpGain = 15) =>
      applyTransition((current) => recordEraExplored(current, eraId, xpGain)),
    [applyTransition]
  );

  const findVillagePresent = useCallback(
    (presentId: string, xpGain = 10) =>
      applyTransition((current) =>
        recordVillagePresent(current, presentId, xpGain)
      ),
    [applyTransition]
  );

  const recordDeliveryScore = useCallback(
    (score: number, giftsDelivered: number, xpGain = 40) =>
      applyTransition((current) =>
        recordDeliveryRun(current, score, giftsDelivered, xpGain)
      ),
    [applyTransition]
  );

  const solveMysteryChapter = useCallback(
    (chapter: number, xpGain = 20) =>
      applyTransition((current) =>
        recordMysteryChapter(current, chapter, xpGain)
      ),
    [applyTransition]
  );

  const markSnowGlobeSaved = useCallback(
    (xpGain = 40) =>
      applyTransition((current) => recordSnowGlobeSaved(current, xpGain)),
    [applyTransition]
  );

  const unlockBadge = useCallback(
    (badgeId: BadgeId) =>
      applyTransition((current) => unlockAchievementBadge(current, badgeId)),
    [applyTransition]
  );

  const resetProgress = useCallback(() => {
    resetStoredProgress();
    showToast({
      title: "Explorer progress reset",
      message: "XP and badges cleared; your saved keepsakes remain intact.",
      tone: "info",
    });
  }, [resetStoredProgress, showToast]);

  const rank = useMemo(() => getElfRank(progress.xp), [progress.xp]);

  const value = useMemo<WonderlandProgressContextValue>(
    () => ({
      progress,
      rank,
      completeActivity,
      visitCountry,
      exploreEra,
      findVillagePresent,
      recordDeliveryScore,
      solveMysteryChapter,
      markSnowGlobeSaved,
      unlockBadge,
      resetProgress,
    }),
    [
      progress,
      rank,
      completeActivity,
      visitCountry,
      exploreEra,
      findVillagePresent,
      recordDeliveryScore,
      solveMysteryChapter,
      markSnowGlobeSaved,
      unlockBadge,
      resetProgress,
    ]
  );

  return (
    <WonderlandProgressContext.Provider value={value}>
      {children}
    </WonderlandProgressContext.Provider>
  );
}

/** Accesses shared Wonderland explorer progression, or safe defaults outside the provider. */
export function useWonderlandProgress(): WonderlandProgressContextValue {
  return useContext(WonderlandProgressContext);
}

