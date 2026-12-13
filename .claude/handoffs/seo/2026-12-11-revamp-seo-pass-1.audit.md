---
id: 2026-12-11-revamp-seo-pass-1.audit
kind: audit
status: ready
from: seo
to: main-session
created: 2026-12-11
inputs: [.claude/handoffs/seo/2026-12-11-revamp-url-inventory.audit.md, .claude/handoffs/copy/2026-12-11-revamp-copy-a.copy-deck.md, .claude/handoffs/copy/2026-12-11-revamp-copy-b.copy-deck.md, .claude/handoffs/copy/2026-12-11-revamp-copy-c.copy-deck.md]
---

# SEO pass 1 (revamp phase 5)

**Evidence:** local production build (`npm run build`, `next start -p 3100`, curl; server stopped). No field data (Search Console and GA4 not connected). Verdict: **PASS with 4 follow-ups** for other owners (below).

## Checklist (URL inventory audit section 4.1)

- PASS 1 Status codes: all section-2.2 URLs 200; `/games` 308 to `/arcade`; `/thecardboardflipgame` 307; both retired blog slugs 308; `/blog/nope` and `/zzz` 404. `/account` and `/newsletter` 500 locally only (no Supabase env), verify on the preview.
- PASS 2 Canonicals: every indexable page self-canonical on apex, no trailing slash. Cardboard Flip also canonical.
- PASS 3 Noindex present: `/login`, `/signup`, `/account/delete`, `/arcade/gut-check`, `/arcade/gut-check/practice`, `/arcade/comp-check` (all `noindex, nofollow`). `/newsletter` noindex unchanged (not re-checked locally, 500). Table Talk indexable.
- PASS 4 robots.txt unchanged: disallows `/account`, `/api/`, `/auth/`, `/login`, `/signup`, `/dashboard`, `/newsletter/`; sitemap line. Deliberately NOT disallowing the noindexed game routes, since a disallow would hide the noindex tag from crawlers.
- PASS 5 Sitemap: 21 URLs, all 200, none noindex. Gut Check removed. Game entries now derive from `CABINETS` with `launched: true` (Cardboard Flip, Table Talk), so an unlaunched game cannot be listed.
- PASS 6 JSON-LD parses on all 9 pages tested. Types per page below.
- PASS 7 OG: every page has a 1200x630 `/api/og` image in og:image and twitter:image; route returns 200 `image/png` for `home`, `arcade`, article. No hex in route or `lib/seo` (tokens from `lib/brand/og-tokens.ts`, regenerated with `node scripts/contrast.mjs --emit-og`, contrast 0 failures).
- PASS 8 Server HTML: `/blog` has 12 unique article hrefs in raw HTML; one h1 on every page checked.
- PASS 11 www: see Applied.
- FOLLOW-UP 14 CWV: not measured (no Lighthouse). Font preload count below.

## Metadata review (copywriter strings; lengths exclude the `| Binder Grail` suffix)

All titles 50 to 60 and descriptions 140 to 160, no em dashes: home 51/149, about 58/154, upgrade 53/148, blog 59/147, pocket-money 57/152, origins 54/156, arcade 57/160, gut-check 54/158, practice 55/151, comp-check 50/159, table-talk 52/160. Root description 157. Account titles applied: Sign in, Create your account, Account, Delete account (noindex via route-group layouts, verified).
Article titles outside 50 to 60 (blog-writer, not changed): print-cycles 67, modern-vs-vintage 64, scalpers 62; under 50: best-sealed 47, build-collection 46, evaluate-set 49, sneakerhead 44. Descriptions under 140: best-sealed 126, collect-2026 126, kids 131, vintage 135.

## JSON-LD after this pass (page-level, beyond root WebSite + Organization)

- `/` SoftwareApplication Pocket Money (live, free; kept). `/about` AboutPage, mainEntity Organization, founder Person Jon Paek (named and described on the page; article author stays Organization). `/upgrade` WebPage. `/origins` WebPage with `about` Thing, **no Offer, no app type**, text says planned and in development. `/arcade` CollectionPage + ItemList of live games only. `/arcade/table-talk` SoftwareApplication GameApplication, Offer 0 (live and free). `/arcade/gut-check` none (removed; was a live-daily claim with an Offer). `/blog` CollectionPage + Blog (unchanged). `/pocket-money` SoftwareApplication + FAQPage (unchanged; FAQ matches visible list). Articles: BreadcrumbList position 2 now "Guides" (matches nav and H1).
- Not eligible for rich results: SoftwareApplication without rating, WebPage, ItemList. They help understanding only. No promise of rich results.

## Applied

- New: `apps/web/lib/seo/og.ts`, `lib/seo/metadata.ts` (`pageMetadata()` sets canonical, openGraph with images, twitter with images, optional noindex), `lib/seo/json-ld.ts` (typed builders), `lib/brand/og-tokens.ts` (generated).
- `app/api/og/route.tsx` rewritten: light minimal card on the section palette (variants `home`, `hub`, `journal`, `newsletter`, `pocket-money`, `origins`, `arcade`), tagline "Budget the hobby. Keep the grail.", weights 500 only, no hex. Old calls (`?variant=home`, `?title=&tag=`) still work. I looked at the home and article renders.
- Metadata structure via helper: home, about, upgrade layout, blog index, pocket-money (dropped `keywords`, dropped the static `/images/og/pocket-money-og.png` in favour of the palette card; the file is now unused), origins, arcade layout, gut-check, practice, comp-check, table-talk. Root layout default OG/twitter image is now the 1200x630 hub card (was the 511x234 logo).
- Arcade layout re-declares `title.template`: a plain-string title in a layout drops the root template for its children, so game pages had no brand suffix (pre-existing bug, fixed, verified).
- `app/(public)/blog/[slug]/page.tsx`: OG via helper, twitter title/description, breadcrumb "Guides".
- `app/sitemap.ts`, `next.config.ts` (www redirect), `public/llms.txt` (Games line no longer says "sharing one account"; Table Talk works signed out).
- Account titles in login, signup, account, delete pages.

## Not applied, for others

1. **Cardboard Flip** (`public/games/thecardboardflip/index.html`, frontend-design is editing): no og:image, no twitter image, `twitter:card=summary`, no JSON-LD. Add in `<head>`: `og:image` `https://bindergrail.com/api/og?variant=arcade&title=The+Cardboard+Flip` (1200x630), `twitter:card=summary_large_image` plus `twitter:image` same URL, and a `SoftwareApplication` GameApplication JSON-LD (name, url `https://bindergrail.com/games/thecardboardflip`, Offer 0, description from llms.txt). Absolute URLs are required because of the `<base>` tag.
2. **Article title and description lengths** (blog-writer, list above). Not blockers.
3. **Origins confirmation email** still promises value (backend-developer, per copy deck C). Not SEO.
4. **Newsletter issue pages** `getIssue` null path returns title "Issue not found" with no noindex; it renders 404 so fine.
5. Jonathan: decide `/newsletter` indexing (still noindex, out of sitemap); connect Search Console; at Gut Check or Comp Check launch, remove `noindex` in its `metadata`, add a `GAME_MODIFIED` entry in `sitemap.ts` and flip `launched` in `lib/arcade/config.ts`; add `buildGameJsonLd`.

## www to apex (decision for Jonathan)

Added in `next.config.ts` a 308 for host `www.bindergrail.com` only to `https://bindergrail.com/:path*`. Verified locally with a `Host: www.bindergrail.com` header: 308 to `https://bindergrail.com/blog`; `Host: origins.bindergrail.com` still 200 (rewrite intact). Risk: if the Vercel dashboard is ever set to redirect apex to www, this creates a loop. Live audit showed neither redirect exists. The dashboard redirect is cleaner; remove this entry if you set one.

## Sitemap lastmod (approximate)

Revamp pages use 2026-12-11 (the real date their content changed). Cardboard Flip stays 2026-11-10 until its token restyle ships (approximate; main session to confirm and bump). Articles keep their own dates; `/blog` is newest post (2026-12-11).

## Font preloads (production build, raw HTML)

One `rel=preload as=font` per route on every route type: marketing (`/`, `/about`, `/blog`, article, `/pocket-money`, `/origins`, `/upgrade`), games (`/arcade`, `/arcade/table-talk`), auth and account (`/login`, `/account/delete`): the same single Inter woff2 (`83afe278...`). Cardboard Flip: one preload, `css/fonts/inter-latin.woff2`. JetBrains Mono is not preloaded anywhere (house decision `preload: false`); watch for a late swap on mono text above the fold in a field test.

## Commands run

`npx tsc --noEmit -p apps/web` exit 0; `npx eslint` on og route, `lib/seo`, sitemap, `(public)`, `arcade` clean; `npm run build --workspace=bindergrail.com` OK (45 static pages); `node scripts/contrast.mjs` 0 failures; curl loops from audit section 4.2 against port 3100.
