---
id: 2026-12-11-revamp-backend.audit
kind: audit
status: ready
from: backend-developer
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/_shared/site-map.md
  - .claude/handoffs/_shared/house-rules.md
---

# Revamp phase 1: backend audit (apps/web)

Scope: `bindergrail.com/apps/web` (branch `revamp/minimal-techy`). Pocket Money is noted only where it shares the Beehiiv/Supabase surface. Nothing applied, nothing committed. Code edits made: see section 7.

Paths below are relative to `/Users/jonathanpaek/bindergrail.com/bindergrail.com/apps/web` unless they start with `.claude`.

## 1. Surface inventory and page dependencies

Server actions: **none** (`"use server"` appears nowhere). All writes go through route handlers or the browser Supabase client.

### proxy.ts (`proxy.ts`, matcher excludes `_next/static`, `_next/image`, `favicon.ico`, `games/`, image extensions)

1. Builds a Supabase server client from request cookies and calls `auth.getUser()` on **every matched request** (pages and `/api/*`). Skips all auth logic if either `NEXT_PUBLIC_SUPABASE_*` var is empty.
2. Host `origins.*`: rewrites **any matched path** to `/origins`.
3. Protects `/account*` and `/newsletter/<anything>` (not `/newsletter`): redirects to `/login` with no return path.
4. Pages and routes that depend on it: `/account`, `/account/delete`, `/newsletter/[id]` (and the Origins subdomain). Pages also re-check with `getUser()`, so the proxy is a first gate, not the only one.

### Route handlers

| Route | Method | Auth | Calls | Used by (pages / components) |
|---|---|---|---|---|
| `/api/subscribe` | POST | none (anonymous) | Beehiiv `subscribeToBeehiiv`; silent success if Beehiiv env missing | `components/SignUpForm.tsx` (on `/blog/[slug]`), `/upgrade` page (inline fetch) |
| `/api/waitlist` | POST | none | Supabase insert `waitlist` (cookie client), Beehiiv on explicit opt-in, Resend confirmation | `components/WaitlistForm.tsx` (on `/origins`) |
| `/api/newsletter/toggle` | POST | session | Supabase `users` read+update, Beehiiv subscribe/resubscribe/unsubscribe | `/account` (`useNewsletterToggle`) |
| `/api/newsletter/issues` | GET | none | Beehiiv `getIssues` | **no page calls it** (public JSON of the issue list; keep or delete, do not assume it is dead for external use) |
| `/api/newsletter/issues/[id]` | GET | session (401) | Beehiiv `getIssue` | **no page calls it** |
| `/api/arcade/me` | GET | optional session | `arcade_token_events`, `arcade_scores` (tables not live) | `components/arcade/usePlayer.ts` (PlayerHud, PlayerStreak on `/arcade`, game pages) |
| `/api/arcade/gut-check/guess` | POST | optional session + anon id | RPC `gut_check_reveal`, `gut_check_distribution` (not live) | `components/arcade/gutcheck/GutCheckGame.tsx` |
| `/api/arcade/table-talk/score` | POST | session (silent no-op when anonymous) | `arcade_scores` upsert/insert (not live) | `components/arcade/tabletalk/TableTalkGame.tsx` |
| `/api/stripe/{checkout,portal,webhook}` | any | none | 503 stubs (deliberate) | nothing |
| `/api/og` | GET | none | `ImageResponse`, hex palette inline | `/blog/[slug]` metadata (`openGraph.images`), home variant |
| `/auth/callback` | GET | code exchange | Supabase `exchangeCodeForSession`, Beehiiv `getBeehiivSubscription`, `users` update, redirect `/account` | magic-link email (`useMagicLink` sets `emailRedirectTo`) |
| `/auth/signout` | POST | session | Supabase `signOut`, 303 to `/` | `/account` actions form |

Other SEO routes: `app/sitemap.ts` (hand-listed, constants for `lastmod`), `app/robots.ts`, `public/llms.txt`.

### Page to dependency map (what a redesign must not break)

- `/`, `/about`, `/pocket-money`, `/blog`, `/blog/[slug]`: static, fs only (`lib/posts.ts` reads `content/blog`). Newsletter CTA is an **external link** to `commonrare.bindergrail.com`, not an API. `/blog/[slug]` embeds `SignUpForm` (needs `POST /api/subscribe`, body `{email, utmSource?}`, responses `{success}` / `{error}`) and the OG route.
- `/origins`: `WaitlistForm` needs `POST /api/waitlist` body `{email, source?, optedIntoNewsletter?}`, response `{success, alreadyOnList}`; needs live `waitlist` table, RLS insert for anon, Resend, Beehiiv.
- `/upgrade`: its own form posts to `/api/subscribe` (premium waitlist is just a Beehiiv subscribe with a `utmSource`). Stripe is not involved.
- `/login`, `/signup`: **client-side** `supabase.auth.signInWithOtp` with `emailRedirectTo = <current origin>/auth/callback`. The only server hop is `/auth/callback`. Requires `NEXT_PUBLIC_SUPABASE_*` inlined at build time.
- `/account`: dynamic (cookies). Reads `users.newsletter_subscribed` only. `PlanSummary` hardcodes "Free" and does **not** read `users.plan`. `/account/delete` is a static mailto page.
- `/newsletter`: `force-dynamic`, `getUser()` + Beehiiv list; passes the whole list to the client component `NewsletterArchive` which gates after 2 issues client-side (locked titles are still in the HTML, blurred and inert).
- `/newsletter/[id]`: `force-dynamic`, proxy gate plus `redirect('/login')`, Beehiiv `getIssue`, renders raw HTML via `dangerouslySetInnerHTML` inside `.prose`. Metadata `robots: noindex`.
- `/arcade`, `/arcade/comp-check`, `/arcade/gut-check`: ISR 300 s. `/arcade/table-talk`: static. `/arcade/gut-check/practice`: `force-dynamic`. Signed-in widgets hydrate from `/api/arcade/me`. Because the arcade tables are not live, every arcade helper returns empty or zero and Gut Check shows `ComingSoonScreen`.
- Static game `/games/thecardboardflip`: rewrite to `public/games/...`, outside the proxy matcher.

### External integrations

- **Supabase**: three clients. `lib/supabase/server.ts` (cookies, makes a route dynamic), `lib/supabase/public.ts` (cookie-less, returns null without env), `lib/supabase/client.ts` (browser, non-null asserts, throws at call time if env missing). Tables touched by web: `users`, `waitlist`, plus the not-live arcade and Gut Check set.
- **Beehiiv** (`lib/beehiiv.ts`): list and detail reads (Next fetch cache 1 h / 24 h), subscribe, by-email lookup, PATCH tag / unsubscribe / resubscribe. `updateBeehiivTag` is exported and unused. Pocket Money has its **own duplicate** Beehiiv call in `apps/pocket-money/app/api/subscribe/route.ts` (checks `res.ok`, no timeout, `utmSource` not validated).
- **Resend** (`lib/resend.ts`): one email, fail-soft (`console.warn` when key missing, logs status when send fails, no timeout). Contains hex colors (legacy debt, owned by backend).
- **Stripe** (`lib/stripe.ts`): constructed with `?? ""`, imported by nothing. Deliberate stubs.
- **GTM + Ahrefs**: `lazyOnload` in root layout. Client-side only.

## 2. Data contracts per section, and what the redesign may need that does not exist

Contracts today (frontend may rely on these, and must not change shapes without a backend-spec):

- **Newsletter list** (`Issue`): `{id, title, subtitle, date (unix seconds), number, tag: Market|Advice|News}`. `number` is derived: `posts.length - index` over one page of up to 100 posts sorted by `publish_date` desc. `tag` is guessed from keywords in `meta_default_description`/subtitle and defaults to `Market`, so it is not editorial data.
- **Newsletter issue** (`IssueDetail`): `{id, title, date, content}` where `content` is Beehiiv `free_email_content` after regex chrome stripping. Not sanitized.
- **Account**: `auth.users.email`, `auth.users.created_at`, `public.users.newsletter_subscribed`. Also available but unused by UI: `users.plan`, `display_name`, `avatar_color`, `currency`, `beehiiv_subscriber_id`.
- **Arcade me**: `{signedIn, tokens, streak, flipBest}`, `Cache-Control: private, no-store`.
- **Gut Check**: play columns only, answers via `gut_check_reveal()`. **Not live** (no tables, see site-map live check). Nothing in the redesign can show real daily cards, distributions, leaderboards or tokens until Jonathan applies the eight arcade migrations in order.
- **Leaderboard**: `getTopScores` exists in `lib/arcade/leaderboard.ts` but has no route and no page uses it. `arcade_scores` rows carry `user_id` only, so a public leaderboard has no display handle to show.

Backend-spec stubs (not built; each needs its own `.backend-spec.md` before frontend depends on it):

1. **newsletter-archive-contract**: paginate Beehiiv posts (single page of 100 will silently drop issues), stable issue `number` (from total count, not list index), an explicit `tag` source (Beehiiv content tag or `audience`, or drop tags from the UI), and one exported cadence constant (see section 5).
2. **newsletter-issue-html**: fix `stripChrome`, sanitize HTML (allow-list), and give `<img>` explicit dimensions or `aspect-ratio` so issue pages do not shift (CLS).
3. **newsletter-static-archive**: make `/newsletter` ISR/static and move "am I signed in" to a tiny client island fed by a generic session endpoint (`/api/session` returning `{signedIn}`, `private, no-store`), mirroring the arcade pattern. Only if the redesign wants a static archive.
4. **auth-return-path**: `/login` redirect and `/auth/callback` always land on `/account`. A redesigned "read this issue" flow needs a validated `next` (same-origin path allow-list) carried through the magic link. Do not accept arbitrary URLs.
5. **auth-callback-safe-reconcile**: see risk R1 in section 4.
6. **newsletter-toggle-hardening**: validate `subscribed` is a boolean (currently `req.json()` unvalidated, uncaught parse errors), check `res.ok` on unsubscribe/resubscribe/tag PATCHes, update `users` only after Beehiiv succeeds, fail soft with typed JSON.
7. **account-plan-and-delete**: if the redesign shows plan or a delete button, `PlanSummary` must read `users.plan` and an account-deletion endpoint (service-role, server-side, cascades `auth.users`, Pocket Money data and Beehiiv unsubscribe) does not exist. Currently mailto only.
8. **public-leaderboard**: needs a display handle (`users.display_name` exists) exposed through a view or RPC with RLS, never raw `users` select. Depends on arcade migrations being applied.
9. **proxy-scope** (needs measurement first, see section 3): narrow the matcher and scope the `origins.*` rewrite (risk R2).
10. **rate-limit**: Vercel WAF rule for `/api/subscribe` and `/api/waitlist` (already listed as a Jonathan task in `.claude/agents/README.md`). Also `/api/arcade/table-talk/score` accepts client scores unvalidated and `gut-check/guess` takes an unvalidated `anonId` string up to 64 chars. Not a redesign blocker.

## 3. Caching and revalidation per route, and Core Web Vitals risks

Observed in `npm run build` output (no env present) and source:

| Route | Mode | Setting | CWV note |
|---|---|---|---|
| `/`, `/about`, `/pocket-money`, `/origins`, `/upgrade`, `/login`, `/signup`, `/blog`, `/account/delete` | static | none | Good. Keep static. |
| `/blog/[slug]` | SSG | `generateStaticParams` + `dynamicParams = false` | Good. A new MDX file needs a deploy. |
| `/arcade`, `/arcade/gut-check`, `/arcade/comp-check` | ISR | `revalidate = 300` | Fine. Personal data is client-fetched. |
| `/arcade/table-talk` | static | none | Fine. |
| `/arcade/gut-check/practice` | dynamic | `force-dynamic` | Intended (fresh sample). Reads `Date.now()` for the shuffle. |
| `/newsletter` | dynamic | `force-dynamic` + Beehiiv fetch `revalidate: 3600` | **Hurts TTFB**: cookies + a Supabase Auth round trip on each view for a page whose content is the same for everyone. Candidate for stub 3. |
| `/newsletter/[id]` | dynamic | `force-dynamic` + Beehiiv fetch `revalidate: 86400` | Gate requires a user, so dynamic is correct. `generateMetadata` and the page both call `getIssue`; the fetch cache dedups them. **CLS risk** from unsized email images. |
| `/account` | dynamic | none (cookies) | Correct. |
| `/api/*`, `/auth/*` | dynamic | none | Route handlers are not cached by default. `/api/og` relies on `ImageResponse` defaults; confirm with `curl -I "https://bindergrail.com/api/og?variant=home"` that it returns a long public `Cache-Control` (not verified here). |

Issues that would hurt Core Web Vitals:

1. **proxy runs on all pages, including static ones.** Visitors without an auth cookie are cheap (supabase-js returns without a network call). **Signed-in visitors pay one Supabase Auth call before every page**, static or not, including `/blog` and `/`. It also runs `getUser()` before the `origins.*` rewrite and for `/api/*`. Recommendation: measure TTFB for a signed-in session on `/` and `/blog/<slug>` first (house rule: do not "fix" perf without measuring), then narrow the matcher to `/account/:path*`, `/newsletter/:path*` and the origins host. Note: the Pocket Money cookie-only proxy decision is deliberate and separate.
2. `/newsletter` dynamic render (above).
3. `NewsletterArchive` is a whole-page `"use client"` component: the list, filter and gate ship as JS and hydrate. With one issue a week this stays small. Frontend may keep the list server-rendered and island only the filter.
4. Newsletter HTML images: no `width`/`height`, no `loading="lazy"`. Spec stub 2.
5. New issues appear after up to 1 h (list) because there is no inbound Beehiiv webhook (deliberate). If the redesign wants "fresh the minute it sends", add a secret-protected `revalidateTag` route called by a Beehiiv automation or cron. Not required.
6. GTM and Ahrefs are `lazyOnload`. Fine. Do not add anything render-blocking from the redesign.

## 4. Env vars and Vercel preview behavior

Read in code (names only):

| Var | Read in | Missing means |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | proxy, `lib/supabase/{server,client,public}.ts` | See below |
| `BEEHIIV_API_KEY`, `BEEHIIV_PUBLICATION_ID` | `lib/beehiiv.ts`, `/api/subscribe` | Newsletter list empty; subscribe silently "succeeds" |
| `RESEND_API_KEY`, `RESEND_FROM` | `lib/resend.ts` | Confirmation email skipped with a warning; `RESEND_FROM` has a default |
| `STRIPE_SECRET_KEY` | `lib/stripe.ts` (imported by nothing) | Nothing |
| `SUPABASE_SERVICE_ROLE_KEY` | scripts only (`scripts/user-stats.mjs`) | Not used by the app. Never add to Vercel Preview without need |
| `STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PREMIUM_PRICE_ID`, `NEXT_PUBLIC_SITE_URL` | listed in `.env.local` only; **no code reads them** | Nothing |

**Does a preview build need secrets? No.** `npm run build --workspace=bindergrail.com` succeeded with no env at all (`apps/web` has no `.env*` file): 45 static pages generated, `/newsletter`, `/account` and all `/api/*` stay dynamic and are not executed at build time. Vercel Preview needs no secrets for a visual redesign build.

**Does a preview degrade gracefully at runtime without secrets? Partly.**

- Static pages (home, about, blog, arcade shells, origins, pocket-money, upgrade, login/signup markup): fine.
- Supabase vars missing: `proxy.ts` passes through (no gating), but then `createClient()` in `lib/supabase/server.ts` throws on construction. Result: `/account`, `/newsletter`, `/newsletter/[id]` return 500, `/api/waitlist` 500, `/api/arcade/me` 500 (its `createClient()` is outside any `try`), and the browser client throws when a visitor submits the login form. So **no graceful degradation for the signed-in surfaces**. `NEXT_PUBLIC_*` are inlined at build time, so they must exist in the Preview scope before the build, not just at runtime.
- Beehiiv missing: `/newsletter` shows its "No issues to show" empty state (good). `/api/subscribe` returns `success: true` without subscribing (good for preview, misleading in prod). `/api/newsletter/toggle` has no configured-guard.
- Resend missing: fine.

Risks when a preview **does** have Supabase keys (one project, one database shared with production):

- **R1 (data integrity)**: `/auth/callback` calls `getBeehiivSubscription`, which returns `null` both for "not a subscriber" and for **any** non-OK response or missing config, then writes `beehiiv_subscriber_id = null, newsletter_subscribed = false` to the real `users` row. A preview with Supabase keys but no Beehiiv keys, or any Beehiiv outage or 429, silently unsubscribes the user in the database. Fix belongs in stub 5: treat 404 as "not subscribed", anything else as "unknown, do not write". Not changed here because it alters a return type used by auth.
- **R2 (origins host, verify on prod)**: the `origins.*` rewrite applies to every matched path, so `/api/waitlist` called from `origins.bindergrail.com/origins` is rewritten to `/origins`. `WaitlistForm` posts to a relative `/api/waitlist`. If waitlist signups on the subdomain fail, this is why. Check on prod (section 8, step 3). Fix: rewrite only when `pathname === "/"`.
- Preview writes (waitlist rows, subscribes) hit production data and the live Beehiiv list. Test forms on previews only with disposable addresses, or leave Preview without Supabase and Beehiiv secrets.
- Magic links from a preview use `window.location.origin`; they only return to the preview if the preview URL pattern is in the Supabase Auth redirect allow-list, otherwise Supabase falls back to the Site URL (production). Unverified, needs Jonathan to check Authentication, URL Configuration.

## 5. Beehiiv cadence facts and fixes

Facts (from the task): provider stays **Beehiiv**, one issue per week, possibly two later. This supersedes the "Substack unverified" note in `site-map.md`; the main session should update that note. The newsletter itself is published at `commonrare.bindergrail.com` (Beehiiv-hosted); this site only mirrors an archive and subscribes people.

`lib/beehiiv.ts` has **no hard-coded cadence**, but these assumptions break as the archive grows or the cadence changes:

1. `limit=100`, no `page` parameter: only the newest 100 issues load. At weekly that is about 2 years of issues; at twice weekly about 1 year. Older issues vanish from the archive. Beehiiv's v2 list endpoint paginates by `page` and reports totals; confirm exact field names against Beehiiv's docs before building (not verified here).
2. `number: posts.length - index` renumbers whenever the list changes length or an issue is unpublished, and is wrong once the list is truncated. Use total count minus offset, or the Beehiiv-provided ordinal if one exists.
3. `FREE_PREVIEW_COUNT = 2` in `NewsletterArchive` (UI constant) is a product choice, not a cadence assumption. Keep, but it lives in a component; frontend decision.
4. Tag detection by keyword (`advice`, `tip`, `news`, `announc`) with default `Market` is not reliable. Treat tag as presentation-only until stub 1 defines a source.
5. `stripChrome` regexes (correctness bug, not cadence): `<a[^>]*>[\s\S]*?unsubscribe[\s\S]*?<\/a>` starts matching at the **first** `<a>` in the document and lazily extends to the first "unsubscribe", deleting everything between them if any link precedes the footer. `Keep Reading[\s\S]*?$` truncates the issue at the first occurrence of that phrase anywhere. Both need fixtures from real issue HTML before changing; specced as stub 2.
6. `revalidate: 3600` on the list is fine for one or two issues a week.

Hard-coded "weekly" copy that must change if cadence changes (copywriter owns strings; propose one shared constant exported from a `lib/newsletter.ts` such as `NEWSLETTER_CADENCE`, fed by a single place):
`app/(public)/page.tsx` (lines 61, 63, 132, 332, 335, 341), `app/(public)/about/page.tsx` (27, 28, 105), `app/(dashboard)/account/NewsletterPreferences.tsx` (10), `NewsletterToggle.tsx` (38), `components/WaitlistForm.tsx` (87), `lib/resend.ts` (40), `public/llms.txt` (5, 33). `app/arcade/page.tsx` links to the newsletter with no cadence claim.

## 6. Test and script inventory, and exact commands

Run everything from the nested monorepo root `/Users/jonathanpaek/bindergrail.com/bindergrail.com`.

| What | Command | Result today |
|---|---|---|
| Typecheck web | `npx tsc --noEmit -p apps/web` | exit 0 |
| Typecheck Pocket Money | `npx tsc --noEmit -p apps/pocket-money` | exit 0 |
| Lint web | `npm run lint --workspace=bindergrail.com` | 0 errors, 62 warnings (mostly `public/games`, unused vars) |
| Arcade tests | `npm run test:arcade --workspace=bindergrail.com` | 21 pass (gut-check grade + daily, table-talk engine) |
| Signup input tests | `npm run test:signup --workspace=bindergrail.com` | 5 pass. **Not part of `test:arcade`** and not wired to any aggregate |
| Beehiiv tests (new) | `npm run test:beehiiv --workspace=bindergrail.com` | 3 pass |
| Wallet tests | `npm run test:wallet --workspace=pocket-money` | 7 pass |
| Build web | `npm run build --workspace=bindergrail.com` | passes with no env, 45 static pages |
| Build Pocket Money | `npm run build --workspace=pocket-money` | not run (not touched) |

Other scripts (all run from `/Users/jonathanpaek/bindergrail.com/bindergrail.com`, they are `.mjs`, not part of the build): `scripts/check-copy.mjs`, `scripts/contrast.mjs`, `scripts/search-performance.mjs`, `scripts/user-stats.mjs` (needs `SUPABASE_SERVICE_ROLE_KEY`, local only), and `apps/web/scripts/bundle-cardboard-flip.mjs` (`npm run build:flip --workspace=bindergrail.com`).

Gaps: no tests for route handlers, `proxy.ts`, `getIssues`/`getIssue` mapping, `stripChrome`, `detectTag`, or the tag/number derivation. Test files must sit next to the module and use `node --test` on `.ts`; `beehiiv.ts` has no imports, so it can be tested without an alias loader (modules that import `@/` cannot be run this way). The root `npm run dev:web` script is wrong (`--filter=web`, package is `bindergrail.com`), already known legacy.

## 7. Known issues: what was fixed and what is specced

Fixed (small, safe, tested), in `lib/beehiiv.ts`:

- `subscribeToBeehiiv` now throws when the response is not OK (status only, no body, no email in the message) and parses the id with a typed shape (no untyped `res.json()`).
- Every Beehiiv call (`getIssues`, `getIssue`, `subscribeToBeehiiv`, `getBeehiivSubscription`, PATCH helpers) now goes through `beehiivFetch`, which adds `AbortSignal.timeout(8000)`. This also stops `/auth/callback` from hanging login if Beehiiv stalls. Next's `next: { revalidate }` options still pass through unchanged.
- New test `lib/beehiiv.test.ts` (3 cases: id on success, throws on 429, signal present) and script `test:beehiiv` in `apps/web/package.json`.

Behavior changes to be aware of:

- `/api/subscribe` now returns 500 `{error: "Subscription failed"}` when Beehiiv rejects the request (rate limit, invalid address). Before, it returned `success: true` even when nothing was subscribed. The forms already show an error state for non-OK; frontend should keep a visible error message.
- `/api/newsletter/toggle` calls `subscribeToBeehiiv` without a `try`, so a Beehiiv failure on a first-time subscribe now yields an uncaught 500 (before: silent success while the database said "subscribed"). `useNewsletterToggle` already handles non-OK. Proper handling is stub 6.
- `/api/waitlist` already wraps the call in `try/catch`; no change.

Specced, not fixed: `unsubscribeFromBeehiiv`, `resubscribeToBeehiiv`, `updateBeehiivTag` still ignore `res.ok` (stub 6); `getBeehiivSubscription` conflates 404 with failure (stub 5); `getIssue` still reads `res.json()` untyped; Pocket Money's duplicate Beehiiv call has no timeout; `lib/resend.ts` has no timeout and keeps hex colors (legacy debt).

## 8. After you deploy (Jonathan, numbered)

1. On `https://bindergrail.com/blog/how-to-collect-pokemon-cards-in-2026`, submit the newsletter box with a throwaway address. Expected: success message, and the address appears in Beehiiv with source `site`. Submit `not-an-email`. Expected: an error message.
2. On `/upgrade`, submit a throwaway address. Expected: success, address in Beehiiv.
3. On `https://origins.bindergrail.com`, submit the waitlist with a throwaway address. Expected: success. If it fails, risk R2 is real: report it to the main session.
4. Sign in on `/login`, open `/account`, flip the newsletter switch off then on. Expected: both flips succeed and the page stays signed in. Beehiiv shows the subscriber toggling.
5. Open `/newsletter` signed out. Expected: two issues visible, then the gate card. Open any issue URL signed out. Expected: redirect to `/login`.
6. Optional: `curl -I "https://bindergrail.com/api/og?variant=home"`. Expected: a long public `Cache-Control`.

## 9. Do not break (summary for frontend)

- Keep the form-to-route bodies and response keys in section 1. Show a visible error on non-OK.
- Keep `/newsletter/[id]` behind auth and `noindex`; keep the `.prose` wrapper for Beehiiv HTML.
- Keep `/blog/[slug]` and public pages free of `cookies()` and the server Supabase client so they stay static.
- Never select Gut Check answers from a client; reveal only via `/api/arcade/gut-check/guess`.
- Login pages must keep calling the browser client with `/auth/callback`; do not add domain-scoped cookies.
- Deliberate and not gaps: Stripe 503 stubs, no Beehiiv inbound webhook, per-site auth cookies, play stays free.
