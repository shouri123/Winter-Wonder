# Winter Wonder 2026 — Design System (North Pole Midnight & Almanac Parchment)

**System name:** North Pole Midnight & Almanac Parchment  
**Product:** Winter Wonder 2026  
**Status:** Active canonical design contract — updated to align with the user-approved visual reference and dual reference templates.  
**Last revised:** 15 December 2026

> Deep starlight midnight skies (`#0A1324`), royal velvet crimson (`#A41E22`), alpine evergreen (`#1A4331`), glowing lantern gold (`#F2BE6A`), and warm airmail parchment (`#EFE1C6` / `#FBF9F5`) — combining storybook wonder with tactile, playable, and editorial craft.

---

## 1. Visual Identity & Core Palette

| Token | Hex | Role |
|---|---|---|
| `--np-midnight` | `#0A1324` | Primary dark starlight canvas |
| `--np-midnight-deep` | `#050E1F` | Deepest recessed arena / dock surface |
| `--np-surface` | `#131C2D` | Elevated midnight panel |
| `--np-surface-high` | `#212A3C` | Interactive dark surface & hover ground |
| `--np-crimson` | `#A41E22` | Primary festive action, Arcade pillar, wax seal |
| `--np-crimson-hover` | `#B2292B` | Primary CTA hover |
| `--np-evergreen` | `#1A4331` | Traditions pillar, alpine depth, positive progress |
| `--np-evergreen-bright` | `#A1D1B7` | Accessible mint-pine secondary highlight on dark |
| `--np-gold` | `#F2BE6A` | Lantern gold headlines, borders, scores, active stars |
| `--np-gold-ink` | `#281900` | Text on gold controls |
| `--np-parchment` | `#EFE1C6` | Warm vintage letter & countdown paper surface |
| `--np-parchment-ink` | `#3A2315` | Primary ink on parchment |
| `--np-parchment-muted` | `#6B4E37` | Secondary ink on parchment |
| `--np-paper` | `#FBF9F5` | Crisp daylight Almanac gazette contrast band |
| `--np-paper-alt` | `#F2EDE4` | Recessed paper block inside Almanac band |
| `--np-pine-ink` | `#14291E` | Primary dark ink on Almanac paper |
| `--np-snow` | `#DAE2FA` | Primary starlight text on midnight backgrounds |
| `--np-snow-muted` | `#BEC6DE` | Secondary copy on midnight backgrounds |
| `--np-border` | `rgba(218, 226, 250, 0.16)` | Subtle midnight divider |
| `--np-gold-border` | `rgba(242, 190, 106, 0.36)` | Warm brass frame border |

### Semantic Aliases
- Dark-first starlight canvas (`--color-canvas: var(--np-midnight)`, `--color-text: var(--np-snow)`, `--color-accent: var(--np-gold)`, `--color-primary: var(--np-crimson)`).
- `.surface-parchment`: Vintage letter & countdown paper (`--np-parchment` + `--np-parchment-ink` + red wax seal / airmail borders).
- `.surface-almanac`: Crisp Nordic Daylight Gazette contrast chapter (`--np-paper` + `--np-pine-ink` + `--np-crimson` rule accents).

---

## 2. Typography

- **Storybook Display:** `Fjord One` — warm, expressive storybook display serif for hero headlines (`Believe in the Magic`), pillar titles, and North Pole headers.
- **Almanac Editorial Serif:** `Instrument Serif` — refined condensed serif for the Nordic Daylight Almanac headlines, pull quotes, and postcard prose.
- **Body & UI:** `Plus Jakarta Sans` (16px base, `1.6` line-height) — crisp modern sans for readable copy, tabs, buttons, and forms.
- **Tabular Data & Numerals:** `IBM Plex Mono` (`font-variant-numeric: tabular-nums`) — countdown digits, arcade scores, deed progress (`12 / 25`), and gazette coordinates.

---

## 3. Material & Composition Rules

1. **No flat generic gray card grids:** Each primary feature carries its own distinct tactile material — Evergreen timber (`#1A4331`) for Traditions, Velvet Crimson (`#A41E22`) for Arcade, Midnight Frosted (`#172031`) for Shared Memories, Airmail Parchment (`#EFE1C6`) with a crimson wax seal for Santa's Letter & Countdown, and Daylight Gazette Paper (`#FBF9F5`) for the Winter Almanac section.
2. **Playable & participatory:** Include real playable mini-games (*Starlight Gift Catcher* timed arcade + *Nordic Ornament Memory Match* + *Christmas Lore Trivia*), interactive *Good Deeds Tracker*, live *Shared Memories & Postcards Wall*, and *Christmas Card Studio* (`/experiences/card-studio`).
3. **Icons & imagery:** Use Lucide icons exclusively (never raw emoji as UI chrome). Pair custom generated North Pole storybook artwork (moonlit sleigh hero, glowing cottage, velvet gift box, crystal snowglobe, parchment village horizon) with existing optimized character & gallery assets.
4. **Honesty, accessibility & motion discipline:** Local-only browser persistence (`localStorage` under `ww:*`) with explicit honest labels; zero fake orders or fake email sends; WCAG 2.2 AA focus rings, `44×44px` minimum targets, `Escape`/focus-restoring dialogs, audio off by default, `prefers-reduced-motion` support, and non-WebGL snowfall fallback.
