---
id: 2026-12-12-revamp-final-gap-pass
kind: audit
status: ready
verdict: PASS
from: seo
to: main-session
created: 2026-12-12
---

# Revamp phase 7: final gap pass (production build, localhost:3100)

Evidence: `npm run build --workspace=bindergrail.com` exit 0 (45 static pages), `next start -p 3100` (stopped, port 3100 free), python crawl, Lighthouse 13.8 (Chrome headless, one run per cell, 22 runs plus one rerun of pm desktop after a benchmark flake), axe-core via puppeteer-core, scripted landmark/label/focus checks, `npx tsc --noEmit -p apps/web` exit 0. No field data (Search Console not connected). Lab on localhost is optimistic: no CDN, GTM and Ahrefs are lazyOnload and not measured.

**Verdict: PASS.** No indexing blockers. Pass 2's three open findings (Pocket Money CLS, wordmark name mismatch, heading order) are fixed. Remaining items are low priority.

## 1. Sync (applied)

- `apps/web/public/llms.txt`: all 12 guide lines regenerated from live frontmatter (4 titles and 10 descriptions had changed). No em dashes, accent intact.
- `.claude/handoffs/seo/keyword-map.md`: collect-2026, make-money, sneakerhead, scalpers rows updated; stale scalpers rank-watch line ("title now tools") replaced in the map and in `2026-12-11-retitle-followup.audit.md`; sync note added.

## 2. Crawl and heads

- Crawl from `/` following every internal link plus extras: 29 x 200, 3 x 308 and 1 x 307 (all intended: `/games` to `/arcade`, `/blog/` to `/blog`, `/games/thecardboardflip/` to no slash, `/thecardboardflipgame` to the game), `/blog/nope` 404, `/newsletter` and `/account` 500 locally (missing Supabase env, same as passes 1 and 2; verify on the Vercel preview). 0 broken links.
- Sitemap: 21 URLs, every one 200, none noindex, `lastModified` real (2026-12-11, Flip 2026-11-10 approximate). robots.txt disallows `/account`, `/api/`, `/auth/`, `/login`, `/signup`, `/dashboard`, `/newsletter/` and lists the sitemap.
- Canonicals: every indexable page self-canonical on the apex (home without trailing slash); `/blog?x=1` canonicalises to `/blog`. Noindex: `/login`, `/signup`, `/arcade/gut-check`, `/arcade/comp-check`, `/arcade/gut-check/practice`, `/newsletter`, `/newsletter/[id]`, `/account*` (source confirmed; the last three unreachable locally), the 404 page.
- Titles without brand 50 to 60 characters on all 12 articles and the site pages; descriptions 143 to 160. No em dashes, no unaccented Pokemon in any title or description.
- OG: 23 distinct og:image URLs, all 200 `image/png` 1200 x 630. twitter `summary_large_image` everywhere.
- JSON-LD parses on all pages. Home WebSite, Organization, SoftwareApplication; articles Article plus BreadcrumbList; blog CollectionPage; pocket-money SoftwareApplication plus FAQPage; arcade CollectionPage; about AboutPage; origins and upgrade WebPage; Table Talk SoftwareApplication; Flip VideoGame.
- One h1 per page, no skipped heading levels, all `<img>` have alt, width and height.

## 3. Lighthouse (Performance / A11y / Best Practices / SEO; mobile, then desktop)

| Page | Mobile | LCP | CLS | TBT | Desktop | LCP | CLS |
|---|---|---|---|---|---|---|---|
| / | 100/100/100/100 | 1.1 s | 0 | 43 ms | 100/100/100/100 | 0.3 s | 0 |
| /blog | 100/100/100/100 | 1.1 s | 0 | 44 | 100s | 0.3 s | 0 |
| article | 100/100/100/100 | 1.1 s | 0 | 29 | 100s | 0.3 s | 0 |
| /pocket-money | 100/100/100/100 | 1.6 s | 0 (was 0.102) | 38 | 100s | 0.4 s | 0 |
| /origins | 100/100/100/100 | 0.9 s | 0 | 44 | 100s | 0.2 s | 0 |
| /arcade | 100/100/96/100 | 0.9 s | 0 | 28 | 100/100/96/100 | 0.2 s | 0 |
| /arcade/table-talk | 100/100/100/100 | 0.9 s | 0 | 65 | 100s | 0.2 s | 0 |
| /about | 100/100/100/100 | 0.9 s | 0 | 42 | 100s | 0.2 s | 0 |
| /upgrade | 100/100/100/100 | 0.9 s | 0 | 33 | 100s | 0.2 s | 0 |
| /login | 100/100/100/63 | 0.9 s | 0 | 72 | 100/100/100/63 | 0.2 s | 0 |
| /games/thecardboardflip | 100/100/100/100 | 1.2 s | 0 (was 0.089) | 66 | 100s | 0.2 s | 0.024 |

Versus pass 2: Pocket Money CLS 0.102 to 0 and score 96 to 100; Flip a11y 98 to 100 and mobile CLS 0.089 to 0; `label-content-name-mismatch` now passes (wordmark fixed). Explained non-issues: `/login` SEO 63 is `is-crawlable` failing because the page is intentionally noindex; `/arcade` Best Practices 96 is a console error from `/api/arcade/me` returning 500 locally (no Supabase env; verify on the preview). Flip still fails `td-has-header` (informational, score unaffected).

**Font preloads and cost.** Production HTML preloads 2 fonts on every route (Inter latin 47 KB plus JetBrains Mono latin about 30 KB, woff2). Cost: +30 KB per first view (total gzip HTML+CSS+JS+fonts now 288 to 304 KB on marketing routes against 257 to 273 KB in pass 2; `/login` 348 KB). It buys CLS 0 on Pocket Money and the Flip with no LCP regression in the lab (0.9 to 1.1 s; PM 1.6 s, within the 1.4 to 2.1 s noise seen in pass 2). Preloads do not block render. Keep it, re-check in CrUX after deploy.

**JS per route (gzip, from production HTML).** 186 to 197 KB on marketing routes (about 186, blog 187, home 191, article 194, table-talk 197; largest chunks 69, 38, 38 KB shared), `/login` 250 KB (Supabase client, +60 KB, noindex). Unchanged from pass 2. CSS 2 files, 13 KB gzip (71 KB raw). One lazy image on `/`, one priority image on `/pocket-money`, none elsewhere.

## 4. Accessibility

axe-core 4.x (wcag2a, 2aa, 21a, 21aa, 22aa, best-practice) at 1280 and 375 px on 12 pages, plus the mobile menu open state on `/`, an article and `/arcade`:

- **0 violations on every site page and in the open menu.** One violation set, on the static Flip page only:
  1. `region` (moderate): the visually hidden `<h1>` I added sits outside a landmark. File `apps/web/public/games/thecardboardflip/index.html`. Fix: place the h1 inside the game's main container or give its wrapper `role="main"`; a one-line edit in my own head block, left for the frontend agent who owns the Flip body so the two edits do not collide.
  2. `td-has-header` (Lighthouse, market table cells without `<th>`): `apps/web/public/games/thecardboardflip/js/*.js` table renderer, add `<th scope="col">` header cells.
- axe "incomplete" (needs manual review) is `color-contrast` only (largest: 26 on `/` desktop, 15 on `/upgrade` desktop), caused by text over tinted bands the engine cannot resolve. The design pass's 196-pair token contrast proof has 0 failures; no sampled text below 4.5:1 found. Treat as covered, not independently re-proved.
- Scripted checks on 10 pages at 375 px: exactly one main, header and footer (`/login` is the auth template with no footer or nav, by design); nav landmarks have distinct labels (Main, Menu, On this page, Footer); skip link first in tab order on every page except `/login`; no unnamed links or buttons; no unlabelled inputs; `lang="en"`; zoom not blocked; every first tab stop shows an outline except the third-party iframe on `/login` (not ours). Wordmark names now start with the visible text.
- Mobile menu: opening moves focus to Close, Tab walks the 7 links, Escape closes and returns focus to Menu, `aria-expanded` toggles. Not a focus trap; acceptable for a disclosure.
- Minor: `/arcade` card links use `aria-label="Play Table Talk"` against visible "Play→"; the name contains the visible text, passes.

## 5. Leftover scan (build CSS and source)

- Zero: Press Start, Pixelify, VT323, Playfair, CRT, marquee, scanline, image-rendering/pixelated, text-shadow, drop-shadow use. Only Inter and JetBrains Mono families in built CSS. No `font-bold/semibold` utilities; no hard offset box-shadows (the only offset shadow is the typography plugin's unused `kbd` rule; `intro.css` uses a 0-offset scrim spread, not a shadow).
- Weights above 500: the built CSS still contains 12 declarations at 600 to 900, all from `@tailwindcss/typography` `.prose` defaults. They are overridden by `app/prose.css` (later in the cascade, rule at offset 64419 vs 23512, same specificity), and `.prose` is used only by `components/newsletter/IssueBody.tsx`. Effective weight is 400 and 500. Zero in effect; about 1 KB of dead CSS. Optional: drop `@plugin "@tailwindcss/typography"` in `app/globals.css` line 2 only after confirming `prose.css` restates the list and table rules it relies on.
- Hex colors outside token files: **two leftovers.**
  1. `apps/web/lib/resend.ts` lines 29 to 41: the transactional email template still uses the legacy palette (Georgia serif, `#1A1814`, `#B07035` amber, `#444`, `#7A7468`). Email clients need inline hex, but it should use the current token values and a sans stack. Owner: frontend-design for the values, backend-developer for the file.
  2. `lib/brand/og-tokens.ts` and the Flip `css/tokens.css` are token files (allowed).
- No page on a legacy palette in the rendered build apart from the email above.

## 6. www to apex and /newsletter

- Branch code (`next.config.ts` redirect, `has` host `www.bindergrail.com`, permanent 308) verified locally with a Host header: `www` path and query are preserved and redirect to `https://bindergrail.com/...`; apex returns 200.
- **Live site today (previous deploy): `https://www.bindergrail.com/` returns 200 with a canonical to the apex, not a redirect.** `http://` redirects to `https://` on both hosts. Duplicate content is covered only by the canonical until this branch ships. Note `CNAME` contains `www.bindergrail.com` (a leftover from an earlier GitHub Pages setup, harmless on Vercel). Before merging, confirm in the Vercel dashboard that the domain settings do not redirect apex to www, or the code redirect loops.
- **`/newsletter` indexing, for Jonathan.** It is `noindex, nofollow`, left out of the sitemap, and its issues (`/newsletter/[id]`) are disallowed and noindex. Nav, footer, home and llms.txt link to it, which is harmless technically. Option A (keep noindex): safest while the archive is auth-gated, no thin-content risk; cost is no search traffic to the archive. Option B (index the landing page only, keep issues noindex): needs a public, content-rich landing (what Common Rare is, sample issue titles) and a sitemap entry; the signup lives on `commonrare.bindergrail.com`, which is a separate property that already can rank. Recommendation: keep A until a public sample issue exists. This is your decision; I have not changed it.

## Prioritised fix list for the frontend agent

1. (P2) `apps/web/public/games/thecardboardflip/index.html`: put the hidden `<h1>` inside the main game container or `role="main"` wrapper (clears the axe `region` violation).
2. (P2) `apps/web/public/games/thecardboardflip/js/*.js` (market table render): `<th scope="col">` header row (clears `td-has-header`). Note for the tcgscalper repo.
3. (P3) `apps/web/lib/resend.ts` lines 29 to 41: replace the legacy Georgia and amber palette with current token values (inline hex from the token file) and sans stack.
4. (P3) `apps/web/app/(auth)/login/page.tsx` or its layout: optional skip link and footer for consistency (noindex page, low value).
5. (P3, optional) `apps/web/app/globals.css` line 2: remove the typography plugin after confirming `prose.css` covers lists and tables (about 1 KB dead CSS).

## Verify on the Vercel preview (cannot be tested locally)

`/newsletter`, `/account`, `/api/arcade/me` (500 locally from empty Supabase env), the www redirect, and PageSpeed Insights/CrUX field data after deploy. Schedule Search Console pulls at deploy + 2 and + 6 weeks once connected.

## Commands run

`npm run build --workspace=bindergrail.com` exit 0; `next start -p 3100` (stopped); crawl.py, head.py, sitemap and OG scripts; `lighthouse` x 23; `axe.cjs` (axe-core), `land.cjs`, `menu.cjs` via puppeteer-core; curl with Host header; `npx tsc --noEmit -p apps/web` exit 0.

## HANDOFF

- artifact: `.claude/handoffs/seo/2026-12-12-revamp-final-gap-pass.audit.md`
- changed: `apps/web/public/llms.txt`, `.claude/handoffs/seo/keyword-map.md`, `.claude/handoffs/seo/2026-12-11-retitle-followup.audit.md`
- verified: production build, 0 broken links across crawl and 21 sitemap URLs, canonicals and noindex, 23 OG images, JSON-LD, Lighthouse 23 runs (CLS 0 everywhere), axe 0 violations on site pages and open menu, www redirect locally, tsc 0
- next: frontend fixes 1 to 3; Jonathan decides `/newsletter`; verify the three 500 routes and www redirect on the preview; schedule Search Console pulls
- blockers: none
