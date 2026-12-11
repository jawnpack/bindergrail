---
id: 2026-12-11-revamp-url-inventory.audit
kind: audit
status: ready
from: seo
to: main-session
created: 2026-12-11
inputs: [.claude/handoffs/seo/2026-12-11-technical-seo.audit.md, .claude/handoffs/seo/keyword-map.md]
---

# SEO audit: revamp URL inventory, URL rules, metadata baseline, launch checklist

**Verdict:** needs work before launch, but nothing blocking the revamp. The URL set is small (about 27 indexable-or-reachable pages), so keeping every URL is cheap.
**Evidence quality:** source reading plus a local production build (`next build`, `next start` on port 3111, curl) and three live curls (home, www, sitemap, robots). **No field data: Search Console and GA4 are not connected, `research/performance/` is empty. Real traffic per URL is unknown.** Every "traffic risk" below is a proxy (sitemap presence, inbound internal links, age, topic). Treat it as a ranking of what to protect first, not a measurement.
**Needs Jonathan:** (1) www is not redirecting (see 3.1); (2) the live site is behind the working tree (see 3.2); (3) whether `/newsletter` should be indexable; (4) connect Search Console before launch so there is a baseline (`.claude/handoffs/seo/ANALYTICS-SETUP.md`).

Facts confirmed by the owner this run: **newsletter provider is Beehiiv** (so `lib/beehiiv.ts` is current and the "moved to Substack" note in the `common-rare-writer` skill and `site-map.md` is wrong); **cadence is one issue per week, moving to two per week if subscribers justify it.** Consequences are in section 6.

---

## 1. URL inventory

Legend for risk: **High** = indexed-likely, in sitemap, has topical pull, protect first. **Med** = in sitemap, thin or new. **Low** = not indexable or no search role. "Inbound" counts other articles (plus Nav/Footer where stated). Age is from frontmatter or page constants.

### 1.1 Static and app routes (apps/web)

| URL | In sitemap | Indexable | Inbound internal | Age / topic | Traffic risk |
|---|---|---|---|---|---|
| `/` | yes (1.0) | yes | Nav, Footer, every page logo | Hub. Canonical set. | **High**: brand queries land here; unknown volume |
| `/blog` | yes (0.9, lastmod = newest post) | yes | Nav, Footer, every article breadcrumb | Index of 12 posts | **High**: hub for all article authority |
| `/blog/[slug]` x12 | yes (0.8) | yes | see 1.2 | see 1.2 | see 1.2 |
| `/about` | yes (0.6) | yes | Nav, Footer | Author page (E-E-A-T) | Med: brand and "Jon Paek" queries |
| `/pocket-money` | yes (0.7) | yes | Nav, Footer, home | Product landing, FAQPage JSON-LD | **High**: only on-site page for "Pokémon budget app" intent; the app itself is on a separate host |
| `/origins` (and `origins.bindergrail.com`, rewritten) | yes (0.7) | yes | Nav, Footer, home | Pre-launch waitlist | Med: two hosts serve one page, see 3.3 |
| `/upgrade` | yes (0.8) | yes | Footer | Premium waitlist | Low to Med: sitemap priority 0.8 overstates it; no search demand expected |
| `/arcade` | yes (0.7) | yes | Nav, Footer, `/games` redirect | Lobby | Med |
| `/arcade/gut-check` | yes (0.6) | yes | lobby | Daily PSA-grade game. **Not launched** (`launched: false`, tables not live) | Med: page exists and is indexable before the game works |
| `/arcade/gut-check/practice` | no | **yes (leak)**: self-canonical, no robots tag | gut-check | `force-dynamic`, thin | Low, but a noindex gap |
| `/arcade/table-talk` | yes (0.6) | yes | lobby | Haggling game | Med |
| `/arcade/comp-check` | no | **yes (leak)**: placeholder, no robots tag | lobby | "Coming soon", `launched: false` | Low, but a noindex gap |
| `/games/thecardboardflip` | yes (0.6) | yes | Footer, lobby, banner | Static game (`public/games/thecardboardflip/index.html`, rewrite). Own canonical, OG, no JSON-LD | **High** relative to other arcade pages: the only launched game, has a short link |
| `/newsletter` | no | no (`noindex, nofollow`) | Footer | Public archive, `force-dynamic` | Low today; Jonathan's call |
| `/newsletter/[id]` | no | no (noindex, robots-disallowed, auth redirect) | archive cards | Beehiiv post ids, dynamic, unbounded | Low. Never list |
| `/login`, `/signup` | no | no | Nav (Sign up), forms | Auth | Low. Must stay noindex and disallowed |
| `/account`, `/account/delete` | no | no | account nav | Private | Low. Same |
| `/auth/callback`, `/auth/signout` | no | n/a (route handlers) | none (functional) | Magic-link and sign-out targets | **Functional-critical**: Supabase redirect URLs and emailed magic links point at `/auth/callback`. Breaking it breaks login |
| `/api/**` (arcade, newsletter, stripe, subscribe, waitlist, og) | no | no (robots `/api/`) | none | Functional | **Functional-critical**: `/api/og` is referenced by every article OG tag and the home OG tag; `/api/subscribe` and `/api/waitlist` are called by forms; Stripe webhook URL is registered externally |
| `/icon.png` | no | n/a | `<link rel=icon>` | Favicon file | Low, keep the path |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | n/a | n/a | n/a | Crawl plumbing | **Never change the paths**: Search Console and crawlers have them |
| `/_not-found` (404) | no | n/a | n/a | Custom 404, status must remain 404 | Low |
| Redirects in `next.config.ts` | n/a | n/a | n/a | `/games` (308), `/thecardboardflipgame` (307, temporary), two retired blog slugs (308) | Keep all four |

Other hosts (separate Search Console properties, outside this repo's `apps/web` but part of the revamp's blast radius for links): `pocketmoney.bindergrail.com` (apps/pocket-money: `/`, `/login`, `/signup`, `/dashboard`, `/wishlist`, `/account`, `/api/og/grail`), `commonrare.bindergrail.com` (Beehiiv-hosted newsletter, not controlled by this repo), `origins.bindergrail.com` (rewrite to `/origins`).

### 1.2 Blog (12 published in the tree; live site has 11, see 3.2)

Inbound = other articles that link to this slug (grep of `content/blog/`). No code files (Nav, Footer, home) link to a specific article, so the only other inbound link is the `/blog` index.

| Slug | Date / updated | Tag | Inbound articles | Keyword-map primary | Traffic risk (proxy) |
|---|---|---|---|---|---|
| `how-to-build-a-pokemon-collection-on-a-budget` | 2026-02-26 | Advice | 9 | build a Pokémon collection on a budget (flagship) | **High**: most linked, brand-fit topic |
| `best-sealed-pokemon-products-to-hold` | 2026-02-25 / 2026-07-05 | Market | 6 | best sealed Pokémon products to hold | **High**: high-demand topic, but still has directive language (legacy debt); retired slug redirects here |
| `how-to-make-money-with-pokemon-cards` | 2026-02-25 / 2026-07-05 | Market | 2 | how to make money with Pokémon cards | **High**: broad head term; retired slug redirects here |
| `how-to-collect-pokemon-cards-in-2026` | 2026-01-20 | Advice | 1 | how to collect Pokémon cards in 2026 | Med to High: oldest 2026 piece, year in title, will age |
| `is-grading-pokemon-cards-worth-it` | 2026-12-11 | Advice | 3 | is grading Pokémon cards worth it | Med: new, strong query; not yet crawled by anything we can see (absent from live sitemap) |
| `understanding-pokemon-print-cycles` | 2026-02-25 | Market | 3 | Pokémon print cycles | Med |
| `modern-vs-vintage-pokemon-investing` | 2026-02-25 | Market | **0** | modern vs vintage Pokémon investing | Med; near-orphan |
| `how-to-evaluate-a-new-pokemon-set` | 2026-02-25 | Market | 1 | how to evaluate a new Pokémon set | Med |
| `how-to-buy-pokemon-cards-like-a-sneakerhead` | 2026-02-24 | Advice | 2 | buy Pokémon cards like a sneakerhead | Med; cannibalization risk with scalpers page |
| `three-things-to-beat-pokemon-tcg-scalpers` | 2025-06-16 | Advice | 1 | beat Pokémon TCG scalpers | Med: **oldest page on the site (June 2025), so the most likely to have accumulated links and indexing history** |
| `how-to-buy-pokemon-cards-for-kids` | 2026-09-10 | Advice | **0** | how to buy Pokémon cards for kids | Med; near-orphan |
| `where-to-find-good-pokemon-card-deals` | 2026-09-10 | Advice | **0** | where to find good Pokémon card deals | Med; near-orphan |

Retired slugs (permanent 308, must stay forever): `/blog/making-money-from-pokemon-cards-easy-to-expert-mode` to `how-to-make-money-with-pokemon-cards`; `/blog/what-to-buy-to-make-money-from-pokemon-cards` to `best-sealed-pokemon-products-to-hold`. Both were consolidated in July 2026, so any external links to them are the oldest URL equity the site has.

Revamp note: three articles (`kids`, `vintage`, `deals`) have zero article inbound links. If the redesign changes how the blog index or article footers link ("related reading" blocks), make sure those three gain at least two inbound links (suggestions go in a follow-up review, not here).

### 1.3 Newsletter issue pages

`/newsletter/<beehiiv post id>`: dynamic (`force-dynamic`), `generateMetadata` returns `noindex, nofollow`, proxy redirects signed-out users to `/login`, robots disallows `/newsletter/` (trailing slash, so `/newsletter` itself is still crawlable but is `noindex`). Nothing to preserve for SEO. Preserve the **URL shape** only because emailed links and the Beehiiv archive cards (`/newsletter/${issue.id}`) use it. Metadata title template yields `"<issue> | Common Rare | Binder Grail"` (double brand), cosmetic, fix when touched.

### 1.4 Arcade and games

Launched flags (`lib/arcade/config.ts`): `cardboard-flip` and the fourth cabinet (Table Talk) are `launched: true`; `gut-check` and `comp-check` are `launched: false`. Gut Check and arcade tables are not applied live, so `/arcade/gut-check` is an indexable page for a game that may not work. Flag to Jonathan: either noindex it until launch or keep it (it has SoftwareApplication JSON-LD claiming a free app). `/games` permanently redirects to `/arcade`; only `/games/thecardboardflip` is a real `/games/*` page (served through a rewrite, plus a static asset tree under `/games/thecardboardflip/css|js`). The proxy matcher excludes `games/`, so those files get no auth work.

### 1.5 OG routes and images

- `/api/og?variant=home` (home OG) and `/api/og?title=...&tag=Advice|Market` (every article OG, 1200x630). Query-string URLs are fine for crawlers fetching images, but they are **referenced from indexed pages**, so the route must keep working and must keep accepting those parameters.
- Static OG/branding: `/images/binder_grail_logo.png` (511x234, root default and fallback for about, upgrade, origins, arcade), `/images/og/pocket-money-og.png`, `/images/common_rare_logo*.png`, `/images/blog/*`, `/images/pocket-money/*`, `/images/origins/*`. Blog hero images are registered in `lib/blog-images.ts`. **Do not rename or delete files under `/images/`** without a redirect or a grep: they are in article frontmatter, JSON-LD (`logo`), and OG tags.
- `app/icon.png` (served at `/icon.png`). No `apple-icon`, no `manifest.ts` in apps/web today.

### 1.6 Sitemap and robots entries (as built locally, 22 URLs)

Home, `/blog`, `/upgrade`, `/origins`, `/pocket-money`, `/arcade`, `/arcade/gut-check`, `/arcade/table-talk`, `/games/thecardboardflip`, `/about`, plus 12 blog posts. Lastmods are real per-page constants, newest-post for `/blog`, no `new Date()`. Robots (local build): allow `/`; disallow `/account`, `/api/`, `/auth/`, `/login`, `/signup`, `/dashboard`, `/newsletter/`; one `Sitemap:` line (apex). Not listed on purpose: `/newsletter` (noindex), `/arcade/comp-check`, `/arcade/gut-check/practice`.

---

## 2. URL rules for the revamp

### 2.1 Recommendation

**Keep every current URL.** The site has about 22 indexable pages, no URL is badly named, and there is no known ranking data to justify risking any of them. A rename buys a copy or design benefit that a title, H1 or nav label change gets for free. The words in a URL are a trivial ranking signal; the redirect and re-crawl cost is not.

### 2.2 Must never change (no rename, no removal, no trailing-slash change)

- Every URL in section 1.1 marked indexable or in the sitemap, including all 12 `/blog/<slug>` URLs.
- Retired-slug and short-link redirects in `next.config.ts` (all four).
- `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/icon.png`.
- `/auth/callback` and `/auth/signout` (Supabase redirect allow-list, emailed magic links).
- `/api/og` and its `variant`, `title`, `tag` parameters; `/api/subscribe`, `/api/waitlist`, `/api/stripe/webhook` (registered externally), `/api/newsletter/*`, `/api/arcade/*` (called by deployed client code).
- `/newsletter/<id>` shape (used by archive cards and any shared links).
- `/games/thecardboardflip` and its asset paths (rewrite target; the HTML uses a `<base>` tag).
- `/login`, `/signup`, `/account`: not SEO assets, but they are linked from emails and the Pocket Money app.
- Image paths under `/images/` and `/fonts/`.
- Host decisions: apex canonical, subdomains `pocketmoney.`, `origins.`, `commonrare.`.

### 2.3 Redirect table (only if frontend-design or the copywriter insist)

Rule: any rename ships in the same change as (a) a permanent redirect in `next.config.ts` `redirects()` (308, `permanent: true`), (b) updated internal links so nothing links to the old URL, (c) updated canonical, sitemap entry, `llms.txt`, keyword map, and JSON-LD `url` and `item` fields, (d) no redirect chains (point old URLs at the final one). Redirects are kept indefinitely. The table lists renames that someone might plausibly propose; **the default for every row is "do not rename".**

| Current URL | Plausible new URL | Recommendation | If renamed, add to `next.config.ts` |
|---|---|---|---|
| `/blog` | `/journal`, `/guides` | Keep. "Journal" is a surface name (design), not a reason to change the URL. Rename the nav label instead | `{ source: "/blog", destination: "/journal", permanent: true }` and `{ source: "/blog/:slug", destination: "/journal/:slug", permanent: true }`; also re-point the two existing retired-slug redirects straight to `/journal/...` to avoid chains. Large blast radius (12 canonicals, frontmatter `canonical`, JSON-LD, sitemap, llms.txt, 9+ inbound links): strong reason required |
| `/blog/<slug>` (any) | shorter slug | Keep. Slug changes reset nothing in rankings only if redirected; not worth it | `{ source: "/blog/<old>", destination: "/blog/<new>", permanent: true }`, and edit the frontmatter `canonical` and `/api/og`-independent internal links |
| `/arcade` | `/games` | Keep `/arcade`. `/games` already permanently redirects to `/arcade`; reversing it creates a loop risk | Do not reverse. If forced: replace the existing `/games` redirect, add `/arcade` to `/games`, and remember `/games/thecardboardflip` lives under `/games` already |
| `/arcade/<game>` | `/games/<game>` | Keep | `/arcade/:path*` to `/games/:path*` would also catch `/arcade` and the gut-check API-linked pages; list routes explicitly |
| `/pocket-money` | `/tools/pocket-money` | Keep. Only on-site landing for the product | `{ source: "/pocket-money", destination: "/tools/pocket-money", permanent: true }` |
| `/upgrade` | `/premium` | Keep unless Jonathan wants the word "premium" in the URL; low traffic risk, low gain | `{ source: "/upgrade", destination: "/premium", permanent: true }`; update `llms.txt`, sitemap, footer |
| `/origins` | `/tools/origins` | Keep. Also served from `origins.bindergrail.com` via proxy rewrite to `/origins`, so a rename must update `proxy.ts` (backend-developer) | `{ source: "/origins", destination: "...", permanent: true }` plus proxy rewrite target change. The rewrite is skipped by the redirect on the subdomain only if ordering is checked: test `origins.` host explicitly |
| `/about` | `/about-us` | Keep | `{ source: "/about-us"... }` inverse not needed; `{ source: "/about", destination: "/about-us", permanent: true }` |
| `/newsletter` | `/common-rare` | Keep. It is noindex, so there is no SEO cost today, but external shares exist | `{ source: "/newsletter", destination: "/common-rare", permanent: true }` and `{ source: "/newsletter/:id", destination: "/common-rare/:id", permanent: true }`; update `proxy.ts` protected-path check and `robots.ts` disallow (backend-developer / seo) |
| `/signup`, `/login` | `/join`, `/sign-in` | Keep | Redirect plus update `auth/callback` and Supabase redirect URLs (Jonathan, dashboard) |
| `/games/thecardboardflip` | anything | Keep | Needs both a redirect and a changed rewrite destination |

**Merging pages** (for example folding `/upgrade` into the newsletter page) counts as removal: 308 from the retired URL to the page that now answers the same intent, never to the home page (soft-404 risk). Never remove a sitemap-listed URL without a redirect.

**Trailing slashes:** Next default is no trailing slash, redirecting `/x/` to `/x`. Do not change `trailingSlash`.

**`/thecardboardflipgame`** is a 307 (temporary) short link; fine as is, make it 308 only if it should be a permanent alias.

### 2.4 Rules for changes that are not renames

- Page `<title>` and meta description may change (that is copy), but keep the primary keyword early and 50 to 60 and 140 to 160 characters, per section 3.
- H1 may change, but each article keeps its primary keyword in the H1 or first 100 words (the keyword map is the contract).
- Do not add new URLs for the same intent as an existing one (cannibalization). New pages go in the keyword map first.
- A new page that should be indexed is added to `sitemap.ts` and (for tools, games and guides) `llms.txt` in the same change.
- Do not make previously rendered content client-only. Anything that is body copy today must stay in the server HTML (verify with the curl check in section 4).

---

## 3. Metadata and structured-data baseline (from the local production build)

Captured with `next start` on a local production build (no Supabase env, so `/newsletter` and `/account` returned 500 locally: that is the missing-env condition, not a code regression; verify them on the Vercel preview). Template: `%s | Binder Grail`. "Em dash" means the string contains one, which breaks the voice rule and is on the copywriter's list; it must not be copied into the new design.

### 3.0 Baseline table

| Route | Title as built | Canonical | Robots meta | OG image | JSON-LD types on page (beyond root WebSite + Organization) |
|---|---|---|---|---|---|
| `/` | `Binder Grail: Pokémon TCG tools and market analysis` (absolute, 52 chars) | `https://bindergrail.com` | none (index) | `/api/og?variant=home` | SoftwareApplication (+Offer) |
| `/about` | `About Jon Paek: Pokémon TCG analysis for frugal collectors \| Binder Grail` (about 73 chars, too long) | `/about` | none | logo (511x234) | none (gap: AboutPage) |
| `/blog` | `Pokémon TCG Guides: Collecting, Grading and Sealed Product \| Binder Grail` | `/blog` | none | `/api/og?title=...` | CollectionPage, Blog, BlogPosting x12 |
| `/blog/<slug>` | frontmatter `title` | frontmatter `canonical` or `/blog/<slug>` | none | `/api/og?title=...&tag=...` or frontmatter image | Article, BreadcrumbList |
| `/pocket-money` | `Pocket Money — Hobby Budget App with Wallet Stashes` (em dash) | `/pocket-money` | `index, follow` | `/images/og/pocket-money-og.png` | SoftwareApplication, Offer, FAQPage |
| `/origins` | `Origins — Pokémon TCG Collection Tracker` (em dash) | `/origins` | `index, follow` | logo | SoftwareApplication, Offer |
| `/upgrade` | `Common Rare Premium waitlist: deeper Pokémon TCG data` | `/upgrade` | none | logo | none |
| `/arcade` | `Arcade` | `/arcade` | none | logo | none (gap: CollectionPage) |
| `/arcade/gut-check` | `Gut Check — Guess the PSA Grade` (em dash) | `/arcade/gut-check` | none | **none (og:image missing)** | SoftwareApplication, Offer |
| `/arcade/table-talk` | `Table Talk — Haggle at the Card Show` (em dash) | `/arcade/table-talk` | none | **none (og:image missing)** | SoftwareApplication, Offer |
| `/arcade/comp-check` | `Comp Check` | self | **none (should be noindex)** | logo | none |
| `/arcade/gut-check/practice` | `Gut Check — Practice` (em dash) | self | **none (should be noindex)** | logo | none |
| `/games/thecardboardflip` (static HTML) | `The Cardboard Flip` | self | none | none, `twitter:card=summary` | none |
| `/newsletter` | `Common Rare newsletter archive: Pokémon TCG analysis \| Binder Grail` | none | `noindex, nofollow` | logo | none |
| `/newsletter/[id]` | `<issue> \| Common Rare \| Binder Grail` | none | `noindex, nofollow` | logo | none |
| `/login`, `/signup`, `/account`, `/account/delete` | root default title | none | `noindex, nofollow` (from `(auth)` and `(dashboard)` layouts) | logo | none |

Also built in locally (and every page): root layout JSON-LD WebSite and Organization (name, url, logo, email, `sameAs: commonrare`), GTM and Ahrefs `lazyOnload`.

The revamp must keep, at minimum, every cell in the Canonical, Robots and JSON-LD columns. Titles and descriptions may be improved (and the em dashes removed) but never emptied.

### 3.1 Canonical host and www

- Canonical host is the **apex**: `metadataBase` is `https://bindergrail.com`, every canonical, the sitemap, robots `Sitemap:`, `llms.txt` and JSON-LD use apex. Consistent in code.
- **Live check, 2026-12-11:** `curl -sI https://www.bindergrail.com` returns `HTTP/2 200` served by Vercel with **no `Location` header**, i.e. www serves the page directly instead of redirecting to apex. Its HTML carries `<link rel="canonical" href="https://bindergrail.com"/>`, so Google will consolidate, but duplicate hosts still split crawl budget and links. The repo's CNAME is `www.bindergrail.com`. **Fix (Jonathan, Vercel dashboard):** Project, Domains, set `www.bindergrail.com` to redirect to `bindergrail.com` with a permanent (308) redirect. If the dashboard cannot be used, a fallback in `next.config.ts` is `redirects()` entry `{ source: "/:path*", has: [{ type: "host", value: "www.bindergrail.com" }], destination: "https://bindergrail.com/:path*", permanent: true }` (seo can apply; a dashboard redirect is cleaner).
- Re-check after the revamp deploy: command in section 4 (`check host`).
- Subdomains need their own Search Console property, sitemap and canonical: `pocketmoney.` (apps/pocket-money), `origins.` (served by the rewrite to `/origins`, whose canonical is `https://bindergrail.com/origins`, so Google treats the subdomain as a duplicate of the apex page, which is the right outcome), `commonrare.` (Beehiiv).

### 3.2 Live site is behind the working tree

Live HTTP checks today show differences from the branch, so the revamp ships with several fixes on top of an older deployed state. Not a revamp bug, but it changes what "no regression" is measured against:

- Live home title: `Binder Grail — Pokémon TCG Tools & Market Analysis for Frugal Collectors | Binder Grail` (em dash, duplicated brand, over 60). The branch has `Binder Grail: Pokémon TCG tools and market analysis`.
- Live sitemap has 19 URLs: it lacks `/arcade/gut-check`, `/arcade/table-talk` and `/blog/is-grading-pokemon-cards-worth-it`. The branch has 22.
- Live robots.txt lacks the `Disallow: /newsletter/` line.
- Page-age proxy: live responses had `age` of about 21 days for home, about 3.7 days for the sitemap.

Upshot: ship the revamp (or the pending commits first) and re-run section 4; Search Console will see the new sitemap URLs as a batch.

### 3.3 Metadata defects to carry into the revamp (do not port these)

1. Child `openGraph` replaces the root one. `/arcade/gut-check` and `/arcade/table-talk` ship **no og:image**; `/about`, `/upgrade`, `/origins`, `/arcade` fall back to the 511x234 logo (not 1200x630, so the large-card preview is poor). Every page that sets `openGraph` must set its own `images`; preferred is one default 1200x630 card (frontend-design) rather than the small logo.
2. Home page and `pocket-money` page JSON-LD: home emits SoftwareApplication (it describes a product). Keep the types the page content supports.
3. `/arcade/comp-check` and `/arcade/gut-check/practice` need `robots: { index: false }` (comp-check until launched).
4. `/about` title is about 73 characters; shorten to 50 to 60 with the template.
5. Em dashes in titles and descriptions on pocket-money, origins, gut-check, practice, table-talk, comp-check (`Comp Check — a daily...`). Copywriter supplies strings; seo applies.
6. The Cardboard Flip static page has no JSON-LD and `twitter:card=summary`; add a `VideoGame` or `WebApplication` block and an OG image in the HTML (seo, separate edit).
7. Gut Check is listed in the sitemap while unlaunched. Decide: keep indexed (current) or noindex until the tables are live.
8. Pending (still open from audit pass 1): JSON-LD for `/about` (AboutPage), `/arcade` (CollectionPage), `/upgrade`; Organization `sameAs` has one entry.
9. Title/description length limits: primary keyword early, no repeated brand (the template adds it), accent on Pokémon, no buy directives, no em dashes.

### 3.4 Article template (must survive the redesign untouched in function)

`blog/[slug]/page.tsx` `generateMetadata`: title, description, canonical (frontmatter or `/blog/<slug>`), openGraph with `images` (1200x630), `twitter: summary_large_image`. Page renders `Article` (headline, description, datePublished, dateModified from `updated ?? date`, author Organization, publisher with logo, `mainEntityOfPage`) and `BreadcrumbList` (Home, Blog, title). `dynamicParams = false` so unknown slugs 404 (verified: `/blog/nope` returned 404 locally and live). Keep the visible breadcrumb if one exists, since the JSON-LD must match visible content; the H1 stays the frontmatter `title`; `<h2>`/`<h3>` only in body.

---

## 4. Pre-launch checklist and verification commands

Run on the Vercel preview (real env, so `/newsletter` and `/account` behave) and again locally on a production build. A stale `.next` or a running `next dev` gives false results, so always build.

### 4.1 Checklist

1. Section 2.2 URLs all return the same status as the baseline (200, or the expected 307/308), no new redirects, no new 404s.
2. Every indexable page has a self-referencing canonical on the **apex** host, `https://bindergrail.com/<path>`, no trailing slash, no query string.
3. Noindex set: `/login`, `/signup`, `/account`, `/account/delete`, `/newsletter`, `/newsletter/<id>`, `/arcade/comp-check`, `/arcade/gut-check/practice`. No other page carries a robots meta.
4. robots.txt: disallow `/account`, `/api/`, `/auth/`, `/login`, `/signup`, `/dashboard`, `/newsletter/`; no disallow on `/_next/` or `/images/` (blocked CSS or JS breaks rendering); `Sitemap:` present.
5. Sitemap: 22 URLs expected (or more if new pages), every one returns 200, none is noindex, none redirects, lastmod values are real (not all identical to the build date). If a page's content changes materially in the redesign, bump its `PAGE_MODIFIED` constant to the real change date; do not bump pages whose copy did not change. Do not use `new Date()`.
6. JSON-LD: valid JSON, types per section 3.0 intact, content matches what is visible (FAQPage only if the Q&A is on the page). Paste the page URL into the Rich Results Test on the preview after launch.
7. OG: every page that sets `openGraph` also sets `images`; `/api/og` returns 200 `image/png` for `?variant=home` and for an article title; no hex literals added (tokens only, per house rules).
8. Content is in the server HTML: article body, H1, nav and footer links appear in `curl` output without JavaScript. Check that the redesigned nav links are real `<a href>` (not onClick-only), and the blog index list is crawlable (the index has a client `BlogIndex`: confirm all 12 post links are present in the raw HTML, not only after hydration).
9. One H1 per page; headings descend without skipping; images have `alt` (with the accent on Pokémon) and width/height.
10. Internal links: no link to a redirecting URL (grep for `/games"` and the two retired slugs), `llms.txt` lists every guide, tool and game with a live URL; no em dashes in it.
11. www redirects to apex (3.1). Vercel preview URLs are not indexable (Vercel sets `X-Robots-Tag: noindex` on previews; confirm the production alias does not).
12. Search Console connected (not a launch blocker, but the revamp is the best moment to capture a baseline). After launch submit `https://bindergrail.com/sitemap.xml`, use URL Inspection on home, `/blog`, the flagship, the grading article, and request indexing for the grading article.
13. Newsletter surfaces: Beehiiv is the confirmed provider. Signup copy, `/newsletter` description and `llms.txt` say "weekly" today; keep them factual (see 6.2). Subscribe form still posts to `/api/subscribe` and gets a success state.
14. Core Web Vitals pass (section 5) on the preview using PageSpeed Insights lab data, mobile, for home, `/blog`, one article, `/pocket-money`, `/arcade`.
15. Post-launch: week 2 and week 6 Search Console pulls (once connected), and a re-crawl with the script below.

### 4.2 Commands (run from `/Users/jonathanpaek/bindergrail.com/bindergrail.com`)

Build and serve locally:

```
npm run build --workspace=bindergrail.com
cd apps/web && npx next start -p 3111      # separate terminal; stop it when done
```

Use `B=http://localhost:3111` locally or `B=https://<preview>.vercel.app` for a preview. In zsh, quote any URL containing `?`.

Status codes and redirects (expect 200 except where noted; `/newsletter`, `/newsletter/x`, `/account` need real env, expect 200, 200 or redirect to `/login`, and 307 to `/login` signed out):

```
for p in / /about /blog /blog/is-grading-pokemon-cards-worth-it /origins /pocket-money /upgrade /arcade /arcade/gut-check /arcade/gut-check/practice /arcade/table-talk /arcade/comp-check /games/thecardboardflip /login /signup /account/delete /newsletter /robots.txt /sitemap.xml /llms.txt /icon.png '/api/og?variant=home' '/api/og?title=Test&tag=Advice'; do
  echo "$p $(curl -s -o /dev/null -w '%{http_code} %{content_type} %{redirect_url}' "$B$p")"; done
# expected redirects: /games 308 -> /arcade; /thecardboardflipgame 307 -> /games/thecardboardflip;
# the two retired blog slugs 308 -> their targets; /blog/nope and /zzz must be 404
```

Canonical, robots meta, og:image and JSON-LD types for every indexable page:

```
for p in / /about /blog /blog/understanding-pokemon-print-cycles /origins /pocket-money /upgrade /arcade /arcade/gut-check /arcade/table-talk /games/thecardboardflip; do
  h=$(curl -s "$B$p")
  echo "$p | canon=$(echo "$h" | grep -oE '<link rel="canonical" href="[^"]*"' | sed 's/.*href=//') | robots=$(echo "$h" | grep -oE '<meta name="robots" content="[^"]*"' | sed 's/.*content=//') | og=$(echo "$h" | grep -oE 'property="og:image" content="[^"]*"' | head -1 | sed 's/.*content=//') | ld=$(echo "$h" | grep -oE '"@type":"[A-Za-z]+"' | sort -u | tr '\n' ' ')"
done
```

Noindex leaks (should print `noindex` for each; an empty robots field on these is a bug):

```
for p in /login /signup /account/delete /newsletter /arcade/comp-check /arcade/gut-check/practice; do
  echo "$p $(curl -s "$B$p" | grep -oE '<meta name="robots" content="[^"]*"')"; done
```

Sitemap contents, status of every listed URL, and lastmod spread (local only: the sitemap hard-codes the apex, so rewrite to `$B` when testing locally):

```
curl -s $B/sitemap.xml | grep -oE '<loc>[^<]*|<lastmod>[^<]*' | paste - -
for u in $(curl -s $B/sitemap.xml | grep -oE '<loc>[^<]*' | sed 's/<loc>//'); do
  echo "$(curl -s -o /dev/null -w '%{http_code}' "${u/https:\/\/bindergrail.com/$B}") $u"; done
curl -s $B/sitemap.xml | grep -c '<loc>'          # expect 22 (or the new count)
curl -s $B/robots.txt                               # disallow list and Sitemap line
```

Host check (production only):

```
curl -sI https://www.bindergrail.com | grep -iE '^HTTP|^location'   # expect 308 and location: https://bindergrail.com/
curl -sI http://bindergrail.com | grep -iE '^HTTP|^location'        # expect a redirect to https
```

Content in raw HTML (no JS): confirm the redesigned nav, blog index and article body are present.

```
curl -s $B/blog | grep -oE 'href="/blog/[^"]*"' | sort -u | wc -l          # expect 12
curl -s $B/blog/how-to-build-a-pokemon-collection-on-a-budget | grep -c '<h2'
curl -s $B/ | grep -oE '<h1[^>]*>' | wc -l                                  # expect 1
```

Banned patterns and copy rules on changed pages (house rules):

```
grep -rnE '—' apps/web/app apps/web/components --include='*.tsx' --include='*.ts' | grep -E 'title|description' 
grep -rnE '[Pp]okemon' apps/web/app apps/web/components --include='*.tsx' | grep -vE 'href|slug|/images|import|url|src'
node scripts/check-copy.mjs <file>        # for article drafts
npx tsc --noEmit -p apps/web
```

JSON-LD sanity (pretty-print and look for parse errors):

```
curl -s $B/pocket-money | grep -oE '<script type="application/ld\+json">[^<]*' | sed 's/<script[^>]*>//' | while read -r j; do echo "$j" | python3 -m json.tool >/dev/null && echo ok || echo BAD; done
```

If the redesign adds routes, extend the first loop and `sitemap.ts` together.

---

## 5. Core Web Vitals risks the redesign could introduce

Targets (75th percentile of real users, mobile first): LCP at most 2.5 s, INP at most 200 ms, CLS at most 0.1. There is no field data, so these are code-reading risks, not measurements. The repo's current performance choices are deliberate (`perf_architecture` memory and `site-map.md`): extend them, do not undo them; re-measure before changing.

1. **Fonts (highest risk).** Today: marketing layouts load Playfair Display (normal + italic) and DM Sans from `app/fonts.ts`, the account area loads Inter 400/500 and JetBrains Mono (`preload: false`) from `app/fonts-system.ts`, arcade loads Press Start 2P, Pixelify Sans and VT323 in its own layout, and the Cardboard Flip banner's pixel face is `preload: false`. The "minimal-techy" revamp points at Inter plus a mono and the account layouts already use them. Risks: (a) loading both families (Playfair and Inter) on one route; (b) importing a font module from the root layout, which preloads on every route including the arcade; (c) a mono face used above the fold with `preload: false`, which swaps late and shifts text; (d) variable axes not needed (stay with static 400 and 500, the house rule bans 600 and 700); (e) a fallback stack with very different metrics (next/font adjusts fallback metrics automatically; do not override `adjustFontFallback`). Rule: one font module per layout group, hero and nav faces preloaded, small decorative faces not preloaded, no `@import` or `<link>` to Google Fonts.
2. **LCP element.** Check what the new hero is on each template: home (text only today? the hero screenshot `pm-dashboard-desktop.png` is an image), article hero (`ArticleHero`), `/pocket-money` screenshots. If the LCP element becomes an image, it needs `priority` (or `fetchPriority="high"`), explicit width/height, a properly sized source (`next/image` `sizes`), and must not be lazy-loaded (blog images use `loading="lazy"`; the first image on a page must not). Do not put the LCP image behind a client component or a reveal animation.
3. **Reveal animations.** `components/ui/RevealObserver.tsx` adds a `reveal-ready` class to `<html>` from an inline pre-paint script and fades sections in. A heavier redesign that hides above-the-fold content until JS runs delays LCP (hidden elements do not count as painted) and can cause layout shift. Keep the hero and first section out of reveal, and keep a `prefers-reduced-motion` path.
4. **Layout shift.** Images and embeds without dimensions (blog images are registered in `lib/blog-images.ts`: new images need an entry), sticky or fixed headers that change height after hydration, a nav that swaps between desktop and mobile versions by JS (the current `Nav` is a client component: render the first paint at the right size with CSS breakpoints, not with a post-mount measurement), cookie or promo banners injected late, the "NEW" arcade chip changing width, web fonts (see 1). The merged single header on `/pocket-money` and `/origins` and the arcade site header must be the same height server-rendered and hydrated.
5. **JS islands and INP.** Server components by default is a house rule; the existing client islands are `Nav`, `BlogIndex` (filter), `NewsletterArchive`, `WaitlistForm`, `SignUpForm`, `MagicLinkForm`, arcade games, `RevealObserver`, `FilterGroup`. Risks: turning a whole page or layout into a client component for a theme toggle or animation library; adding a motion library; a full-width `onScroll` or `IntersectionObserver` per card (use one observer); hydrating the full 12-post blog list with images when the filter only needs tags. Keep islands to leaves, and keep `BlogIndex` markup server-rendered with the filter layered on, so all links exist in raw HTML (this is also an SEO crawlability point, check 4.1 item 8).
6. **Third-party scripts.** GTM and Ahrefs are `lazyOnload`: keep. Do not add chat widgets, embeds (YouTube iframes without `loading="lazy"` or facade), or a font CDN. Beehiiv signup embeds, if used, must be iframe-lazy.
7. **Images.** Keep AVIF/WebP via `next/image`; do not replace `next/image` with raw `<img>` for large screenshots; avoid CSS `background-image` for LCP content (not discoverable by the preload scanner); OG images are 1200x630 and not shipped to the page. `public/images/` assets may be large PNG screenshots: check sizes before wiring them into a new hero.
8. **CSS weight.** Tailwind v4 output grows with arbitrary values; the arcade pixel/CRT components (`CrtOverlay`, `PixelSprite`, `MarqueeTicker`) are scheduled to retire, which should help. Avoid `backdrop-filter`, large blurred shadows and `mix-blend-mode` on full-width layers (paint and INP cost on low-end phones), and avoid animating layout properties.
9. **Static versus dynamic.** `/newsletter` and `/newsletter/[id]`, `/arcade/gut-check/practice`, `/account` are dynamic; the rest are static (`/arcade` revalidates every 5 minutes). Do not make a static marketing page dynamic by reading cookies or headers in a shared layout component (the new header showing "signed in" state is the usual way this happens: do it in a client island that reads state after load, or the page stops being cacheable and TTFB and LCP regress).
10. **Static game.** `/games/thecardboardflip` is a hand-built bundle under `public/games/`, untouched by the design system. If the revamp adds a shared header or footer to it, do not break its `<base>` tag or the proxy matcher exclusion.

How to check: `npm run build` route output (First Load JS), Lighthouse mobile on the preview for the five pages above, and once Search Console is connected, the Core Web Vitals report (field data beats lab). A regression is a mobile LCP over 2.5 s on the preview, CLS over 0.1, or total JS up more than about 20 percent on a page without a reason.

---

## 6. Newsletter facts and the pages they touch

1. **Provider is Beehiiv** (owner-confirmed). `lib/beehiiv.ts`, `/api/subscribe`, `/api/newsletter/*`, and the `users.beehiiv_subscriber_id` column are current. The Substack line in `_shared/site-map.md` (hosts section) and the `common-rare-writer` skill, and the "Beehiiv or Substack" open item in `.claude/agents/README.md`, are stale. Proposed edits for the main session: site-map.md line 25 to "Beehiiv (owner-confirmed Dec 2026). Hosted outside this repo; `lib/beehiiv.ts` reads it."; drop the open item in the README. I did not edit those files (outside my scope this run).
2. **Cadence is one issue per week, possibly two per week later.** Public copy that currently says "weekly" (`llms.txt`: "Free weekly Pokémon TCG newsletter"; home and `/newsletter` copy) is accurate today. Rules for the revamp: say "weekly" or "every week" only; do not write "twice weekly", "twice a week" or a day of the week until the change happens; if cadence changes, update `llms.txt`, the signup microcopy, Organization `description`/WebSite description if they mention it, and the sitemap is unaffected. Prefer wording like "a weekly issue" in structured data so a cadence change needs one edit.
3. **SEO treatment of the newsletter stays as is** unless Jonathan decides otherwise: `/newsletter` noindex and out of the sitemap, issue pages gated, `commonrare.bindergrail.com` as its own property. If he later indexes the archive, list it in the sitemap with a `lastModified` tied to the latest public issue, add `CollectionPage` JSON-LD with issue titles and dates only, and keep gated bodies out of the HTML (do not cloak: showing crawlers content that users cannot see violates Google's guidance).
4. Weekly issues are a content source for article briefs (news-researcher), not new site URLs.

---

## Findings (ranked by impact / effort)

| # | Finding | Evidence | Fix | Owner agent | Effort |
|---|---|---|---|---|---|
| 1 | www serves 200, does not redirect to apex | `curl -sI https://www.bindergrail.com` = 200, no Location | Vercel Domains: 308 www to apex (or `has: host` redirect in `next.config.ts`) | Jonathan (seo fallback) | S |
| 2 | Keep all URLs; renames only with redirect + link + sitemap updates | sections 2.1 to 2.3 | Policy for frontend-design and copywriter | main session | S |
| 3 | `/arcade/comp-check` and `/arcade/gut-check/practice` indexable | local build: no robots meta | `robots: { index: false }` in both metadata exports | seo | S |
| 4 | og:image missing on gut-check and table-talk; small 511x234 logo as OG elsewhere | local build meta table | add `images` per page, introduce a 1200x630 default card | seo + frontend-design | S |
| 5 | Three articles with zero inbound article links (`kids`, `vintage`, `deals`) | grep of `content/blog/` | blog-writer adds links via a follow-up review note | seo to blog-writer | S |
| 6 | Live site stale vs branch (sitemap 19 vs 22 URLs, home title with em dash, robots lacks `/newsletter/`) | live curls | deploy before or with the revamp | main session / Jonathan | S |
| 7 | Em dashes and over-length titles in several page metadata strings | section 3.0 | copywriter strings, seo applies | copywriter | M |
| 8 | JSON-LD gaps: about, arcade lobby, upgrade, static game | section 3.0 | typed builders in `lib/seo/` | seo | M |
| 9 | Beehiiv confirmed; stale Substack notes in site-map, README, skill | owner message | edit docs (main session) | main session | S |
| 10 | `/arcade/gut-check` is indexed in the sitemap while the game is unlaunched | `CABINETS` `launched: false`; tables not live | Jonathan decides: noindex until launch or keep | Jonathan | S |
| 11 | CWV risks from the redesign (fonts, LCP image, reveal, nav shift, islands) | section 5 | checklist items 8 and 14 | frontend-design | M |
| 12 | No field data: no traffic baseline | `research/performance/` empty | connect Search Console and GA4 before launch | Jonathan | M |

## Applied this run
Nothing outside `.claude/handoffs/`. This audit and a LEDGER row only. A local production build and a temporary `next start` on port 3111 were used for verification; the server was stopped afterwards. No source file was edited.

## Not applied (needs another agent or Jonathan)
All findings above. Page-file edits (3, 4, 7, 8) wait until frontend-design and copywriter are done with those files, per the parallel-edit rule. Sitemap and robots are unchanged: the current files are correct for the existing URL set, and need edits only if the revamp adds or removes pages.

## Core Web Vitals notes (lab vs field, what was measured, how)
Nothing was measured: no Lighthouse run, no field data. Section 5 is a code-reading risk list. Local build compiled in 2.3 s and generated 45 static pages with no errors (`next build` 16.2.3); `/newsletter` and `/account` returned 500 locally only because Supabase env keys are empty (known, per house rules); verify them on the preview.
