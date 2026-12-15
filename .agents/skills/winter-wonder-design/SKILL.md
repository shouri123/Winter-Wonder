---
name: winter-wonder-design
description: Design or redesign a Winter Wonder page, component, or experience using the repository's Northlight/Hearthlight design system and the smallest relevant UI Skills set.
---

# Winter Wonder Design Skill

Use this skill for any meaningful change to visual design, page composition, components, responsive layout, interaction design, or visual identity.

## Required context

Read these files before implementation:
- `/DESIGN.md`
- `/docs/03-design-direction.md`
- The relevant product or feature specification under `/docs/`
- `/AGENTS.md`

## Workflow

1. Inspect the existing component and route before proposing a replacement.
2. Run `npx ui-skills start` and route the task by topic, stack, and intent.
3. Load no more than three UI Skills. Use the fewest possible. For a broad redesign, the usual combination is `frontend-design` + `ui-ux-pro-max`; include `ui-skills-root` as a router only when its full guidance is not already available.
4. Write a concise design plan before coding. It must specify:
   - user and primary task;
   - one dominant visual idea;
   - the composition and focal point;
   - palette and type tokens from `DESIGN.md`;
   - asset subject, crop, source/licence, and loading strategy;
   - interaction states and motion purpose;
   - desktop/tablet/mobile composition;
   - keyboard, reduced-motion, and no-WebGL fallback.
5. Critique the plan against `DESIGN.md`. Remove generic template patterns, unnecessary badges, repeated cards, decorative gradients, and effects with no purpose.
6. Implement semantic structure and functional states first. Apply the art direction and motion second.
7. Use actual repository assets only after checking their quality, source, and licence. If a needed asset is missing, write an explicit asset brief rather than silently substituting random stock.
8. Verify the built page in a browser at 1440px, 768px, and 390px; inspect 360px/320px when needed.
9. Capture screenshots, fix the highest-impact discrepancies, and repeat the review.

## Hard constraints

- One focal point per viewport.
- Distinct composition between major sections; no copy-paste grid of identical cards.
- Semantic color tokens, not scattered hex values.
- Instrument Serif + DM Sans + restrained IBM Plex Mono unless the design rationale justifies a documented change.
- Lucide icons; no emoji icons.
- GSAP for selected scene/scroll choreography; CSS for small UI transitions. Do not double-animate the same element.
- Touch and keyboard parity; minimum 44px control targets.
- Reduced-motion and static fallbacks are mandatory.
- Never fake a backend action or success state.

## Output

For a design task, report the chosen visual direction, files changed, interaction behavior, responsive behavior, browser checks actually performed, remaining gaps, and screenshots/evidence location.
