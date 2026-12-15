# Winter Wonder 2026 — North Pole Midnight & The Winter Almanac

A festive, local-first holiday storytelling and interactive web experience built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP, and Three.js.

## Overview

Winter Wonder 2026 combines a `#0D131A` dark interface with **North Pole crimson (`#A41E22`)**, `4px` corners, crisp `1px` borders, and asymmetric 12-column grids:

- **First Screen & Starlight Gift Catcher:** Left-aligned `Sofia Sans Extra Condensed` headline (`North Pole Gift Catcher`), single `#A41E22` **Explore the North Pole** action, **Play Mini-Games** link, and full-width `#161F28` workshop board frame.
- **Asymmetric Story & Ledger Sections:** Alternating `7/5` and `5/7` *Three Ways to Celebrate* blocks, *A Letter from Santa*, *Good Deeds Tracker*, tabular *Christmas Countdown*, *Workshop Arcade* (`20s` gift catcher, Lore Trivia, Nordic Ornament Memory Match), *How the World Keeps Midwinter* (`16th-Century Tannenbaum & Candlelight` 2/3 feature beside plain-list folklore & Flight Crew dispatch notes), *Hearth Kitchen* recipes (`Warm & Spicy, 10 min`, `Crisp & Delicate, 45 min`), *Scenes along the ridge* gallery, and *Shared Memories & North Pole Wall*.
- **Keepsake Card Studio (`/experiences/card-studio`):** Browser-only 4:5 printable greeting card designer (`1200 × 1500 px` PNG export) with local draft persistence.

All interactive state (good deeds, arcade best score, wish letters, shared postcards, card drafts, and snowfall toggle) is persisted privately in browser `localStorage` with zero accounts, tracking, or external transmission.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4, semantic CSS custom properties (`src/styles/tokens.css`), self-hosted `@fontsource/sofia-sans-extra-condensed`, `@fontsource/sofia-sans`, and `@fontsource/ibm-plex-mono` via `next/font/local`
- **Motion & Canvas:** Focused first-screen entrance, `cubic-bezier(0.23, 1, 0.32, 1)` CSS micro-interactions, and DPR-capped Three.js snowfall with `prefers-reduced-motion` and tab-visibility support
- **Testing & QA:** Vitest + React Testing Library + Playwright + Sitepeel (`5/100` Human touch)

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server |
| `npm run build` | Build production static bundle (`next build`) |
| `npm run start` | Serve built production app (`next start`) |
| `npm run lint` | Run ESLint across the repository |
| `npm run typecheck` | Run TypeScript type checks (`tsc --noEmit`) |
| `npm test` | Run Vitest unit and component test suites |
| `npm run test:e2e` | Run Playwright E2E and responsive visual verification |

## Repository Structure

```text
├── .github/workflows/   # GitHub Actions CI pipeline
├── docs/                # Architecture specs, asset register, and Visual QA report
├── legacy/              # Preserved pre-redesign static HTML prototype (also tagged v0-legacy-prototype)
├── public/
│   ├── audio/           # Holiday music track (jingle-bells.mp3)
│   └── images/          # Optimized WebP illustrations across hero, pillars, bento, characters, kitchen, gallery
├── src/
│   ├── app/             # Next.js App Router pages (/, /experiences, /experiences/card-studio)
│   ├── components/      # Global shell, navigation, reusable UI primitives, homepage sections
│   ├── data/            # Structured holiday traditions, memories, crew, recipes, and gallery datasets
│   ├── features/        # Audio, Card Studio, Countdown, Gallery, Memories, Picks, Quiz, Recipes, Snowfall, Wishes
│   ├── lib/             # Local storage helpers, deeds logic, motion preferences
│   ├── styles/          # Semantic North Pole & Almanac tokens
│   └── types/           # TypeScript content interfaces
└── tests/
    ├── unit/            # Data, assets, storage, deeds, countdown, and canvas renderer tests
    ├── components/      # Interactive React Testing Library suites
    └── e2e/             # Responsive, reduced-motion, and end-to-end Playwright specs
```

## Documentation & Quality Gates

- Design Tokens & System Rules: [`DESIGN.md`](DESIGN.md)
- Repository Engineering Guide: [`AGENTS.md`](AGENTS.md)
- Visual QA Scorecard & Findings: [`docs/VISUAL_QA_REPORT.md`](docs/VISUAL_QA_REPORT.md)
- Verified Asset Inventory: [`docs/ASSET_REGISTER.md`](docs/ASSET_REGISTER.md)
