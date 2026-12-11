# Binder Grail agent team

Six project subagents for maintaining, designing and growing bindergrail.com. They live here as one Markdown file each. Subagents cannot call each other, so every handoff is a **written artifact** in `.claude/handoffs/`, passed along by the main session (see [`../handoffs/PROTOCOL.md`](../handoffs/PROTOCOL.md)).

> New agent files load at session start. After pulling or editing this folder, start a new Claude Code session (or run `/agents`) so they appear.

## The team

| Agent | Model | Use it when | Writes | Hands off to |
|---|---|---|---|---|
| [`frontend-design`](frontend-design.md) | opus | Any layout, token, color, type, spacing, component, template or UI accessibility change. Restyling a surface. UI house-rule review | `specs/*design-spec.md`, `specs/design-system.md`, `globals.css`, `components/`, page markup | `copywriter` (slots), `seo` (page metadata), `backend-developer` (data) |
| [`backend-developer`](backend-developer.md) | sonnet | Supabase schema and RLS, API routes, server actions, `proxy.ts`, auth, Beehiiv/Stripe/Resend, `lib/` logic and tests, scripts | `specs/*backend-spec.md`, `supabase/migrations/` (written, never applied), `packages/database/` types, `app/api/`, `lib/` | `frontend-design`, main session (SQL for Jonathan to run) |
| [`seo`](seo.md) | sonnet | Keyword research and map, titles and descriptions, canonicals, JSON-LD, internal links, sitemap, robots, `llms.txt`, Core Web Vitals, **article review** | `reviews/*seo-review.md`, `seo/*`, metadata exports, `lib/seo/`, `sitemap.ts`, `robots.ts`, `llms.txt` | `blog-writer` (REVISE), `frontend-design` / `backend-developer` (perf fixes) |
| [`copywriter`](copywriter.md) | opus | Headlines, hero and section copy, buttons, empty and error states, forms, About, premium and waitlist copy, metadata strings | `copy/*copy-deck.md`, strings inside page files | `seo` (metadata), `frontend-design` (slot does not fit) |
| [`blog-writer`](blog-writer.md) | opus | Draft, revise, refresh or publish an evergreen article. Owns `content/blog/` | `drafts/<slug>.mdx` + `.notes.md`, then `content/blog/<slug>.mdx` on publish | `seo` (review), main session (after publish) |
| [`news-researcher`](news-researcher.md) | sonnet | Deciding what to write next. Current TCG news, search trends, GSC/GA4 performance pulls. Post-publish checks | `research/*digest.md`, `briefs/*brief.md`, `research/performance/*` | `blog-writer` (briefs), `seo` (title/CTR/indexing issues) |

Shared rules: [`../handoffs/_shared/house-rules.md`](../handoffs/_shared/house-rules.md) (code and voice rules, legacy debt) and [`../handoffs/_shared/site-map.md`](../handoffs/_shared/site-map.md) (apps, hosts, routes, schema, content, deliberate decisions). Every agent reads both first.

## House rules in one screen

No UI component libraries. No hardcoded colors (tokens only). No `any`. Font weight never 600 or 700 (we use 400 and 500). Server components by default, `"use client"` only on the smallest leaf. One responsibility per component. Copy: bold, succinct, grammatically clean, no em dashes, always "Pokémon" with the accent (ASCII only in slugs and identifiers), never tell readers what to buy. Agents never commit, push, or apply SQL.

## How to delegate

Tell the main session what you want in plain words; it routes. Or name the agent: "use the seo agent to review the draft in `.claude/handoffs/drafts/…`". Always pass the **artifact path**, not a summary. Each agent ends with a `HANDOFF` block naming the artifact, the next agent and any blockers.

## The content loop: research → brief → article → SEO review

```
 ┌──────────────┐  digest + brief   ┌─────────────┐  draft + notes   ┌─────┐
 │news-researcher├─────────────────►│ blog-writer ├─────────────────►│ seo │
 └──────▲───────┘                   └──────▲──────┘                  └──┬──┘
        │                                  │  REVISE (numbered fixes,    │
        │ performance pull                 └─────────max 2 loops)────────┤
        │ (2 to 6 weeks later)                                           │ PASS
        │                           publish to content/blog, lint, build │
        └──────────────── published page earns data ◄────────────────────┘
```

1. **Research.** `news-researcher` pulls Search Console and GA4 data (when credentials exist), reads current news and search trends, filters for durable questions, and writes `research/<date>-digest.md` plus ranked `briefs/<date>-<slug>.brief.md`.
2. **Brief.** The main session hands the top brief path to `blog-writer`. A brief names the reader question, primary keyword, angle, outline, sourced facts, internal links, and the do-not-cover list.
3. **Article.** `blog-writer` writes `drafts/<slug>.mdx` and `drafts/<slug>.notes.md` (data appendix, open questions). Drafts never go in `content/blog/`, because anything there ships on the next deploy.
4. **SEO review.** `seo` writes `reviews/<date>-<slug>.seo-review.md` with `PASS` or `REVISE`. Blockers are mechanical (file, line, exact replacement). On `REVISE`, `blog-writer` fixes and returns it. Two loops maximum; a third means the brief was wrong and goes back to research.
5. **Publish.** On `PASS`, `blog-writer` (publish mode) moves the draft to `apps/web/content/blog/`, registers image sizes, runs lint and build. `seo` updates `keyword-map.md`, `llms.txt` and proposes inbound links. Jonathan reviews and commits.
6. **Measure.** Two to six weeks later `news-researcher` pulls performance. Winners get extended, low-CTR pages go to `seo` for title rewrites, and the next digest is built on what worked.

## Other flows

- **Page or UI change:** `frontend-design` writes a design spec with copy slots and builds it → `copywriter` fills the slots (strings only) → `seo` reviews metadata and structured data → `backend-developer` joins if the spec needs data.
- **Schema change:** `backend-developer` writes the migration and `types.ts` → hands Jonathan the exact dashboard steps ("WRITTEN, NOT APPLIED") → `frontend-design` builds on it after it is applied.
- **Technical SEO audit:** `seo` audits and fixes its own files, routes visual or data issues to the owners.

## Search Console and GA4

Not configured yet. Setup steps: [`../handoffs/seo/ANALYTICS-SETUP.md`](../handoffs/seo/ANALYTICS-SETUP.md). The script `bindergrail.com/scripts/search-performance.mjs` is ready and tested offline (`--self-test`, `--demo`). Until credentials exist, `news-researcher` says "performance data unavailable" and works from SERP evidence.

## Tool scoping

| Agent | Tools | Why |
|---|---|---|
| frontend-design | Read, Grep, Glob, Edit, Write, Bash, built-in browser tools | Builds, verifies at 375/768/1440, no web research |
| backend-developer | Read, Grep, Glob, Edit, Write, Bash, Supabase **read** tools (`list_tables`, `list_migrations`, `get_advisors`, `search_docs`, `get_project_url`) | No `apply_migration` or `execute_sql`: schema is written, Jonathan applies it |
| seo | Read, Grep, Glob, Edit, Write, Bash, WebSearch, WebFetch | SERP reading and verification, edits only its own files |
| copywriter | Read, Grep, Glob, Edit, Write, Bash (checks only) | No web, no builds |
| blog-writer | Read, Grep, Glob, Edit, Write, Bash, WebSearch, WebFetch | Must source every fact, runs build to publish |
| news-researcher | Read, Grep, Glob, Write, Bash, WebSearch, WebFetch | No Edit: it can create research files but not modify code |

## Known gaps and open decisions

### How the team was tested

Three passes, each delegating a real task in this repo to every agent (audit and sitemap fix, About page copy, `any` removal, token foundation, a full article through draft, REVISE, PASS and publish, account-area migration, migration spec, signup hardening, content calendar). A final pass called each real agent by name. Prompts, descriptions and tool lists were tightened after every pass. Agents load at **session start**: after editing a file here, start a new session or run `/agents`.

Grep and Glob are listed in tool lists but were unavailable in the test harness. Agents fall back to `grep` and `find` through Bash.

### Staged, not live

Nothing is committed. The grading article, the redesigned account area, sitemap and robots changes, API hardening and the new scripts are working-tree changes until Jonathan reviews and pushes. `PSA` backlog and price figures in the grading article came from secondary sources because psacard.com returns 403 to agents. Check `https://www.psacard.com/articles/articleview/15779/psa-reopens-value-service-level` and the pricing page before publishing.

### Needs Jonathan

- **Supabase:** run `20261211000001_pm_user_tags.sql` BEFORE `20261110000001_pocket_money_indexes.sql`. Arcade and Gut Check tables are not live. `waitlist` has no unique email index (read-only checks come first, see the backend spec). Advisors flag SECURITY DEFINER views, mutable search_path on functions, and leaked-password protection off.
- **Rate limiting** on `/api/subscribe` and `/api/waitlist`: add a Vercel WAF rule. `subscribeToBeehiiv` ignores `res.ok` and has no timeout.
- **Beehiiv or Substack:** code reads Beehiiv, a note says the newsletter moved. If Beehiiv is dead, signups go nowhere.
- **Search Console and GA4:** follow `handoffs/seo/ANALYTICS-SETUP.md`, then `node scripts/search-performance.mjs --check`.
- **Decisions:** should `/newsletter` be indexable (now noindex); newsletter cadence wording; approve the sealed-products refresh that cuts about a third of the article; should `/account` keep the full site nav; confirm www to apex redirect in Vercel.

### Known legacy debt (owners in PROTOCOL.md)

- Weights above 500 in almanac tokens in `globals.css`; hex colors in Origins, Pocket Money pages, OG routes and `resend.ts`.
- Em dashes in most published articles; directive buying language in `best-sealed-pokemon-products-to-hold`; account page implies premium is for sale; arcade page em dash.
- Arcade styling remains (`components/arcade/`: `PixelSprite`, `CrtOverlay`, `MarqueeTicker` retire first).
- Root `dev:web` script uses `--filter=web` but the package is named `bindergrail.com`.
- `(auth)/layout.tsx` duplicates the header; kit `Button` keeps legacy easing and radius; `types.ts` lacks arcade tables and `collection_cards`.
- JSON-LD missing on about, upgrade and arcade lobby; OG images missing on `/about` and `/upgrade`.
- `public/` games add lint warnings; consider excluding them.

### Overlap rules

`copywriter` owns strings and metadata text, `seo` owns metadata structure, canonicals and JSON-LD, `blog-writer` owns `content/blog`, `frontend-design` owns tokens and layout, `backend-developer` owns `lib/`, routes and scripts. Conflicts resolve by the ownership table in `handoffs/PROTOCOL.md`. Tables in articles do not render (no remark-gfm): use lists.
