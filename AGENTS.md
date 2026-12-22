# Agent Instructions — Winter Wonder 2026

These instructions apply to every coding agent working in this repository.

## Source-of-truth order

1. `DESIGN.md` — canonical visual tokens and component rules.
2. `docs/03-design-direction.md` — creative direction, story, and art direction.
3. `docs/02-product-requirements.md` — product scope and visitor journeys.
4. `docs/04-site-architecture.md` and `docs/06-technology-and-architecture.md` — route and implementation boundaries.
   - Active hosting migration authority: `docs/superpowers/plans/2026-12-23-cloudflare-full-platform-migration.md` (Project A: Cloudflare Workers + Vinext hosting first; Project B: optional D1/R2/Auth/Moderation separately).
5. `docs/05-feature-specifications.md` — interaction and acceptance requirements.
6. `docs/07-assets-performance-accessibility.md` and `docs/10-visual-qa-scorecard.md` — quality gates.
7. The current source code and tests — evidence of what is actually implemented.

If two documents conflict, follow the higher item in this list and record the discrepancy rather than silently inventing a compromise.

## Mandatory UI workflow

Before any meaningful visual or interaction work:

1. Read `DESIGN.md` and the relevant feature specification.
2. Run `npx ui-skills start` to inspect the UI Skills routing instructions.
3. Inspect categories with `npx ui-skills categories` and the most relevant subset with `npx ui-skills list --category <category>`.
4. Load only the minimum useful skills using `npx ui-skills get <slug>` or the installed skill instructions. Prefer one skill; use two when they add distinct value; use three only for broad redesigns. Never load a large bundle of unrelated skills for a single task.
5. Before coding a new visual surface, write a compact design plan: user/task, one focal point, art direction, layout, type, color, asset plan, motion, responsive composition, accessibility, and fallback.
6. Compare the plan against `DESIGN.md`; reject generic gradient/card-kit defaults and repeated section templates.

For this project, the default design-task skill set is:
- `frontend-design` for distinctive subject-grounded art direction;
- `ui-ux-pro-max` for structured UI/UX and token validation;
- `ui-skills-root` as the routing layer when available.

Do not load all three plus multiple overlapping visual skills by default. The router is supposed to minimize context. For motion-only work, prefer the specific motion skill and `interaction-design`; for code structure, use `frontend-ui-engineering`; for a broad visual audit, use `improve-ui` or `audit-ai-design-slop` if available.

## Design implementation rules

- Use semantic tokens from `DESIGN.md`; do not introduce raw colors in components.
- Do not create a component library of interchangeable rounded cards. Build a small set of reusable primitives and compose distinct editorial layouts.
- Use real project content, specific copy, and approved assets. Do not fill space with invented stats, fake reviews, lorem ipsum, or fictional product capabilities.
- Use Lucide for icons. Do not use emoji as interface icons.
- Build semantic, keyboard-operable HTML before adding effects.
- Keep primary content in the DOM; WebGL is progressive enhancement only.
- CSS handles simple state changes. GSAP handles selected cinematic timelines. Do not animate the same element with multiple animation systems.
- Do not add packages or MCP servers without a specific job, compatibility review, and bundle/performance justification.
- Never use scroll hijacking or make core actions hover-only.
- Respect `prefers-reduced-motion`; support touch and keyboard alternatives for gestures.
- No autoplay audio. No fake checkout, wish delivery, email delivery, or cloud persistence.
- Keep dependency versions pinned by the project manifest and lockfile.

## Visual review is part of implementation

After a meaningful UI change:

1. Run the project lint, type-check, test, and build commands that already exist.
2. Start the application and inspect it in a real browser using the available tool (agent-browser, Playwright MCP, or Chrome DevTools MCP). Choose one primary method; do not add a second tool if the first is sufficient.
3. Capture desktop (1440px), tablet (768px), and mobile (390px) screenshots; add 360px and 320px when the layout is sensitive.
4. Inspect console errors, missing assets, horizontal overflow, text wrapping, focus visibility, and image crop.
5. Repeat under reduced-motion and no-WebGL conditions.
6. Fix issues, then capture the screenshots again. Do not claim visual verification unless the browser was actually used.

Use `docs/10-visual-qa-scorecard.md` as the ship gate. Save review evidence under `artifacts/design-review/` when that folder is configured; do not commit huge, redundant screenshots unless requested.

## Change discipline

- Audit before replacing existing code. Preserve working behavior unless a requirement explicitly changes it.
- Implement one complete visitor journey at a time.
- Keep changes scoped and explain any new dependency.
- Do not claim a feature is complete when only its visual mockup exists.
- Document unresolved assumptions and test gaps.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
