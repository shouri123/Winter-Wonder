# Interactive Christmas Wonderland — Design Specification

**Date:** 2026-12-16  
**Project:** Winter Wonder 2026 (`winter-wonder-2026`)  
**Status:** Ready for user approval (Builder Check completed & resolved)  
**Canonical Visual Tokens:** [`DESIGN.md`](../../../DESIGN.md)  
**Product Direction:** Interactive Christmas Wonderland — Museum + Interactive Storybook + Mini-Game Arcade + Central Clickable Village Hub

---

## 1. Intent & Why

Transform Winter Wonder from a collection of standalone seasonal sections into a **cohesive, connected Interactive Christmas Wonderland**: a digital holiday destination where visitors explore global traditions and Christmas history, play polished arcade & mystery games, build personal keepsakes, and unlock XP, Elf Ranks, and achievements across every activity.

Every building, button, card, and station connects to a working, playable, or explorable experience — zero dead links, zero fake shopping/checkout flows, and zero isolated throwaway widgets.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
1. **Universal Explorer Progression (`localStorage`):** One shared progression layer (`WonderlandProgressProvider`) awarding XP, Elf Ranks, achievement badges, completed-station tracking, and a Daily Village Challenge across the whole site.
2. **Santa's Village as Central Hub (`/village`):** Every building (*Toy Factory*, *Reindeer Barn*, *Christmas Museum*, *Elf Academy*, *Santa's House*) is clickable on both the illustrated map and semantic mobile/keyboard list, and launches a real connected game, museum, or studio — plus 5 hidden presents for Today's Christmas Challenge.
3. **Top 5 Flagship Experiences (Fully Playable / Explorable):**
   - **Santa's Delivery Mission** (`/arcade?game=delivery`) — action rooftop sleigh-run game.
   - **Santa's Mystery** (`/arcade?game=mystery`) — 3-chapter story-driven puzzle adventure.
   - **Christmas Around the World** (`/around-the-world`) — clickable illustrated globe/world explorer with cultural passport stamps.
   - **Build Your Snow Globe** (`/create` & `/experiences/snow-globe`) — interactive snow globe builder with shake physics and PNG snapshot export.
   - **Christmas History Timeline & Evolution of Santa** (`/history`) — interactive 5-era timeline + 5-stage Santa evolution story.
4. **Preserve & Connect Existing Work:** Keep the newly built full-screen snowglobe video-to-static-with-snow hero, transparent homepage navbar, `/wish-list`, `/good-deeds`, `/letters`, `/track-santa`, `/experiences/card-studio`, `/about`, and all existing tests working cleanly.

### Non-Goals
- No e-commerce, real payments, or fake "order placed" / "email delivered" claims.
- No server-side authentication, database, or user accounts (all progression and keepsakes remain transparent, device-local `localStorage` via `safeStorage`).
- Do not build 20 shallow/broken mini-games; ship deep, polished flagship experiences alongside existing *Starlight Gift Catcher*, *Ornament Memory Match*, and *Christmas Trivia*.

### Anti-Goals
- Adding unrequested heavy animation libraries when `gsap` + CSS transitions + Canvas 2D already power all motion smoothly (`AGENTS.md`: no redundant packages without justification).
- Dark/black page grounds or neon arcade styling that breaks `DESIGN.md` White-First tokens (`#FFFEFA` / `#FFF8ED`, evergreen `#145334`, crimson `#C62828`, gold `#D9A441`).
- Hover-only interactions, scroll hijacking, autoplay audio, or missing keyboard/reduced-motion/no-WebGL fallbacks.

---

## 3. Architectural Approach (Selected: Approach A)

We evaluated two approaches:
- **Approach A (Selected): Modular Route-Per-World + Shared `WonderlandProgressProvider` + Clickable Village Hub.** Dedicated Next.js App Router pages (`/village`, `/arcade`, `/history`, `/around-the-world`, `/create`, `/journey`, plus `/experiences/snow-globe` & `/experiences/card-studio`) connected by a central `WonderlandProgressProvider` context and clickable buildings in `/village`. Keeps page bundles light via route splitting, gives every experience a shareable URL, and keeps game UIs spacious.
- **Approach B (Rejected): Village-Embedded Dialogs & Tabs.** Mounting all 5 flagship experiences inside modals on `/village` would crowd multi-level games, break direct deep links, bloat `/village`, and complicate focus/Escape management.

---

## 4. Constraints & Design System Compliance

1. **Palette & Typography (`DESIGN.md`):**
   - Grounds: `#FFFEFA` (`--color-page`), `#FFFFFF` (`--color-surface`), `#FFF8ED` (`--color-surface-warm`).
   - Accents: `#C62828` (`--color-red`), `#145334` / `#123B2A` (`--color-green` / `--color-green-deep`), `#D9A441` (`--color-gold`), `#181818` (`--color-ink`), `#5F5B53` (`--color-muted`).
   - Fonts: `Instrument Serif` (`--font-display`) and `DM Sans` (`--font-body`) across all routes; `Playfair Display` (`--font-hero-display`) preserved on the homepage hero heading; `IBM Plex Mono` (`--font-mono`) for scores, timers, XP counters, and coordinates.
2. **Icons & Assets:** Use `lucide-react` for UI icons (minimal theme SVGs allowed for map landmarks/badges; no emoji icons). Reuse existing curated illustrations in `public/images/**` alongside clean procedural SVG/Canvas artwork.
3. **Accessibility & Motion:**
   - Minimum `44×44 px` touch targets on all buttons, hotspots, and game controls.
   - Keyboard parity for every map hotspot, canvas game (arrow keys / WASD / Space / Enter + on-screen touch buttons), globe country pin, and puzzle control.
   - `prefers-reduced-motion` simplifies/pauses decorative motion and disables continuous particle loops while keeping every game and builder 100% playable.
   - WebGL is optional progressive enhancement; Snow Globe Builder and Around the World run cleanly on Canvas 2D / SVG + DOM so zero-WebGL environments work identically.
4. **Audio:** Off by default (`AudioProvider`); optional Web Audio API soft chime/jingle feedback in games only when the user enables audio or clicks a sound control, with zero uncaught errors if `AudioContext` is unavailable.

---

## 5. Information Architecture & Navigation

### Primary `NAV_LINKS` (Identical on Desktop & Mobile Drawer)
To keep the header clean and scannable while surfacing the full Wonderland:
1. `Home` (`/`)
2. `Santa's Village` (`/village`)
3. `Arcade` (`/arcade`)
4. `History` (`/history`)
5. `World` (`/around-the-world`)
6. `Create` (`/create`)
7. `Journey` (`/journey`)

- Header utility controls stay: Snowfall toggle, Music toggle, primary CTA (`Track Santa` -> `/track-santa`), plus a compact live **XP / Elf Rank pill** linking to `/journey` on desktop (`md+`) and inside the mobile drawer.
- Existing routes (`/wish-list`, `/good-deeds`, `/letters`, `/track-santa`, `/about`, `/experiences`, `/experiences/card-studio`) remain **100% intact and reachable** from `/village`, `/create`, `/journey`, homepage spotlights, `HolidayDock`, and `SiteFooter`.
- `/experiences/snow-globe` renders the Snow Globe Builder directly (or is the dedicated studio linked from `/create` and `/experiences`) so `docs/04-site-architecture.md` URLs also resolve cleanly.

---

## 6. Feature Specifications

### 6.1 Universal Explorer Progression (`WonderlandProgressProvider` + `/journey`)
- **Storage key:** `ww:explorer-progress` via `safeStorage` (validated schema, safe fallback on corrupt JSON).
- **Data tracked:**
  - `xp: number`
  - `completedActivities: string[]` (unique activity IDs so repeating the exact same step doesn't infinitely farm XP; games award a first-completion bonus + small replay XP capped reasonably, or track best scores separately)
  - `unlockedBadges: string[]`
  - `visitedCountries: string[]` (for Around the World passport)
  - `exploredEras: string[]` (for History Timeline & Santa Evolution)
  - `villagePresentsFound: string[]` (5 hidden presents for Today's Christmas Challenge)
  - `deliveryBestScore: number`
  - `mysteryChapterUnlocked: number` (1..3)
  - `savedGlobesCount: number`
- **Elf Ranks (derived from `xp`):**
  - `0–99 XP`: *Snowflake Scout*
  - `100–249 XP`: *Workshop Apprentice*
  - `250–449 XP`: *Sleigh Navigator*
  - `450–699 XP`: *Master Toymaker*
  - `700+ XP`: *North Pole Legend*
- **Achievements (6+ unlockable badges with toast notifications):**
  1. `little-explorer` — **Little Explorer:** Complete/visit 5 distinct stations or activities (`+30 XP`).
  2. `history-detective` — **History Detective:** Explore all 5 Timeline eras or pass the History Quiz/Trivia (`+40 XP`).
  3. `world-traveler` — **World Traveler:** Collect stamps from all 6 featured countries in Around the World (`+40 XP`).
  4. `santas-helper` — **Santa's Helper:** Complete a Santa's Delivery Mission run delivering at least 8 gifts (`+50 XP`).
  5. `mystery-solver` — **Mystery Solver:** Solve all 3 chapters of Santa's Mystery (`+60 XP`).
  6. `christmas-creator` — **Christmas Creator:** Build and save/export a custom Snow Globe or Christmas Card (`+40 XP`).
  7. `golden-bell` — **Golden Bell (Today's Challenge):** Find all 5 hidden presents in Santa's Village (`+50 XP`).
  8. `christmas-champion` — **Christmas Champion:** Unlock all featured achievements (`+100 XP`).
- **My Christmas Journey (`/journey`):**
  - Explorer Profile header (Elf Rank emblem, XP progress bar to next rank, total XP, gifts/stamps unlocked).
  - Today's Christmas Challenge card (0/5 hidden presents progress + direct button to `/village`).
  - Achievement Badges grid (locked vs unlocked states with exact unlock instructions).
  - Completed Experiences checklist linking directly to incomplete stations + safe **"Reset Explorer Progress"** confirmation dialog.
  - **Call Made (Progression Isolation & Reset):** `ww:explorer-progress` tracks progression earned via interactive actions (`completeActivity`, `unlockBadge`, etc.) independently from personal keepsake stores (`ww:wishlist`, `ww:good-deeds-log`, `ww:santa-letters`, `ww:card-draft`, `ww:memories`). Clicking **Reset Explorer Progress** clears *only* `ww:explorer-progress` so visitors never lose their personal Wish List, Good Deeds log, Letters, or Memories.

### 6.2 Santa's Village — Central Clickable World (`/village`)
- **Interactive Panoramic Map + Keyboard/Mobile Directory (Call Made — 7 Clickable Buildings):**
  - Keep all existing locations/routes reachable and expand `VILLAGE_LOCATIONS` from 5 to **7 clickable buildings** (preserving existing *Reindeer Barn* test compatibility and keeping `/wish-list` & `/good-deeds` directly discoverable):
    1. **Toy Factory & Santa's Workshop** -> launches `/arcade?game=delivery` (*Santa's Delivery Mission*) and `/arcade` (*Gift Catcher*).
    2. **Reindeer Barn & Dispatch** -> launches `/around-the-world` (*Around the World*) and `/track-santa` (*Route Preview*).
    3. **Christmas Museum** -> launches `/history` (*History Timeline & Evolution of Santa*).
    4. **Elf Academy & Snow Globe Bench** -> launches `/create` (*Build Your Snow Globe* & *Card Studio*).
    5. **Santa's House & Secret Study** -> launches `/arcade?game=mystery` (*Santa's Mystery*) and `/letters` (*Write to Santa*).
    6. **Christmas Gift Factory** -> launches `/wish-list` (*Christmas Wish List*).
    7. **Elf Quarters & Kindness Hearth** -> launches `/good-deeds` (*Good Deeds Tracker*) and `/#almanac` (*Hearth Recipes*).
  - **Today's Christmas Challenge (5 Hidden Presents):**
    - 5 clickable/keyboard-focusable wrapped gift icons subtly nestled around the village scene and directory cards.
    - Clicking a present marks it found (`villagePresentsFound`), updates a live challenge counter (`X / 5 presents found`), awards `+10 XP` each (`+50 XP` bonus + `Golden Bell` badge when all 5 are found), and persists in `localStorage`.

### 6.3 Christmas Games Arcade (`/arcade`)
- **Arcade Hub & Categories:**
  - Filter tabs: `All Games`, `Santa's Missions`, `Puzzle Games`, `Classic & Memory`, `Trivia`.
  - Deep-link query param `?game=delivery | mystery | catcher | memory | trivia` automatically opens/focuses the selected game.
- **Featured Game 1: Santa's Delivery Mission (`DeliveryMissionGame`):**
  - Playable HTML5 Canvas 2D rooftop flight game (with full DOM status HUD, keyboard `Space`/`ArrowUp`/`ArrowDown` + click/tap "Drop Present" & "Boost" buttons for touch/accessibility, and a reduced-motion calm timing mode).
  - **Core loop:** 45-second flight across scrolling snowy rooftops. Santa's sleigh glides across the sky; players time dropping gifts down glowing chimneys (`+20 pts` direct hit, streak multiplier) while avoiding chimney smoke puffs / storm gusts (`-1` sleigh shield, 3 shields total).
  - **States:** `idle` (brief rules + Start Mission), `playing` (live score, gifts delivered, shields, timer), `ended` (mission summary, personal best saved, `+40 XP`, unlocks `Santa's Helper` badge at >= 8 gifts delivered, Play Again button).
- **Featured Game 2: Santa's Mystery (`SantasMysteryGame`):**
  - 3-chapter interactive story puzzle inside Santa's Workshop & Secret Study:
    - **Chapter 1 — The Missing Brass Key (Workshop Desk):** Inspect 3 workshop clues (elf ledger, cocoa mug note, workbench riddle) to deduce the 3-symbol/number combination lock.
    - **Chapter 2 — The Reindeer Flight Cipher (Reindeer Barn):** Match northern star coordinates and reindeer order clues from a field dispatch note to align the 4 dial runes.
    - **Chapter 3 — Santa's Secret Room (Clocktower Vault):** Combine clues from Chapters 1 & 2 to set the midnight chime sequence and unlock Santa's Secret Room (revealing an illustrated keepsake note + `Mystery Solver` badge + `+60 XP`).
  - Supports hints (never dead-ends), persists chapter progress locally, and works cleanly with keyboard & screen readers.
- **Existing Games & Trivia Integrated (Call Made — 5-Question Trivia Engine):**
  - *Starlight Gift Catcher* and *Nordic Ornament Memory Match* are ported cleanly into `/arcade` (`Classic & Memory` tab) alongside the homepage widget and connected to `WonderlandProgressProvider`.
  - Upgrade *Christmas History & Traditions Trivia* (`?game=trivia`, also linked from `/history`) into a dedicated **5-question interactive quiz** covering Christmas history and global customs; scoring >= 4/5 (or exploring all 5 Timeline eras on `/history`) unlocks the `History Detective` badge (`+40 XP`).

### 6.4 Interactive Christmas History (`/history`)
- **Section A: The Christmas Timeline (5 Illustrated Milestones):**
  - Horizontal/vertical interactive timeline scrubber + keyboard tabs for:
    1. **4th Century (c. 336 CE)** — Early winter celebrations in Rome and seasonal light traditions.
    2. **1823** — Publication of *A Visit from St. Nicholas* (*"Twas the Night Before Christmas"*), shaping modern reindeer names and rooftop imagery.
    3. **1843** — Charles Dickens publishes *A Christmas Carol*, reviving themes of generosity, feasting, and warmth.
    4. **1840s** — Evergreen Christmas trees gain popularity across Victorian Britain following royal family illustrations.
    5. **1930s** — Modern red-suited commercial imagery of Santa Claus becomes globally recognizable.
  - Clicking an era opens its illustrated historical card (key figure, cultural shift, "Did you know?" note, and **Time Machine Year Selector** allowing quick jumps between eras with a crisp archival tint/motif change).
- **Section B: The Evolution of Santa Claus:**
  - Interactive 5-stage visual stepper: **Historical Saint Nicholas** (4th-century Myra) -> **Sinterklaas** (Dutch winter gift-bringer) -> **Father Christmas** (English midwinter spirit of cheer) -> **Victorian Santa** (19th-century fur-trimmed illustrations) -> **Modern Santa Claus** (20th-century global icon).
  - Exploring milestones marks eras complete and awards `+15 XP` per era + `History Detective` badge when all 5 eras are explored.

### 6.5 Christmas Around the World (`/around-the-world`)
- **Interactive Illustrated Globe / World Map:**
  - Custom vector/SVG interactive world stage (matching `DESIGN.md` ivory/evergreen/crimson/gold atlas aesthetic; zero external map tile dependencies) with clickable country markers + accessible country tab list below for keyboard & mobile parity.
  - **Featured Countries (minimum 6 core + optional Nordic extras):**
    1. **Germany** — *Christkindlmarkt* Christmas markets, Advent wreaths & calendars, Stollen & Lebkuchen.
    2. **Japan** — *Kurisumasu* winter illuminations, Christmas Eve strawberry shortcake (*Kurisumasu Keki*), festive city lights.
    3. **Mexico** — *Las Posadas* nine-night processions, *piñatas*, *Nochebuena* poinsettias, ponche & tamales.
    4. **Sweden** — *St. Lucia* candlelit procession (Dec 13), *Julbord* winter table, saffron *Lussekatter* buns & pepparkakor.
    5. **Philippines** — *Giant Lantern Festival (Ligligan Parul)* in Pampanga, *Simbang Gabi* dawn masses, *Bibingka* & *Puto Bumbong*.
    6. **India** — Midnight mass and star lanterns in **Goa**, Park Street illuminations & plum cake in **Kolkata**, and community caroling & feasts in **Northeast India** (Mizoram/Nagaland/Meghalaya).
  - Each country opens a rich cultural card covering: **Traditions**, **Traditional Food**, **Local Celebrations**, **Unique Customs**, and **Historical Background**.
  - **Explorer Passport:** Visiting a country stamps the visitor's passport (`+15 XP` each); collecting all 6 stamps unlocks the `World Traveler` badge.

### 6.6 Create Studio (`/create` & `/experiences/snow-globe`)
- **Create Hub (`/create`):**
  - Clean editorial studio uniting creative experiences:
    1. **Build Your Snow Globe** (`/experiences/snow-globe` — also embedded/featured directly at top of `/create` so clicking `Create` immediately puts a joyful interactive builder in front of the user!).
    2. **Christmas Card Studio** (`/experiences/card-studio` — existing 4:5 PNG card maker, wired to award `Christmas Creator` badge + XP on export).
    3. **Write a Letter to Santa** (`/letters` — existing stationery & wax seal studio, wired to award XP on save).
    4. **Christmas Wish Jar / List** (`/wish-list` — existing wish tracker, plus a quick "Drop a Wish in the Jar" preview card).
    5. **Cozy Christmas Fireplace & Music Room** (interactive hearth toggle with animated ember glow on `/create` + direct `AudioController` music playback control).
- **Build Your Snow Globe (`SnowGlobeBuilder`):**
  - **Customization controls:**
    - Scene centerpiece: *Timber Cottage*, *North Pole Pine*, *Gingerbread House*, *Santa's Sleigh*.
    - Companion detail: *Snowman*, *Reindeer*, *Lantern Post*, *Gift Stack*.
    - Base & plaque: *Evergreen & Brass*, *Crimson Velvet*, *Ivory Porcelain* + custom short plaque inscription (up to 24 chars).
    - Snow intensity: *Gentle*, *Blizzard*, *Golden Sparkle*.
  - **Signature Interactions (Call Made — Local Saved Globes Shelf):**
    - **Shake Snow Globe** button (plus pointer/touch swirl inside the globe) triggers a celebratory burst of contained snow that gently settles down onto the village base (respecting `prefers-reduced-motion`).
    - **Save to Gallery** saves up to 6 custom globe presets into `ww:saved-snow-globes` (`localStorage`), displaying a **Saved Snow Globes** shelf directly beneath the builder where visitors can reload any saved globe into the studio or remove it, and increments `savedGlobesCount` (`+40 XP` + `Christmas Creator` badge).
    - **Export PNG** renders a crisp Canvas 2D snowglobe keepsake snapshot for local download (`+40 XP` + `Christmas Creator` badge).

---

## 7. Homepage (`/`) Continuity & Refinements

- **Keep Hero Untouched:** The full-screen snowglobe video-to-static-with-snow hero + transparent navbar remain intact.
- **Connect Homepage Pillars & Dock:**
  - Update `PillarsSection` / `BentoHighlightsSection` CTAs so visitors immediately see the expanded Wonderland destinations (*Santa's Village*, *Games Arcade*, *Christmas History*, *Around the World*, *Build Your Snow Globe*, *My Christmas Journey*) while keeping existing `#arcade`, `#almanac`, `#memories` interactive sections and tests working cleanly.
  - Keep `HomeExperience` passing all existing `homepage-interactions.test.tsx`, `bento-and-almanac.test.tsx`, `arcade.test.tsx`, and `winter-wonder.spec.ts` checks.

---

## 8. Builder Calls & Left-to-the-Builder Decisions

- **File Organization:** Feature logic lives under `src/features/progress/`, `src/features/arcade/`, `src/features/history/`, `src/features/world/`, `src/features/snow-globe/`; typed content data lives under `src/data/`.
- **Canvas & Artwork:** Delivery Mission and Snow Globe Builder use lightweight Canvas 2D + SVG compositions matched to `DESIGN.md` colors so zero external assets fail or blow image size budgets (`tests/unit/assets.test.ts`).
- **Verification Gate:** Every route must pass `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`, `npm run test:e2e`, and real-browser visual QA at `1440×900`, `768×1024`, and `390×844` with zero console errors and zero horizontal overflow.

