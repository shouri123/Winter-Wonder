# 04 — Site Architecture

**Architecture type:** Experience-led microsite with a homepage and progressive experience routes  
**Current implementation:** One long static page  
**Proposed structure:** Keep the homepage as the main entry point; add dedicated routes only when a feature has enough depth to justify one.

## 1. Information architecture goals

- Visitors should understand the experience in one screen.
- Core seasonal content should remain easy to discover.
- Signature experiences should be directly linkable and shareable.
- Navigation should remain consistent on desktop and mobile.
- The site should not grow into a collection of empty routes.

## 2. Proposed sitemap

| Route | Status | Purpose | Priority |
|---|---|---|---|
| `/` | First release | Main Winter Wonder experience and section journey | P0 |
| `/experiences` | Later | Index of interactive experiences | P1 |
| `/north-pole` | Later | A themed exploration page / experience hub | P1 |
| `/experiences/card-studio` | Later | Create, customize, preview, and export a Christmas card | P1 |
| `/experiences/snow-globe` | Later | Interactive snow globe | P1 |
| `/experiences/tree-studio` | Later | Decorate a 3D Christmas tree | P1 |
| `/gallery` | Optional route | Full curated visual gallery | P2 |
| `/stories` | Optional route | Longer Christmas and winter stories | P2 |
| `/music` | Optional route | Curated winter soundscape and audio controls | P2 |

### Route rule

A route should exist only if it has a distinct user task, enough content to justify a separate destination, and a useful direct-entry state. Otherwise, keep it as a section on `/`.

For the first release, preserve the current one-page journey and improve its navigation. Do not split every current section into a route.

## 3. Homepage section order

Recommended sequence:

1. **Hero** — identity, mood, primary CTA.
2. **Welcome / concept** — short explanation of the world.
3. **Explore experiences** — three clear destinations or feature cards.
4. **Winter gallery** — visual atmosphere.
5. **Stories and traditions** — editorial content.
6. **Seasonal calendar** — dates and events, with year/timezone.
7. **Christmas countdown** — a meaningful time-based anchor.
8. **Seasonal details** — recipes, music, or curated gifts.
9. **Wish / card CTA** — a shareable action.
10. **Footer** — navigation, project credits, privacy and asset information.

The existing reindeer section can remain as a playful supporting module if it is visually strong. It should not displace the higher-value signature experiences.

## 4. Navigation model

### Desktop

- Wordmark / logo.
- Discover (homepage anchor).
- Experiences (dropdown or menu).
- Stories.
- Gallery.
- Music toggle.
- Primary action: “Create a Card”.

### Mobile

- Logo.
- Menu button with a clear accessible name and expanded state.
- Full-height or drawer menu with the same destinations.
- Close button and Escape support.
- Return focus to the menu trigger when closed.
- Menu closes after route selection.

Do not expose different destinations on mobile and desktop. The mobile menu may use a different visual presentation, but it should have the same information architecture.

## 5. Component hierarchy

### Global shell

- `AppShell`
- `SiteHeader`
- `DesktopNavigation`
- `MobileNavigation`
- `SiteFooter`
- `PageTransition` (only if useful and accessible)
- `ToastRegion`
- `AudioController`
- `MotionPreferenceProvider`

### Homepage sections

- `HeroSection`
- `IntroSection`
- `ExperienceHighlights`
- `GallerySection`
- `StoriesSection`
- `EventsSection`
- `CountdownSection`
- `SeasonalContentSection`
- `WishOrCardCallout`

### Feature modules

- `SnowfallScene`
- `CardStudio`
- `SnowGlobeExperience`
- `TreeStudio`
- `Quiz`
- `RecipeDialog`
- `GalleryCarousel`
- `Countdown`

Keep feature-specific components inside their feature folder. Do not put all business logic into a single `components/` file.

## 6. Suggested project structure

For a Next.js App Router implementation:

```text
winter-wonder-2026/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── gallery/
│   │   └── characters/
│   ├── audio/
│   ├── models/
│   ├── textures/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── experiences/
│   │   │   ├── page.tsx
│   │   │   ├── card-studio/page.tsx
│   │   │   ├── snow-globe/page.tsx
│   │   │   └── tree-studio/page.tsx
│   │   ├── north-pole/page.tsx
│   │   ├── gallery/page.tsx
│   │   └── stories/page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── ui/
│   │   └── sections/
│   ├── features/
│   │   ├── snowfall/
│   │   ├── countdown/
│   │   ├── gallery/
│   │   ├── card-studio/
│   │   ├── snow-globe/
│   │   ├── tree-studio/
│   │   └── quiz/
│   ├── data/
│   │   ├── events.ts
│   │   ├── stories.ts
│   │   ├── recipes.ts
│   │   └── gallery.ts
│   ├── hooks/
│   ├── lib/
│   ├── styles/
│   └── types/
├── docs/
└── README.md
```

This is a target structure, not a requirement to create every folder immediately. Start only with the modules needed for the first release.

## 7. Content and data structure

Keep content separate from layout so seasonal text and data can be updated without editing component markup.

Example event model:

```ts
export type SeasonalEvent = {
  id: string;
  title: string;
  description: string;
  startsAt: string; // ISO 8601 with explicit offset or timezone policy
  location?: string;
  href?: string;
};
```

Example gallery model:

```ts
export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  title?: string;
  category?: "landscape" | "characters" | "details";
  credit?: string;
};
```

Example experience model:

```ts
export type Experience = {
  slug: string;
  title: string;
  description: string;
  href: string;
  status: "available" | "coming-soon";
  previewImage: string;
};
```

Do not put dates, image URLs, or long copy inline inside a React component when they belong in a content data file.

## 8. State ownership

| State | Recommended location | Persistence |
|---|---|---|
| Open mobile menu | Header component | None |
| Theme / appearance preference | Small preference hook | Local storage, if theme toggle remains |
| Audio playing state | Audio controller | Do not auto-play on return |
| Countdown | Derived from current time and config | None |
| Quiz selection/result | Quiz feature | Optional local storage |
| Card editor state | Card Studio | Local memory; optional draft storage |
| Gallery active item | Gallery component | None |
| Tree decorations | Tree Studio | Local draft only unless user exports |
| Cart | Remove from MVP or keep demo-only | Local storage only if clearly labelled |

Do not introduce Zustand simply because the app has multiple components. Add a global state library only when state genuinely spans several features and becomes difficult to manage locally.

## 9. Route transitions and deep links

- Every experience should have a direct URL.
- Every experience page needs a visible route back to the main site.
- Shared links should open in a meaningful state.
- Do not rely on client-only state to render essential text or navigation.
- Page transitions must not trap keyboard users or delay navigation.
- If an editor uses query parameters to preload a template, validate and sanitize those values.

## 10. Architecture decisions

| Decision | Recommendation |
|---|---|
| Homepage | Keep as the central story and navigation hub |
| Routes | Add only for features with a distinct task |
| Content | Typed static data files for the first release |
| Backend | None required for the first release |
| User accounts | Not required |
| Local storage | Preferences and optional drafts only |
| Navigation | Consistent destinations across breakpoints |
| 3D | Isolated feature modules with fallbacks |
| SEO | Route-specific metadata for dedicated pages |

**Architecture gate:** the route map, homepage order, and component boundaries should be approved before detailed implementation.
