# 05 — Feature Specifications

This document defines the behaviours and acceptance criteria for the Winter Wonder features. Priority is based on visitor value and implementation risk, not technical novelty.

## 1. Priority model

- **P0 — Release-critical:** needed for a complete, polished first release.
- **P1 — Signature:** high-value differentiators to build once the foundation is stable.
- **P2 — Experimental:** optional technical exploration, not a release dependency.

## 2. Feature backlog

| Feature | Priority | User value | Technical risk |
|---|---|---|---|
| Cinematic homepage | P0 | Establishes the product identity | Medium |
| Responsive navigation | P0 | Helps visitors explore | Low |
| Snowfall atmosphere | P0 | Creates the seasonal feeling | Medium |
| Christmas countdown | P0 | Gives the experience a timely anchor | Low |
| Gallery | P0 | Curated visual exploration | Low |
| Stories / traditions | P0 | Gives the site substance beyond effects | Low |
| Event calendar | P0 | Makes seasonal content useful | Low |
| User-controlled audio | P0 | Adds atmosphere without forcing sound | Low |
| Christmas Card Studio | P1 | Creates a shareable outcome | Medium |
| Snow Globe | P1 | Memorable direct interaction | Medium |
| Christmas Tree Studio | P1 | Personalization and repeat interaction | High |
| Holiday quiz | P1 | Light, shareable participation | Low |
| North Pole exploration | P1 | Provides a themed experience hub | Medium |
| Aurora shader | P2 | Technical visual experiment | High |
| Physics gift interaction | P2 | Playful interaction | High |
| WebGPU environment | P2 | Learning / rendering experiment | Very high |

## 3. P0 feature specifications

### F-01 — Cinematic homepage

**Purpose:** Communicate the identity and guide the visitor into the experience.

**Behaviour**
- Show one clear hero statement and a short description.
- Provide one primary CTA and one secondary exploration action.
- Use a high-quality image or art-directed scene.
- Avoid a long blocking loader.
- Preserve the composition on mobile.

**Acceptance criteria**
- The product purpose is clear within the first screen.
- The primary CTA has a working destination.
- Hero text remains readable at narrow widths.
- No important content depends on a hover-only interaction.
- The page remains usable if the ambient animation fails.

### F-02 — Responsive navigation

**Behaviour**
- Same destination list on desktop and mobile.
- Mobile menu opens and closes through a button.
- Escape closes the menu.
- Focus moves into the menu when opened and returns to the trigger when closed.
- Navigation closes after a route selection.

**Acceptance criteria**
- Menu state is exposed using `aria-expanded`.
- Buttons have accessible names.
- Keyboard-only users can reach every destination.
- No horizontal overflow at narrow widths.

### F-03 — Snowfall atmosphere

**Purpose:** Add a subtle layer of seasonal depth.

**Behaviour**
- Snow is a non-interactive visual layer behind content.
- Particle density adapts to device and performance.
- Snow can be disabled or reduced.
- Use a CSS/canvas fallback if WebGL is unavailable.

**Acceptance criteria**
- Text and controls remain easy to read.
- The scene does not intercept pointer or touch input.
- Reduced-motion mode disables or substantially simplifies the effect.
- Rendering pauses when the tab is hidden.
- Device pixel ratio is capped.
- The page has no uncaught WebGL initialization errors.

**Implementation note:** The current Three.js snowfall can be used as a starting reference. It currently creates 800 particles on mobile and 2,000 on desktop, but the new implementation must also consider DPR, frame rate, visibility, resize, and context failure.

### F-04 — Christmas countdown

**Target date:** 25 December 2026.

**Behaviour**
- Display days, hours, minutes, and seconds.
- Display the timezone policy clearly.
- Use the visitor's local timezone if the campaign is intended to count down to local midnight.
- At zero, show a “Merry Christmas” state instead of freezing silently.
- Do not assume the next year's target without an explicit campaign rule.

**Acceptance criteria**
- The target is configurable from one location.
- The date label and calculated target cannot drift apart.
- The display updates once per second while visible.
- Invalid date configuration shows a safe fallback.
- Tests cover before, at, and after the target time.

### F-05 — Gallery

**Behaviour**
- Curated images, not an endless stock-image collection.
- Support touch scrolling on mobile.
- Provide explicit previous/next controls where needed.
- Support keyboard movement and visible focus.
- Use descriptive alt text.

**Acceptance criteria**
- Controls work without a mouse.
- Images have appropriate dimensions and loading behaviour.
- The carousel does not create page-level horizontal overflow.
- Empty or failed images have a graceful fallback.

### F-06 — Stories and traditions

**Behaviour**
- Present short editorial stories with title, excerpt, and optional deeper reading.
- Separate cultural history from fictional North Pole storytelling.
- Review date-sensitive details and claims.

**Acceptance criteria**
- Text is readable and not embedded in images.
- Long copy uses a constrained line length.
- Links and source notes are available for factual historical content where appropriate.

### F-07 — Seasonal events

**Behaviour**
- Events are data-driven, not hard-coded into repeated markup.
- Show date, year, time, timezone, and location where relevant.
- Clearly identify fictional/in-site events versus real-world events.

**Acceptance criteria**
- No ambiguous date labels.
- All cards have meaningful content.
- Event links are only shown when a real destination exists.

### F-08 — Audio controller

**Behaviour**
- Audio starts only after explicit user action.
- Play/pause state is visible.
- Audio failure is handled gracefully.
- Respect the visitor's choice during the current session.

**Acceptance criteria**
- No autoplay on first visit.
- Control is keyboard accessible.
- The button announces whether audio is playing.
- Sound is not required to understand any content.

## 4. P1 signature feature specifications

### F-09 — Christmas Card Studio

**Purpose:** Make a personalized, shareable output the visitor can keep.

**Minimum flow**
1. Choose a template.
2. Edit recipient, message, and signature.
3. Preview card.
4. Download an image or share through native browser sharing where supported.
5. Show a clear completion state.

**Acceptance criteria**
- Works on mobile and desktop.
- Input text is validated and safely inserted.
- Downloaded image matches the preview.
- No registration is required.
- The interface states that the card is downloaded/shared by the visitor; no email is sent by the app.

**Suggested first version:** 3 templates, 2 layout variants, simple text personalization, PNG export.

### F-10 — Snow Globe

**Behaviour**
- One clear focal scene.
- Pointer/touch drag rotates or moves the globe.
- A shake gesture or button triggers a short snow burst.
- Reset returns to the default scene.
- Scene can be simplified for reduced motion or lower-end devices.

**Acceptance criteria**
- Touch and mouse work.
- Controls have labels and visible states.
- No persistent input lock.
- A static preview remains available without WebGL.

### F-11 — Christmas Tree Studio

**Behaviour**
- Display a 3D or layered 2.5D tree.
- Allow a visitor to select an ornament and place it.
- Allow removal or reset.
- Keep the interaction bounded and easy to understand.
- Provide a screenshot/export path only after the basic editor works.

**Acceptance criteria**
- The tree is usable on touch screens.
- Ornaments can be selected and placed without precision drag-only controls.
- The visitor can reset the scene.
- Asset loading is progressive and has a fallback.

**Recommendation:** prototype the interaction in 2.5D first. Use a full 3D model only if the added depth materially improves the experience.

### F-12 — Holiday quiz

**Behaviour**
- Ask a short set of questions or use the existing three-option format as a first version.
- Show one clear result.
- Allow the visitor to copy/share the result.
- Avoid storing unnecessary personal data.

**Acceptance criteria**
- Same answers produce the same result.
- Results remain understandable without animation.
- Clipboard failure has a fallback.
- Sharing uses the Web Share API only when available.

### F-13 — North Pole experience

**Behaviour**
- Act as a hub for the signature experiences.
- Use a limited set of interactive points, not a large open world.
- Each point has a visible label and clear destination.
- Keep navigation and exit paths obvious.

**Acceptance criteria**
- The user can reach each featured experience without searching.
- All hotspots have keyboard alternatives.
- A static/list view exists for touch and accessibility.

## 5. P2 experimental features

### E-01 — Northern lights shader
- Build as an isolated background experiment.
- Keep it behind content and away from interactive controls.
- Use a static gradient fallback.
- Do not make it a performance requirement.

### E-02 — Physics-based gift interaction
- Prototype a single interaction before building an entire physics environment.
- Keep interactions short and reversible.
- Avoid requiring precise device motion sensors.

### E-03 — WebGPU experiment
- Separate from the production homepage.
- Feature-detect capability.
- Provide WebGL or static fallback.
- Record what was learned and whether the result is worth shipping.

## 6. Features to reframe from the current site

| Existing feature | Recommended direction |
|---|---|
| Shop + cart | Reframe as “Holiday Picks” / gift inspiration unless real commerce is implemented |
| Checkout success | Remove or label as a demo; never claim a real order |
| Wish letter | Keep the animation, but say “saved locally” unless a backend sends it |
| Countdown | Change from 1 January 2026 to 25 December 2026 and define the completion state |
| Reindeer profiles | Keep as a supporting seasonal story module |
| Recipes | Keep as optional editorial content; verify content and images |
| Quiz | Improve result sharing and keyboard support |

## 7. Feature definition template

Before coding a new feature, fill in:

```text
Feature:
User problem / desire:
Primary user:
Entry point:
Main interaction:
Success state:
Error / empty state:
Mobile behaviour:
Keyboard behaviour:
Reduced-motion behaviour:
Fallback:
Data stored:
Dependencies:
Priority:
Acceptance tests:
```

**Feature gate:** no feature enters implementation without a defined success state, fallback, mobile behaviour, and acceptance criteria.

## 8. Experience art direction and component contracts

The canonical visual rules live in `../DESIGN.md`. The following contracts explain how those rules apply to each major feature.

| Feature | Dominant visual idea | Layout pattern | Signature interaction | Required fallback |
|---|---|---|---|---|
| Homepage | A lit winter settlement / mountain passage | Full-bleed cinematic hero followed by varied editorial chapters | A restrained depth/reveal moment that guides entry | Static hero image with complete DOM content |
| North Pole / Atlas | A winter map with a few warm points of light | Full-width map stage plus semantic destination list | Tap/select a destination to reveal its place card and route | Accessible list/grid of places |
| Card Studio | A premium seasonal print object | Large live preview with a compact editor rail; bottom sheet on phones | Edit copy and watch the proof update immediately | DOM preview and a static template export |
| Snow Globe | One detailed glass object with a warm focal point | Centred scene with a small control rail | Shake button / pointer gesture creates snow that settles | Poster image and button-driven CSS/canvas snow |
| Tree Studio | A sculptural tree as a personal keepsake | Large object stage with a restrained ornament tray | Select, tap to place, undo/remove, reset | Layered 2.5D/DOM version |
| Gallery | Curated winter photography as a visual sequence | Variable-size image frames and editorial captions | Controlled next/previous and swipe | Static ordered gallery list |
| Stories | Winter field notes | Narrow reading column with occasional full-width image | Expand or navigate to a story only when it deepens context | Plain readable article content |
| Seasonal calendar | A quiet timeline of meaningful dates | Event rows / timeline, not repetitive shopping cards | Filter or expand event details | Static chronological list |

### Layout variation rule

A section layout is chosen to express its content, not to satisfy a template checklist. The page should intentionally alternate between:

- immersive landscape;
- open editorial text;
- asymmetric image/text spread;
- full-bleed visual pause;
- interactive object stage;
- date/event timeline;
- quiet closing call to action.

Do not render all of these as the same rounded card component. Reuse typography, tokens, focus behavior, and interaction primitives, while allowing layout composition to vary.

### Interaction-state definition

For every signature experience, specify and implement:

- `idle` — clear entry state and instruction;
- `active` — user is interacting;
- `selected` — selected option/object is obvious;
- `success` — exact outcome confirmed;
- `error` — what failed and how to recover;
- `loading` — only when real loading occurs, with reserved layout space;
- `reduced-motion` — same task with movement removed or simplified;
- `fallback` — static/DOM path when graphics capability is unavailable.

Do not add a state merely because a component library offers one. States must correspond to actual behavior.

## 9. Feature quality gate

Before implementation starts, the feature owner/agent must attach:

1. One-sentence user value.
2. One-sentence visual concept.
3. A desktop and mobile wireframe or screenshot reference.
4. The primary interaction sequence.
5. Keyboard and touch equivalents.
6. Reduced-motion and no-WebGL behavior.
7. Asset and dependency requirements.
8. Acceptance tests and success/error copy.

The feature cannot enter implementation if its visual idea is only “make it interactive” or “add 3D”.
