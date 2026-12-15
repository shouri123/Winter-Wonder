# Winter Wonder 2026 — White-First Christmas Wonderland

A playful, illustrated, local-first Christmas web experience built with Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, GSAP, and Three.js.

## Destinations & Features

Every route shares a cohesive **White-First Christmas Wonderland** design system (`#FFFEFA` / `#FFFFFF` white ground, `#FFF8ED` warm ivory, `#145334` evergreen, `#C62828` Christmas red, `#D9A441` gold accent, `Instrument Serif` display typography, and `DM Sans` UI controls) while giving each page its own visual storytelling and interactive tools:

- **Home (`/`):** Crystal snowglobe hero, quick destination cards, *The Magic of Christmas* hub, Wish List & Good Deeds spotlights, live Christmas 2026 countdown, playable *Workshop Arcade* (Starlight Gift Catcher, Lore Trivia, Nordic Ornament Memory Match), *Midwinter Almanac* traditions, *Hearth Kitchen* recipes, *Scenes along the ridge* gallery, and *Shared Memories Wall*.
- **Santa's Village (`/village`):** Illustrated village hero, interactive clickable/hoverable landmark map (*Elf Quarters*, *Santa's Workshop*, *Reindeer Barn*, *Christmas Gift Factory*, *Santa's House & Office*), mobile destination stack, and detail inspector.
- **Christmas Wish List (`/wish-list`):** Personal wish organizer with category filters (`Toys`, `Books`, `Clothes`, `Electronics`, `Other`), Add/Edit/Delete controls, empty state, and `localStorage` persistence (`ww:wishlist`).
- **Good Deeds (`/good-deeds`):** Four kindness categories (*Help Others*, *Share Happiness*, *Care for Nature*, *Be Thankful*), one-tap `I Did This` logging, ornament milestone badges (`1`–`25`), green progress tracker, and device-private journal (`ww:good-deeds-log`).
- **Letters to Santa (`/letters`):** Cream parchment stationery composer (`Name / Nickname`, optional `Age`, `Subject`, `Message`, optional Wish List attachment), live wax-seal preview, and honest local keepsake envelope confirmation (`ww:santa-letters`).
- **Track Santa (`/track-santa`):** Interactive stylized globe preview (`Demo Route Preview` clearly labeled separately from live radar telemetry), six westbound destination pins, animated route preview controls, live local Christmas countdown, and accessible milestone table.
- **Card Studio (`/experiences/card-studio`):** Browser-only 4:5 greeting card customizer and PNG exporter (`1200 × 1500 px`).
- **About (`/about`):** Privacy notes, local-first craft overview, and directory links.

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build production static bundle (`next build`) |
| `npm run start` | Serve built production app (`next start`) |
| `npm run lint` | Run ESLint across repository |
| `npm run typecheck` | Run TypeScript (`tsc --noEmit`) |
| `npm test` | Run Vitest unit & component tests |
| `npm run test:e2e` | Run Playwright visual & end-to-end tests |

## Architecture & Docs

- Visual Tokens & Rules: [`DESIGN.md`](DESIGN.md)
- Visual QA Scorecard & Findings: [`docs/VISUAL_QA_REPORT.md`](docs/VISUAL_QA_REPORT.md)
- Specification Docs: [`docs/`](docs)
