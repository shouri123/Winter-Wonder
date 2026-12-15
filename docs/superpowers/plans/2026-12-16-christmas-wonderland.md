# Interactive Christmas Wonderland Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand Winter Wonder into a connected Interactive Christmas Wonderland with universal XP/badge progression, a 7-building clickable Santa's Village hub with a 5-present daily challenge, a categorized Games Arcade (*Santa's Delivery Mission*, *Santa's Mystery*, *Gift Catcher*, *Memory Match*, *5-Question Trivia*), Interactive Christmas History (*Timeline* + *Evolution of Santa*), Around the World (*6-country interactive map + passport*), and Create Studio (*Build Your Snow Globe* + *Card Studio* + *Letters* + *Fireplace*).

**Architecture:** Modular Next.js App Router routes (`/village`, `/arcade`, `/history`, `/around-the-world`, `/create`, `/experiences/snow-globe`, `/journey`) unified by a central `WonderlandProgressProvider` context persisted to `localStorage` via `safeStorage`. All interactive scenes use `DESIGN.md` White-First tokens (`#FFFEFA`, `#FFF8ED`, `#145334`, `#C62828`, `#D9A441`), Lucide icons, GSAP/CSS transitions, and Canvas 2D + SVG compositions with full keyboard, `prefers-reduced-motion`, and no-WebGL parity.

**Tech Stack:** Next.js 16.5 (App Router, Turbopack), React 19, TypeScript 5.8, Tailwind CSS v4, GSAP 3.15, Lucide React, Vitest + Testing Library, Playwright.

**Spec:** [`docs/superpowers/specs/2026-12-16-christmas-wonderland-design.md`](../specs/2026-12-16-christmas-wonderland-design.md)

## Global Constraints

- Preserve `DESIGN.md` White-First tokens (`#FFFEFA`, `#FFFFFF`, `#FFF8ED`, `#145334`, `#123B2A`, `#C62828`, `#D9A441`, `#181818`, `#5F5B53`) and `Instrument Serif` + `DM Sans` + `IBM Plex Mono` (`Playfair Display` preserved on homepage hero).
- Do not add new npm dependencies (`gsap`, `lucide-react`, `three` already installed).
- Minimum `44×44 px` touch targets (`min-h-11` / `min-w-11`), visible `:focus-visible` outlines, keyboard parity for every map hotspot, canvas game, puzzle dial, and globe marker.
- `prefers-reduced-motion` must pause/simplify animations and particle loops while keeping every game, timeline, and snow globe builder 100% functional.
- All persistence uses `safeStorage` (`localStorage`) honestly; no fake backend emails, orders, or live telemetry.
- Existing tests (`tests/components/wonderland-pages.test.tsx`, `shell.test.tsx`, `homepage-interactions.test.tsx`, `bento-and-almanac.test.tsx`, `arcade.test.tsx`, `card-studio.test.tsx`, `hero-section.test.tsx`, `tests/unit/*`, `tests/e2e/winter-wonder.spec.ts`) must keep passing when components render standalone or inside `AppShell`.

## Review Focus

- **Corrupt or partial `localStorage` on load (`ww:explorer-progress`, `ww:saved-snow-globes`):** Validation guards (`isExplorerProgressState`, `isSavedSnowGlobeList`) must gracefully fall back to safe defaults without crashing SSR hydration or client mount.
- **Standalone component tests rendering without `WonderlandProgressProvider`:** Existing components (`CardStudio`, `LettersStudio`, `GoodDeedsExperience`, `WishListManager`, `VillageExperience`) are mounted directly in Vitest without `AppShell`; `useWonderlandProgress()` MUST provide safe no-op defaults when used outside the provider.
- **Static prerendering of `/arcade?game=...` (`useSearchParams`):** Next.js 16 `next build` fails static page generation if `useSearchParams()` is called outside a `<Suspense>` boundary; `/arcade` MUST wrap its query-reading client component in `<Suspense>`.
- **Canvas 2D in JSDOM tests (`getContext("2d") === null`):** `DeliveryMissionGame` and `SnowGlobeBuilder` / `snowGlobeRenderer` must guard `ctx === null` cleanly so Vitest JSDOM runs emit zero uncaught errors.
- **Mobile horizontal overflow (`320px`, `360px`, `390px`) & keyboard Escape/focus:** Panoramic maps, timelines, and game stages must stack or fit cleanly within narrow mobile viewports (`scrollWidth <= clientWidth`), and mobile drawers/dialogs must restore focus on Escape.

---

### Task 1: Universal Explorer Progression (`progress.ts` & `WonderlandProgressProvider`)

**Files:**
- Create: `src/lib/progress.ts`
- Create: `src/features/progress/WonderlandProgressProvider.tsx`
- Modify: `src/components/layout/AppShell.tsx:1-36`
- Test: `tests/unit/progress.test.ts`

**Interfaces:**
- Produces from `src/lib/progress.ts`:
  - `ElfRank`: `{ id: string; title: string; minXp: number; nextXp: number | null; }`
  - `AchievementBadge`: `{ id: BadgeId; title: string; description: string; xpReward: number; }`
  - `BadgeId`: `"little-explorer" | "history-detective" | "world-traveler" | "santas-helper" | "mystery-solver" | "christmas-creator" | "golden-bell" | "christmas-champion"`
  - `ExplorerProgressState`: `{ xp: number; completedActivities: string[]; unlockedBadges: BadgeId[]; visitedCountries: string[]; exploredEras: string[]; villagePresentsFound: string[]; deliveryBestScore: number; mysteryChapterSolved: number; savedGlobesCount: number; }`
  - Functions: `createDefaultProgress()`, `isExplorerProgressState(v: unknown): v is ExplorerProgressState`, `getElfRank(xp: number): ElfRank`, `applyActivityProgress(state: ExplorerProgressState, activityId: string, xpGain: number): { next: ExplorerProgressState; addedXp: number; newlyUnlocked: AchievementBadge[] }`, `recordCountryVisit(...)`, `recordEraExplored(...)`, `recordVillagePresent(...)`, `recordDeliveryRun(...)`, `recordMysteryChapter(...)`, `recordSnowGlobeSaved(...)`
- Produces from `src/features/progress/WonderlandProgressProvider.tsx`:
  - `WonderlandProgressProvider` & `useWonderlandProgress()` returning `{ progress, rank, completeActivity, visitCountry, exploreEra, findVillagePresent, recordDeliveryScore, solveMysteryChapter, markSnowGlobeSaved, unlockBadge, resetProgress }` (with safe no-op fallback when outside provider).

- [ ] **Step 1: Write failing unit tests for progression domain logic**

Create `tests/unit/progress.test.ts`:
```ts
import { describe, expect, it } from "vitest";
import {
  applyActivityProgress,
  createDefaultProgress,
  getElfRank,
  isExplorerProgressState,
  recordCountryVisit,
  recordDeliveryRun,
  recordEraExplored,
  recordMysteryChapter,
  recordVillagePresent,
} from "@/lib/progress";

describe("explorer progression domain logic", () => {
  it("computes Elf Ranks across XP thresholds", () => {
    expect(getElfRank(0).title).toBe("Snowflake Scout");
    expect(getElfRank(100).title).toBe("Workshop Apprentice");
    expect(getElfRank(250).title).toBe("Sleigh Navigator");
    expect(getElfRank(450).title).toBe("Master Toymaker");
    expect(getElfRank(700).title).toBe("North Pole Legend");
  });

  it("awards activity XP once and unlocks Little Explorer at 5 activities", () => {
    let state = createDefaultProgress();
    for (const id of ["a1", "a2", "a3", "a4"]) {
      state = applyActivityProgress(state, id, 15).next;
    }
    expect(state.xp).toBe(60);
    expect(applyActivityProgress(state, "a1", 15).addedXp).toBe(0);

    const fifth = applyActivityProgress(state, "a5", 15);
    expect(fifth.newlyUnlocked.map((b) => b.id)).toContain("little-explorer");
    expect(fifth.next.xp).toBe(105);
  });

  it("unlocks Golden Bell when all 5 village presents are found and World Traveler at 6 countries", () => {
    let state = createDefaultProgress();
    for (const id of ["p1", "p2", "p3", "p4"]) {
      state = recordVillagePresent(state, id).next;
    }
    const fifthPresent = recordVillagePresent(state, "p5");
    expect(fifthPresent.newlyUnlocked.map((b) => b.id)).toContain("golden-bell");

    for (const c of ["germany", "japan", "mexico", "sweden", "philippines"]) {
      state = recordCountryVisit(state, c).next;
    }
    const sixthCountry = recordCountryVisit(state, "india");
    expect(sixthCountry.newlyUnlocked.map((b) => b.id)).toContain("world-traveler");
  });

  it("unlocks History Detective, Santas Helper, Mystery Solver, and Christmas Champion", () => {
    let state = createDefaultProgress();
    for (const era of ["4th-century", "1823", "1843", "1840s", "1930s"]) {
      state = recordEraExplored(state, era).next;
    }
    expect(state.unlockedBadges).toContain("history-detective");

    state = recordDeliveryRun(state, 160, 8).next;
    expect(state.unlockedBadges).toContain("santas-helper");
    expect(state.deliveryBestScore).toBe(160);

    for (const ch of [1, 2, 3]) {
      state = recordMysteryChapter(state, ch).next;
    }
    expect(state.unlockedBadges).toContain("mystery-solver");
  });

  it("validates stored explorer progress safely", () => {
    expect(isExplorerProgressState(createDefaultProgress())).toBe(true);
    expect(isExplorerProgressState({ xp: "bad" })).toBe(false);
    expect(isExplorerProgressState(null)).toBe(false);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/unit/progress.test.ts`
Expected: FAIL because `@/lib/progress` does not exist yet.

- [ ] **Step 3: Implement `src/lib/progress.ts` and `src/features/progress/WonderlandProgressProvider.tsx`, and mount in `src/components/layout/AppShell.tsx`**

Implement pure state transitions, rank tiers (`0, 100, 250, 450, 700`), all 8 achievement definitions (`little-explorer`, `history-detective`, `world-traveler`, `santas-helper`, `mystery-solver`, `christmas-creator`, `golden-bell`, `christmas-champion`), and automatic `christmas-champion` evaluation whenever all other 7 badges unlock. Implement `WonderlandProgressProvider` using `useStoredState("ww:explorer-progress", ...)` and `useToast()` to celebrate newly unlocked badges. Wrap `<AppShell>` children inside `<WonderlandProgressProvider>` (inside `<ToastProvider>` so toasts work!).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/unit/progress.test.ts`
Expected: PASS (5 tests).

- [ ] **Step 5: Commit**

```bash
git add src/lib/progress.ts src/features/progress/WonderlandProgressProvider.tsx src/components/layout/AppShell.tsx tests/unit/progress.test.ts
git commit -m "feat(progress): add explorer XP, Elf Ranks, badges, and WonderlandProgressProvider"
```

---

### Task 2: Navigation, Header XP Pill & My Christmas Journey (`/journey`)

**Files:**
- Modify: `src/components/layout/navLinks.ts:1-13`
- Modify: `src/components/layout/SiteHeader.tsx:68-215`
- Modify: `src/components/layout/SiteFooter.tsx:31-60`
- Modify: `src/components/layout/HolidayDock.tsx:48-77`
- Create: `src/features/progress/JourneyExperience.tsx`
- Create: `src/app/journey/page.tsx`
- Test: `tests/components/journey.test.tsx`
- Modify: `tests/components/shell.test.tsx:26-61`

**Interfaces:**
- Consumes: `useWonderlandProgress()` from `@/features/progress/WonderlandProgressProvider`, `ACHIEVEMENT_BADGES`, `ELF_RANKS`, `WONDERLAND_STATIONS` from `@/lib/progress`, `Dialog` from `@/components/ui/Dialog`.
- Produces: `NAV_LINKS` (`Home` `/`, `Santa's Village` `/village`, `Arcade` `/arcade`, `History` `/history`, `World` `/around-the-world`, `Create` `/create`, `Journey` `/journey`), `/journey` route displaying rank/XP bar, 5-present daily challenge tracker, 8 badge cards, station checklist, and safe `Reset Explorer Progress` dialog clearing only `ww:explorer-progress`.

- [ ] **Step 1: Write failing tests for JourneyExperience and updated SiteHeader**

Create `tests/components/journey.test.tsx` testing:
- Displays current Elf Rank, XP total, Today's Challenge counter (`0 / 5`), all 8 achievement badges, and station checklist links.
- Opening "Reset Explorer Progress" dialog, confirming reset clears `ww:explorer-progress` back to `0 XP` while preserving `ww:wishlist` in `localStorage`.
- Clicking Escape closes the reset dialog and restores focus.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/journey.test.tsx`
Expected: FAIL because `JourneyExperience` does not exist yet.

- [ ] **Step 3: Update `navLinks.ts`, `SiteHeader.tsx`, `SiteFooter.tsx`, `HolidayDock.tsx`, and build `JourneyExperience.tsx` + `src/app/journey/page.tsx`**

- Update `NAV_LINKS` to the 7 destinations (`Home`, `Santa's Village`, `Arcade`, `History`, `World`, `Create`, `Journey`) so desktop nav and mobile drawer stay identical (`shell.test.tsx`).
- Add a compact XP / Rank badge link (`href="/journey"`) in `SiteHeader` (desktop utility bar + mobile drawer footer) that stays crisp in both transparent and solid states.
- Keep `/wish-list`, `/good-deeds`, `/letters`, `/track-santa`, `/experiences/card-studio`, `/about` linked in `SiteFooter` and `HolidayDock`.
- Implement `JourneyExperience.tsx` and `src/app/journey/page.tsx` using `DESIGN.md` tokens, `PageHero` or editorial header, `Dialog` for reset confirmation, and `lucide-react` icons.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run tests/components/journey.test.tsx tests/components/shell.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/layout/navLinks.ts src/components/layout/SiteHeader.tsx src/components/layout/SiteFooter.tsx src/components/layout/HolidayDock.tsx src/features/progress/JourneyExperience.tsx src/app/journey/page.tsx tests/components/journey.test.tsx
git commit -m "feat(journey): add Explorer Profile route, header XP badge, and Wonderland navigation"
```

---

### Task 3: Central Clickable Santa's Village Hub (`/village`) & Hidden Presents Challenge

**Files:**
- Modify: `src/data/wonderland.ts:1-145`
- Modify: `src/features/village/VillageExperience.tsx:1-269`
- Modify: `tests/components/wonderland-pages.test.tsx:16-30`

**Interfaces:**
- Consumes: `useWonderlandProgress()` (`findVillagePresent`, `completeActivity`, `progress.villagePresentsFound`).
- Produces: 7 clickable buildings in `VILLAGE_LOCATIONS` (*Elf Quarters*, *Santa's Workshop*, *Reindeer Barn*, *Christmas Gift Factory*, *Santa's House & Office*, *Christmas Museum*, *Elf Academy*) linking directly to `/good-deeds`, `/arcade?game=delivery`, `/around-the-world` + `/track-santa`, `/wish-list`, `/arcade?game=mystery` + `/letters`, `/history`, `/create`; plus 5 clickable/keyboard-focusable `VILLAGE_CHALLENGE_PRESENTS` buttons updating the live challenge bar.

- [ ] **Step 1: Add failing test assertions in `tests/components/wonderland-pages.test.tsx`**

Append assertions verifying:
- `Christmas Museum` and `Elf Academy` appear among the village buildings while `select reindeer barn` continues to select `Reindeer Barn`.
- Clicking a hidden present button (`Find hidden present ...`) increments the Today's Christmas Challenge counter from `0 / 5` to `1 / 5`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/wonderland-pages.test.tsx`
Expected: FAIL on missing `Christmas Museum` / hidden presents.

- [ ] **Step 3: Expand `src/data/wonderland.ts` and `src/features/village/VillageExperience.tsx`**

- Expand `VILLAGE_LOCATIONS` to 7 entries (optional `secondaryHref` + `secondaryLabel` on `VillageLocation` so *Santa's House* offers both *Solve Santa's Mystery* and *Write to Santa*, and *Reindeer Barn* offers both *Around the World* and *Follow Demo Route*).
- Add `VILLAGE_CHALLENGE_PRESENTS` (`5` locations with `id`, `label`, `hint`, `mapX`, `mapY`).
- Render a **Today's Christmas Challenge** strip at the top of `#village-map` (`X / 5 hidden presents found`), 5 accessible gift buttons overlaid on the map (and mirrored in a keyboard/mobile checklist below the map so mobile & screen-reader users can find all 5 cleanly!).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/wonderland-pages.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/wonderland.ts src/features/village/VillageExperience.tsx tests/components/wonderland-pages.test.tsx
git commit -m "feat(village): expand Santa's Village to 7 connected buildings and 5-present daily challenge"
```

---

### Task 4: Interactive Christmas History (`/history`) — Timeline, Time Machine & Evolution of Santa

**Files:**
- Create: `src/data/history.ts`
- Create: `src/features/history/HistoryExperience.tsx`
- Create: `src/app/history/page.tsx`
- Test: `tests/components/history.test.tsx`

**Interfaces:**
- Consumes: `useWonderlandProgress()` (`exploreEra`, `progress.exploredEras`).
- Produces: Typed `HISTORY_ERAS` (5 milestones: `4th-century`, `1823`, `1843`, `1840s`, `1930s` with `year`, `title`, `location`, `summary`, `culturalShift`, `timeMachineAtmosphere`, `didYouKnow`, `image`), `SANTA_EVOLUTION_STAGES` (5 stages: `saint-nicholas`, `sinterklaas`, `father-christmas`, `victorian-santa`, `modern-santa`), and `/history` route with interactive Timeline + Time Machine + Evolution stepper + link to `/arcade?game=trivia`.

- [ ] **Step 1: Write failing component tests for `HistoryExperience`**

Create `tests/components/history.test.tsx`:
- Renders all 5 timeline eras and lets keyboard/click select `1843` (*A Christmas Carol*), updating the Time Machine reader panel and era progress (`1 / 5` -> `2 / 5`).
- Switches stages in *The Evolution of Santa Claus* (`Saint Nicholas` -> `Sinterklaas` -> `Modern Santa Claus`).
- Explores all 5 eras and verifies `History Detective` unlocks in `ww:explorer-progress`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/history.test.tsx`
Expected: FAIL because `@/features/history/HistoryExperience` does not exist.

- [ ] **Step 3: Create `src/data/history.ts`, `src/features/history/HistoryExperience.tsx`, and `src/app/history/page.tsx`**

- Populate curated, historically grounded copy and reuse verified local imagery (`/images/gallery/hearth-study.webp`, `/images/wonderland/letters-stationery.webp`, `/images/characters/santa.webp`, `/images/pillars/cottage.webp`, `/images/gallery/winter-outpost.webp`).
- Build keyboard-accessible Timeline & Time Machine switcher (with previous/next era buttons + year pills) and 5-stage Evolution of Santa stepper, linking to `/arcade?game=trivia` ("Test Your Knowledge in History Trivia").

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/history.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/history.ts src/features/history/HistoryExperience.tsx src/app/history/page.tsx tests/components/history.test.tsx
git commit -m "feat(history): add interactive Christmas Timeline, Time Machine, and Evolution of Santa"
```

---

### Task 5: Christmas Around the World (`/around-the-world`) — Interactive Atlas & Passport

**Files:**
- Create: `src/data/worldTraditions.ts`
- Create: `src/features/world/AroundWorldExperience.tsx`
- Create: `src/app/around-the-world/page.tsx`
- Test: `tests/components/around-world.test.tsx`

**Interfaces:**
- Consumes: `useWonderlandProgress()` (`visitCountry`, `progress.visitedCountries`).
- Produces: `WORLD_COUNTRIES` (`germany`, `japan`, `mexico`, `sweden`, `philippines`, `india`) with `id`, `name`, `region`, `celebrationTitle`, `traditions`, `traditionalFood`, `localCelebrations`, `uniqueCustoms`, `historicalBackground`, `mapX`, `mapY`, `stampLabel`; interactive SVG world map + keyboard country tabs + Explorer Passport stamp grid on `/around-the-world`.

- [ ] **Step 1: Write failing tests for `AroundWorldExperience`**

Create `tests/components/around-world.test.tsx`:
- Renders the interactive map & country selector with Germany, Japan, Mexico, Sweden, Philippines, and India.
- Selecting India displays Goa, Kolkata, and Northeast traditions, traditional food, local celebrations, unique customs, and historical background.
- Collecting stamps across all 6 countries updates passport progress to `6 / 6` and unlocks `world-traveler`.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/around-world.test.tsx`
Expected: FAIL because `@/features/world/AroundWorldExperience` does not exist.

- [ ] **Step 3: Create `src/data/worldTraditions.ts`, `src/features/world/AroundWorldExperience.tsx`, and `src/app/around-the-world/page.tsx`**

- Craft a clean vector SVG world atlas silhouette matching `DESIGN.md` warm ivory (`#FFF8ED`), soft sage (`#EAF3EC`), evergreen (`#145334`), and crimson (`#C62828`) pins with `min-h-11 min-w-11` hit areas, paired with an accessible country button bar and an Explorer Passport stamp card.

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/around-world.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/worldTraditions.ts src/features/world/AroundWorldExperience.tsx src/app/around-the-world/page.tsx tests/components/around-world.test.tsx
git commit -m "feat(world): add interactive Christmas Around the World atlas and stamp passport"
```

---

### Task 6: Christmas Games Arcade (`/arcade`) — Delivery Mission, Santa's Mystery, Classics & 5-Question Trivia

**Files:**
- Create: `src/data/mystery.ts`
- Create: `src/features/arcade/DeliveryMissionGame.tsx`
- Create: `src/features/arcade/SantasMysteryGame.tsx`
- Create: `src/features/arcade/HistoryTriviaGame.tsx`
- Create: `src/features/arcade/ArcadeHub.tsx`
- Create: `src/app/arcade/page.tsx`
- Test: `tests/components/arcade-hub.test.tsx`

**Interfaces:**
- Consumes: `useWonderlandProgress()` (`recordDeliveryScore`, `solveMysteryChapter`, `completeActivity`, `unlockBadge`), `useMotionPreferences()` (`reducedMotion`), `ArcadeSection` (existing classic games or shared components).
- Produces:
  - `DeliveryMissionGame`: Canvas 2D rooftop sleigh run (`idle` -> `playing` -> `ended`), keyboard (`ArrowUp`/`ArrowDown`/`Space`) + touch/click controls (`Move Up`, `Move Down`, `Drop Present`), score/delivered counter/shields/45s timer, awards XP & `santas-helper` badge (`>= 8` gifts).
  - `SantasMysteryGame`: 3-chapter interactive clue & lock puzzle (`chapter 1` brass key lock -> `chapter 2` reindeer flight dial -> `chapter 3` clocktower midnight sequence) with progressive hint toggle, awards `mystery-solver` + `+60 XP`.
  - `HistoryTriviaGame`: 5-question interactive quiz with instant feedback, score summary, and `history-detective` unlock at `>= 4/5`.
  - `ArcadeHub`: Category filter tabs (`All Games`, `Santa's Missions`, `Puzzle Games`, `Classic & Memory`, `Trivia`) reading `?game=` inside `<Suspense>`.

- [ ] **Step 1: Write failing tests for Delivery Mission, Santa's Mystery, Trivia, and ArcadeHub**

Create `tests/components/arcade-hub.test.tsx`:
- Filters games by category (`Santa's Missions`, `Puzzle Games`, `Trivia`) and selects deep-linked `?game=mystery`.
- Completes all 3 chapters of `SantasMysteryGame` using the chapter clues and unlocks `mystery-solver`.
- Answers all 5 questions in `HistoryTriviaGame` and verifies score feedback + `history-detective` unlock at >= 4/5.
- Starts `DeliveryMissionGame`, verifies `playing` HUD (`Drop Present`, timer, shields), and triggers keyboard/button drop without Canvas errors in JSDOM.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/arcade-hub.test.tsx`
Expected: FAIL because the new arcade modules do not exist.

- [ ] **Step 3: Implement `mystery.ts`, `DeliveryMissionGame.tsx`, `SantasMysteryGame.tsx`, `HistoryTriviaGame.tsx`, `ArcadeHub.tsx`, and `src/app/arcade/page.tsx`**

- Wrap the `?game=` search param reader in `<Suspense>` inside `src/app/arcade/page.tsx` so `next build` static generation passes cleanly.
- Guard `canvas.getContext("2d")` in `DeliveryMissionGame` and provide a DOM fallback / accessible telemetry readout so keyboard & JSDOM environments work seamlessly.
- Include optional gentle Web Audio chime feedback ONLY when `useAudio().isPlaying` is true (never auto-playing audio).

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run tests/components/arcade-hub.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/mystery.ts src/features/arcade/ src/app/arcade/page.tsx tests/components/arcade-hub.test.tsx
git commit -m "feat(arcade): add Christmas Arcade with Delivery Mission, Santa's Mystery, and History Trivia"
```

---

### Task 7: Create Studio (`/create`, `/experiences/snow-globe`) & Progression Wiring Across Existing Studios

**Files:**
- Create: `src/features/snow-globe/snowGlobeRenderer.ts`
- Create: `src/features/snow-globe/SnowGlobeBuilder.tsx`
- Create: `src/features/create/FireplaceRoom.tsx`
- Create: `src/features/create/CreateStudioHub.tsx`
- Create: `src/app/create/page.tsx`
- Create: `src/app/experiences/snow-globe/page.tsx`
- Modify: `src/data/experiences.ts:26-37`
- Modify: `src/features/card-studio/CardStudio.tsx`
- Modify: `src/features/letters/LettersStudio.tsx`
- Modify: `src/features/deeds/GoodDeedsExperience.tsx`
- Modify: `src/features/wishlist/WishListManager.tsx`
- Test: `tests/components/snow-globe-and-create.test.tsx`

**Interfaces:**
- Consumes: `useWonderlandProgress()` (`markSnowGlobeSaved`, `completeActivity`, `unlockBadge`), `useMotionPreferences()`, `useAudio()`.
- Produces:
  - `SnowGlobeConfig`: `{ centerpiece: "cottage" | "pine" | "gingerbread" | "sleigh"; companion: "snowman" | "reindeer" | "lantern" | "gifts"; baseStyle: "evergreen" | "crimson" | "ivory"; snowMode: "gentle" | "blizzard" | "gold"; plaqueText: string; }`
  - `SavedSnowGlobe`: `SnowGlobeConfig & { id: string; createdAt: string; }` (max 6 saved in `ww:saved-snow-globes`).
  - `renderSnowGlobeToCanvas(canvas, config, options)` for crisp 1:1 PNG snapshot export + live interactive glass preview with **Shake Snow Globe** button.
  - `FireplaceRoom`: cozy interactive hearth ember card + `AudioController` Music Room integration.
  - `/create` and `/experiences/snow-globe` routes + `experiences.ts` status `"available"`.

- [ ] **Step 1: Write failing tests for SnowGlobeBuilder and CreateStudioHub**

Create `tests/components/snow-globe-and-create.test.tsx`:
- Customizes centerpiece, companion, base style, snow mode, and plaque text; triggers **Shake Snow Globe** (`aria-live` status updates).
- Saves a snow globe to `ww:saved-snow-globes`, verifies it renders in the Saved Snow Globes shelf, reloads it, deletes it, and exports a PNG without throwing in JSDOM.
- Toggles Cozy Fireplace mode and links to Card Studio, Letters, and Wish List.

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run tests/components/snow-globe-and-create.test.tsx`
Expected: FAIL because `@/features/snow-globe/SnowGlobeBuilder` and `@/features/create/CreateStudioHub` do not exist.

- [ ] **Step 3: Implement Snow Globe studio, Create Hub, `/experiences/snow-globe`, and wire progression into existing studios**

- Keep `CardStudio`, `LettersStudio`, `GoodDeedsExperience`, and `WishListManager` calling `useWonderlandProgress()` safely (no-op if rendered standalone in existing tests; awards XP + `christmas-creator` when rendered inside the app!).
- Update `src/data/experiences.ts` (`snow-globe` status `"available"`, `href: "/experiences/snow-globe"`, `actionLabel: "Open Snow Globe Studio"`).

- [ ] **Step 4: Run tests to verify all create & existing studio tests pass**

Run: `npx vitest run tests/components/snow-globe-and-create.test.tsx tests/components/card-studio.test.tsx tests/components/wonderland-pages.test.tsx`
Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add src/features/snow-globe/ src/features/create/ src/app/create/ src/app/experiences/snow-globe/ src/data/experiences.ts src/features/card-studio/CardStudio.tsx src/features/letters/LettersStudio.tsx src/features/deeds/GoodDeedsExperience.tsx src/features/wishlist/WishListManager.tsx tests/components/snow-globe-and-create.test.tsx
git commit -m "feat(create): add Build Your Snow Globe studio, Cozy Fireplace, and progression wiring"
```

---

### Task 8: Homepage Connections, Expanded E2E Suite & Final Visual QA Gate

**Files:**
- Modify: `src/components/sections/PillarsSection.tsx:14-208`
- Modify: `tests/e2e/winter-wonder.spec.ts:11-199`

**Interfaces:**
- Keeps `HeroSection.tsx` completely untouched.
- Expands `PillarsSection.tsx` quick-links strip & destination highlights to showcase `/village`, `/arcade`, `/history`, `/around-the-world`, `/create`, and `/journey` while preserving `#arcade`, `/wish-list`, `/good-deeds`, `/letters`, `/track-santa`, and `/experiences/card-studio`.
- Updates `tests/e2e/winter-wonder.spec.ts` to visit all Wonderland routes (`/`, `/village`, `/arcade`, `/history`, `/around-the-world`, `/create`, `/journey`, `/experiences/snow-globe`, `/wish-list`, `/good-deeds`, `/letters`, `/track-santa`), check mobile responsiveness (`1280`, `768`, `390`, `375px`), test interactive flows (including Village hidden presents -> Journey XP, Delivery Mission / Mystery / Trivia, Around the World passport, Snow Globe save), and reduced-motion check.

- [ ] **Step 1: Update `PillarsSection.tsx` destination links and expand `tests/e2e/winter-wonder.spec.ts`**

- [ ] **Step 2: Run full lint, typecheck, and Vitest suite**

Run: `npm run lint && npm run typecheck && npm run test`
Expected: `0` errors, all test files pass.

- [ ] **Step 3: Run production build and full Playwright E2E suite**

Run: `npm run build && npm run test:e2e`
Expected: `next build` succeeds across all static routes and all Playwright E2E tests pass with `0` console errors and `0` horizontal overflow.

- [ ] **Step 4: Inspect captured screenshots (`1440×900`, `768×1024`, `390×844`) across new routes**

Review generated screenshots in `artifacts/design-review/` for contrast, alignment, image crop, wrapping, and mobile ergonomics; fix any visual issues and rerun verification.

- [ ] **Step 5: Final Commit**

```bash
git add src/components/sections/PillarsSection.tsx tests/e2e/winter-wonder.spec.ts
git commit -m "feat(wonderland): connect homepage discovery links and expand E2E visual QA suite"
```

---

## Plan Self-Review

1. **Spec coverage:** Every feature in `2026-12-16-christmas-wonderland-design.md` maps to a dedicated task: Explorer Progress + `/journey` (Tasks 1–2), 7-building Village + 5-present Daily Challenge (Task 3), History Timeline + Time Machine + Evolution of Santa (Task 4), Around the World + Passport (Task 5), Delivery Mission + Santa's Mystery + 5-question Trivia + Arcade Hub (Task 6), Snow Globe Builder + Fireplace + Create Hub + studio wiring (Task 7), Homepage connections + E2E QA (Task 8).
2. **Placeholders & Ambiguities:** All storage keys (`ww:explorer-progress`, `ww:saved-snow-globes`), rank thresholds, badge IDs, route URLs, and Suspense/JSDOM guards are concrete and specified.
3. **Type & Interface Consistency:** `BadgeId`, `ElfRank`, `ExplorerProgressState`, `SnowGlobeConfig`, `VillageLocation`, and `useWonderlandProgress()` signatures match across all tasks and preserve `tests/components/wonderland-pages.test.tsx` (`select reindeer barn`, `active: reindeer barn`) and `tests/components/shell.test.tsx`.

