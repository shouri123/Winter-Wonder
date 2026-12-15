# 08 — Interaction Specifications, Implementation Plan & Testing

This document combines the interaction notes, phased delivery plan, task breakdown, and test plan into one executable sequence.

## 1. Interaction specifications

### Global navigation
- Desktop and mobile expose the same destinations.
- Current location is visually clear.
- Mobile menu uses a real button with `aria-expanded`.
- Escape closes the menu.
- Focus returns to the trigger after closing.
- Selecting a route closes the menu.

### Loading experience
- Prefer immediate content rendering over an elaborate preloader.
- If an asset must load first, show a lightweight local skeleton.
- Never hold the whole page until a 3D scene is ready.
- Provide a timeout/fallback when a scene fails to initialize.

### Snowfall
- Runs behind all content and never captures pointer events.
- User preference can disable it.
- Reduced-motion mode uses no continuous particle movement.
- Rendering pauses when the page is hidden.
- Particle count and DPR adapt to available performance.

### Countdown
- Date is configured in one source of truth.
- The label and timer use the same target.
- Timezone policy is explicit.
- Reaching zero changes the UI to a celebration state.
- Test before, at, and after the target time.

### Gallery
- Previous/next buttons move by a predictable amount.
- Touch swipe is supported.
- Keyboard users can move between images.
- Focus is visible.
- Images have alt text and dimension placeholders.
- Carousel does not trap scrolling or hide its controls.

### Modal / dialog
- Opens from a clear trigger.
- Focus moves into the dialog.
- Escape and close button dismiss it.
- Backdrop click may dismiss it only when safe.
- Focus returns to the original trigger.
- Body scroll is handled while open.
- Dialog has an accessible name and description.

### Audio
- Starts only after a click/tap.
- Control announces playing/paused state.
- Playback failure produces a calm non-blocking message.
- Audio is never needed to understand page content.

### Card Studio
- Editor fields update the preview.
- Text input is length-limited and safely rendered.
- Template change preserves user copy where possible.
- Export uses the same aspect ratio as the preview.
- Download and native share have separate success/error states.
- No fake “sent” confirmation.

### Snow Globe
- Pointer and touch interactions are equivalent.
- A clear reset action exists.
- A button alternative is available for shake gestures.
- Reduced-motion mode uses a static or low-motion state.

### Tree Studio
- Ornament selection is explicit.
- Placement is possible with touch, not only precision drag.
- Remove and reset actions are available.
- User can see which ornament is selected.
- Export can be added after the core interaction is reliable.

### Local wishes / quiz
- If the wish remains local, the confirmation says so.
- Quiz result can be copied/shared with an explicit success state.
- Clipboard failure has a manual/selectable fallback.
- User data is not sent to an external service without disclosure and consent.

## 2. Implementation principles

1. Keep the current repository intact until the replacement has reached parity for all retained features.
2. Implement the design system before building every section.
3. Build one complete user journey at a time.
4. Ship the 2D/DOM version before the 3D enhancement.
5. Do not add a library before a feature requires it.
6. Measure after each major visual or rendering change.
7. Keep generated code reviewable and consistent with the architecture.
8. Do not merge a feature that has not passed its acceptance tests.

## 3. Phased implementation plan

| Phase | Scope | Exit criteria |
|---|---|---|
| Phase 0 | Repository baseline and audit | Existing behaviours documented; backup/tag created; unresolved placeholders listed |
| Phase 1 | Design foundation | Approved tokens, type scale, navigation, spacing, key desktop/mobile screens |
| Phase 2 | Project structure | Framework/build decision finalized; components and data modules established; build works |
| Phase 3 | Homepage rebuild | Hero, navigation, core sections, footer, responsive layout complete |
| Phase 4 | Interaction foundation | Countdown, gallery, audio, toast/dialog, local preferences, reduced motion |
| Phase 5 | Signature experience 1 | Card Studio works end-to-end with image export |
| Phase 6 | Signature experience 2 | Snow Globe works with mobile and fallback states |
| Phase 7 | Signature experience 3 | Tree Studio interaction works, or is deferred based on scope/performance |
| Phase 8 | QA and release | Accessibility, device, performance, SEO, and regression gates pass |

### Recommended first release

Complete Phases 0–4 and Card Studio from Phase 5. Do not hold the release for WebGPU, physics, or a complex open-world North Pole.

## 4. Task breakdown

### Phase 0 — Baseline
- [ ] Create a backup/tag of the current working version.
- [ ] Open the current deployment and compare it with `main`.
- [ ] Test every existing control.
- [ ] Record broken links, visual defects, and console errors.
- [ ] Confirm whether the store and wish features remain.
- [ ] Record source/licence status for local and remote assets.
- [ ] Decide static refactor versus Next.js migration.

### Phase 1 — Design foundation
- [ ] Approve the visual direction.
- [ ] Create colour and typography tokens.
- [ ] Define spacing, grid, radii, shadows, and surface rules.
- [ ] Design the desktop and mobile hero.
- [ ] Design navigation states.
- [ ] Design Card Studio and one 3D feature before coding them.
- [ ] Specify reduced-motion and fallback states.

### Phase 2 — Project structure
- [ ] Initialize the selected framework and TypeScript.
- [ ] Add linting and formatting.
- [ ] Create the app shell.
- [ ] Create the shared layout and navigation components.
- [ ] Move static content into typed data modules.
- [ ] Move assets into a predictable public directory.
- [ ] Add a working production build and deployment preview.

### Phase 3 — Homepage
- [ ] Implement the hero.
- [ ] Implement the introduction and experience highlights.
- [ ] Implement gallery and stories.
- [ ] Implement event cards.
- [ ] Implement footer.
- [ ] Verify desktop and mobile layouts.
- [ ] Check all navigation destinations.

### Phase 4 — Interaction foundation
- [ ] Implement countdown target and completion state.
- [ ] Implement gallery keyboard/touch behaviour.
- [ ] Implement user-controlled audio.
- [ ] Implement accessible dialogs and toasts.
- [ ] Implement local preference handling with storage error handling.
- [ ] Implement snowfall with reduced-motion and WebGL fallback.
- [ ] Verify no control is hover-only.

### Phase 5 — Card Studio
- [ ] Implement template selection.
- [ ] Implement editor fields.
- [ ] Implement live preview.
- [ ] Implement image export.
- [ ] Implement native share and clipboard fallback.
- [ ] Test long text, empty fields, emojis, and mobile layout.

### Phase 6–7 — 3D experiences
- [ ] Prototype Snow Globe interaction in a small standalone scene.
- [ ] Verify touch and reduced-motion behaviour.
- [ ] Measure model and texture sizes.
- [ ] Add fallbacks before route launch.
- [ ] Prototype Tree Studio placement before loading a full scene.
- [ ] Add lifecycle cleanup and resource disposal.
- [ ] Confirm no 3D scene is loaded on routes that do not need it.

### Phase 8 — Release
- [ ] Run all automated checks.
- [ ] Run manual regression test.
- [ ] Run accessibility review.
- [ ] Run performance tests on a representative phone.
- [ ] Check all media licences.
- [ ] Verify metadata and social sharing preview.
- [ ] Test the deployed build, not only localhost.
- [ ] Tag the release and update the README.

## 5. Testing plan

### Automated checks

| Test area | What to test |
|---|---|
| Type checking | No TypeScript errors |
| Lint / formatting | No blocking lint or formatting issues |
| Unit tests | Countdown date math, event formatting, preference parsing |
| Component tests | Menu, dialog, audio control, quiz, card editor fields |
| E2E | Homepage navigation, card creation/export, countdown state, gallery, mobile menu |
| Build | Production build succeeds |
| Asset checks | No broken local asset paths |
| CI | Pull request runs all required checks |

### End-to-end journeys

**E2E-01 — First visit**
1. Open homepage at desktop width.
2. Confirm hero content appears.
3. Open each primary navigation destination.
4. Scroll through the core sections.
5. Confirm no console errors or broken images.

**E2E-02 — Mobile navigation**
1. Open at 390 px width.
2. Open mobile menu.
3. Navigate using keyboard where supported.
4. Close using close button and Escape.
5. Confirm focus returns to the menu trigger.

**E2E-03 — Countdown**
1. Set test clock before target.
2. Verify days/hours/minutes/seconds.
3. Set test clock to target.
4. Verify celebration state.
5. Set test clock after target.
6. Verify timer does not silently freeze.

**E2E-04 — Audio**
1. Load page and confirm audio is off.
2. Start audio through the control.
3. Pause audio.
4. Simulate media load failure.
5. Confirm a non-blocking error state.

**E2E-05 — Card Studio**
1. Choose a template.
2. Enter a recipient and message.
3. Verify preview updates.
4. Enter long text and special characters.
5. Export the card.
6. Verify output dimensions and image content.
7. Test share fallback.

**E2E-06 — Reduced motion**
1. Enable OS/browser reduced-motion preference.
2. Reload the page.
3. Confirm snowfall is disabled or simplified.
4. Confirm content remains visible without reveal animations.
5. Confirm all controls still work.

### Manual visual review

Review these viewport classes:
- 320–360 px phone.
- 390–430 px phone.
- 768 px tablet.
- 1280–1440 px laptop/desktop.
- 1600 px+ desktop.

Check:
- Typography wrapping.
- Hero crop.
- Navigation overlap.
- Image ratios.
- Horizontal overflow.
- Modal height and scroll.
- Button size and spacing.
- Gallery touch behaviour.
- Focus visibility.
- Reduced-motion rendering.

### Performance review

- Capture a Lighthouse report on the deployed build.
- Check Core Web Vitals with field data when available.
- Inspect initial JavaScript and image payload.
- Profile the snowfall and each 3D feature independently.
- Test a slower network and a mid-range mobile device.
- Verify that route changes do not load unrelated 3D assets.
- Compare results before and after adding motion or models.

## 6. Definition of done

A feature is done only when:

- Its user journey matches the specification.
- Desktop and mobile behaviours are implemented.
- Keyboard and screen-reader basics are considered.
- Reduced-motion and fallback states exist.
- Loading, empty, error, and success states are handled.
- No false claims are made about sending, saving, or purchasing.
- Tests pass.
- The deployed version has been checked.
- Documentation and asset records are updated.

## 7. Release checklist

### Product
- [ ] Product promise is clear.
- [ ] The primary CTA works.
- [ ] All advertised features are available or labelled as coming soon.
- [ ] Countdown target and completion state are correct.
- [ ] Events display complete dates.

### Design
- [ ] Approved palette and typography are used consistently.
- [ ] No generic glass-card repetition.
- [ ] Mobile composition is intentional.
- [ ] Motion is coherent and restrained.

### Engineering
- [ ] Production build passes.
- [ ] No blocking console errors.
- [ ] Local assets resolve.
- [ ] No unnecessary client-side dependencies.
- [ ] 3D fallback works.
- [ ] No exposed secrets.

### Quality
- [ ] Reduced motion works.
- [ ] Keyboard navigation works.
- [ ] Dialog focus behaviour works.
- [ ] Audio is off by default.
- [ ] No mobile horizontal overflow.
- [ ] Performance has been measured.
- [ ] Asset rights have been recorded.

**Release gate:** the core experience must be excellent with the optional effects turned off. Motion and 3D should elevate a working product, not rescue an unfinished one.
