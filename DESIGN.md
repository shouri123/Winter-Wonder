# Winter Wonder — White-First Christmas Wonderland Design System

## 1. Visual Direction
- **Theme:** White-First Christmas Wonderland — daylight crispness paired with evergreen and crimson festive craft.
- **Dominant Ground:** Pure white (`#FFFFFF` / `#FFFEFA`) and warm ivory (`#FFF8ED`) across all routes. Dark or near-black surfaces are restricted to readable ink (`#181818` / `#292721`) and never used as global page backgrounds.

## 2. Colour Tokens (`src/styles/tokens.css`)
- `--color-page`: `#FFFEFA` (primary canvas)
- `--color-surface`: `#FFFFFF` (cards, navigation, dialogs, form inputs)
- `--color-surface-warm`: `#FFF8ED` (warm ivory callout sections)
- `--color-red`: `#C62828` (primary CTAs, selected states, active markers)
- `--color-red-deep`: `#A91F2A` (primary hover, restrained feature panels)
- `--color-red-soft`: `#F7E7E4` (muted red validation / badge surface)
- `--color-green`: `#123B2A` / `#145334` (evergreen headings, secondary CTAs, progress fills)
- `--color-green-soft`: `#E8F0E5` / `#EAF3EC` (soft green highlight & success surface)
- `--color-gold`: `#D9A441` (decorative stars, dividers, highlights — never standalone meaning)
- `--color-ink`: `#181818` (primary body ink)
- `--color-muted`: `#5F5B53` (secondary copy)
- `--color-border`: `#EEE7DC` (subtle warm border hairline)
- `--color-danger`: `#B42318` (error & destructive actions)

## 3. Typography
- **Display (`--font-display`):** `Instrument Serif` (400 normal / italic), expressive Christmas storytelling scale (`42px–76px` desktop H1, `38px–52px` H2, tight `1.04–1.12` leading).
- **UI & Body (`--font-body`):** `DM Sans` (`400`, `500`, `600`, `700`), `16px–18px` body on `1.55–1.65` line-height, crisp `14px` UI labels & controls.
- **Tabular (`--font-mono`):** `IBM Plex Mono` (`400`, `500`) used sparingly for countdowns and coordinate telemetry.

## 4. Shared Components & Quality Rules
- Every interactive route (`/`, `/village`, `/wish-list`, `/good-deeds`, `/letters`, `/track-santa`, `/about`, `/experiences/card-studio`) shares `SiteHeader`, `HolidayDock`, `SiteFooter`, accessible `Dialog`, and `ToastProvider`.
- All persistence uses transparent device-local `localStorage`; demo routes and previews are labeled honestly.
- Minimum `44×44 px` touch targets, visible focus rings, `prefers-reduced-motion` parity, and non-WebGL fallbacks are mandatory.
