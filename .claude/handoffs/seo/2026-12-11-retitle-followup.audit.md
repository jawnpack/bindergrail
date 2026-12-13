---
id: 2026-12-11-retitle-followup.audit
kind: audit
status: ready
from: seo
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/drafts/shipped/2026-12-11-revamp-cleanup.notes.md
  - .claude/handoffs/reviews/2026-12-11-is-grading-pokemon-cards-worth-it.seo-review.loop2.md
---

# Phase 6 retitle follow-up (SEO)

Field data: none (no `research/performance/` pull, Search Console not connected). Everything below is code and frontmatter evidence. No builds run; `npx tsc --noEmit -p apps/web` passes.

## Applied

1. `apps/web/public/llms.txt`: all 12 guide entries now carry the new frontmatter title and description verbatim (re-flowed to 80 columns; generated from the files, so exact). No em or en dashes. The two "Buy" titles are gone.
2. `seo/keyword-map.md`: primaries aligned to new titles (budget gains "card"; best-sealed loses "best"; sneakerhead and kids drop "buy"; evaluate secondary "before you buy" becomes "before you spend"). Rank-watch section added (below).
3. `apps/web/app/sitemap.ts`: added `BLOG_REFRESHED_SLUGS` plus `postModified()`; lastmod is now max(`updated ?? date`, 2026-12-11) for the 12 articles, and the `/blog` index lastmod follows it. See decision on `updated` below.

## Checks

- Titles 50 to 60, descriptions 140 to 160, recomputed from the files: all 12 pass (title/description: best-sealed 59/151, budget 50/150, kids 51/150, sneakerhead 59/153, collect-2026 54/159, evaluate 50/155, make-money 57/160, grading 54/156, modern-vs-vintage 60/152, scalpers 51/143, print-cycles 56/152, deals 53/156). Make-money description is at the 160 ceiling, and evaluate and budget titles at the 50 floor; fine, no change needed.
- Heading ids: grepped `app`, `components`, `content`, `lib`, `public/llms.txt` for `/blog/...#fragment` links, `](#`, and long `#id` strings. Only hit is the skip link `href="#main"` in `SiteHeader.tsx`. `lib/seo` and `JsonLd.tsx` build Article and BreadcrumbList from frontmatter only and reference no heading ids. No SearchAction or `mainEntity` anchors. The 17 changed ids break nothing internal; external deep links, if any, land at the page top.
- Cannibalization: the new sneakerhead to deals and deals to kids links are descriptive and do not blur intent. The sneakerhead vs scalpers overlap (monitor services) is unchanged; sneakerhead now leans on "weigh the cost of a monitoring service", scalpers on Discord communities.

## Decision: `updated` frontmatter

Not added. The pass changed wording, headings, titles, and added a handful of links, with no new or changed facts (bodies' figures untouched, PSA wording only softened to attribution). That is a copy refresh, not a content revision, so `dateModified` in Article JSON-LD stays honest as is (keeping best-sealed and make-money at 2026-07-05). The sitemap lastmod does move to 2026-12-11, because the visible page did change and lastmod means "page changed", whereas dateModified claims "content revised". If Jonathan wants a freshness signal, the honest route is a real update (re-verify and source the unsourced figures in the notes' item 5, then set `updated`). Grading is dated 2026-12-11 already.

Caveat: best-sealed, budget, kids and sneakerhead were committed in fc4d0a2 (also 2026-12-11), so the date is right for them too. Remove the set entries from `sitemap.ts` once each post's own date or `updated` passes 2026-12-11.

## Keeping the "buy" queries covered without directive language

The checker FAILs "buy" in titles and body; Google treats "buy", "shop for" and "get" as near-synonyms, and the slug keeps "buy" as a weak URL signal. Plan, for blog-writer (no body edits made by me):

- **kids** (primary now "Pokémon cards for kids"): H1 is the title. Lede, in the first 100 words, should state the audience and the shopping task in one answer-first sentence, for example "Parents and grandparents shopping for a child's first Pokémon cards need three things: the right product type, a safe seller and a spending cap." Use "shopping for", "where to get" or "where parents source". The existing H2 "Where to shop safely and what to avoid" already matches the intent. Description already says "shopping for". Optional H2 or caption phrasing "gift for a kid" covers the gift secondary. Do not add "how to buy" anywhere as filler.
- **sneakerhead** (primary now "Pokémon cards like a sneakerhead"): the lede should say "sneakerhead" and "Pokémon cards" within the first sentence and mention restocks and resale (for example "What sneaker resale taught me about shopping for Pokémon cards: ..."). The title keeps the habit framing. The query "buy pokemon cards like a sneakerhead" is long-tail and low volume (frontmatter only, no SERP read), so the loss is likely small. This is a judgment, not data.
- **best-sealed**: "best" is gone from the title per voice rule 5. A comparative, non-promotional lede such as "Which sealed Pokémon products hold up best over years: the tiers below rank formats by price per pack, liquidity and condition risk" recovers the term honestly. Only keep it if it reads naturally.

## Rank-watch list (D = deploy date; pull D+14 and D+42)

Filter Search Console by page, query contains. Act per the house thresholds: low CTR at good position means retitle; position 8 to 20 means strengthen content and links; zero impressions after 4 weeks means check indexing.

| Page | Queries to watch | Why |
|---|---|---|
| kids | pokemon cards for kids; how to buy pokemon cards for kids; pokemon cards for parents; pokemon cards for 5 year old | title lost "buy"; check the long-tail loss |
| sneakerhead | buy pokemon cards like a sneakerhead; sneakerhead pokemon cards; pokemon restock monitor | title lost "buy"; verify the page still ranks for its former primary |
| best-sealed | best sealed pokemon products to hold; sealed pokemon products long term; pokemon booster box investing | title lost "best" |
| budget | pokemon collection on a budget; build a pokemon card collection on a budget; pokemon collecting budget | "card" added |
| make-money | how to make money with pokemon cards; pokemon card investing strategies | "easy to expert mode" added; overlaps grading and modern-vs-vintage, watch for swapped URLs |
| grading | is grading pokemon cards worth it; psa vs cgc pokemon; psa grading cost; how long does psa grading take | newest page; sentence-case title, first full SEO cycle |
| modern-vs-vintage | modern vs vintage pokemon cards; vintage pokemon cards investing | title now carries risk, supply, liquidity |
| print-cycles | pokemon print cycles; pokemon reprints and prices; when to buy pokemon sealed | title lost "Understanding", gains "how reprints move prices" |
| scalpers | beat pokemon scalpers; buy pokemon at msrp; pokemon restock alerts | title now "Three ways to beat ... at retail prices" (updated 2026-12-12) |
| deals | where to find good pokemon card deals; pokemon card deals; cheap pokemon cards | dropped "Actually" and "(Ranked)" |
| collect-2026, evaluate | how to collect pokemon cards in 2026; how to evaluate a new pokemon set; is this pokemon set worth it | low risk, regression check only |

Also check: CTR change per page vs the first pull, and whether the same URL still owns each primary (no URL swaps between sneakerhead and scalpers, or budget and grading).

## Grading article: notes for the PSA figures (append to the loop 2 review)

- All PSA backlog, Value-tier fee ($39.99), $500 insurance cap and wait figures are second-hand (CNBC 2026-11-06, ICv2 2026-10-29). PSA's own pages returned 403 to agents, so they remain unverified against the primary source. Flag for Jonathan: open the PSA announcement and PSA pricing page in a browser.
- The sources disagree: ICv2 has Value closed in May and a backlog of 14 million in June; CNBC has 12.4 million in July, 7.2 million on Oct. 20, and the suspension in June. The article cites CNBC only, with attribution; keep it that way and do not blend numbers.
- These figures are perishable. Re-check at the six-month mark (2027-06) or sooner if PSA changes tiers; set `updated` only then, since that edit is substantive.
- Wording check passed on my read of the notes: "reported by" framing, "for live figures", and "on the day you submit" avoid stating dated numbers as current fact. Entity-wise, keep attribution inline since AI surfaces quote single sentences.
- I did not re-read the article body this run, only the notes; the check-copy WARN on "very different prices" (S1 in loop 2) was acked by the blog-writer, not fixed.

## Not applied / open

- No `updated` frontmatter added (decision above).
- No SERP reads run; keyword changes are frontmatter-based proposals.
- Unsourced figures in older articles (notes item 5) remain unsourced; E-E-A-T risk, needs a refresh brief.
- Sitemap output not verified in a build (no builds this run); code type-checks.

HANDOFF
artifact: .claude/handoffs/seo/2026-12-11-retitle-followup.audit.md
changed: bindergrail.com/apps/web/public/llms.txt; bindergrail.com/apps/web/app/sitemap.ts; .claude/handoffs/seo/keyword-map.md
verified: node-recomputed title and description lengths for 12 articles (all in range); grep for fragment links and JSON-LD heading ids (none); tsc --noEmit clean; llms.txt has no dashes
next: main-session to confirm the `updated` decision; blog-writer to apply lede coverage for kids, sneakerhead and best-sealed; seo to run the D+14 and D+42 pulls once Search Console is connected
blockers: Search Console not connected; PSA primary pages unverifiable by agents (Jonathan)
