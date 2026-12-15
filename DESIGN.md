---
version: alpha
name: North Pole
description: "Dark interface measured from christmas-theme-website.vercel.app: sofiaSansExtraCondensed type with sofiaSans, red accents, tonal surfaces and 4px corners."
colors:
  background: "#0D131A"
  surface: "#0D131A"
  on-surface: "#EAEFF6"
  on-background: "#EAEFF6"
  on-surface-variant: "#A9B2BC"
  surface-container-low: "#0D131AE6"
  outline: "#333E4A"
  outline-variant: "#A41E22"
  primary: "#A41E22"
  on-primary: "#FFFFFF"
typography:
  headline-display:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 168px
    fontWeight: 800
    lineHeight: 0.92
  headline-lg:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 70px
    fontWeight: 800
    lineHeight: 0.92
  headline-md:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 48px
    fontWeight: 800
    lineHeight: 0.92
  headline-sm:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 36px
    fontWeight: 800
    lineHeight: 0.92
  title-lg:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 30px
    fontWeight: 800
    lineHeight: 1.2
  body-md:
    fontFamily: sofiaSans
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: sofiaSans
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label-md:
    fontFamily: sofiaSans
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.55
  code:
    fontFamily: ibmPlexMono
    fontSize: 24px
    fontWeight: 500
    lineHeight: 1.33
  headline-display-mobile:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 74px
    fontWeight: 800
    lineHeight: 0.92
  headline-lg-mobile:
    fontFamily: sofiaSansExtraCondensed
    fontSize: 44px
    fontWeight: 800
    lineHeight: 0.92
rounded:
  md: 4px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  gutter: 24px
  section: 112px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 12px 24px
    height: 46px
  button-outline:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 0px 14px
    height: 44px
  button-ghost:
    textColor: "{colors.on-surface}"
    typography: "{typography.label-md}"
    rounded: "{rounded.md}"
    padding: 0px 14px
  card:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-md}"
    rounded: "{rounded.md}"
    padding: 32px
  link:
    textColor: "{colors.on-surface-variant}"
---

# North Pole Design System

## Overview

North Pole describes itself as: "Play Starlight Gift Catcher, answer winter lore trivia, read six regional Christmas traditions, and design a printable greeting card." The interface is dark, built on **Cool Charcoal (#0D131A)** with **Cool Mist (#EAEFF6)** text, and **Red (#A41E22)** as the main accent.

Type is set in **sofiaSansExtraCondensed** and **sofiaSans**, with **ibmPlexMono** for code. Headlines run large; body text is 17px. The surface language is flat. Corners are 4px (`--radius: 4px`).

Measured from [christmas-theme-website.vercel.app](https://christmas-theme-website.vercel.app/) on December 15, 2026 at 1440×900 and 390×844 from 235 rendered elements.

## Colors

- **Ground (`--ground`):** `#0D131A` — primary page canvas.
- **Surface / Playfield (`--surface` / `--field`):** `#161F28` (`--on-field: #FFFFFF`) — reserved for one playfield block on the page.
- **Line (`--line`):** `#333E4A` — 1px borders and section hairlines.
- **Primary Ink (`--ink`):** `#EAEFF6` — 16.2:1 contrast on `#0D131A`.
- **Muted Ink (`--muted`):** `#A9B2BC` — 8.7:1 contrast on `#0D131A`.
- **Accent (`--accent`):** `#A41E22` (`--on-accent: #FFFFFF`) — reserved strictly as a button fill for **Explore the North Pole** and active focus rings, never text on ground and never colored shadows.

## Typography

Self-hosted via `@fontsource/sofia-sans-extra-condensed`, `@fontsource/sofia-sans`, and `@fontsource/ibm-plex-mono`:

- **Display / Hero (`h1`):** Sofia Sans Extra Condensed `800`, `line-height: 0.92`, `clamp(74px, 11.7vw, 168px)` (`text-wrap: balance`).
- **Section Headings (`h2`):** Sofia Sans Extra Condensed `800`, `line-height: 0.92`, desktop `70px` (`44px` on narrow mobile).
- **Body Copy:** Sofia Sans `400`, `17px` on `1.55`.
- **UI Labels / Controls:** Sofia Sans `600`, `14px`.
- **Monospace (`ibmPlexMono`):** Strictly for code, CLI references, and tabular numeric data tables (countdown table).

## Rules & Motion

- Single `4px` radius (`--radius: 4px`) on buttons, inputs, cards, and images; zero drop shadows except floating modals (`Dialog` / `ToastProvider`); no `backdrop-filter` outside the sticky top bar.
- Enter curve `cubic-bezier(0.23, 1, 0.32, 1)`, transitions under `250ms` naming explicit properties (`transform`, `opacity`, `background-color`).
- Primary CTA press response `scale(0.97)` over `140ms`, hover color `160ms` under `@media (hover: hover) and (pointer: fine)`.
- Scroll animations omitted; `prefers-reduced-motion: reduce` keeps opacity fades and disables movement and Three.js snowfall.
