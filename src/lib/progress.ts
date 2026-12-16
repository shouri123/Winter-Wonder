export type BadgeId =
  | "little-explorer"
  | "history-detective"
  | "world-traveler"
  | "santas-helper"
  | "mystery-solver"
  | "christmas-creator"
  | "golden-bell"
  | "christmas-champion";

export interface ElfRank {
  id: string;
  title: string;
  minXp: number;
  nextXp: number | null;
}

export interface AchievementBadge {
  id: BadgeId;
  title: string;
  description: string;
  xpReward: number;
}

export interface WonderlandStation {
  id: string;
  title: string;
  href: string;
  description: string;
}

export interface ExplorerProgressState {
  xp: number;
  completedActivities: string[];
  unlockedBadges: BadgeId[];
  visitedCountries: string[];
  exploredEras: string[];
  villagePresentsFound: string[];
  deliveryBestScore: number;
  mysteryChapterSolved: number;
  savedGlobesCount: number;
}

export interface ProgressTransitionResult {
  next: ExplorerProgressState;
  addedXp: number;
  newlyUnlocked: AchievementBadge[];
}

export const EXPLORER_PROGRESS_STORAGE_KEY = "ww:explorer-progress";

export const ELF_RANKS: readonly ElfRank[] = [
  { id: "snowflake-scout", title: "Snowflake Scout", minXp: 0, nextXp: 100 },
  {
    id: "workshop-apprentice",
    title: "Workshop Apprentice",
    minXp: 100,
    nextXp: 250,
  },
  { id: "sleigh-navigator", title: "Sleigh Navigator", minXp: 250, nextXp: 450 },
  { id: "master-toymaker", title: "Master Toymaker", minXp: 450, nextXp: 700 },
  {
    id: "north-pole-legend",
    title: "North Pole Legend",
    minXp: 700,
    nextXp: null,
  },
];

export const ACHIEVEMENT_BADGES: readonly AchievementBadge[] = [
  {
    id: "little-explorer",
    title: "Little Explorer",
    description: "Complete 5 Wonderland stations or activities.",
    xpReward: 30,
  },
  {
    id: "history-detective",
    title: "History Detective",
    description: "Explore all 5 Christmas history eras or pass History Trivia.",
    xpReward: 40,
  },
  {
    id: "world-traveler",
    title: "World Traveler",
    description: "Collect passport stamps from all 6 countries Around the World.",
    xpReward: 40,
  },
  {
    id: "santas-helper",
    title: "Santa's Helper",
    description: "Deliver at least 8 gifts in a single Santa's Delivery Mission run.",
    xpReward: 50,
  },
  {
    id: "mystery-solver",
    title: "Mystery Solver",
    description: "Solve all 3 chapters of Santa's Mystery.",
    xpReward: 60,
  },
  {
    id: "christmas-creator",
    title: "Christmas Creator",
    description: "Save or export a custom Snow Globe or Christmas Card.",
    xpReward: 40,
  },
  {
    id: "golden-bell",
    title: "Golden Bell",
    description: "Find all 5 hidden presents in Santa's Village.",
    xpReward: 50,
  },
  {
    id: "christmas-champion",
    title: "Christmas Champion",
    description: "Unlock all 7 other Wonderland achievement badges.",
    xpReward: 100,
  },
];

export const WONDERLAND_STATIONS: readonly WonderlandStation[] = [
  {
    id: "village",
    title: "Santa's Village",
    href: "/village",
    description:
      "Explore the 7 North Pole buildings and find today's 5 hidden presents.",
  },
  {
    id: "arcade",
    title: "Christmas Games Arcade",
    href: "/arcade",
    description:
      "Play Santa's Delivery Mission, Santa's Mystery, Gift Catcher, Memory Match, and Trivia.",
  },
  {
    id: "history",
    title: "Christmas History",
    href: "/history",
    description:
      "Journey through 5 Christmas eras and the 5-stage Evolution of Santa Claus.",
  },
  {
    id: "around-the-world",
    title: "Christmas Around the World",
    href: "/around-the-world",
    description:
      "Visit 6 countries on the Winter Atlas and stamp your Explorer Passport.",
  },
  {
    id: "create",
    title: "Create Studio",
    href: "/create",
    description:
      "Craft a custom Snow Globe, design holiday cards, and warm up by the hearth.",
  },
  {
    id: "wish-list",
    title: "Christmas Wish List",
    href: "/wish-list",
    description: "Organize thoughtful holiday wishes and keepsake gift ideas.",
  },
  {
    id: "letters",
    title: "Letters to Santa",
    href: "/letters",
    description:
      "Compose a keepsake letter on seasonal stationery with a wax seal.",
  },
];

const BADGE_MAP = new Map<BadgeId, AchievementBadge>(
  ACHIEVEMENT_BADGES.map((badge) => [badge.id, badge])
);

const NON_CHAMPION_BADGE_IDS: readonly BadgeId[] = ACHIEVEMENT_BADGES.filter(
  (badge) => badge.id !== "christmas-champion"
).map((badge) => badge.id);

function isBadgeId(value: unknown): value is BadgeId {
  return typeof value === "string" && BADGE_MAP.has(value as BadgeId);
}

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

function isNonNegativeNumber(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function normalizeXpGain(xpGain: number): number {
  if (!Number.isFinite(xpGain) || xpGain <= 0) {
    return 0;
  }
  return Math.floor(xpGain);
}

/** Creates a fresh explorer progression state at 0 XP. */
export function createDefaultProgress(): ExplorerProgressState {
  return {
    xp: 0,
    completedActivities: [],
    unlockedBadges: [],
    visitedCountries: [],
    exploredEras: [],
    villagePresentsFound: [],
    deliveryBestScore: 0,
    mysteryChapterSolved: 0,
    savedGlobesCount: 0,
  };
}

/** Runtime validator for persisted explorer progress in localStorage. */
export function isExplorerProgressState(
  v: unknown
): v is ExplorerProgressState {
  if (v === null || typeof v !== "object" || Array.isArray(v)) {
    return false;
  }

  const candidate = v as Record<string, unknown>;
  return (
    isNonNegativeNumber(candidate.xp) &&
    isStringArray(candidate.completedActivities) &&
    Array.isArray(candidate.unlockedBadges) &&
    candidate.unlockedBadges.every(isBadgeId) &&
    isStringArray(candidate.visitedCountries) &&
    isStringArray(candidate.exploredEras) &&
    isStringArray(candidate.villagePresentsFound) &&
    isNonNegativeNumber(candidate.deliveryBestScore) &&
    isNonNegativeNumber(candidate.mysteryChapterSolved) &&
    isNonNegativeNumber(candidate.savedGlobesCount)
  );
}

/** Resolves the current Elf Rank tier for a given XP total. */
export function getElfRank(xp: number): ElfRank {
  const safeXp = Number.isFinite(xp) && xp > 0 ? xp : 0;
  for (let i = ELF_RANKS.length - 1; i >= 0; i -= 1) {
    const tier = ELF_RANKS[i];
    if (safeXp >= tier.minXp) {
      return tier;
    }
  }
  return ELF_RANKS[0];
}

function awardBadges(
  state: ExplorerProgressState,
  candidateIds: readonly BadgeId[],
  baseAddedXp: number
): ProgressTransitionResult {
  const unlockedSet = new Set<BadgeId>(state.unlockedBadges);
  const unlockedBadges = [...state.unlockedBadges];
  const newlyUnlocked: AchievementBadge[] = [];
  let addedXp = baseAddedXp;

  for (const badgeId of candidateIds) {
    if (unlockedSet.has(badgeId)) continue;
    const badge = BADGE_MAP.get(badgeId);
    if (!badge) continue;
    unlockedSet.add(badgeId);
    unlockedBadges.push(badgeId);
    newlyUnlocked.push(badge);
    addedXp += badge.xpReward;
  }

  // Automatically award Christmas Champion once every other badge is unlocked.
  if (
    !unlockedSet.has("christmas-champion") &&
    NON_CHAMPION_BADGE_IDS.every((id) => unlockedSet.has(id))
  ) {
    const champion = BADGE_MAP.get("christmas-champion");
    if (champion) {
      unlockedSet.add("christmas-champion");
      unlockedBadges.push("christmas-champion");
      newlyUnlocked.push(champion);
      addedXp += champion.xpReward;
    }
  }

  return {
    next: {
      ...state,
      xp: state.xp + addedXp,
      unlockedBadges,
    },
    addedXp,
    newlyUnlocked,
  };
}

/** Unlocks a specific achievement badge directly if not already earned. */
export function unlockAchievementBadge(
  state: ExplorerProgressState,
  badgeId: BadgeId
): ProgressTransitionResult {
  if (state.unlockedBadges.includes(badgeId)) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }
  return awardBadges(state, [badgeId], 0);
}

/** Records a unique Wonderland activity completion and awards XP once. */
export function applyActivityProgress(
  state: ExplorerProgressState,
  activityId: string,
  xpGain: number
): ProgressTransitionResult {
  const trimmed = activityId.trim();
  if (!trimmed || state.completedActivities.includes(trimmed)) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }

  const nextCompleted = [...state.completedActivities, trimmed];
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    nextCompleted.length >= 5 ? ["little-explorer"] : [];

  return awardBadges(
    {
      ...state,
      completedActivities: nextCompleted,
    },
    candidates,
    baseXp
  );
}

/** Records a country stamp in Around the World and unlocks World Traveler at 6 countries. */
export function recordCountryVisit(
  state: ExplorerProgressState,
  countryId: string,
  xpGain = 15
): ProgressTransitionResult {
  const trimmed = countryId.trim();
  if (!trimmed || state.visitedCountries.includes(trimmed)) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }

  const nextCountries = [...state.visitedCountries, trimmed];
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    nextCountries.length >= 6 ? ["world-traveler"] : [];

  return awardBadges(
    {
      ...state,
      visitedCountries: nextCountries,
    },
    candidates,
    baseXp
  );
}

/** Records a Christmas History era exploration and unlocks History Detective at 5 eras. */
export function recordEraExplored(
  state: ExplorerProgressState,
  eraId: string,
  xpGain = 15
): ProgressTransitionResult {
  const trimmed = eraId.trim();
  if (!trimmed || state.exploredEras.includes(trimmed)) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }

  const nextEras = [...state.exploredEras, trimmed];
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    nextEras.length >= 5 ? ["history-detective"] : [];

  return awardBadges(
    {
      ...state,
      exploredEras: nextEras,
    },
    candidates,
    baseXp
  );
}

/** Records a hidden Santa's Village present discovery and unlocks Golden Bell at 5 presents. */
export function recordVillagePresent(
  state: ExplorerProgressState,
  presentId: string,
  xpGain = 10
): ProgressTransitionResult {
  const trimmed = presentId.trim();
  if (!trimmed || state.villagePresentsFound.includes(trimmed)) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }

  const nextPresents = [...state.villagePresentsFound, trimmed];
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    nextPresents.length >= 5 ? ["golden-bell"] : [];

  return awardBadges(
    {
      ...state,
      villagePresentsFound: nextPresents,
    },
    candidates,
    baseXp
  );
}

/** Records a completed Santa's Delivery Mission run, updating personal best and badge progress. */
export function recordDeliveryRun(
  state: ExplorerProgressState,
  score: number,
  giftsDelivered: number,
  xpGain = 40
): ProgressTransitionResult {
  const safeScore = Number.isFinite(score) && score > 0 ? Math.floor(score) : 0;
  const nextBest = Math.max(state.deliveryBestScore, safeScore);
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    giftsDelivered >= 8 ? ["santas-helper"] : [];

  return awardBadges(
    {
      ...state,
      deliveryBestScore: nextBest,
    },
    candidates,
    baseXp
  );
}

/** Records solved chapters of Santa's Mystery and unlocks Mystery Solver at chapter 3. */
export function recordMysteryChapter(
  state: ExplorerProgressState,
  chapter: number,
  xpGain = 20
): ProgressTransitionResult {
  const normalized = Number.isFinite(chapter) ? Math.floor(chapter) : 0;
  if (normalized < 1 || normalized <= state.mysteryChapterSolved) {
    return { next: state, addedXp: 0, newlyUnlocked: [] };
  }

  const nextChapter = Math.min(3, Math.max(state.mysteryChapterSolved, normalized));
  const baseXp = normalizeXpGain(xpGain);
  const candidates: BadgeId[] =
    nextChapter >= 3 ? ["mystery-solver"] : [];

  return awardBadges(
    {
      ...state,
      mysteryChapterSolved: nextChapter,
    },
    candidates,
    baseXp
  );
}

/** Records a saved Snow Globe, awarding first-creation XP and the Christmas Creator badge. */
export function recordSnowGlobeSaved(
  state: ExplorerProgressState,
  xpGain = 40
): ProgressTransitionResult {
  const isFirstSave = state.savedGlobesCount === 0;
  const baseXp = isFirstSave ? normalizeXpGain(xpGain) : 0;
  const candidates: BadgeId[] = ["christmas-creator"];

  return awardBadges(
    {
      ...state,
      savedGlobesCount: state.savedGlobesCount + 1,
    },
    candidates,
    baseXp
  );
}

