---
id: 2026-12-11-revamp-seo-review-pass-2.seo-review
kind: seo-review
status: ready
verdict: PASS
from: seo
to: main-session
created: 2026-12-11
---

# Revamp phase 6, pass 2: SEO review of the production build

**Evidence:** `npm run build` (exit 0), `next start` on :3100, crawl of every internal link from every page (python urllib, redirects not followed), 20 Lighthouse runs plus 2 for the Flip, curl size analysis. No field data (Search Console not connected). Lighthouse and CWV detail: `seo/2026-12-11-revamp-lighthouse-pass-2.md`.

**Verdict: PASS.** Pass 1's one blocker (Cardboard Flip head) is fixed. Remaining items are suggestions with owners; none block indexing.

## Results

- PASS Crawl: 31 URLs reached by following links, 0 broken. Non-200 only `/newsletter` and `/account` (500 locally: missing Supabase env, `NoFallbackError`, same as pass 1; must be checked on the Vercel preview, I cannot verify them here). Redirects: `/games` 308 to `/arcade`, `/thecardboardflipgame` 307 to the game, `/blog/` and `/games/thecardboardflip/` 308 to the no-slash URL, `/blog?x=1` 200 with canonical `/blog`, `/blog/nope` 404. No chains.
- PASS Heads: 20 indexable pages, each unique title (brand once, titles without brand 51 to 60 characters), description 143 to 160, self canonical on the apex (home canonical `https://bindergrail.com`, no trailing slash), og:image and twitter:image present, `summary_large_image`. Noindex: `/login`, `/signup`, `/arcade/gut-check`, `/arcade/comp-check` (`/account*`, `/newsletter` noindex per pass 1; unreachable here). No em dashes or ASCII "Pokemon" in any rendered title or description.
- PASS OG images: all 24 distinct og:image URLs return 200 `image/png` 1200 x 630 (42 to 64 KB).
- PASS Sitemap vs pages: 21 sitemap URLs = 20 crawled indexable pages plus `/games/thecardboardflip` (static file, correct). No indexable page missing, no noindex page listed. lastmod real (2026-12-11 revamp, Flip 2026-11-10 approximate). robots.txt disallows `/account`, `/api/`, `/auth/`, `/login`, `/signup`, `/dashboard`, `/newsletter/` and lists the sitemap. llms.txt links all resolve 200 (the two subdomain URLs are external and were not fetched).
- PASS JSON-LD: parses on every page. Home WebSite, Organization, SoftwareApplication; blog CollectionPage; pocket-money SoftwareApplication plus FAQPage; origins WebPage; arcade CollectionPage; about AboutPage; upgrade WebPage; Table Talk SoftwareApplication; 12 articles Article plus BreadcrumbList.
- PASS Headings: one h1 per page, no skipped levels on any site page. `/origins` still has no h2 (suggestion carried from pass 1).
- PASS Images: every `<img>` has alt, width, height; priority image only on `/pocket-money`.
- PASS CWV proxies: Lighthouse mobile performance 96 to 100 on all pages (lab, localhost), LCP 0.9 to 1.1 s, TBT at most 80 ms, 2 CSS files (13 KB gzip), one font preload per route, ~190 KB gzip JS (`/login` 250 KB).
- Copywriter edits made after the build (home, pocket-money CTA, table-talk string, ComingSoonPanel, ProductStatement, TableTalkIntro): diff checked, none touch metadata or JSON-LD; `npx tsc --noEmit -p apps/web` exit 0.

## Applied (my file)

`apps/web/public/games/thecardboardflip/index.html`, head only plus one hidden heading:
- Title `The Cardboard Flip: free card-shop flipping game | Binder Grail`; description (148 chars) "A free 30-day flipping challenge in your browser. Start with $1,500, read the rumors, trade sealed trading card product and open your own card shop."
- og:title, og:description, og:site_name, og:url, og:image (absolute, because of `<base>`), width 1200, height 630, alt; `twitter:card` now `summary_large_image` with title, description, image.
- JSON-LD `VideoGame` (free Offer price 0, Web browser, single player, publisher Binder Grail), all facts visible in the game.
- One visually hidden `<h1>The Cardboard Flip</h1>` (inline style, no CSS dependency, absolute position so the fixed bars and body padding are unaffected). Verified served on :3100 with title, h1 and JSON-LD; Lighthouse Flip SEO 100, no layout change.
- I deliberately left "Pokémon" out of the Flip title: the game never mentions Pokémon, so naming it there would claim content the page does not have. If Jonathan wants the keyword, the game copy needs it first.
- tcgscalper note: these head lines must survive copy-overs (add to the README "keep these" list when next editing it; I did not edit the README).

## Suggestions (owners)

1. frontend-design: `/pocket-money` mobile CLS 0.102 (reproduced twice), reserve the screenshot's aspect ratio in `AppFrame`. Exact detail in the Lighthouse file, finding 1. Lab figure, borderline; fix is cheap.
2. frontend-design: wordmark link `aria-label="Binder Grail home"` does not contain the visible text "Binder Grail /GUIDES" (WCAG 2.5.3). Also pass 1's duplicate `nav aria-label="Main"`.
3. frontend-design: Flip heading order (h3 "BUY" under h1, no h2) and table headers (a11y 98).
4. Origins is thin (no h2); carried over.
5. Jonathan: `/newsletter` indexing decision still open; sitewide nav and footer link to a noindex page (fine technically).
6. Verify on the Vercel preview: `/newsletter`, `/account`, `/api/arcade/me` (500 locally only because Supabase env is empty).
7. Blog-writer: pass 1 title/description and in-body inbound link suggestions stand (titles are now all within range without brand; check they were applied: yes, all 12 render 51 to 60).

## Commands run

`npm run build --workspace=bindergrail.com` exit 0; `next start -p 3100`; crawl, head, JSON-LD, OG and size scripts in the scratchpad; `lighthouse@13.8.0` x 22; `npx tsc --noEmit -p apps/web` exit 0. Server on 3100 stopped (pids 43185, 43152); dev server on 3000 untouched.

## HANDOFF

- artifact: `.claude/handoffs/seo/2026-12-11-revamp-seo-review-pass-2.seo-review.md`, `.claude/handoffs/seo/2026-12-11-revamp-lighthouse-pass-2.md`
- changed: `apps/web/public/games/thecardboardflip/index.html` (head, JSON-LD, hidden h1)
- verified: production build, 31-URL crawl 0 broken, sitemap = indexable pages, 24 OG images 1200x630 PNG, JSON-LD parses, Lighthouse 20 runs, tsc 0
- next: frontend-design fixes 1 to 3; Jonathan decides `/newsletter` indexing; check the three 500 routes on the preview; schedule Search Console pulls once deployed
- blockers: none for indexing
