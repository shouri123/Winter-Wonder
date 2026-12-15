# Winter Wonder 2026 — North Pole Midnight & Almanac Redesign Plan

> **For agentic workers:** Execute task-by-task with TDD (`vitest`), strict TypeScript, ESLint, production `next build`, and Playwright visual QA across `1440×900`, `768×1024`, `390×844`, `360×800`, and `320×700`.

**Goal:** Transform Winter Wonder 2026 from a muted minimalist prototype into a rich, tactile, joyful **North Pole Midnight & Almanac** destination combining the uploaded visual reference (`media_1797312752653_0c3c522d.jpg`), Reference #1 (*North Pole — Believe in the Magic*), and Reference #2 (*The Winter Almanac — Nordic Daylight Gazette*), while preserving Next.js App Router architecture, accessibility, honest local-first behavior, and Christmas Card Studio PNG export.

**Architecture:**
- **Design System (`src/styles/tokens.css`, `src/app/globals.css`, `src/app/layout.tsx`):** Midnight cobalt navy (`#0A1324`), royal velvet crimson (`#A41E22`), evergreen (`#1A4331`), lantern gold (`#F2BE6A`), airmail parchment (`#EFE1C6`), and daylight gazette paper (`#FBF9F5`). Self-hosted `Fjord One`, `Instrument Serif`, `Plus Jakarta Sans`, and `IBM Plex Mono`.
- **Homepage (`/`) Sections:**
  1. **Atmospheric Hero (`HeroSection`):** Moonlit sleigh & glowing North Pole village artwork, `"Believe in the Magic"` headline, snow-rimmed crimson primary CTA `"Explore the North Pole"`, `"Play Mini-Games"` CTA, subtle `"Welcome to the North Pole · 66°33'N"` wooden outpost badge, and left section index rail (`01 / 02 / 03`).
  2. **Three Material-Distinctive Pillars (`PillarsSection`):** Evergreen cottage card (*Traditions & Lore*), Crimson velvet gift card (*Workshop Dash & Trivia*), and Midnight Frosted snowglobe card (*Share Your Experience*).
  3. **Tactile Bento Row (`BentoHighlightsSection`):**
     - *A Letter from Santa* (`#EFE1C6` airmail stripe border, crimson wax seal `"S"`, Santa portrait badge, `"Write Your Wish"` dialog trigger).
     - *Good Deeds Tracker* (midnight frosted card, emerald progress bar `0–25`, persisted in `ww:good-deeds` with `"Log a Good Deed"` interaction).
     - *Christmas Countdown* (illustrated twilight-village parchment card counting down to December 25, 2026 with tabular monospace blocks + celebratory state).
  4. **Playable Arcade (`ArcadeSection`):**
     - *Starlight Gift Catcher*: 20-second interactive gift-catching arena with live score (`ww:arcade-best`), accessible keyboard/click gift buttons, and timer.
     - *Nordic Ornament Memory Match*: 8-tile shuffleable memory match parlour game (`Pairs Found: 0 / 4`, Lucide icons).
     - *Christmas Lore Trivia*: Interactive trivia card awarding `+5` starlight bonus points.
  5. **Nordic Daylight Almanac Chapter (`AlmanacSection`):** Crisp `#FBF9F5` editorial broadsheet contrast section featuring:
     - Interactive *Global Traditions Storybook* tabs (Germany, Norway, Mexico, Japan, Sweden, Iceland) + quick fact check.
     - *The Flight Crew* (reindeer profiles) & *Hearth Kitchen* (2 recipes opening accessible `RecipeDialog`).
     - Curated *Visual Plates Gallery* (`GalleryCarousel`).
  6. **Shared Memories & Holiday Map Wall (`MemoriesWallSection`):** Community memory & Santa postcard wall pre-seeded with Oslo, Kyoto, Chicago, and Bergen dispatches, plus a live `"Share Your Experience"` / `"Write a Letter to Santa"` modal that prepends entries and saves them locally under `ww:memories` (explicitly labelled `"Saved on this device"`).
  7. **Sticky Holiday Command Dock + Global Footer (`HolidayDock` + `SiteFooter`):** Compact bottom bar housing *Christmas Magic Radio* (real `/audio/jingle-bells.mp3` playback toggle, off by default), quick station jumps, and `"Send a Letter to Santa"` button, above a clean footer.
- **Dedicated Routes:**
  - `/experiences/card-studio` — Restyled with **North Pole Airmail Parchment**, **Midnight Starlight**, **Evergreen Pine**, and **Crimson Velvet** stationery templates + `1200×1500` PNG export.
  - `/experiences` — Station directory linking Card Studio, Arcade, Traditions Almanac, and upcoming 3D Snow Globe / Tree Studio roadmap.

---

## Tasks

### Task 1: Optimize New Bespoke North Pole Art & Install Fonts
- Convert 5 generated artworks (`north-pole-hero.webp`, `north-pole-hero-mobile.webp`, `pillar-cottage.webp`, `pillar-gifts.webp`, `pillar-snowglobe.webp`, `countdown-village.webp`) under `public/images/` within size budgets (`< 450 KB` hero, `< 250 KB` cards).
- Install `@fontsource/fjord-one` and `@fontsource/plus-jakarta-sans` and wire all 4 local fonts in `src/app/layout.tsx`.
- Update `docs/ASSET_REGISTER.md` and `tests/unit/assets.test.ts` (TDD RED -> GREEN).

### Task 2: Midnight & Parchment Design Tokens, Header, Snowfall & Radio Dock
- Update `src/styles/tokens.css` and `src/app/globals.css` with North Pole Midnight, Crimson, Evergreen, Gold, Parchment, and Almanac Paper tokens plus subtle airmail-stripe utility and snow-cap button decoration.
- Update `src/features/snowfall/SnowfallCanvas.tsx` with soft starlight + snow motes (`0xF2BE6A` + `0xDAE2FA`) over `#0A1324`, keeping DPR <= 1.5, visibility pause, reduced-motion disable, and non-WebGL fallback.
- Update `src/components/layout/SiteHeader.tsx` (matching Reference #1: `"North Pole · Official Wonderland"`, consistent links on desktop & mobile drawer, snowfall toggle, audio status, `"Write a Wish"` / `"Create a Card"` action) and add `HolidayDock.tsx` with *Christmas Magic Radio* linked to `AudioController` state.

### Task 3: Typed Content Modules & TDD Logic
- Expand `src/data/traditions.ts` (6 global regions + trivia), `src/data/memories.ts` (initial Oslo, Kyoto, Chicago, Bergen dispatches), and update `src/data/experiences.ts`.
- Create `src/lib/deeds.ts` / tests for `GoodDeedsTracker` (`0..25` bounds + feedback copy) and `tests/unit/data.test.ts` coverage.

### Task 4: Hero, Three Material Pillars & Tactile Bento Row
- Build `HeroSection.tsx`, `PillarsSection.tsx`, `BentoHighlightsSection.tsx` (*Letter from Santa* parchment + wax seal, *Good Deeds Tracker*, *Christmas Countdown* with parchment village art), plus component tests in `tests/components/bento-and-traditions.test.tsx`.

### Task 5: Playable Arcade (`Starlight Gift Catcher`, `Ornament Memory Match`, `Trivia`)
- Build `src/features/arcade/GiftCatcher.tsx`, `src/features/arcade/OrnamentMatch.tsx`, `src/features/arcade/HolidayTrivia.tsx`, and `src/components/sections/ArcadeSection.tsx`.
- Write TDD component tests in `tests/components/arcade.test.tsx` (score increment, timer lifecycle, memory pair matching & shuffle reset, trivia bonus).

### Task 6: Nordic Almanac Chapter & Shared Memories Wall
- Build `src/components/sections/AlmanacSection.tsx` (`.surface-almanac` `#FBF9F5` contrast chapter combining Global Traditions tabs, Quick Fact Check, Flight Crew, Hearth Recipes dialog, and Gallery Carousel).
- Build `src/features/memories/MemoriesWall.tsx` + accessible `ExperienceModal.tsx` (reusing `Dialog.tsx`, saving new memories/Santa letters locally under `ww:memories` with honest `"Saved on this device"` status).
- Write tests in `tests/components/memories-and-almanac.test.tsx`.

### Task 7: Card Studio Restyle & Full Visual QA
- Update `cardTemplates.ts` & `CardStudio.tsx` to match the Midnight Navy, Crimson Velvet, Evergreen, and Airmail Parchment palette (including a red wax-seal motif on Parchment!).
- Run `npm test`, `npm run typecheck`, `npm run lint`, `npm run build`, and Playwright E2E + screenshot Visual QA across `1440×900`, `768×1024`, `390×844`, `360×800`, `320×700`, and `reducedMotion`.
- Inspect every generated screenshot with `read_file` and fix any visual defect before finishing.
