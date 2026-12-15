# 07 — Asset Inventory, Performance & Accessibility

**Purpose:** Establish asset ownership, delivery standards, performance budgets, and accessibility requirements before the next implementation phase.

## 1. Current asset inventory

The inspected `main` branch contains the following local assets:

| Asset | Approx. size | Current use | Action |
|---|---:|---|---|
| `1.png` | 2.11 MiB | Dancer image | Convert to AVIF/WebP; rename |
| `2.png` | 2.32 MiB | Prancer image | Convert to AVIF/WebP; rename |
| `3.png` | 2.18 MiB | Rudolph image | Convert to AVIF/WebP; rename |
| `4.png` | 5.17 MiB | Dasher image | Convert to AVIF/WebP; rename and resize |
| `Gemini_Generated_Image_n28mq3n28mq3n28m.png` | 6.06 MiB | Santa image | Convert to AVIF/WebP; rename; record generation/source details |
| `Jingle Bells _ The original song _ Written in 1850 by James Lord Pierpont _ Christmas _ Thanksgiving.mp3` | 1.26 MiB | Background music | Rename; verify the recording licence; consider a compressed format |

The main HTML also references remote images from Unsplash and Dreamstime. Those should be added to the same asset register rather than treated as untracked decoration.

## 2. Asset naming and directory plan

Use predictable, lowercase, descriptive filenames.

```text
public/
├── images/
│   ├── hero/
│   │   ├── winter-hero.avif
│   │   └── winter-hero-mobile.avif
│   ├── characters/
│   │   ├── dasher.webp
│   │   ├── dancer.webp
│   │   ├── prancer.webp
│   │   ├── rudolph.webp
│   │   └── santa.webp
│   ├── gallery/
│   └── recipes/
├── audio/
│   ├── winter-ambience.mp3
│   └── jingle-bells.mp3
├── models/
├── textures/
└── icons/
```

Keep the original high-resolution files in a separate source/archive location if they may be needed again. Production assets should be optimized variants.

## 3. Asset register template

Track these fields for every image, audio file, font, model, and texture:

| Field | Description |
|---|---|
| Asset ID | Stable internal identifier |
| Filename | Production filename |
| Type | Image, audio, font, model, texture, video |
| Use | Hero, gallery, character, background, etc. |
| Source | Creator, URL, or generation workflow |
| Licence | Licence/permission and any conditions |
| Dimensions / duration | Pixel size, aspect ratio, or length |
| Original size | Source file size |
| Optimized size | Production file size |
| Alt text / transcript | Accessibility description where relevant |
| Status | Approved, needs review, replace, archived |

### Rights and attribution checks

- Unsplash images still need their source and asset details recorded.
- The Dreamstime image must be checked against its licence and intended use.
- A generated image should have its origin and any model/tool terms recorded.
- The composition of “Jingle Bells” is old, but the specific sound recording may have separate rights. Verify the recording, not just the song title.
- Do not ship an asset whose source or permitted use is unknown.

## 4. Image delivery standards

- Use AVIF or WebP for photographic assets where supported by the build pipeline.
- Generate at least desktop and mobile variants for the hero.
- Use appropriate `sizes` and responsive sources.
- Lazy-load below-the-fold images.
- Do not lazy-load the primary LCP image.
- Include explicit width and height or an aspect-ratio container to avoid layout shift.
- Use descriptive alt text for meaningful images.
- Use empty alt text for purely decorative images.
- Avoid shipping full-resolution originals when a smaller rendition is sufficient.

### Suggested starting budgets

These are project targets to validate, not claims about current performance.

| Asset type | Suggested target |
|---|---|
| Hero image | Prefer 250–450 KB per delivered variant |
| Standard content image | Prefer under 200–250 KB |
| Small decorative image | Prefer under 100 KB |
| Audio sample | Keep short; offer an efficient stream/download format |
| 3D model | Compress geometry and textures; load only when needed |
| First-screen asset payload | Keep deliberately small; avoid loading every gallery item up front |

Actual budgets depend on visual quality and delivery conditions. Measure on a representative phone and a slower network.

## 5. Audio standards

- Audio is off by default.
- The user must initiate playback.
- Playback state is visible and announced to assistive technology.
- Always provide pause/stop.
- Keep audio separate from essential instructions.
- Handle failed network or decode operations.
- Avoid hidden looping sound.
- Verify rights for the specific recording.
- Consider a short loop or optional compressed ambient file rather than loading a long track immediately.

## 6. 3D model and texture standards

For a future tree or snow globe:
- Prefer optimized GLB/glTF.
- Use compressed textures where supported.
- Keep model polygon counts appropriate for the target device.
- Load models on demand rather than on the homepage by default.
- Show a lightweight poster/preview while loading.
- Dispose of resources when the experience unmounts.
- Keep a 2D fallback.
- Do not load a large model until the visitor enters that experience.

## 7. Performance budgets

### User-facing performance goals

| Metric / area | Target |
|---|---|
| Largest Contentful Paint | Good range on representative devices |
| Interaction to Next Paint | Good range; no long main-thread tasks from effects |
| Cumulative Layout Shift | Good range; reserve space for images and content |
| First-screen loading | Hero content visible without waiting for 3D |
| JavaScript | Keep initial client code lean; load feature modules on demand |
| 3D | Start only when needed; cap DPR; pause when hidden |
| Images | Responsive, compressed, and lazy below the fold |
| Audio | Never required for the core experience |

Use current Core Web Vitals guidance when validating thresholds. The values above are targets to reach through measurement, not an assertion that the current project already meets them.

### Runtime performance rules

- Do not create a WebGL renderer if the user has disabled motion or the device cannot support it.
- Cap renderer pixel ratio, for example at `Math.min(window.devicePixelRatio, 1.5)` as a starting point.
- Pause animation when `document.visibilityState !== "visible"`.
- Consider `IntersectionObserver` to pause off-screen scenes.
- Avoid updating React state on every animation frame.
- Avoid large synchronous image/model parsing on the main thread.
- Do not load every signature experience on the homepage.
- Test on low- and mid-range Android devices, not only a desktop development machine.

## 8. Accessibility requirements

Target WCAG 2.2 AA as the design and test baseline.

### Keyboard and focus
- Every interactive control is reachable by keyboard.
- Focus order follows the visual and reading order.
- Focus is clearly visible.
- No keyboard traps.
- Dialogs move focus inside when opened and return focus when closed.
- Escape closes non-critical dialogs and menus.

### Semantics
- Use one meaningful page-level `h1`.
- Headings follow a logical hierarchy.
- Buttons perform actions; links navigate.
- Icon-only buttons have accessible names.
- Menus expose open/closed state.
- Dialogs have an accessible title and description.
- Status messages use an appropriate live region where needed.

### Motion
- Respect `prefers-reduced-motion`.
- Avoid flashing or intense high-frequency effects.
- Do not force users through a long animation.
- Provide pause/stop for non-essential continuous movement.
- Do not make information available only during an animation.

### Colour and text
- Text meets contrast requirements.
- Do not use colour alone to communicate status.
- Avoid small, low-contrast uppercase labels for essential information.
- Support browser zoom and text scaling.

### Audio
- No autoplay.
- Visible play/pause state.
- No essential information conveyed through audio alone.

### Touch
- Controls have comfortable touch targets.
- Swipe gestures have button/keyboard alternatives.
- No interaction depends on hover.

## 9. Responsive test matrix

| Class | Suggested viewport | Main checks |
|---|---|---|
| Small phone | 320–360 px | No overflow, readable copy, menu and forms usable |
| Standard phone | 390–430 px | Hero crop, card editor, touch gallery |
| Tablet portrait | 768 px | Navigation switch, card/grid changes |
| Laptop | 1280–1440 px | Main content width, section rhythm |
| Large desktop | 1600 px+ | Avoid excessively wide text and stretched assets |

Test real browsers where possible:
- Chrome on Android.
- Safari on iOS.
- Chrome/Edge on desktop.
- Firefox desktop.

## 10. Quality gates

A release candidate is blocked if:
- The hero or essential content is unavailable without WebGL.
- Reduced-motion preference is ignored.
- Audio plays without user action.
- Keyboard navigation cannot reach a key control.
- Dialog focus is lost.
- The countdown shows an expired or ambiguous target.
- A button claims a real transaction or delivery that did not happen.
- Unlicensed media is present.
- Mobile has horizontal page overflow.
- A key user journey fails due to a missing asset or runtime error.

**Quality gate:** performance and accessibility must be tested against the real built application, not inferred from the source code.
