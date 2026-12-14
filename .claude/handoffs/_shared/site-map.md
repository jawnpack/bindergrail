# Site map (verified against the repo, Dec 2026)

Update this file when you change routes, hosts, tables or content. Stale facts here mislead every agent.

## Monorepo

Turborepo, npm workspaces. Git root `/Users/jonathanpaek/bindergrail.com/`, code in nested `bindergrail.com/`.

| Path | What | Deploy |
|---|---|---|
| `apps/web` (package `bindergrail.com`) | Marketing site, blog, newsletter archive, account, arcade, static games | Vercel, `bindergrail.com` (+ `www`) |
| `apps/pocket-money` | Pocket Money budgeting app, live | Separate Vercel project, `pocketmoney.bindergrail.com` |
| `packages/database` | `@bindergrail/database`: Supabase clients + hand-maintained `types.ts` | consumed by Pocket Money |
| `packages/ui` | Empty stub. Not used. Do not grow it into a component library | none |
| `supabase/migrations/` | SQL written by Claude, applied by Jonathan by hand | n/a |
| `scripts/` | `user-stats.mjs`, `search-performance.mjs` (GSC + GA4 pull) | run locally |

Stack: Next.js 16.2.3, React 19.2 + React Compiler, Tailwind v4 (`@theme`, tokens in `app/globals.css`), TypeScript, `next-mdx-remote/rsc` + `gray-matter`, Supabase (`@supabase/ssr`), Stripe (stubs), `sharp`. Tests: `node --test` on `.ts` files.

## Hosts and subdomains

- `bindergrail.com`: apps/web. `proxy.ts` refreshes the Supabase session, protects `/account` and `/newsletter/<id>`. Origins was retired 2026-12-13: `/origins` and `origins.bindergrail.com` redirect home (`next.config.ts`), `/api/waitlist` is gone, the `waitlist` table and its rows are kept.
- `pocketmoney.bindergrail.com`: apps/pocket-money (own auth cookie `pm-auth`, host-only).
- `commonrare.bindergrail.com`: the Common Rare newsletter on Beehiiv (confirmed by the owner, Dec 2026). Cadence: one issue per week, moving to two per week if subscribers justify it. Do not write "twice weekly" until it happens.
- Static games: `/games/thecardboardflip` (rewrite to `public/games/thecardboardflip/index.html`). `/games` redirects to `/arcade`.

## apps/web routes

- `(public)` (folder only, no layout since Dec 2026; each section has its own layout that sets its palette via `SiteFrame`, URLs unchanged): `(home)/` = `/` (hub), `/about` (hub), `/upgrade` (hub, premium waitlist; form is a client island), `/blog`, `/blog/[slug]` (journal; MDX, `dynamicParams = false`), `/newsletter` (public archive), `/newsletter/[id]` (auth-gated issue; both newsletter), `/origins` (origins), `/pocket-money` (pocket-money, product landing). Nav links `/newsletter` internally; the arcade is labeled "Games" in nav and footer, URL `/arcade`. Root `not-found.tsx` renders the hub shell; blog and newsletter have section `not-found.tsx`.
- `(auth)`: `/login`, `/signup` (magic link, `MagicLinkForm`). `auth/callback`, `auth/signout` route handlers.
- `(dashboard)`: `/account`, `/account/delete`.
- `arcade/`: `/arcade` lobby, `/arcade/gut-check` (+ `/practice`), `/arcade/table-talk`, `/arcade/comp-check` (placeholder). Game components live in `components/games/` (v2, rose surface, Index table lobby); `components/arcade/` and `app/legacy.css` were deleted in revamp lane D (Dec 2026).
- `api/`: `arcade/{gut-check/guess,me,table-talk/score}`, `newsletter/{issues,issues/[id],toggle}`, `stripe/{checkout,portal,webhook}` (503 stubs by design), `subscribe`, `waitlist`, `og`.
- SEO plumbing: `app/sitemap.ts` (hand-listed static routes + posts), `app/robots.ts` (disallows `/account /api/ /auth/ /login /signup /dashboard`), `public/llms.txt` (hand-written, lists tools and nine guides), `components/JsonLd.tsx`, root `layout.tsx` (WebSite + Organization JSON-LD, `metadataBase`, GTM `GTM-WB2SCKMX` and Ahrefs analytics loaded `lazyOnload`).
- Pocket Money routes: `/` (landing), `/login`, `/signup`, `/dashboard`, `/wishlist`, `/account`, `api/subscribe`, `api/og/grail`.

## Content

`apps/web/content/blog/*.mdx`, read only from that folder by `lib/posts.ts`. **Anything saved there goes live on the next deploy**, so drafts never live there (see `PROTOCOL.md`).

Frontmatter: `title`, `date` (YYYY-MM-DD), `updated?`, `description`, `tag` (`Advice` or `Market`), `canonical` (always `https://bindergrail.com/blog/<slug>`), `image?` (`/images/blog/<file>`; dimensions must be added to `lib/blog-images.ts`). MDX component available: `<PullQuote>`. **Pipe tables do not render** (no `remark-gfm`, no table component): use lists. Body `##` and `###` only; the page renders the `title` as H1. Run-in heads: a paragraph opening with a short bold phrase ending in "." or ":" renders as a small-caps label. Article JSON-LD (Article + BreadcrumbList) and OG image are generated from frontmatter.

Articles in `content/blog/` (13): `best-sealed-pokemon-products-to-hold`, `how-to-build-a-pokemon-collection-on-a-budget` (flagship), `how-to-buy-pokemon-cards-for-kids`, `how-to-buy-pokemon-cards-like-a-sneakerhead`, `how-to-collect-pokemon-cards-in-2026`, `how-to-evaluate-a-new-pokemon-set`, `how-to-make-money-with-pokemon-cards`, `how-to-tell-if-pokemon-cards-are-fake` (staged 2026-12-14, not yet committed or deployed), `is-grading-pokemon-cards-worth-it`, `modern-vs-vintage-pokemon-investing`, `three-things-to-beat-pokemon-tcg-scalpers`, `understanding-pokemon-print-cycles`, `where-to-find-good-pokemon-card-deals`. Redirects in `next.config.ts` for two retired slugs. Always list the folder yourself; this list ages.

## Supabase

**Project ref `ngxsvupjtczrspcyilwz`** (name `bindergrail`, us-west-2, Postgres 17). Pass it as `project_id` to every Supabase tool. It is an identifier, not a secret.

**Live check, 2026-12-11 (read-only `list_tables`, `list_migrations`):** public tables are `users, collection_cards, pm_monthly_budgets, pm_transactions, pm_holds, pm_wishlist_items, waitlist, pm_user_settings, pm_grail_fund, pm_wallet_buckets`, all RLS on. Drift to resolve (backend-developer, with Jonathan): (1) **no arcade or Gut Check tables exist live**, so the arcade migrations are NOT applied and the arcade code runs on its defensive empty fallbacks; (2) **`pm_user_tags` is in `types.ts` and the app code but missing live**, so custom tags may fail on prod; (3) **`collection_cards` exists live but not in `types.ts`** (Origins groundwork, unused by code); (4) the migration history table is empty because everything was applied by hand. `types.ts` `Views/Functions/Enums` are empty. Security advisors (same day, unrelated to any change of ours): 3 SECURITY DEFINER views (`collection_summary`, `pm_monthly_summary`, `pm_annual_summary`), mutable `search_path` on `pm_wallet_delta`, `pm_apply_wallet_change`, `set_updated_at`, `handle_new_user` and `rls_auto_enable` executable by anon/authenticated, leaked-password protection off. A migration for `pm_user_tags` is written, not applied (`supabase/migrations/20261211000001_pm_user_tags.sql`; run it before `20261110000001_pocket_money_indexes.sql`). Re-check live state before relying on this paragraph.

Types in `packages/database/src/types.ts` (hand-synced). Tables: `users` (keyed to `auth.users`, `plan`, `beehiiv_subscriber_id`, `newsletter_subscribed`, `stripe_customer_id`), `waitlist`, `pm_monthly_budgets`, `pm_transactions` (multi-tag `tags text[]`, legacy `tag`), `pm_holds`, `pm_wishlist_items`, `pm_grail_fund`, `pm_wallet_buckets`, `pm_user_settings`, `pm_user_tags`. Trigger `pm_wallet_sync` routes wallet deltas; trigger `handle_new_user` creates `users` rows. Arcade migrations written, apply status unknown: `arcade_scores`, `arcade_token_events` (+ balance view), `arcade_admins`, `gut_check_*` (cards, images, daily challenges, guesses, submissions, achievements, rewards), storage buckets `gutcheck-originals` (private) and `gutcheck-derivatives` (public). Gut Check answers are column-revoked from `anon`/`authenticated`; reads go through `gut_check_reveal()`.

Auth: web uses default host-only `sb-<ref>` cookies; Pocket Money uses `pm-auth`. Same Supabase project, one identity, separate sessions. Never reintroduce `.bindergrail.com` cookie scoping (caused a login loop).

## Deliberate decisions (do not re-flag as gaps)

- No Beehiiv to site inbound webhook; newsletter-only people never get a `users` row.
- Stripe routes are 503 stubs; `/upgrade` is a waitlist. `users.plan` is never written yet.
- Play is always free. Tokens are earned, never sold. Payments only ever cover cosmetic themes and optional enhancements.
- Pocket Money `proxy.ts` routes on cookie presence, Pocket Money login pages are static with server actions. Perf architecture decisions (fonts per layout, prefetch hygiene, static arcade with client islands) are deliberate: re-measure before undoing.
- "Free forever, no bank linking ever" is a Pocket Money promise. Copy must never contradict it. Do not promise "no ads" (dropped 2026-12-13: an ad-free paid version on mobile is planned once there are more users).

## Surfaces (design identity map)

| Surface | Where | Job | Direction (set by frontend-design) |
|---|---|---|---|
| Hub | `/`, `/about`, `/upgrade` | Orient, route to the other surfaces | cobalt accent, landing-grid template |
| Journal | `/blog`, `/blog/[slug]` | Read evergreen analysis | graphite + vermilion accent, reader template |
| Newsletter | `/newsletter` | Browse Common Rare issues | violet accent, ledger-list template |
| Pocket Money | `/pocket-money` page, `apps/pocket-money` | Product + app | emerald accent, product-spec template |
| Arcade | `/arcade`, `/games/*` | Play | rose accent, index-table template; **no pixel/CRT/neon styling** |
| Account | `/login`, `/signup`, `/account` | Identity | hub palette, form template |

Palettes are starting hue families. frontend-design owns exact token values and their contrast proofs in `specs/design-system.md`.
