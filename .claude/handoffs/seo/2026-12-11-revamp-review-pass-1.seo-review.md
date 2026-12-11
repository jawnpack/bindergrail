---
id: 2026-12-11-revamp-review-pass-1.seo-review
kind: seo-review
status: ready
verdict: REVISE
from: seo
to: main-session
created: 2026-12-11
---

# Revamp phase 6, pass 1: SEO review of the rendered site

**Evidence:** dev server http://localhost:3000 only (no build, no second server). Crawled 29 pages by following every internal href from every page (curl/urllib), parsed head, JSON-LD, headings, images. No field data (Search Console not connected).

**Verdict: REVISE**, narrowly: one real defect (Cardboard Flip head, 3 items) that is another agent's file. Everything else passes.

## Results

- PASS Links: 29 pages crawled, 0 broken. Only non-200s are `/newsletter` and `/account` (500 locally, missing Supabase env, same as pass 1; verify on the preview). Redirects: `/games` 308 to `/arcade`, `/thecardboardflipgame` 307, retired slug 308, trailing slash 308, `/blog/nope` 404, `/blog?x=1` 200 (canonical handles it).
- PASS Head, every indexable page: unique title with `| Binder Grail` once, description 140 to 160 (core titles 50 to 60), self canonical on apex with no trailing slash, og:image and twitter:image present, `summary_large_image`. Noindex pages (`/login`, `/signup`, `/account*`, `/newsletter`, Gut Check, practice, Comp Check) all carry `noindex`. Articles have no og:url (canonical covers it; optional).
- PASS JSON-LD parses on all pages, types match visible content (home SoftwareApplication, about AboutPage, origins WebPage with no Offer, arcade CollectionPage, Table Talk SoftwareApplication, pocket-money SoftwareApplication + FAQPage, articles Article + BreadcrumbList "Home > Guides > title").
- PASS Article dates: datePublished/dateModified match frontmatter (`updated` only on best-sealed and make-money, 2026-07-05). The newest article is 2026-12-11.
- PASS Headings: exactly one h1 per page, no skipped levels. Images: all have alt (logos are `alt=""` inside links that carry `aria-label="Binder Grail home"`), all have width and height (no CLS from images).
- PASS Templates: `<main>` begins about 5 KB into a 29 KB article document, h1 inside it; article body is a real `<article>` with h2/h3 ids; related reading is a `<section aria-labelledby>` with 3 server-rendered links on all 12 articles; the "On this page" outline is a real `<nav><ol>` of anchor links, in the HTML (hidden below xl by CSS only), after the article in DOM order, which is fine for crawling. `/blog` has 12 server-rendered article links and 12 h2s. No `<table>` in any article (pipe tables are banned), lists are `<ol>/<ul>`.
- PASS Sitemap: 21 URLs = home, blog, pocket-money, origins, upgrade, arcade, about, Cardboard Flip, Table Talk, 12 articles. All indexable, lastmod real (revamp 2026-12-11, Flip 2026-11-10 approximate). robots.txt unchanged and correct.
- PASS llms.txt: Games and Guides naming matches the nav; no Gut Check or Comp Check; all 12 guides listed.
- PASS Inbound links: every article has 2 to 4 related-reading inbound links.

## Blockers (other owners)

1. **The Cardboard Flip head** (`apps/web/public/games/thecardboardflip/index.html`, frontend-design, a sitemap URL):
   - No `og:image`/`twitter:image`, `twitter:card` is `summary`. In `<head>` add `<meta property="og:image" content="https://bindergrail.com/api/og?variant=arcade&title=The+Cardboard+Flip">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`, `<meta name="twitter:image" content="https://bindergrail.com/api/og?variant=arcade&title=The+Cardboard+Flip">` and change `twitter:card` to `summary_large_image`. Absolute URLs are required (`<base>` tag).
   - Title is `The Cardboard Flip` (18 chars, no brand). Replace with `The Cardboard Flip: free Pokémon card-shop flipping game | Binder Grail`. Meta description is 96 chars; use the llms.txt line: `A free 30-day flipping challenge starting with $1,500. Read the rumors, trade sealed Pokémon product and try to open your own card shop.` (136; add "in your browser" to reach 140+).
   - No h1 in the served HTML (headings are h2 to h3 only; likely rendered by script). Ensure one visible `<h1>The Cardboard Flip</h1>` exists in static HTML.
   - Optional JSON-LD: SoftwareApplication, applicationCategory GameApplication, name, url `https://bindergrail.com/games/thecardboardflip`, offers price 0 USD.

## Suggestions (not blockers)

- **Origins** has one h1 and a form, no h2 and only the "Status" strip as supporting text. It is correctly honest (planned), but thin; add a short "what Origins will track" h2 list when copy allows. Keep it out of any claim of availability.
- **Duplicate nav landmark:** two `<nav aria-label="Main">` render (desktop and mobile). Give the mobile one `aria-label="Main (mobile)"` or render one (frontend, shell component). Minor a11y.
- **Link anchors:** `Play→`, `Preview→`, `All guides→` etc. are covered by `aria-label` on arcade cards; home "See how it works", "Play free" are acceptable in context.
- **Sitewide "Newsletter" nav link points to `/newsletter`, which is noindex and out of the sitemap.** Fine technically; raising for Jonathan's open decision on indexing the archive. The footer "Issue archive" does the same.
- **Article titles and descriptions** (blog-writer, unchanged from pass 1). Titles over 60 without brand: print-cycles 67, modern-vs-vintage 64, scalpers 62; under 50: sneakerhead 44, build 46, best-sealed 47, evaluate 49. Descriptions under 140: best-sealed 124, collect-2026 126, kids 130, modern-vs-vintage 134, print-cycles 136, scalpers 139.
- **In-body inbound links (blog-writer):** kids, modern-vs-vintage and deals have zero in-body links pointing at them (related reading covers the two-inbound rule). Example edits: in modern-vs-vintage, where it first mentions sealed product, link "sealed product" to `/blog/best-sealed-pokemon-products-to-hold` is already inbound for others; instead in `how-to-collect-pokemon-cards-in-2026` link a phrase about vintage to `modern-vs-vintage-pokemon-investing`, and in `how-to-buy-pokemon-cards-like-a-sneakerhead` link "local shops"/"card shows" to `where-to-find-good-pokemon-card-deals`. Blog-writer to pick the exact sentences.

## Applied this pass (my files)

- `apps/web/app/(public)/blog/[slug]/page.tsx`: Article JSON-LD `image` now falls back to the article's OG card when the post has no `image` and no body image (was omitted on most posts). Verified on `/blog/is-grading-pokemon-cards-worth-it`.
- `apps/web/public/llms.txt`: heading "Evergreen guides" is now "Guides (evergreen)" to match the nav name.

## Commands run

`npx tsc --noEmit -p apps/web` exit 0. Crawl and head/JSON-LD/heading parse scripts in the scratchpad (python, urllib, against :3000). curl status checks for redirects and `/sitemap.xml`, `/robots.txt`, `/llms.txt`. No build, no new server.

## HANDOFF

- artifact: `.claude/handoffs/seo/2026-12-11-revamp-review-pass-1.seo-review.md`
- changed: `apps/web/app/(public)/blog/[slug]/page.tsx` (Article image fallback), `apps/web/public/llms.txt` (heading)
- verified: 29-page crawl 0 broken links; head, JSON-LD, headings, images checked; tsc 0
- next: frontend-design applies the Cardboard Flip head fixes; blog-writer title/description and in-body link edits; re-crawl after the next production build; Jonathan decides `/newsletter` indexing
- blockers: Cardboard Flip head (item 1); `/newsletter` and `/account` 500 locally need preview verification
