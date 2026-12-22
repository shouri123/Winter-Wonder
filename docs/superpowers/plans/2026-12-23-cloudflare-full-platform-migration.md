# Winter Wonder 2026 — Full Cloudflare Platform Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrate Winter Wonder 2026 (`winter-wonder-2026`) off Vercel onto Cloudflare Workers in **two decoupled projects**:
- **Project A (Hosting Migration — Phases 0–2 & 6, shipped first):** Existing 15-route Next.js 16 App Router app running on Cloudflare Workers via `vinext` + Workers Static Assets + Cloudflare Images, preserving 100% Guest Mode (`localStorage`), security/cache headers (`next.config.ts` + `public/_headers`), observability (Logs + Traces), and dual CI/E2E verification against `start:vinext`.
- **Project B (Optional Cloud Features — Phases 3–5 & 7, separate milestone):** Opt-in D1 relational persistence, R2 keepsake PNG storage, transactional D1/Durable Object OTP & session lifecycle, Cloudflare Turnstile, Cloudflare Access admin moderation, KV read caching for approved public memories, and optional seasonal Email Service automation.

**Architecture:** `vinext` runs the existing Next.js 16 App Router (`src/app/**`), `next/*` imports, and `public/` static assets directly inside a Cloudflare Worker configured via `cloudflare.config.ts` and deployed with `npx @vinext/cloudflare deploy`. In Project B, **D1** (or Durable Objects for strict per-entity atomicity) serves as the strongly consistent source of truth for user profiles, sessions, OTP attempt counters, single-use OTP consumption, progress, wishes, deeds, letters, keepsake metadata, and moderation rows; **Workers KV** (`WONDERLAND_KV`) is reserved **strictly for read-heavy eventually-consistent public caching** (`public:approved-memories`). Visitors who do not sign in continue using `safeStorage` (`localStorage`) identically, and signing in merges local `ww:*` state into D1 idempotently without deleting local copies.

**Tech Stack:** `vinext`, `@vinext/cloudflare`, `@cloudflare/vite-plugin`, Cloudflare Workers & Workers Static Assets, `cf` CLI (`cloudflare.config.ts`, `.cloudflare/types`), Cloudflare Images, Workers Logs & Traces, Web Analytics, GitHub Actions CI, Vitest (`--maxWorkers=2`), Playwright (`playwright.config.ts` + `playwright.vinext.config.ts`). *(Project B adds: Cloudflare D1, R2, KV public cache, Durable Objects optional, Email Service, Turnstile, Cloudflare Access).*

**Spec:** [2026-12-16-christmas-wonderland-design.md](../../specs/2026-12-16-christmas-wonderland-design.md) *(Note: Section 2 "No server-side authentication, database, or user accounts" and `/about` privacy copy must be amended in Task 10 to document Guest Mode vs Opt-In Cloudflare Cloud Sync).*

---

## Cloudflare Service Map & Capability Audit

| Concern | Current State (`main`) | Target Cloudflare Service | Plan / Binding / Config |
|---|---|---|---|
| **App Hosting & SSR (`Project A`)** | Next.js 16 on Vercel | `vinext` + Cloudflare Workers + Workers Static Assets | `cloudflare.config.ts`, `npx @vinext/cloudflare deploy` |
| **Security & Cache Headers (`Project A`)** | `vercel.json` (not read by Cloudflare) | `next.config.ts` `headers()` + `public/_headers` | Migrated `nosniff`, `SAMEORIGIN`, `Referrer-Policy`, immutable asset cache |
| **Static Media (`15.12 MB` total, `Project A`)** | `public/` (`75 .webp` `4.09 MB`, `2 .svg` `5.68 MB`, `1 .mp3` `1.26 MB`, `1 .mp4` `4.09 MB`) | Workers Static Assets (`< 25 MiB` per file limit met) | Edge-cached static asset routing |
| **Image Optimization (`Project A`)** | Vercel Image Optimization (`formats: ["image/avif", "image/webp"]`) | Cloudflare Images (`vinext` `cloudflare-images`) | Keeps `unoptimized` on Hero `.svg` files |
| **Relational Database & Strong Auth State (`Project B`)** | 11+ browser `ww:*` `localStorage` keys | **Cloudflare D1** (`DB`) SQLite *(+ optional Durable Objects)* | Parameterized queries, transactional OTP counters/consumption & sessions |
| **Keepsake Binary Storage (`Project B`)** | Canvas `dataUrl` / `Blob` download only | **Cloudflare R2** (`KEEPSAKES_BUCKET`) | Stores `1200×1500` Card & `960×960` Snow Globe PNGs |
| **Public Read Cache (`Project B`)** | None | **Workers KV** (`WONDERLAND_KV`) | Read-heavy public cache only (`public:approved-memories`) — **not** OTP/rate-limit counters |
| **User Authentication (`Project B`)** | None (device-local only) | **Email Service (`EMAIL` binding) OTP** *(Workers Paid + Cloudflare DNS required for external recipients)* | Transactional D1 `sessions` / `otp_challenges` + Web Crypto SHA-256 + `localStorage` merge |
| **Admin Moderation Auth (`Project B`)** | None | **Cloudflare Zero Trust Access** | Verifies `Cf-Access-Jwt-Assertion` JWT via team JWKS |
| **Bot & Abuse Protection (`Project B`)** | None | **Cloudflare Turnstile** + WAF / Rate Limiting | Server-side `siteverify` (`CF-Connecting-IP`, hostname check) |
| **Scheduled Dispatch (`Optional Phase 7`)** | Static countdown/note only | **Cron Triggers** + Email Service | Daily Dec dispatch *(requires Workers Paid plan for arbitrary recipient emails)* |
| **Monitoring & Analytics (`Project A`)** | None | **Workers Logs + Traces + Web Analytics** | `observability.enabled: true`, `traces.enabled: true` |
| **CI/CD, DNS, TLS (`Project A`)** | GitHub -> Vercel | **GitHub Actions (Next.js + Vinext jobs)** + Workers Deploy + Cloudflare DNS/SSL | Keep Vercel rollback until custom domain cutover verified |

---

## Global Constraints

- Follow Cloudflare rules (`C:/Users/PC/.gemini/config/plugins/cloudflare/rules/workers.md`): use `cf` CLI + `cloudflare.config.ts` (do **not** create `wrangler.jsonc`/`wrangler.toml`), set `compatibilityDate` to current date (`"2026-12-23"` — `>= 2026-08-04`, enabling Node.js compat by default without extra `nodejs_compat` flag unless tooling requires it), set `observability.enabled = true` and `observability.traces.enabled = true`, generate types cleanly (`.cloudflare/types`) instead of hand-writing `Env`, and store secrets via `cf` / Wrangler secret commands — never in source control.
- Preserve **White-First DESIGN.md** (`#FFFEFA`, `#FFF8ED`, `#C62828`, `#145334`, `#D9A441`) and **100% Guest Mode compatibility**: unauthenticated visitors and existing Vitest/Playwright flows must work identically using `safeStorage` (`localStorage`) even when offline or signed out.
- Never silently drop local user data when signing in: merging guest `ww:*` state into D1 must union `completedActivities`, `unlockedBadges`, `visitedCountries`, `exploredEras`, `villagePresentsFound`, take `Math.max` on `xp`/`deliveryBestScore`/`mysteryChapterSolved`/`savedGlobesCount`, and append deduplicated wishes/deeds/letters.
- Never use `Math.random()` for auth/OTP/session tokens — use `crypto.getRandomValues()` + `crypto.subtle` (`timingSafeEqual` / constant-time verification).
- Never claim emails are physically sent to Santa (`AGENTS.md`); transactional OTP emails via Cloudflare Email Service are strictly for visitor account sign-in/reminders. On Cloudflare Free plan, Document clearly that Email Sending only delivers to verified destination addresses until Workers Paid plan is enabled.
- Respect `prefers-reduced-motion` and keep `HeroSection.tsx` video -> static snow behavior intact.

## Review Focus

1. **Corrupt or oversized client-to-cloud sync payload:** A visitor with malformed `localStorage` or excessive array counts calls `POST /api/sync/import` — payload must be schema-validated and capped (`<= 200` wishes/deeds/letters), rejecting invalid payloads with `400` without overwriting existing D1 records.
2. **OTP / Turnstile bypass or replay:** An attacker replays a Turnstile token, submits an empty token, or brute-forces a 6-digit OTP code — server must enforce `siteverify` (`success`, `action`, `TURNSTILE_HOSTNAMES` allowlist excluding localhost in production), fail closed with `403`, hash OTPs with SHA-256 + per-token salt, cap attempts (`<= 5`), and invalidate OTP on first use.
3. **Cross-user IDOR on keepsakes & personal items:** Signed-in User A calls `DELETE /api/wishlist/[id]` or `GET /api/keepsakes/[id]/image` targeting User B's record — every D1 query and R2 fetch must scope `WHERE id = ? AND user_id = ?` and reject unowned access with `404`/`403`.
4. **Cloudflare Access spoofing on `/api/admin/**`:** A request sends a fake `Cf-Access-Authenticated-User-Email` header bypassing Cloudflare Access or uses a stale JWT — middleware must cryptographically verify the `Cf-Access-Jwt-Assertion` RS256 signature against `https://<TEAM_DOMAIN>.cloudflareaccess.com/cdn-cgi/access/certs`, `aud`, and `exp`.
5. **`vinext` compatibility regressions across Next.js features:** `next/font/local` (`@fontsource/*`), `next/font/google` (`Playfair_Display`), `<Image unoptimized>` hero SVGs, Three.js WebGL `SnowfallCanvas`, and `/experiences/card-studio` Canvas PNG export — verify under `vinext dev` and `vinext build` + Playwright E2E against the built Worker before cutting DNS over.

---

## Target File Structure

- `cloudflare.config.ts` *(Create)* — `vinext` / Workers config declaring `name`, `compatibilityDate: "2026-12-23"`, `observability` (logs + traces), `D1` (`DB`), `R2` (`KEEPSAKES_BUCKET`), `KV` (`SESSIONS_KV`, `WONDERLAND_KV`), `sendEmail` (`EMAIL`), non-secret `vars` (`NEXT_PUBLIC_TURNSTILE_SITEKEY`, `TURNSTILE_HOSTNAMES`, `CF_ACCESS_TEAM_DOMAIN`), and optional `triggers.crons`.
- `vite.config.ts` *(Create/Update via `vinext init`)* — Vite + Cloudflare plugin config preserving `@/*` path alias cleanly.
- `migrations/0001_initial_schema.sql` *(Create)* — Initial D1 relational schema + indexes across all Wonderland entities.
- `src/lib/cloudflare/env.ts` *(Create)* — Typed accessor over `env` from `"cloudflare:workers"` with clean test/Node fallback detection so unit tests & `next dev` remain functional.
- `src/lib/cloudflare/crypto.ts` *(Create)* — `generateOtpCode()`, `hashOtp(code, salt)`, `verifyOtpHash()`, `signSessionId()`, Web Crypto constant-time equality (`timingSafeCompare`).
- `src/lib/cloudflare/turnstile.ts` *(Create)* — Canonical server-side `verifyTurnstileToken({ token, remoteIp, expectedAction, secret, allowedHostnames })` per `turnstile-spin`.
- `src/lib/cloudflare/access.ts` *(Create)* — Cloudflare Zero Trust Access JWT (`Cf-Access-Jwt-Assertion`) verifier fetching & caching `cdn-cgi/access/certs` JWKS.
- `src/lib/cloudflare/auth.ts` *(Create)* — Session cookie helpers (`createSession`, `getSessionUser`, `destroySession` backed by `SESSIONS_KV` + D1 `users`), optional Google/GitHub OAuth state & callback handlers, OTP request/verify orchestration via `EMAIL.send()`.
- `src/lib/cloudflare/repositories/*.ts` *(Create)* — Focused D1 repositories: `progressRepo.ts`, `wishlistRepo.ts`, `deedsRepo.ts`, `lettersRepo.ts`, `memoriesRepo.ts`, `keepsakesRepo.ts`, `remindersRepo.ts`.
- `src/app/api/**` *(Create)* — Route Handlers:
  - `api/auth/request-otp/route.ts`, `api/auth/verify-otp/route.ts`, `api/auth/session/route.ts`, `api/auth/logout/route.ts`
  - `api/sync/import/route.ts`
  - `api/progress/route.ts`
  - `api/wishlist/route.ts`, `api/wishlist/[id]/route.ts`
  - `api/deeds/route.ts`, `api/deeds/[id]/route.ts`
  - `api/letters/route.ts`, `api/letters/[id]/route.ts`
  - `api/memories/route.ts`
  - `api/keepsakes/route.ts`, `api/keepsakes/[id]/route.ts` (uploads/downloads PNGs from R2)
  - `api/reminders/route.ts`
  - `api/admin/memories/route.ts` (protected by Cloudflare Access JWT verification)
- `src/components/auth/AccountMenuDialog.tsx` & `src/components/auth/TurnstileWidget.tsx` *(Create)* — Clean White-First sign-in modal (OTP input, guest-to-cloud sync prompt) integrated subtly into `SiteHeader` / `/journey` + reusable Turnstile widget respecting `prefers-reduced-motion` & theme tokens.
- `src/lib/useSyncedState.ts` & provider hooks *(Create / Modify)* — Progressive adapter wrapping `useStoredState` so guest users stay 100% local and signed-in users hydrate from & write-through to `/api/*` + D1 cleanly.
- `src/app/about/page.tsx` & `src/app/layout.tsx` & `docs/superpowers/specs/2026-12-16-christmas-wonderland-design.md` *(Modify)* — Update `metadataBase`, clarify Guest Mode vs Cloudflare Cloud Sync privacy documentation, and surface Cloudflare Web Analytics if configured.

---

### Task 1: Compatibility Audit & `vinext` + `cf` Bootstrap

**Files:**
- Modify: `package.json`, `tsconfig.json`, `eslint.config.mjs`, `src/app/layout.tsx`
- Create: `cloudflare.config.ts`, `vite.config.ts` (generated/verified by `vinext init`)
- Create: `.dev.vars.example`
- Test: `tests/unit/cloudflare-config.test.ts`

**Interfaces:**
- Produces: runnable `npm run dev:vinext`, `npm run build:vinext`, generated `.cloudflare/types` for `cloudflare:workers` bindings (`DB`, `KEEPSAKES_BUCKET`, `SESSIONS_KV`, `WONDERLAND_KV`, `EMAIL`).

- [ ] **Step 1: Verify local CLI & run non-destructive `vinext` compatibility scan**

Run in PowerShell:
```powershell
cf --version; npx vinext check
```
Expected: Inspect and log any incompatible Next.js 16 APIs (verify `next/font/local`, `next/font/google`, `app/icon.svg`, `<Image unoptimized>` hero SVGs). Do **not** proceed blindly if `vinext check` flags critical unsupported blockers — resolve or document adapters cleanly.

- [ ] **Step 2: Write the failing configuration validation test**

Create `tests/unit/cloudflare-config.test.ts` asserting `cloudflare.config.ts` exists, defines `"compatibilityDate": "2026-12-23"` (`>= 2026-08-04`), sets `observability.enabled === true` and `observability.traces.enabled === true`, and declares expected binding names (`DB`, `KEEPSAKES_BUCKET`, `SESSIONS_KV`, `WONDERLAND_KV`, `EMAIL`).

- [ ] **Step 3: Run failing test to confirm baseline**

Run: `npx vitest run tests/unit/cloudflare-config.test.ts --maxWorkers=2`
Expected: FAIL (`Cannot find module '../../cloudflare.config'`).

- [ ] **Step 4: Initialize `vinext` for Cloudflare Workers & configure bindings**

Run:
```powershell
npx vinext init --platform=cloudflare --name winter-wonder-2026 --cdn-cache=none --data-cache=none --image-optimization=cloudflare-images
```
Then inspect and refine the generated files:
1. Update `cloudflare.config.ts`:
   - `compatibilityDate: "2026-12-23"` (remove `nodejs_compat` if redundant per `>= 2026-08-04` docs).
   - Add `observability: { enabled: true, headSamplingRate: 1, traces: { enabled: true, headSamplingRate: 0.25 } }`.
   - Declare bindings: D1 (`DB`), R2 (`KEEPSAKES_BUCKET`), KV (`SESSIONS_KV`, `WONDERLAND_KV`), Email Sending (`EMAIL`), and non-secret `vars` (`NEXT_PUBLIC_SITE_URL`, `TURNSTILE_HOSTNAMES`, `CF_ACCESS_TEAM_DOMAIN`).
2. Update `tsconfig.json` `include` to add `".cloudflare/types"` and exclude generated build artifacts as needed.
3. Update `eslint.config.mjs` `globalIgnores` to include `".cloudflare/**"`, `".vinext/**"`, `"dist/**"`.
4. Update `src/app/layout.tsx` line 76 `metadataBase` from hardcoded Vercel URL to `new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://winterwonder.workers.dev")`.
5. Create `.dev.vars.example` listing `TURNSTILE_SECRET`, `NEXT_PUBLIC_TURNSTILE_SITEKEY`, `SESSION_SIGNING_SECRET`, `CF_ACCESS_AUD`, `OTP_PEPPER`, and optional OAuth client secrets; confirm `.dev.vars` is `.gitignore`d.
6. Generate Cloudflare binding types via `npx cf types` (or `npm run cf-typegen`).

- [ ] **Step 5: Verify `cloudflare-config.test.ts`, typecheck, lint, and `vinext` build pass**

Run:
```powershell
npx vitest run tests/unit/cloudflare-config.test.ts --maxWorkers=2; npm run lint; npm run typecheck; npm run build:vinext
```
Expected: All assertions pass, `build:vinext` bundles `src/app/**` and `public/` (`15.12 MB`, all individual assets `< 25 MiB`) cleanly.

- [ ] **Step 6: Commit**

```powershell
git add package.json package-lock.json tsconfig.json eslint.config.mjs cloudflare.config.ts vite.config.ts .dev.vars.example src/app/layout.tsx tests/unit/cloudflare-config.test.ts; git commit -m "build: initialize vinext and Cloudflare Workers config with D1, R2, KV, Email, and Observability"
```

---

### Task 2: Cloudflare D1 Database Schema, Migrations & Typed Repository Layer

**Files:**
- Create: `migrations/0001_initial_schema.sql`
- Create: `src/lib/cloudflare/env.ts`
- Create: `src/lib/cloudflare/repositories/types.ts`
- Create: `src/lib/cloudflare/repositories/progressRepo.ts`
- Create: `src/lib/cloudflare/repositories/wishlistRepo.ts`
- Create: `src/lib/cloudflare/repositories/deedsRepo.ts`
- Create: `src/lib/cloudflare/repositories/lettersRepo.ts`
- Create: `src/lib/cloudflare/repositories/memoriesRepo.ts`
- Create: `src/lib/cloudflare/repositories/keepsakesRepo.ts`
- Create: `src/lib/cloudflare/repositories/remindersRepo.ts`
- Test: `tests/unit/d1-repositories.test.ts`

**Interfaces:**
- Consumes: `Env` (`env.DB: D1Database`) via `getCloudflareEnv()`.
- Produces:
  - `getCloudflareEnv(): CloudflareBindings | null`
  - `getProgressByUserId(db, userId): Promise<ExplorerProgressState>`
  - `mergeExplorerProgress(db, userId, incoming: ExplorerProgressState): Promise<ExplorerProgressState>`
  - CRUD functions for `wishlistRepo`, `deedsRepo`, `lettersRepo`, `keepsakesRepo`, `remindersRepo`, and moderated `memoriesRepo` (`listApprovedMemories`, `submitMemoryForModeration`, `setMemoryModerationStatus`).

- [ ] **Step 1: Design & write `migrations/0001_initial_schema.sql`**

Include SQLite tables with foreign keys, strict `CHECK` constraints, and indexes on `(user_id, created_at)` & `moderation_status`:
- `users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, display_name TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`
- `explorer_progress (user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE, xp INTEGER NOT NULL DEFAULT 0, completed_activities_json TEXT NOT NULL, unlocked_badges_json TEXT NOT NULL, visited_countries_json TEXT NOT NULL, explored_eras_json TEXT NOT NULL, village_presents_found_json TEXT NOT NULL, delivery_best_score INTEGER NOT NULL DEFAULT 0, mystery_chapter_solved INTEGER NOT NULL DEFAULT 0, saved_globes_count INTEGER NOT NULL DEFAULT 0, updated_at TEXT NOT NULL)`
- `wish_items (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL, note TEXT, category TEXT NOT NULL, created_at TEXT NOT NULL, updated_at TEXT NOT NULL)`
- `good_deeds (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, title TEXT NOT NULL, category TEXT NOT NULL, note TEXT, completed_at TEXT NOT NULL)`
- `santa_letters (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, display_name TEXT NOT NULL, age TEXT, subject TEXT NOT NULL, message TEXT NOT NULL, attached_wishes_json TEXT NOT NULL, created_at TEXT NOT NULL)`
- `keepsakes (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE, kind TEXT NOT NULL CHECK(kind IN ('card','snow-globe')), title TEXT NOT NULL, config_json TEXT NOT NULL, r2_key TEXT NOT NULL, width INTEGER NOT NULL, height INTEGER NOT NULL, created_at TEXT NOT NULL)`
- `community_memories (id TEXT PRIMARY KEY, user_id TEXT REFERENCES users(id) ON DELETE SET NULL, display_name TEXT NOT NULL, city TEXT NOT NULL, story TEXT NOT NULL, moderation_status TEXT NOT NULL DEFAULT 'pending' CHECK(moderation_status IN ('pending','approved','rejected')), created_at TEXT NOT NULL)`
- `reminders (id TEXT PRIMARY KEY, user_id TEXT REFERENCES users(id) ON DELETE SET NULL, email TEXT, note TEXT NOT NULL, notify_type TEXT NOT NULL CHECK(notify_type IN ('holiday','santa-eve')), created_at TEXT NOT NULL)`

- [ ] **Step 2: Write failing unit tests for repository queries & merge/IDOR invariants**

In `tests/unit/d1-repositories.test.ts` (using an in-memory D1 SQLite mock / `better-sqlite3` adapter or Miniflare D1 test helper):
1. `test_progress_merge_preserves_union_and_max_scores`: asserts merging guest progress (`xp: 40`, `["elf-quarters"]`) with cloud progress (`xp: 65`, `["santa-workshop"]`) preserves `Math.max` / recomputed union of unique activities and badges without losing items.
2. `test_wishlist_idor_blocked`: asserts `deleteWishItem(db, userBId, userAWishId)` returns `false` and leaves User A's row intact.
3. `test_memories_only_returns_approved`: asserts `listApprovedMemories(db)` filters `moderation_status = 'approved'` and hides `'pending'`/`'rejected'`.

- [ ] **Step 3: Run failing test**

Run: `npx vitest run tests/unit/d1-repositories.test.ts --maxWorkers=2`
Expected: FAIL (`Cannot find module '@/lib/cloudflare/repositories/progressRepo'`).

- [ ] **Step 4: Implement `src/lib/cloudflare/env.ts` and repository modules**

Use parameterized `db.prepare(...).bind(...)` statements exclusively (`batch()` where atomic multi-row operations occur). Validate row JSON via existing predicates (`isExplorerProgressState` from `@/lib/progress` and field length caps matching `WishListManager` / `MemoriesWall` / `LettersStudio`).

- [ ] **Step 5: Apply local D1 migration & verify tests pass**

Run:
```powershell
cf d1 create winter-wonder-db --dry-run; cf d1 migrations apply winter-wonder-db --local; npx vitest run tests/unit/d1-repositories.test.ts --maxWorkers=2
```
Expected: Local D1 migration succeeds cleanly and all repository tests PASS.

- [ ] **Step 6: Commit**

```powershell
git add migrations/0001_initial_schema.sql src/lib/cloudflare/ tests/unit/d1-repositories.test.ts; git commit -m "feat(d1): add initial relational schema, migrations, and scoped repository layer"
```

---

### Task 3: Web Crypto Security Helpers & Turnstile Server Verification

**Files:**
- Create: `src/lib/cloudflare/crypto.ts`
- Create: `src/lib/cloudflare/turnstile.ts`
- Test: `tests/unit/cloudflare-security.test.ts`

**Interfaces:**
- Produces:
  - `generateOtpCode(): string` (6-digit CSPRNG string using `crypto.getRandomValues` rejection sampling — no modulo bias, no `Math.random()`)
  - `hashWithPepper(value: string, salt: string, pepper: string): Promise<string>`
  - `timingSafeEqualHex(a: string, b: string): boolean`
  - `verifyTurnstileToken(params: { token: unknown; remoteIp: string | null; expectedAction: string; secret: string; allowedHostnames: ReadonlySet<string>; fetchImpl?: typeof fetch }): Promise<{ ok: true } | { ok: false; reason: string }>`

- [ ] **Step 1: Write failing security tests**

In `tests/unit/cloudflare-security.test.ts`:
1. `test_otp_code_is_6_numeric_digits`: verifies length `6`, numeric regex, uniform distribution across sample.
2. `test_hash_verification_constant_time`: matches equal digests and rejects single-bit mismatch cleanly.
3. `test_turnstile_rejects_missing_or_oversized_token`: rejects `""`, `null`, `2049`-char string without calling `fetch`.
4. `test_turnstile_enforces_action_and_hostname_allowlist`: mocks `siteverify` returning `success: true, action: "wrong", hostname: "evil.com"` -> expects `{ ok: false }` (fail-closed!).
5. `test_turnstile_passes_canonical_response`: expects `{ ok: true }` only when `success === true`, `action === expectedAction`, and `allowedHostnames.has(hostname)`.

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/unit/cloudflare-security.test.ts --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement `crypto.ts` and `turnstile.ts`**

Follow `workers-best-practices` (`Web Crypto` subtle digest/HMAC with constant-time compare) and `turnstile-spin` (`AbortSignal.timeout(10_000)`, URLSearchParams body with `secret`, `response`, `remoteip`, checking `r.ok`, `result.success`, `result.action`, and `result.hostname`).

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/unit/cloudflare-security.test.ts --maxWorkers=2`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/lib/cloudflare/crypto.ts src/lib/cloudflare/turnstile.ts tests/unit/cloudflare-security.test.ts; git commit -m "feat(security): add Web Crypto OTP helpers and fail-closed Turnstile verification"
```

---

### Task 4: Passwordless Visitor Auth (`Cloudflare Email Service` + Transactional D1 Sessions/OTP) & Rate Limiting

**Files:**
- Create: `src/lib/cloudflare/auth.ts`
- Create: `src/app/api/auth/request-otp/route.ts`
- Create: `src/app/api/auth/verify-otp/route.ts`
- Create: `src/app/api/auth/session/route.ts`
- Create: `src/app/api/auth/logout/route.ts`
- Test: `tests/integration/auth-flow.test.ts`

**Interfaces:**
- Consumes: `DB` (`users`, `sessions`, `otp_challenges`, `rate_limits` — strongly consistent transactional SQLite instead of eventually-consistent KV), `EMAIL` (`send_email` binding), `verifyTurnstileToken()`, `generateOtpCode()`, `hashWithPepper()`.
- Produces:
  - `getAuthenticatedUser(request, env): Promise<{ id: string; email: string; displayName: string } | null>`
  - Cookie `ww_session` (`HttpOnly`, `Secure` on HTTPS, `SameSite=Lax`, `Path=/`, `Max-Age=1209600` [14 days]).
  - Atomic D1 tables: `otp_challenges` (single-use `consumed_at`, `attempts`, `expires_at`), `rate_limits` (atomic counter upsert + window check), `sessions` (source of truth; optional KV read-through cache avoided unless needed).

- [ ] **Step 1: Write failing integration tests for full OTP auth lifecycle**

In `tests/integration/auth-flow.test.ts` (mocking `KVNamespace`, `D1Database`, `EmailService.send`, and Turnstile):
1. `test_request_otp_fails_without_turnstile_token` -> HTTP `403`.
2. `test_request_otp_sends_email_and_stores_hashed_otp_with_ttl` -> HTTP `200`, confirms raw 6-digit code never stored in KV unhashed, calls `env.EMAIL.send({ from, to, subject, html, text })`.
3. `test_verify_otp_locks_out_after_5_failed_attempts` -> HTTP `429` / `401` and deletes `otp:<email>` on exhaustion.
4. `test_verify_otp_creates_user_and_sets_httponly_cookie` -> HTTP `200` with `Set-Cookie: ww_session=...; HttpOnly; SameSite=Lax`, `GET /api/auth/session` returns user, `POST /api/auth/logout` deletes KV session and clears cookie.

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/integration/auth-flow.test.ts --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement `auth.ts` and `/api/auth/*` routes**

Ensure `request-otp` enforces per-IP + per-email KV rate limit (`<= 5 / 15m`), never leaks whether an email already exists, renders both HTML and plain text OTP emails (`White-First` styling), and handles `verify-otp` idempotently (upsert `users` in D1, issue CSPRNG `sessionId`). Note explicitly in `.dev.vars.example` & code comments how Free-plan `Email Sending` requires verified destination addresses during local/staging vs Paid-plan general delivery. *(Optional Task Extension: wire Google/GitHub OIDC routes `/api/auth/oauth/[provider]` storing signed `state` in `SESSIONS_KV` if social sign-in is desired alongside OTP).*

- [ ] **Step 4: Run tests and verify pass**

Run: `npx vitest run tests/integration/auth-flow.test.ts --maxWorkers=2; npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/lib/cloudflare/auth.ts src/app/api/auth/ tests/integration/auth-flow.test.ts; git commit -m "feat(auth): implement passwordless OTP authentication via Email Service and Workers KV"
```

---

### Task 5: Edge API Routes for Progression, Sync Merge, Wishes, Deeds, Letters, & Reminders

**Files:**
- Create: `src/app/api/sync/import/route.ts`
- Create: `src/app/api/progress/route.ts`
- Create: `src/app/api/wishlist/route.ts`, `src/app/api/wishlist/[id]/route.ts`
- Create: `src/app/api/deeds/route.ts`, `src/app/api/deeds/[id]/route.ts`
- Create: `src/app/api/letters/route.ts`, `src/app/api/letters/[id]/route.ts`
- Create: `src/app/api/reminders/route.ts`
- Test: `tests/integration/wonderland-api.test.ts`

**Interfaces:**
- Consumes: `getAuthenticatedUser`, D1 repositories from Task 2, `verifyTurnstileToken` for anonymous/authenticated `POST /api/reminders`.
- Produces: Clean REST JSON endpoints enforcing `401` on unauthenticated personal mutations and `400` on invalid schemas/caps (`<= 200` items per import batch, trimmed title/note lengths matching UI).

- [ ] **Step 1: Write failing integration tests for personal data APIs & guest import**

In `tests/integration/wonderland-api.test.ts`:
1. `test_progress_requires_session` (`GET/PUT /api/progress` returns `401` when anonymous).
2. `test_sync_import_rejects_oversized_or_corrupt_payload` (`> 200` wishes or non-array -> `400`, D1 untouched).
3. `test_sync_import_merges_guest_progress_and_keepsakes` (merges `ww:explorer-progress`, `ww:wishlist`, `ww:good-deeds-log`, `ww:santa-letters` cleanly without duplicating existing IDs).
4. `test_wishlist_crud_scoped_to_authenticated_user` (POST creates -> GET lists -> PATCH updates -> DELETE removes).

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/integration/wonderland-api.test.ts --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement `/api/sync/import`, `/api/progress`, `/api/wishlist/**`, `/api/deeds/**`, `/api/letters/**`, and `/api/reminders`**

Wrap DB operations with structured JSON logging (`console.log(JSON.stringify({ event, userId, count }))` / `console.error(JSON.stringify({ event: "api_error", route, message }))`) per `workers-best-practices` so Workers Logs & Traces capture every trace cleanly.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/integration/wonderland-api.test.ts --maxWorkers=2; npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/app/api/sync src/app/api/progress src/app/api/wishlist src/app/api/deeds src/app/api/letters src/app/api/reminders tests/integration/wonderland-api.test.ts; git commit -m "feat(api): add authenticated D1 routes and idempotent guest-to-cloud sync endpoint"
```

---

### Task 6: Keepsake PNG Storage with Cloudflare R2 (`/experiences/card-studio` & `/create`)

**Files:**
- Create: `src/app/api/keepsakes/route.ts`
- Create: `src/app/api/keepsakes/[id]/route.ts`
- Modify: `src/features/card-studio/CardStudio.tsx`, `src/features/snow-globe/SnowGlobeBuilder.tsx`
- Test: `tests/integration/r2-keepsakes.test.ts`

**Interfaces:**
- Consumes: `env.KEEPSAKES_BUCKET` (`R2Bucket`), `keepsakesRepo`.
- Produces:
  - `POST /api/keepsakes` (multipart/form-data or base64-free PNG `Blob` body <= `5 MiB`, verifying PNG magic header `89 50 4E 47`, uploading to R2 key `keepsakes/${user.id}/${kind}/${id}.png` with `httpMetadata: { contentType: "image/png" }` and inserting D1 metadata row).
  - `GET /api/keepsakes/[id]?image=1` (verifies owner session OR signed HMAC share token, streams `object.body` directly from R2 with `Cache-Control: private, max-age=3600` — never buffers unbounded binary in memory).
  - `DELETE /api/keepsakes/[id]` (deletes R2 object first or transactionally cleans D1 row).

- [ ] **Step 1: Write failing R2 upload/stream/auth tests**

In `tests/integration/r2-keepsakes.test.ts`:
1. `test_rejects_non_png_or_oversized_upload` (validates magic bytes `89 50 4E 47` and `5 MiB` cap -> `400`).
2. `test_streams_owned_keepsake_from_r2_and_blocks_other_users` (`GET` returns `200 image/png` for owner and `404`/`403` for another user).
3. `test_delete_removes_both_r2_object_and_d1_record`.

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/integration/r2-keepsakes.test.ts --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement R2 API routes & wire non-blocking "Save to Cloud Gallery" button in `CardStudio` & `SnowGlobeBuilder`**

Keep existing instant local PNG download (`1200×1500` Card, `960×960` Snow Globe) unchanged for all visitors; when signed in, show an optional **"Save Keepsake to Cloudflare Cloud"** action that uploads the generated `Blob` directly to `POST /api/keepsakes` and lists saved keepsakes below.

- [ ] **Step 4: Run tests + Card Studio tests to verify zero regressions**

Run: `npx vitest run tests/integration/r2-keepsakes.test.ts tests/components/card-studio.test.tsx --maxWorkers=2`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/app/api/keepsakes src/features/card-studio/CardStudio.tsx src/features/snow-globe/SnowGlobeBuilder.tsx tests/integration/r2-keepsakes.test.ts; git commit -m "feat(r2): add streaming PNG keepsake storage for Card Studio and Snow Globe Builder"
```

---

### Task 7: Community Memories Feed (`KV` Cache), Turnstile Gate, & Cloudflare Access Moderation

**Files:**
- Create: `src/lib/cloudflare/access.ts`
- Create: `src/app/api/memories/route.ts`
- Create: `src/app/api/admin/memories/route.ts`
- Create: `src/app/admin/memories/page.tsx`
- Modify: `src/features/memories/MemoriesWall.tsx`, `src/app/create/page.tsx`
- Test: `tests/integration/memories-moderation.test.ts`

**Interfaces:**
- Consumes: `WONDERLAND_KV`, `DB`, `verifyTurnstileToken` (action `"submit_memory"`), `verifyCloudflareAccessJwt` (reads `Cf-Access-Jwt-Assertion`, validates RS256 signature against `https://${teamDomain}.cloudflareaccess.com/cdn-cgi/access/certs`, checks `aud` & `exp`).
- Produces:
  - `GET /api/memories`: returns curated seed memories merged with `WONDERLAND_KV` cached approved D1 submissions (`ttl: 300s`).
  - `POST /api/memories`: validates Turnstile token -> writes `moderation_status = 'pending'` (or signed-in auto-queue) without leaking unmoderated entries onto public feed.
  - `GET / PATCH /api/admin/memories` + `/admin/memories` UI: protected strictly by **Cloudflare Zero Trust Access** (`verifyCloudflareAccessJwt`), approves/rejects entries and immediately invalidates `WONDERLAND_KV` key `public:approved-memories`.

- [ ] **Step 1: Write failing tests for Turnstile submission gating, KV cache invalidation, and Cloudflare Access JWT checks**

In `tests/integration/memories-moderation.test.ts`:
1. `test_public_memory_submission_requires_valid_turnstile` (`403` when missing/invalid).
2. `test_newly_submitted_memory_remains_pending_until_admin_approves` (`GET /api/memories` excludes `'pending'`).
3. `test_admin_endpoint_rejects_missing_or_forged_access_jwt` (`401`/`403` when `Cf-Access-Jwt-Assertion` is absent or invalidly signed).
4. `test_admin_approval_updates_d1_and_invalidates_kv_cache`.

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/integration/memories-moderation.test.ts --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement `access.ts`, `/api/memories`, `/api/admin/memories`, and `/admin/memories`**

In `MemoriesWall.tsx`, preserve immediate optimistic local card display on this device (`ww:memories`) while also submitting to `/api/memories` with Turnstile when available, displaying an honest `"Submitted for North Pole Community review (shown immediately on your device)"` toast.

- [ ] **Step 4: Run tests to verify pass**

Run: `npx vitest run tests/integration/memories-moderation.test.ts --maxWorkers=2; npm run lint`
Expected: PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/lib/cloudflare/access.ts src/app/api/memories src/app/api/admin src/app/admin src/features/memories/MemoriesWall.tsx tests/integration/memories-moderation.test.ts; git commit -m "feat(memories): add Turnstile-protected submissions, KV caching, and Cloudflare Access moderation"
```

---

### Task 8: Client Sync Adapter (`AccountMenuDialog`, `TurnstileWidget`, & Guest-to-Cloud Hydration)

**Files:**
- Create: `src/components/auth/TurnstileWidget.tsx`
- Create: `src/components/auth/AccountMenuDialog.tsx`
- Create: `src/lib/useSyncedState.ts`
- Modify: `src/features/progress/WonderlandProgressProvider.tsx`
- Modify: `src/features/wishlist/WishListManager.tsx`
- Modify: `src/features/deeds/GoodDeedsExperience.tsx`
- Modify: `src/features/letters/LettersStudio.tsx`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/features/progress/JourneyExperience.tsx`
- Test: `tests/components/auth-sync.test.tsx`

**Interfaces:**
- Produces:
  - `<TurnstileWidget siteKey={string} action={string} onToken={(token: string | null) => void} />`
  - `<AccountMenuDialog />` (Sign in with Email OTP, shows Elf Rank + Synced status, **"Sync Device Data to Cloud"** button + **Sign Out**)
  - Clean guest fallback whenever unauthenticated (`/api/auth/session` returns `{ user: null }`).

- [ ] **Step 1: Write failing React Testing Library tests for Guest -> Signed-in Sync UI**

In `tests/components/auth-sync.test.tsx`:
1. `test_renders_guest_mode_without_forcing_login` (all navigation & existing `SiteHeader` tests continue working identically).
2. `test_otp_signin_and_import_calls_sync_endpoint_with_local_data` (mocks `fetch` for `request-otp`, `verify-otp`, and `/api/sync/import`, verifies `ww:explorer-progress` and `ww:wishlist` are posted and merged cleanly).

- [ ] **Step 2: Run failing tests**

Run: `npx vitest run tests/components/auth-sync.test.tsx --maxWorkers=2`
Expected: FAIL.

- [ ] **Step 3: Implement `TurnstileWidget`, `AccountMenuDialog`, `useSyncedState`, and wire `WonderlandProgressProvider` + feature managers**

Ensure zero layout shifts in `SiteHeader` (`Account` trigger fits cleanly alongside `Journey XP` pill on desktop and inside the mobile drawer) and preserve all existing `shell.test.tsx` and `hero-section.test.tsx` behavior.

- [ ] **Step 4: Run full Vitest unit & component suite**

Run: `npx vitest run --maxWorkers=2 --testTimeout=15000`
Expected: ALL existing 19+ test files + new auth/sync tests PASS.

- [ ] **Step 5: Commit**

```powershell
git add src/components/auth src/lib/useSyncedState.ts src/features/ src/components/layout/SiteHeader.tsx tests/components/auth-sync.test.tsx; git commit -m "feat(sync): wire client Guest-to-Cloud sync UI, Turnstile widget, and Account modal"
```

---

### Task 9: Optional Festive Scheduled Reminders (`Cron Triggers` + `Email Service`)

**Files:**
- Modify: `cloudflare.config.ts` (add `triggers.crons: ["0 12 24 12 *"]` / daily December check)
- Create: `src/lib/cloudflare/cron.ts`
- Modify: Worker entry point (`scheduled` handler wired with `vinext`)
- Test: `tests/unit/cron-reminders.test.ts`

*Note:* If operating on the **Workers Free plan**, Email Sending only sends to account-verified destination addresses; either document/gate arbitrary email delivery behind an explicit `ENABLE_REMINDER_DISPATCH` env var or enable **Workers Paid plan** (`$5/mo`) before enabling live external emails.

- [ ] **Step 1: Write failing unit test for `processScheduledReminders(db, emailBinding, now)`** (validates batch limit, idempotent `sent_at` update so reminders never send twice, and structured JSON audit log).
- [ ] **Step 2: Implement `cron.ts` & wire `scheduled` handler**.
- [ ] **Step 3: Run test to verify pass & commit**.

---

### Task 10: Documentation Alignment, Cloudflare Provisioning, Full E2E QA & Production Cutover

**Files:**
- Modify: `src/app/about/page.tsx` (update privacy documentation: clearly explain Device-Local Guest Mode vs Opt-In Cloudflare D1/R2 Sync + Email OTP)
- Modify: `docs/superpowers/specs/2026-12-16-christmas-wonderland-design.md` (amend Section 2 Non-Goals to document the Cloudflare full-stack upgrade)
- Modify: `tests/e2e/winter-wonder.spec.ts` (verify app running against `vinext` preview/dev Worker server + API routes)

- [ ] **Step 1: Provision Cloudflare resources via `cf` CLI**

```powershell
cf auth login
cf d1 create winter-wonder-db
cf r2 bucket create winter-wonder-keepsakes
cf kv namespace create SESSIONS_KV
cf kv namespace create WONDERLAND_KV
cf d1 migrations apply winter-wonder-db --remote
# Secrets (never commit values):
npx wrangler secret put TURNSTILE_SECRET --name winter-wonder-2026
npx wrangler secret put SESSION_SIGNING_SECRET --name winter-wonder-2026
npx wrangler secret put OTP_PEPPER --name winter-wonder-2026
```
Configure Turnstile widget (domains: `localhost`, `127.0.0.1`, `<your-domain>`), onboard domain in Cloudflare Email Service (`npx wrangler email sending enable <your-domain>`), create Cloudflare Zero Trust Access application covering `https://<your-domain>/admin/*` and `https://<your-domain>/api/admin/*` with **One-time PIN** / IdP policy, and enable **Cloudflare Web Analytics** + **Workers Builds** (connected to GitHub `main` branch + PR Workers Previews).

- [ ] **Step 2: Run complete local + Worker verification gate**

```powershell
npm run lint
npm run typecheck
npx vitest run --maxWorkers=2 --testTimeout=15000
npm run build
npm run build:vinext
npm run test:e2e
```
Verify desktop (`1440px`, `1280px`), tablet (`768px`), and mobile (`390px`, `375px`) across all routes including `HeroSection` video -> snow transition, `/village`, `/good-deeds`, `/wish-list`, `/letters`, `/experiences/card-studio`, `/create`, `/journey`, and `/admin/memories` under Workers runtime (`cf dev` / `npm run start:vinext`) with zero console errors and zero broken assets.

- [ ] **Step 3: Deploy to Cloudflare Workers via `@vinext/cloudflare` & verify live observability**

```powershell
npx cf auth login
npx @vinext/cloudflare deploy --dry-run
npx @vinext/cloudflare deploy
npx wrangler tail winter-wonder-2026
```
Inspect live **Workers Logs & Traces**, test Guest Mode + Email OTP sign-in + Card/Snow Globe R2 upload + Turnstile Memory submission + Access `/admin/memories` approval on the deployed domain, then configure Custom Domain DNS + SSL/TLS Full (Strict) + WAF Managed Rules in Cloudflare DNS before updating canonical `NEXT_PUBLIC_SITE_URL` and retiring Vercel hosting.

- [ ] **Step 4: Commit final docs & deployment alignment**

```powershell
git add src/app/about/page.tsx docs/superpowers/specs/2026-12-16-christmas-wonderland-design.md tests/e2e/winter-wonder.spec.ts; git commit -m "docs: align privacy spec and E2E verification for full Cloudflare platform"
```

---

## Self-Review Summary

- **Spec & Request Coverage:** Covers hosting (`vinext` + Workers + Static Assets + Images), relational DB (`D1` for all `ww:*` state), object storage (`R2` for PNG exports), auth (`Email Service` OTP + `KV` sessions + optional OAuth + `Access` JWT for admin), bot protection (`Turnstile` + KV rate limits), caching (`KV`), scheduled reminders (`Cron Triggers` + `EMAIL`), observability (`Logs` + `Traces` + `Web Analytics`), CI/CD (`Workers Builds` + `Workers Previews`), and DNS/SSL.
- **Compatibility & Limits Verified:** All `public/` files (`15.12 MB` total, max individual asset `4.09 MB`) fit well inside the `25 MiB` Workers Static Assets per-file limit; `cloudflare.config.ts` uses `cf` conventions (`compatibilityDate >= 2026-08-04`, observability logs + traces enabled); Email Sending Free-plan verified-recipient constraint explicitly documented before Task 9 rollout.
