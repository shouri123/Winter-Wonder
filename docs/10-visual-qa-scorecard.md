# 10 — Visual QA Scorecard & Design Review Protocol

**Purpose:** Make visual quality measurable enough to review, without pretending that a score replaces design judgment.

## 1. The review loop

Use the same loop for the homepage and every signature experience:

1. **Plan:** Read `DESIGN.md`, the feature specification, and relevant UI Skills. Define the intended focal point, composition, visual states, and mobile behavior.
2. **Build:** Implement semantic structure, tokens, functional states, and the approved art direction.
3. **Capture:** Open the real app in a browser and capture the target viewport screenshots.
4. **Critique:** Compare the result against the brief, not against personal preference or a generic design trend.
5. **Refine:** Fix the highest-impact three issues first, recapture, and repeat.
6. **Verify:** Check interactions, accessibility, motion, fallback behavior, console, and network errors.

A source-code review is useful, but it is not visual QA. Do not mark screenshots, console, performance, or device testing as complete unless it was actually performed.

## 2. Required viewport set

| Viewport | Minimum checks |
|---|---|
| 1440 × 900 | Main desktop composition, hierarchy, image crop, navigation |
| 1024 × 768 | Tablet/compact laptop reflow, no awkward empty columns |
| 768 × 1024 | Tablet portrait, navigation and touch controls |
| 390 × 844 | Primary mobile composition and interactions |
| 360 × 800 | Narrow phone resilience |
| 320 × 700 | Minimum width, no clipping or horizontal page scroll |

Also test a large desktop width where the composition is intended to expand. Do not let reading text become excessively wide.

## 3. Scorecard

Score each area from 0 to 5. Multiply the score by its weight, then divide by 5 to calculate weighted points.

| Category | Weight | What a 5 looks like |
|---|---:|---|
| Art direction and distinctiveness | 20 | Immediately feels like Winter Wonder; one clear idea; no generic AI template patterns |
| Composition and hierarchy | 15 | Focal point, alignment, negative space, image scale, and section rhythm are intentional |
| Typography and content | 10 | Excellent line breaks, readable lengths, consistent roles, precise copy |
| Design-system consistency | 10 | Uses semantic tokens and component rules without repetitive layouts |
| Imagery and material quality | 10 | Cohesive source, crop, lighting, textures, and asset quality |
| Interaction design | 10 | States are clear, feedback is useful, controls are predictable and responsive |
| Motion craft | 10 | Motion adds meaning, feels cohesive, performs well, and respects reduced motion |
| Responsive composition | 10 | Layout is art-directed for every viewport, not merely scaled down |
| Accessibility and resilience | 5 | Keyboard, focus, contrast, labels, fallback, and no-WebGL states are robust |
| **Total** | **100** | |

### Ship threshold

- **90–100:** ready to ship, assuming all blocking tests pass.
- **85–89:** acceptable for a controlled release after any high-impact issues are fixed.
- **Below 85:** revise before release.
- Any P0 accessibility, broken journey, missing content, or runtime blocker fails the screen regardless of score.

This score is an internal review aid, not a recognized external benchmark.

## 4. Visual critique prompts

Ask these questions in order:

### Identity
- Could this screen belong to any generic Christmas website? If yes, what subject-specific visual idea is missing?
- Is the main visual memory clear after a five-second glance?
- Does the image, material, and typography belong to the same world?

### Composition
- What should the eye see first, second, and third?
- Is the focal point fighting the navigation, badges, CTA, or animation?
- Are section layouts varied because their content differs, or are they random?
- Is negative space creating scale and pacing, or is it an accidental gap?

### Typography and content
- Are line breaks deliberate at every breakpoint?
- Is body copy constrained and readable?
- Does each label help navigation or explain data?
- Does every CTA describe its actual outcome?

### Components and states
- Are buttons, fields, dialogs, and cards consistent with `DESIGN.md`?
- Are focus, pressed, disabled, loading, error, and success states present as needed?
- Can the visitor discover the same functionality without hover?

### Motion
- Does movement explain a change or guide attention?
- Is there only one major choreographed moment per scene?
- Does the page remain composed when motion is disabled?
- Is the browser doing unnecessary continuous work while idle or hidden?

### Responsive
- Has the scene been re-cropped for mobile?
- Does the headline remain readable without becoming an accidental wall of text?
- Are touch targets comfortable?
- Is any content clipped, covered, or hidden?

## 5. Accessibility and interaction smoke tests

- Navigate all visible controls with keyboard only.
- Confirm focus remains visible and follows a logical order.
- Confirm menu/dialog open, close, Escape, and focus restoration.
- Check all icon-only controls have accessible names.
- Check button state announcements and form labels/errors.
- Enable `prefers-reduced-motion` and confirm all content stays visible.
- Confirm audio is off until user action.
- Try touch equivalents for hover, drag, shake, and carousel behavior.
- Check text/background contrast in the actual rendered context.
- Confirm 3D scenes have static or simplified fallbacks.

## 6. Browser/runtime checks

- No uncaught browser console errors.
- No failed local image/font/model requests.
- No horizontal overflow at supported mobile widths.
- No major layout shift while images or fonts load.
- No long blocking animation before first interaction.
- No unnecessary render loop while page is hidden or scene is offscreen.
- Core user journeys complete without dead controls or fake success states.

Use the project's existing Playwright setup if present. Otherwise use the connected agent-browser, Playwright MCP, or Chrome DevTools MCP already available in the IDE. Do not add all three to the toolchain by default.

## 7. Evidence record

For each reviewed screen, record:

```text
Screen / route:
Commit or branch:
Date:
Viewport screenshots:
Browser and viewport:
UI Skills loaded:
Score:
P0 blockers:
Top three visual fixes:
Accessibility checks:
Reduced-motion result:
No-WebGL result:
Console/network result:
Performance observations:
Unverified areas:
Reviewer decision: Pass / Revise / Block
```

## 8. Final release gate

A screen can pass only when:

- it meets the design system and feature brief;
- score is at least 85/100;
- no P0 defect remains;
- core interactions pass;
- mobile and desktop are visually checked;
- reduced motion and no-WebGL fallback are understood;
- all claims of browser/performance testing are evidence-based.
