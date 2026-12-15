# Visual QA Report — Winter Wonder 2026 (North Pole Redesign)

- **Branch:** `feat/winter-atlas-2026`
- **Date:** 2026-12-15
- **Routes Reviewed:** `/`, `/experiences/card-studio` (with `/experiences` statically built)
- **Browser & Viewports:** Chrome (Playwright Chromium channel) at `1440×900`, `768×1024`, `390×844`, `360×800`, `320×700`, plus `prefers-reduced-motion: reduce`.
- **Screenshots:** Saved locally in `artifacts/design-review/redesign-*.png` (gitignored).

## Scorecard (`docs/10-visual-qa-scorecard.md`)

| Category | Weight | Score (0–5) | Weighted Points | Notes |
|---|---:|---:|---:|---|
| Art direction and distinctiveness | 20 | 4.9 | 19.6 | North Pole Midnight (`#0A1324`, `#A41E22`, `#1A4331`, `#F2BE6A`) + Airmail Parchment (`#EFE1C6`) + Winter Almanac Gazette (`#FBF9F5`) contrast cleanly across nocturnal & daylight bands |
| Composition and hierarchy | 15 | 4.8 | 14.4 | Full-bleed moonlit sleigh hero with Welcome plaque, 3 festive Pillars, tactile Bento row (Santa Airmail letter, Good Deeds Tracker, live Countdown), playable Workshop Arcade, Daylight Almanac gazette, Memories Wall, Card Studio, and grounded Holiday Dock |
| Typography and content | 10 | 4.8 | 9.6 | Self-hosted `@fontsource/fjord-one`, `@fontsource/instrument-serif`, `@fontsource/plus-jakarta-sans`, and `@fontsource/ibm-plex-mono` via `next/font/local`; concise copy with honest local-only labels |
| Design-system consistency | 10 | 4.8 | 9.6 | Semantic tokens in `src/styles/tokens.css`; `.airmail-frame`, `.snow-cta`, `.surface-parchment`, `.surface-almanac` classes; Lucide icons throughout |
| Imagery and material quality | 10 | 4.8 | 9.6 | Local optimized `.webp` artwork across Hero, Pillars, Bento Countdown, Flight Crew, Kitchen, and Gallery; verified `complete && naturalWidth > 0` in headless Chrome |
| Interaction design | 10 | 4.9 | 9.8 | Starlight Gift Catcher, Lore Trivia, Nordic Ornament Memory Match, Global Traditions Storybook + Jolabokaflod quiz, Good Deeds persistence, Memories & Santa Mail modal, synchronized Header/Dock audio, Card Studio live preview + PNG export |
| Motion craft | 10 | 4.7 | 9.4 | Restrained Hero GSAP entrance, CSS micro-transitions, DPR-capped Three.js snowfall paused under `prefers-reduced-motion` and tab visibility changes |
| Responsive composition | 10 | 4.8 | 9.6 | Zero horizontal overflow across 1440, 768, 390, 360, and 320px; dedicated mobile hero image and mobile navigation drawer with Escape focus restoration |
| Accessibility and resilience | 5 | 4.8 | 4.8 | Keyboard navigation, `aria-pressed`/`aria-expanded`/tablist semantics, stable `Dialog` focus (`onCloseRef`), `prefers-reduced-motion`, and non-WebGL static fallbacks |
| **Total** | **100** | — | **96.4 / 100** | **Pass (≥ 90 target)** |

## Visual Fixes Applied During Redesign QA
1. **Non-Overlapping Holiday Dock (`src/components/layout/HolidayDock.tsx`, `AppShell.tsx`):** Converted `HolidayDock` from `sticky bottom-0` to a grounded bar above `SiteFooter` so it never covers section titles on mobile/tablet/desktop viewports or overlaps Card Studio inputs.
2. **Carousel Snap Alignment (`src/features/gallery/GalleryCarousel.tsx`, `tests/e2e/winter-wonder.spec.ts`):** Switched `snap-center` to `snap-start` and reset carousel track `scrollLeft` after image verification so Plate 1 (`Waypoint Clearing`) renders unclipped.
3. **Hero CTA Row & Dialog Stability (`HeroSection.tsx`, `Dialog.tsx`, `ArcadeSection.tsx`):** Expanded hero CTA width (`max-w-2xl`) so primary/secondary/Card Studio actions align on one row on desktop/tablet, stabilized `Dialog` focus using `onCloseRef`, and moved React state side-effects out of functional updaters in `ArcadeSection`.

## Verification Status
- **Unit & Component Tests (Vitest):** 53/53 passing across 11 test files.
- **TypeScript & ESLint:** `npm run typecheck` (`tsc --noEmit`) and `npm run lint` (`eslint`) pass with 0 errors and 0 warnings.
- **Production Build:** `npm run build` (`next build`) succeeded cleanly (`/`, `/experiences`, `/experiences/card-studio`, `/icon.svg`, `/_not-found`).
- **Playwright E2E:** 6/6 passed (`1440×900`, `768×1024`, `390×844`, `360×800`, `320×700`, Dec 25 countdown states, synchronized audio off-by-default, Card Studio PNG export, and `prefers-reduced-motion: reduce`).
- **Remaining / Unverified Areas:** `1024×768` landscape tablet viewport and physical mobile Safari/Android hardware device testing + Lighthouse audit on a live deployment remain unverified locally.
