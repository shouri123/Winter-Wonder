# Winter Wonder 2026 — North Pole Midnight & The Winter Almanac

A festive, local-first holiday storytelling and interactive web experience built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP, and Three.js.

## Overview

Winter Wonder 2026 unites two visual registers into a cohesive seasonal web experience:

- **North Pole Midnight (`#0A1324`, `#A41E22`, `#1A4331`, `#F2BE6A`, `#EFE1C6`):** Framed nocturnal moonlit sleigh hero, three illustrated celebration pillars (*Traditions & Lore*, *Workshop Dash & Trivia*, *Share Your Experience*), tactile *A Letter from Santa* airmail parchment card, *Good Deeds Tracker*, live *Christmas Countdown*, playable *Workshop Arcade*, *Shared Memories & North Pole Wall*, and *Christmas Magic Radio*.
- **The Winter Almanac (`#FBF9F5`):** Daylight editorial dispatch featuring the *Global Traditions Storybook* across six regions, an interactive quiz, seasonal folklore articles, *The North Pole Flight Crew*, *Hearth Kitchen* recipes, and the *Scenes along the ridge* gallery.
- **Keepsake Card Studio (`/experiences/card-studio`):** Browser-only 4:5 printable greeting card designer (`1200 × 1500 px` PNG export) with local draft persistence.

All interactive state (good deeds, arcade best score, wish letters, shared postcards, card drafts, and snowfall toggle) is persisted privately in browser `localStorage` with zero accounts, tracking, or external transmission.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack), React 19, TypeScript
- **Styling & Typography:** Tailwind CSS v4, semantic CSS custom properties (`src/styles/tokens.css`), self-hosted `@fontsource/fjord-one`, `@fontsource/instrument-serif`, `@fontsource/plus-jakarta-sans`, and `@fontsource/ibm-plex-mono` via `next/font/local`
- **Icons & Motion:** Lucide icons (`lucide-react`), CSS micro-transitions, GSAP hero reveal, and DPR-capped Three.js snowfall with `prefers-reduced-motion` and tab-visibility support
- **Testing & QA:** Vitest + React Testing Library + Playwright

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
