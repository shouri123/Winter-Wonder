---
name: winter-wonder-visual-qa
description: Run a screenshot-led visual, responsive, accessibility, motion, and interaction review of Winter Wonder before shipping UI changes.
---

# Winter Wonder Visual QA Skill

## Read first

- `/DESIGN.md`
- `/docs/07-assets-performance-accessibility.md`
- `/docs/08-interaction-implementation-testing-plan.md`
- `/docs/10-visual-qa-scorecard.md`

## Review sequence

1. Start the existing app using its documented command. Do not invent a new package script.
2. Open the actual running page in the available browser. A source-code-only review is not a visual verification.
3. Capture at least 1440px, 768px, and 390px viewport screenshots. Test 360px and 320px if any content is dense.
4. Review visual hierarchy, focal point, type wrapping, line length, section rhythm, image crop, spacing, contrast, component consistency, and page overflow.
5. Inspect all major interaction states: default, hover, focus-visible, pressed, disabled, loading, success, and error where applicable.
6. Test keyboard navigation and Escape behavior for menus/dialogs.
7. Enable reduced motion and verify that content remains visible and the experience remains understandable.
8. Test the static/no-WebGL fallback and failed asset path when applicable.
9. Read the browser console and network failures. Use browser performance tools for meaningful rendering regressions.
10. Fix the three highest-impact defects first, recapture screenshots, and repeat until the scorecard passes or remaining blockers are explicitly documented.

## Do not

- claim screenshot or performance verification without actually running the browser;
- fix visual issues by shrinking type until it fits;
- hide content on mobile to avoid layout work;
- remove focus rings;
- test only the ideal desktop viewport;
- add a new testing dependency when the project already has a suitable tool;
- accept a visually impressive screenshot if core controls are broken.

## Output format

- Overall score and pass/block status.
- Critical blockers.
- Visual defects with viewport and exact location.
- Interaction/accessibility defects.
- Console/network/performance observations.
- Files changed to resolve defects.
- Remaining unverified areas.
