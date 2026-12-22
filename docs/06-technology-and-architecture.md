# 06 — Technology Stack & Architecture

**Current stack:** Static HTML, inline CSS/JavaScript, Tailwind browser CDN, GSAP, Three.js, Lucide  
**Recommended direction:** TypeScript component architecture with a progressive migration  
**Status:** Proposed architecture; exact package versions should be selected at implementation time.

## 1. Architecture recommendation

Winter Wonder has outgrown a single HTML file because the roadmap includes multiple experiences and potentially shareable editor routes. A component-based architecture is now justified, but the migration should be staged.

**Recommended stack for the next iteration:**

| Layer | Recommendation | Reason |
|---|---|---|
| Framework | Next.js App Router | Supports the homepage plus dedicated experience routes |
| Language | TypeScript | Safer component contracts and feature data |
| Styling | Tailwind CSS | Consistent responsive utility system and build-time CSS |
| UI primitives | shadcn/ui selectively | Accessible primitives for dialogs, menus, forms, and controls |
| Motion | GSAP + ScrollTrigger | Keep for timeline-based and scroll-driven sequences |
| Small interactions | CSS transitions | Avoid adding a second large animation system for simple feedback |
| 3D | Three.js or React Three Fiber | Choose according to the feature; do not use both for the same scene |
| 3D helpers | Drei, only if using R3F | Avoid installing helpers before a real scene needs them |
| State | React state/hooks initially | Current state needs are relatively small |
| Global state | Zustand only if needed | Add only when state spans features and becomes hard to manage |
| Data | Typed local data modules *(optional D1 in Project B)* | Core Wonderland experiences run without requiring a database |
| Storage | Browser local storage *(optional D1/R2 sync in Project B)* | Guest Mode remains local-first and fully usable with no account |
| Hosting | Cloudflare Workers + Vinext (`Project A`) | Edge compute, Workers Static Assets, and Cloudflare Images; Vercel kept as rollback until DNS cutover |
| Quality | ESLint, formatter, Vitest, Playwright (Next.js + Vinext), CI | Verify both Next.js fallback and built Vinext Worker runtime |

## 2. Migration decision

### Preferred path: staged migration to Next.js + TypeScript

Use this if the team is committing to separate experience routes and modular feature development.

Suggested migration order:
1. Preserve the current repository state with a tag or backup branch.
2. Create a new app skeleton and confirm deployment.
3. Port the existing homepage section by section.
4. Move data out of HTML and into typed data files.
5. Extract theme, audio, toast, and modal behaviour into focused components.
6. Reintroduce the Three.js snowfall as an isolated client-only component.
7. Add dedicated routes only as their features become ready.
8. Remove old inline code after each migrated feature is tested.

### Alternative: lightweight static refactor

If the roadmap remains a single page with no real dedicated routes, a small Vite + TypeScript setup may be simpler. Do not migrate to Next.js solely because it is popular.

**Decision rule:** select the smallest architecture that supports the agreed route map, feature boundaries, and deployment model.

## 3. Runtime boundaries

### Server-rendered by default
Use server components for:
- Page layout and static content.
- Event/story/gallery data rendering.
- Metadata.
- Non-interactive sections.

### Client components only where required
Use client components for:
- Snowfall canvas/WebGL scene.
- Audio controller.
- Countdown if it updates every second in the browser.
- Card editor.
- Snow globe / tree interactions.
- Gallery controls.
- Theme preference.
- Local-storage-backed state.

Do not turn the whole application into one large client component.

## 4. Suggested source boundaries

```text
src/
├── app/                 # Routes, layouts, metadata
├── components/
│   ├── layout/          # Header, footer, page shell
│   ├── navigation/      # Desktop and mobile navigation
│   ├── ui/              # Shared accessible UI primitives
│   └── sections/        # Homepage sections
├── features/
│   ├── snowfall/
│   ├── countdown/
│   ├── gallery/
│   ├── card-studio/
│   ├── snow-globe/
│   ├── tree-studio/
│   ├── quiz/
│   └── audio/
├── data/                # Typed static content
├── hooks/               # Reusable hooks
├── lib/                 # Utilities and browser helpers
├── styles/              # Tokens and global styles
└── types/               # Shared TypeScript types
```

Keep a feature's components, hooks, types, and tests close to that feature. Shared UI should contain reusable primitives, not feature-specific business logic.

## 5. Animation architecture

### Use GSAP for
- Hero timeline.
- Scroll-triggered section reveals.
- A small number of choreographed transitions.
- Timeline-based experience sequences.

### Use CSS for
- Hover/focus states.
- Simple opacity and transform transitions.
- Loading skeletons.
- Small state changes.

### Avoid duplicate animation responsibilities

Do not install Framer Motion by default. If it is later selected for a concrete component-level use case, document what it does that CSS and GSAP do not already cover.

### Motion governance

- Respect `prefers-reduced-motion`.
- Avoid scroll hijacking.
- Keep animation durations consistent.
- Ensure a static state exists for every essential animated scene.
- Do not animate layout properties when transforms/opacity can achieve the same effect.
- Pause non-essential animation when the page is hidden.

## 6. 3D architecture

The current site uses vanilla Three.js for a particle-based snowfall background. It is not necessary to replace it with React Three Fiber immediately.

Choose one rendering approach per experience:

| Use case | Preferred approach |
|---|---|
| Small background particle field | Canvas/CSS first; vanilla Three.js if needed |
| Complex React-based scene | React Three Fiber |
| Isolated non-React canvas | Vanilla Three.js |
| Simple snow globe with limited interaction | CSS/Canvas/2.5D prototype first |
| Full tree with many interactive ornaments | R3F after interaction prototype proves value |
| Shader experiment | Isolated WebGL/GLSL feature module |

Do not use Rapier/physics, WebGPU, and multiple render frameworks in the first release.

### 3D lifecycle requirements

Every 3D feature must:
- Feature-detect WebGL/WebGPU support.
- Handle renderer creation failure.
- Cap pixel ratio.
- Handle resize and orientation changes.
- Dispose geometries, materials, textures, and renderers when unmounted.
- Pause or reduce work when off-screen or hidden.
- Support reduced motion.
- Have a static or simplified fallback.
- Avoid blocking the main thread with heavy model preparation.

## 7. State and storage

### First release
Use component state and a small preference hook.

Suggested local keys:
- `ww:theme`
- `ww:audio-preference`
- `ww:quiz-result`
- `ww:card-draft` (only if draft recovery is useful)

Do not persist transient menu state or every hover interaction.

### Storage safety
- Wrap local storage access in error handling.
- Validate values read from storage.
- Do not store secrets.
- Do not store unnecessary personal information.
- Provide a reset action for local editor state.

### Database decision
No Supabase or other backend is required for the first release. Add a backend only when a confirmed requirement exists, such as cross-device card drafts, user accounts, a real message-delivery workflow, or a public content feed.

## 8. Dependency policy

Every dependency must have a clear purpose and owner.

Before adding a package, answer:
1. Which feature needs it?
2. Can native browser APIs or CSS do the job?
3. Does it overlap with an existing dependency?
4. What is its client bundle and runtime impact?
5. Does it work on mobile and with reduced motion?
6. Is it maintained and compatible with the selected framework?

Avoid:
- Adding Lenis before proving native scroll is insufficient.
- Adding Rapier before a physics interaction has been approved.
- Adding WebGPU as a production requirement.
- Loading unpinned CDN `latest` dependencies.
- Adding a global state library for local component state.

## 9. Quality and delivery tooling

Recommended baseline:
- TypeScript strict mode.
- ESLint.
- Prettier or one agreed formatter.
- Unit tests for date logic and state utilities.
- Component tests for controls and forms.
- Playwright for key user journeys.
- GitHub Actions for lint, type-check, test, and production build.
- Dependency and secret scanning as part of repository hygiene.

## 10. Environment variables and secrets

The MVP should not need private environment variables. If a backend or third-party service is introduced later:
- Keep secrets server-side.
- Add `.env.example` with names only.
- Never commit API keys or private tokens.
- Validate environment variables at startup.
- Document which deployment environment uses each variable.

## 11. Deployment architecture

Recommended for the frontend-only first release:

```text
Visitor
  |
  v
Vercel / static hosting
  |
  v
Next.js application
  |-- Server-rendered page content
  |-- Client-side interactive features
  |-- Static images, audio, and 3D assets
  |
  +-- Browser local storage (preferences / local drafts)
```

No database or application API is required in this model.

## 12. Architecture decision record

| Decision | Recommendation | Status |
|---|---|---|
| Framework | Next.js App Router if dedicated routes remain in scope | Proposed |
| Language | TypeScript | Proposed |
| Backend | None for MVP | Proposed |
| UI primitives | Selective shadcn/ui | Proposed |
| Animation | GSAP + CSS | Proposed |
| 3D | Isolated feature modules; choose vanilla Three.js or R3F per feature | Proposed |
| Global state | Defer Zustand | Proposed |
| Database | Defer | Proposed |
| Deployment | Vercel | Proposed |

**Architecture gate:** do not install the full suggested stack at once. Build the homepage foundation with the minimum set of dependencies, then add libraries when a feature needs them.
