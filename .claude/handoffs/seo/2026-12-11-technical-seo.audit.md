---
id: 2026-12-11-technical-seo.audit
kind: audit
status: ready
from: seo
to: main-session
created: 2026-12-11
inputs: []
---

# SEO audit: apps/web technical baseline (pass 1)

Field data: none (no `research/performance/` pull). Findings rest on source reading only; nothing was built or fetched live.

## Findings (ranked by impact / effort)
| # | Finding | Evidence | Fix | Owner agent | Effort |
|---|---|---|---|---|---|
| 1 | `/account` and `/account/delete` have no `noindex`; only robots-disallowed. They inherit the root canonical (home). | `app/(dashboard)/layout.tsx` has no metadata; `(auth)/layout.tsx:7` has `robots: {index:false}` | Add `robots: { index:false, follow:false }` to the dashboard layout metadata | seo (page file, coordinate) | S |
| 2 | `/newsletter` is `noindex` (public archive). Brief says list it in the sitemap; indexing a hub of gated issues is a product call. | `(public)/newsletter/page.tsx:12` | Jonathan decides: index the archive (titles/dates only) or keep noindex. Sitemap omits it for now | Jonathan | S |
| 3 | `llms.txt` stale: says nine guides, 11 exist (missing `where-to-find-good-pokemon-card-deals`, `how-to-buy-pokemon-cards-for-kids`); no arcade or games; em dashes ("live now — free"); "What to buy, what to avoid" and "when to buy or sell" read as directives | `public/llms.txt` | Rewrite per house rules, add arcade and The Cardboard Flip | seo (next pass) | S |
| 4 | Em dashes and unaccent-free but long titles in metadata: home title `Binder Grail — ...` (root default and home page), newsletter, upgrade, gut-check, table-talk, about descriptions. Home title is also the full brand, so template is skipped (fine) but over 60 chars | `app/layout.tsx:8`, `(public)/page.tsx:17-19`, `(public)/newsletter/page.tsx:11`, `upgrade/layout.tsx:4-5`, `arcade/gut-check/page.tsx:12-13`, `table-talk/page.tsx:7-9` | copywriter supplies strings; seo applies | copywriter | M |
| 5 | Metadata coverage gaps: `/arcade` lobby page has no own metadata (inherits layout, fine); `/arcade/comp-check` and `/arcade/gut-check/practice` have no `openGraph`/`twitter`; comp-check is a "coming soon" placeholder and practice is `force-dynamic` thin variant of gut-check, both indexable | `arcade/comp-check/page.tsx:7-12`, `gut-check/practice/page.tsx:10-16` | `robots: {index:false}` on comp-check until launched; noindex or canonical-to-parent on practice | seo (page files) | S |
| 6 | Child `openGraph` replaces root `openGraph` wholesale (shallow merge), so pages like about, blog index, gut-check, table-talk may drop the default OG image | `about/page.tsx:12`, `table-talk/page.tsx:11-18` | Add `images` to each page's openGraph, or confirm an `opengraph-image` file convention | seo / frontend-design | S |
| 7 | JSON-LD gaps: none on `/about` (AboutPage), `/blog` (Blog/CollectionPage), `/upgrade`, `/arcade` lobby (CollectionPage). Root Organization has one `sameAs`. No `lib/seo/` helpers; objects built inline | grep JsonLd in `app/` | Add typed builders in `lib/seo/`, then use per page | seo | M |
| 8 | Sitemap `lastModified: new Date()` on every static URL (teaches Google to ignore lastmod); gut-check and table-talk missing | `app/sitemap.ts` (before) | APPLIED | seo | done |
| 9 | Home page has no own canonical; correct only because root canonical equals home. Fragile if root canonical changes | `app/layout.tsx:25`, `(public)/page.tsx` | Set explicit canonical on home; remove canonical from root layout | seo (page files) | S |
| 10 | Root layout `canonical` is inherited by any page lacking an override. Checked: every indexable page overrides it except home (see 9); `/arcade` lobby inherits the layout's own `/arcade` canonical (correct) | all `page.tsx` greps | Remove root canonical after fixing 9 | seo | S |
| 11 | `/newsletter/[id]` not in robots. Page is `noindex` and auth-gated | `[id]/page.tsx:30` | APPLIED: `/newsletter/` disallow (trailing slash, so `/newsletter` itself is unaffected) | seo | done |
| 12 | Static game page has its own canonical, OG and description (good); not under `app/`, so no JSON-LD (VideoGame/WebApplication) | `public/games/thecardboardflip/index.html:7-15` | Add inline JSON-LD in the HTML (separate edit) | seo | S |
| 13 | Blog `canonical` falls back to `https://bindergrail.com/blog/<slug>`; all 11 posts set `canonical` frontmatter | `blog/[slug]/page.tsx:37` | none | n/a | n/a |
| 14 | Host consistency: CNAME is `www.bindergrail.com`; canonicals are all apex. Confirm Vercel redirects www to apex (cannot verify from repo) | site-map.md | Jonathan checks Vercel domain settings | Jonathan | S |

## Applied this run
- `apps/web/app/sitemap.ts`: replaced all `new Date()` with per-page constants (`PAGE_MODIFIED`), blog index lastmod = newest post `updated ?? date`, added `/arcade/gut-check` and `/arcade/table-talk`, documented deliberate exclusions in a comment.
- `apps/web/app/robots.ts`: added `/newsletter/` to disallow. Sitemap reference unchanged.
- Verified: `npx tsc --noEmit -p apps/web` clean (no output).

## Applied in pass 3
- Finding 7 (blog index part): new typed builder `apps/web/lib/seo/blog-index.ts` (`buildBlogIndexJsonLd`, CollectionPage wrapping a Blog with one BlogPosting per visible post, no `any`), rendered by `(public)/blog/page.tsx`.
- Finding 4 (blog index part): em dash title and description replaced (title 58 chars, description 156), openGraph and twitter now carry the same strings. The OG image and canonical were already set, so finding 6 is closed for `/blog`.
- Finding 3 (partly): `llms.txt` gained the grading guide. The two missing kids and deals guides were already present, and the file has no em dashes now. Arcade and The Cardboard Flip entries exist.
- Keyword map: grading row set to published, inbound links noted.

## Not applied (needs another agent or Jonathan)
Findings 1, 2, 4 (all pages except blog index), 5, 6 (all pages except blog index), 7 (about, upgrade, arcade lobby), 9, 10, 12, 14. Page files were off-limits this pass. Note on constants: all static page dates are file mtimes from the Nov 2026 overhaul (git history unavailable to me), so they are an honest approximation, not exact change dates.

## Core Web Vitals notes (lab vs field, what was measured, how)
Not measured. No field data, no build run this pass. Code observations only: GTM and Ahrefs are `lazyOnload` (kept); fonts per layout is deliberate (not touched).
