---
id: 2026-12-14-how-to-tell-if-pokemon-cards-are-fake.seo-review.loop2
kind: seo-review
status: shipped
from: seo
to: main-session
created: 2026-12-14
inputs: [drafts/how-to-tell-if-pokemon-cards-are-fake.mdx, drafts/how-to-tell-if-pokemon-cards-are-fake.notes.md, reviews/2026-12-14-how-to-tell-if-pokemon-cards-are-fake.seo-review.md, briefs/2026-12-14-how-to-tell-if-pokemon-cards-are-fake.brief.md]
verdict: PASS
loop: 2
---

# SEO review, loop 2: how-to-tell-if-pokemon-cards-are-fake

**Verdict:** PASS (0 blockers, 1 optional suggestion). The draft may be published. No field data: `research/performance/` is empty.

## Loop 1 items
| Item | Result | Where |
|---|---|---|
| B1 eBay chargeback caveat | Applied, exact | line 71 |
| B2 reprint claim matches folio.fyi | Applied, exact | line 43 |
| B3 "the worst fakes" | Applied, exact | line 37 |
| B4 card number in check 2 | Applied, exact | line 31 |
| S1 to S5 | Applied | lines 45, 47, 37, 11, closing line cut |
| S6 illustration | Deferred, not blocking | notes |
| Shop claim row in data appendix | Added | notes |

## Checklist (rows affected by the revision re-checked)
| Check | Result | Note |
|---|---|---|
| Title, description, slug, canonical | PASS | Unchanged: 59 and 146 chars |
| H2s, first 100 words, keyword placement | PASS | 8 H2s; sealed heading now carries "Fake Pokémon packs" |
| Brief: outline, angle, facts | PASS | Outline order unchanged |
| Length | PASS with note | 1,348 words by the script (includes URL words), over the brief's 1,300 because of the review fixes. Accepted |
| Internal links 3+, inbound plan | PASS | 3 out; 2 inbound edits still due at publish |
| Cannibalization | PASS | Unchanged from loop 1 |
| Voice: no em dash, accent, no buy directives | PASS | 0 FAIL; 6 WARNs are eBay "return" wording |
| MDX renders | PASS | Compiles with `@mdx-js/mdx`; `PullQuote` present, no pipe rows |
| Outbound links and sources | PASS | Pokémon Support confirmed by the main session in the in-app browser on 2026-12-14 (not fetched by me; it returned 403 to agents). Other sources re-read in loop 1 |

## Commands run
From `/Users/jonathanpaek/bindergrail.com/bindergrail.com/`.
- `node scripts/check-copy.mjs ../.claude/handoffs/drafts/how-to-tell-if-pokemon-cards-are-fake.mdx`: RESULT PASS, exit 0, 1348 words, 8 headings, 0 FAIL, 6 WARN (return/returns, lines 18, 76, 82).
- `@mdx-js/mdx` compile of the draft: compiled; elements p, a, h2, strong, em, ul, ol, li; `PullQuote` present.
- `ls apps/web/content/blog`: 12 articles, the new slug not among them (not published).
- No build run: no code changed.

## Blockers
None.

## Suggestions (optional)
- Line 37, from my loop 1 S3: the cut edge looks for the same dark layer that some newer fakes copy. Replace `For a closer look without damage, see the cut edge below.` with `The cut edge, described below, shares that blind spot.`

## Publish steps
In the same commit as the article:
1. Copy the draft to `apps/web/content/blog/how-to-tell-if-pokemon-cards-are-fake.mdx` (date is 2026-12-14; change it if the deploy day differs).
2. Apply the two inbound link edits in the loop 1 review ("Inbound link edits").
3. Add the `public/llms.txt` line from the loop 1 review ("Post-publish tasks for seo").

After deploy (seo): keyword-map row to published with date; confirm the URL in the built sitemap with the right `lastModified`; confirm both inbound links in the built pages; set this file to `shipped`; GSC pulls at weeks 2 and 6 (credentials not configured).
