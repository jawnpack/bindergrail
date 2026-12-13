---
id: 2026-12-11-revamp-c2-blog.design-spec
kind: design-spec
status: ready
from: frontend-design
to: copywriter
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/design-system.md
  - .claude/handoffs/specs/2026-12-11-revamp-shell-and-kit.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-design-audit.audit.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/seo/2026-12-11-revamp-url-inventory.audit.md
  - .claude/handoffs/revamp-decisions.md
surface: journal
---

# Design spec: revamp lane C2, blog (`/blog`, `/blog/[slug]`)

**Intent:** the blog reads like a quiet, well-set reference document: one column at the measure, metadata in mono, an outline in the margin, and every article linking on to 2 to 3 siblings.
**Surface and tokens:** `data-surface="journal"` (graphite ground, vermilion accent). No new tokens, no new pairs: everything uses pairs already in the proof (`fg`/`fg-muted`/`accent-text` on `bg` and `bg-raised`, `accent-fg` on `accent`, `focus-ring` on `bg`; 6.05 to 17.49). Accent use per region: inline links, the outline's active item, the pull quote tick, the one primary button.
**Template:** Reader (design-system section 4).
**Paths:** app code relative to `bindergrail.com/apps/web/`.

## 1. Article page (`app/(public)/blog/[slug]/page.tsx`)

Server page. Metadata export, `generateStaticParams`, `dynamicParams` and both JSON-LD objects unchanged (byte-identical). One `<h1>`. Same URL.

```
px-(--gutter)
 ├ < 1280: one column, max-w-measure (34.5rem = 552px), centred
 └ ≥ 1280 (xl): grid [1fr | measure | 1fr], gap --space-8, max-w-wide
     col 1: aside, sticky top --space-8, w-60, mt --space-10  → Outline
     col 2: back link · ArticleHero · <article> MDX · RelatedReading · NewsletterSignup
```

- **Back link**: mono, `quietLinkClass`, arrow + "All guides".
- **ArticleHero** (`components/ArticleHero.tsx`, rewritten): h1 `text-title-l` → `MetaRow` directly under it (Published date, "Updated Mon YYYY" when `updated` exists, "N min read", tag; each with an sr-only label, dates as `<time>`, UTC so builds never shift a day) → lede (`text-lead`, muted) → optional hero image (`next/image` 1104x552, `preload` since it would be LCP, `sizes` at the measure) → hairline. Kicker removed (tag moved into the meta row). No article has `image:` today, so the image path is untested in the browser.
- **Body** (`components/journal/mdx-components.tsx`, moved out of the page): 17px/1.65; h2 `title-m`, `mt --space-8` (`--space-9` at md+), `scroll-mt --space-7`, **id = slug of its text** (same function as the outline); h3 `title-s`; run-in heads (short bold lead phrase) as mono caps label in `--fg` over a hairline (was accent: one accent per region); links `--accent-text`, underlined; lists with muted markers, `ol` markers in mono; blockquote on a `--line-strong` rule, muted; `code` mono on `--bg-raised`; images `next/image` when registered in `lib/blog-images.ts`, else lazy `<img>`; missing alt now falls back to `""` (copy inventory: the old "Pokémon TCG blog image" fallback was useless).
- **PullQuote** (`components/PullQuote.tsx`): curly quote glyphs gone. Hairlines above and below, a 32px accent tick, `title-m` text in `--fg`. Still `aria-hidden` (repeats body text).
- **Outline** (`components/journal/Outline.tsx`, **client leaf**): server-rendered `<nav aria-label>` with mono caps label and an `<ol>` of fragment links (mono `01` numbers, sans text, `text-meta`). JS does one thing: an IntersectionObserver (reading band = top 40% of the viewport) sets `aria-current="location"` and the accent marker on the current h2. Links work without JS. Only rendered when the article has 2+ h2s; hidden below 1280.
- **RelatedReading** (`components/journal/RelatedReading.tsx`, server): mono caps h2, hairline list of 3 rows (tag + date mono, title `title-s` as link, whole row is the hit area, arrow turns accent on hover).
- **NewsletterSignup** (`components/journal/NewsletterSignup.tsx`, server shell): says it is the Common Rare newsletter (decision 4); cadence and name come from `lib/site-config.ts` (decision 5). `SignUpForm` stays the only client leaf; request body unchanged (`{ email, utmSource: "site" }` to `/api/subscribe`). Old "create a free account to unlock the archive" and "welcome email" promises removed.
- **CardboardFlipBanner** usage removed from the article and the index (file untouched; lane D owns it).

### Related reading algorithm (`components/journal/related.ts`)

Posts of the same tag form a ring (oldest first, slug tie-break). Each article links to its ring neighbours (next, previous), then one post of the other tag at the same index, then further along. Deterministic, server-rendered, no data changes. Any ring of 2+ posts guarantees every member 2 inbound links. **Measured on the 12 articles** (curl of each page, links inside the related block): every article now receives 2 to 4 related links; the three former orphans: `how-to-buy-pokemon-cards-for-kids` 3, `modern-vs-vintage-pokemon-investing` 3, `where-to-find-good-pokemon-card-deals` 2.

## 2. Index (`/blog`)

`page.tsx` (server, metadata and JSON-LD unchanged) builds entries (`PostMeta` + reading minutes) and renders `BlogIndex.tsx`, which is **now a server component** (was `"use client"`). All 12 article links are in the raw HTML (curl: 12 unique `/blog/<slug>` hrefs).

```
Container wide
 header (max-w-measure): kicker (mono) · h1 "Guides" · lead
 TagFilter (client leaf): FilterGroup All | Market | Advice  ·  "12 guides" (aria-live)
   ArticleIndex: hairline <ol>
     < 1024: per row  meta line (Mon D, YYYY · tag · N min read) / title-s link / description (meta, muted)
     ≥ 1024: columns  date (ISO, mono) | title + description | tag | N min (right)  + mono caps column labels (aria-hidden)
```

- **Filter without hydrating the list**: `TagFilter` wraps the server-rendered list as `children` and only sets `data-filter` on a `group/index` wrapper; each `ArticleRow` hides itself with a static `group-data-[filter=X]/index:hidden` class. Without JS every row shows (the filter buttons render but do nothing). A new tag needs one line in `ArticleRow`'s `HIDE_WHEN` and in `BlogIndex`'s `TAGS`.
- Row: whole row is the link's hit area (`after:inset-0`), `--bg-raised` on hover (120ms), title underline on hover/focus.
- Column layout starts at 1024, not 768: at 768 the four columns squeezed titles to 3 lines (seen in the browser), so 768 uses the stacked row at full width.

## 3. Breakpoints and motion

| width | index | article |
|---|---|---|
| 375 | stacked rows, filter + count wrap | 1 column, full width minus gutters |
| 768 | stacked rows, full width | 1 column at 552px |
| 1024 | 4-column hairline table | 1 column at 552px, no outline |
| 1280+ / 1440 | same, `max-w-wide` | outline in left margin, sticky |

Motion: color/background transitions at `--motion-fast` only (rows, links, outline marker). No transforms, no scroll animation, no smooth scroll; the global reduced-motion block zeroes the rest.

## 4. Kit requests (main session queue; nothing in `components/ui` was edited)

1. **`DataTable` row hook** (optional): a `rowClassName?: (row) => string` prop would have let the index use `DataTable`; I used a hairline list instead (the Reader template allows it), so this is not blocking.
2. **`MetaRow` separators**: fine as is (spacing, no glyphs). No change requested.
3. **`text.ts` helpers** (`readingMinutes`, `slugify`, `extractOutline`, `formatDate`) live in `components/journal/` because `lib/` is backend-owned. If newsletter or another lane needs reading time or date formatting, backend-developer can move them to `lib/journal.ts` (pure, testable) and the imports change in 3 files.

## 5. Copy slots (copywriter replaces; each is marked `{{slot}}` in a comment next to the string)

| Slot | File | Max | Placeholder now |
|---|---|---|---|
| `index.kicker` | `blog/BlogIndex.tsx` | 30 | Binder Grail guides |
| `index.h1` | `blog/BlogIndex.tsx` | 24 | Guides |
| `index.lead` | `blog/BlogIndex.tsx` | 140 | Pokémon TCG guides on sealed product, grading, print cycles and set releases. |
| `index.filter.label` (sr) / `noun` | `blog/BlogIndex.tsx` | 32 / 12 | Filter guides by topic / guide, guides |
| `index.columns` (Date, Title, Tag, Time) | `components/journal/ArticleIndex.tsx` | 8 each | as listed |
| `article.backLink` | `blog/[slug]/page.tsx` | 16 | All guides |
| `article.outline.label` | `blog/[slug]/page.tsx` | 20 | On this page |
| `article.related.label` | `components/journal/RelatedReading.tsx` | 24 | Related reading |
| `article.cta.kicker` | `components/journal/NewsletterSignup.tsx` | 30 | {NEWSLETTER_NAME} newsletter |
| `article.cta.title` | same | 48 | Get the next guide in your inbox. |
| `article.cta.lead` | same | 120 | {NEWSLETTER_NAME} is the free {NEWSLETTER_CADENCE} newsletter behind these guides. Unsubscribe anytime. (keep the constants) |
| `article.cta.button` / `signup.loading` | `components/SignUpForm.tsx` | 18 / 18 | Subscribe free / Subscribing… |
| `signup.success` | same | 60 | You're subscribed. The next issue comes to this inbox. (no welcome-email promise, decision 4) |
| `signup.error` | same | 60 | That didn't go through. Try again in a minute. |
| `form.label` | same | 24 | Email address |
| meta labels | `blog/[slug]/page.tsx` | 14 | "Updated", "min read" (sr labels: Published, Updated, Reading time, Tag) |

Titles and descriptions in rows come from frontmatter (blog-writer): the row survives 66-character titles (two lines at 375, one at 1440).

## 6. States

- **Empty index**: not reachable (12 posts, static). **No JS**: all links and anchors work; filter inert; outline unmarked. **Signup**: idle, loading (button disabled), success (`role=status`), error (`role=alert`, `aria-invalid` + `aria-describedby`). **Reduced motion**: color transitions only, zeroed globally.

## 7. Verification (2026-12-11)

- `npx tsc --noEmit -p apps/web` exit 0. `npx eslint` on every changed/created file exit 0. No `next build` (shared repo, as instructed).
- Greps on changed files: no hex, `rgb(`, `hsl(`, `oklch(`, `font-semibold|bold`, weight 600+, `any`. `"use client"` only in `SignUpForm`, `journal/Outline`, `journal/TagFilter` (no page or layout).
- Curl on the shared dev server (`localhost:3000`): `/blog` and all 12 articles 200; one `<h1>` each; `/blog` raw HTML has 12 article links; every outline href matches an h2 id, no duplicate ids; MDX source vs rendered `<article>`: links, h3s and lists match 1:1 on all 12, no raw markdown leaked; no pipe tables in any article. The chrome adds no em dashes (articles' own dashes are blog-writer's pass).
- Browser: index and articles at 375, 768, 1024, 1440 (`is-grading-…`, `understanding-…-print-cycles`, `how-to-buy-…-for-kids`, `where-to-find-…-deals`, `modern-vs-vintage-…`): no horizontal scroll, smallest text 12px, computed weights 400 and 500 only, outline hidden below 1280 and sticky at 64px on 1440 with the active item tracking the scroll, filter shows 5/12 for Market with the live count updating, focus ring 2px vermilion at 2px offset on the email field. The shared browser tab was repeatedly navigated by other lanes, so each check was a fresh load.
- **Check on preview deploy**: signup success and error states (need a live `/api/subscribe`); the hero image path (no article sets `image:`); 200% zoom (not checked here).

## Needs backend / seo / others

- **seo**: metadata and JSON-LD untouched. The `BreadcrumbList` still names position 2 "Blog" while the visible label is "Guides" (seo decides). Internal-link goal for the three orphans met by the related block; seo may still want in-body links (blog-writer).
- **backend-developer**: optional move of `components/journal/text.ts` to `lib/` (section 4.3).
- **copywriter**: slots in section 5. `NotFoundContent` still says "Browse all posts" (shell file, not this lane).
