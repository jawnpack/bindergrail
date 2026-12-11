---
id: keyword-map
kind: keyword-map
status: in-progress
from: seo
to: all
created: 2026-12-11
inputs: []
---

# Keyword map (living file, owned by seo)

One primary keyword per page. A keyword that appears twice is a cannibalization bug.

| Page | Primary keyword | Intent | Secondary | Status | Last reviewed |
|---|---|---|---|---|---|
| /blog/how-to-build-a-pokemon-collection-on-a-budget | build a Pokémon card collection on a budget | informational | Pokémon collection budget; monthly Pokémon card budget; pokemon collection on a budget | published (flagship) | 2026-12-11 (frontmatter only, no SERP check) |
| /blog/how-to-collect-pokemon-cards-in-2026 | how to collect Pokémon cards in 2026 | informational | collect Pokémon cards guide; Mega Evolution era collecting; how to collect pokemon cards | published | 2026-12-11 (frontmatter only) |
| /blog/best-sealed-pokemon-products-to-hold | sealed Pokémon products to hold long-term | decision-support | best sealed Pokémon products to hold (title dropped "best", track it); sealed Pokémon products long term; Pokémon booster box investing; best sealed pokemon products | published | 2026-12-11 (frontmatter only) |
| /blog/how-to-evaluate-a-new-pokemon-set | how to evaluate a new Pokémon set | decision-support | evaluate a Pokémon set before you spend; new Pokémon set review framework | published | 2026-12-11 (frontmatter only) |
| /blog/how-to-make-money-with-pokemon-cards | how to make money with Pokémon cards | informational | Pokémon card investing strategies; make money pokemon cards | published | 2026-12-11 (frontmatter only). Watch: description mentions grading raw singles, near the new grading page |
| /blog/modern-vs-vintage-pokemon-investing | modern vs vintage Pokémon investing | comparison | modern vs vintage pokemon cards; vintage Pokémon cards investing | published | 2026-12-11 (frontmatter only) |
| /blog/understanding-pokemon-print-cycles | Pokémon print cycles | informational | Pokémon reprints and prices; Pokémon set print run; pokemon print cycles | published | 2026-12-11 (frontmatter only) |
| /blog/how-to-buy-pokemon-cards-like-a-sneakerhead | Pokémon cards like a sneakerhead | informational | buy Pokémon cards like a sneakerhead (slug; title dropped the verb, track it); sneakerhead Pokémon cards; Pokémon restock monitor services | published | 2026-12-11 (frontmatter only). Cannibalization risk with the scalpers page (monitor services, restock patterns in both) |
| /blog/three-things-to-beat-pokemon-tcg-scalpers | beat Pokémon TCG scalpers | informational | buy Pokémon TCG at MSRP; Pokémon restock alerts | published | 2026-12-11 (frontmatter only). See risk above |
| /blog/how-to-buy-pokemon-cards-for-kids | Pokémon cards for kids (parents) | informational | how to buy Pokémon cards for kids (slug; title dropped the verb, track it); Pokémon cards gift for kids; Pokémon cards for parents | published | 2026-12-11 (frontmatter only) |
| /blog/where-to-find-good-pokemon-card-deals | where to find good Pokémon card deals | informational | Pokémon card deals; cheap Pokémon cards; where to buy pokemon cards | published | 2026-12-11 (frontmatter only) |
| /blog/is-grading-pokemon-cards-worth-it | is grading Pokémon cards worth it | decision-support | PSA vs CGC Pokémon; Pokémon card grading cost; how long does PSA grading take; is grading pokemon cards worth it; psa vs cgc pokemon | published 2026-12-11 (SEO review PASS, loop 2). Inbound links: from budget (PSA Grading as a Budget Strategy), make-money (Expert Mode) and print-cycles (graded price paragraph) | 2026-12-11. Watch budget and make-money in Search Console for overlap |

Retitle note (2026-12-11, phase 6): all 12 titles and descriptions were rewritten; primaries above now match the new titles. Details, coverage plan and rank-watch list in `seo/2026-12-11-retitle-followup.audit.md`.

Note: all rows above were set from frontmatter and headings only. No SERP read and no Search Console data (credentials missing), so treat primaries as proposals until the first performance pull. Difficulty judgments are not yet recorded.

## Gaps and candidate topics
- A separate "PSA vs CGC Pokémon" page only if the SERP shows distinct intent; for now it is a secondary on the grading page.
- Grading cost and turnaround tracker: volatile data, not started; link to graders instead.

## Rank-watch list (retitled pages, run once Search Console is connected)

Deploy date D. Pull at D+14 and D+42 with `scripts/search-performance.mjs`. Under 100 impressions per page is noise. Compare against the pre-deploy pull if one exists; otherwise the week-2 pull is the baseline and only week 6 vs week 2 is a trend. See the audit file for per-page queries.
