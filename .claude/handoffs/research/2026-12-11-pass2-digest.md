---
id: 2026-12-11-pass2-digest
kind: digest
status: ready
from: news-researcher
to: main-session
created: 2026-12-11
inputs: [seo/keyword-map.md, research/2026-12-11-digest.md]
---

# Research digest, 2026-12-11 (pass 2)

## Performance of existing pages
Source: NOT AVAILABLE (credentials missing, see `seo/ANALYTICS-SETUP.md`).
Ran `node bindergrail.com/scripts/search-performance.mjs --days 28` from the git root. Output: "Cannot run: No service-account credentials found" plus setup steps. Nothing written to `research/performance/`. Not retried. No winners, underperformers or dead-weight pages can be named. Demand claims rest on SERP reading, unquantified.

## News and signals (dated, sourced)
All retrieved 2026-12-11.

| Date | Signal | Source (URL) | Confidence | Evergreen question it raises |
|---|---|---|---|---|
| 2026-08-28 | Fact (reported): sealed Pokémon prices eased after summer. Chaos Rising (released 2026-05-22) booster display about $240 to $250 at release, about $200 recent, MSRP $161.64. Pitch Black (2026-07-17) about $230 to $240, then $180 to $185. ETBs about $90, then $65 to $69, MSRP $49.99. | https://icv2.com/print/article/63244 | Medium (one outlet, eBay data) | Does a sealed premium over MSRP last, and what should a long hold depend on? Refresh of `best-sealed-pokemon-products-to-hold` |
| 2026-09-17 | Fact (reported): 30th Celebration released 2026-09-16; ETB sold just over $300 on eBay vs $49.99 MSRP; GameStop preorder $169.99. A StockX listing gives a conflicting 2 Oct date, so the release date has a conflict to resolve before use. | https://icv2.com/articles/news/view/63400/pokemon-tcg-30th-celebration-secondary-market-numbers-wild-post-release | Medium | Same, plus why high prices attract tampering |
| 2026-12 | Official December products: 30th Celebration ex Tin (Dec 4), Mega Greninja ex League Battle Deck (Dec 11). No prices. | https://www.pokemon.com/us/news/check-out-every-pokemon-tcg-product-release-for-december-2026 | High | None new |
| 2026-08 to 2026-09 | Retailer guides on resealed and fake sealed product (Delightful TCG 2026-08-13, Geeky Domain 2026-09-08). Collector and retailer guidance, not primary. | URLs in the brief | Medium on individual checks, low on conclusiveness claims | How can I tell if a sealed Pokémon product has been resealed? New brief |
| 2026 (undated) | Japanese outlet headline about re-shrink-wrapped boxes in Japan. Body not retrievable. Lead only. | https://automaton-media.com/en/?p=53629 | Low | Used as a lead only |
| 2026-01 and 2026-11-06 | Japanese pack price rises (180 to 200 yen from May 2026, to 230 yen from May 2027). Search summaries, not opened. No confirmed US ETB or box MSRP change. A Kotaku claim of $4.49 per US pack is undated. | search summaries | Low | None used for US figures |

## Search trend signals
| Query / topic | Evidence (source, window) | Intent | Existing page? |
|---|---|---|---|
| "how to tell if a Pokémon booster box is resealed", "resealed Pokémon packs" | SERP read 2026-12-11: retailer blogs, SNKRDUNK, a forum thread. No neutral explainer. Unquantified | Informational | No full page. Brief mentions in `best-sealed-pokemon-products-to-hold` and `how-to-buy-pokemon-cards-for-kids` |
| "how to tell if a Pokémon card is fake" | SERP read: crowded with SI, Wargamer, ONE Esports, Shopgoodwill, Yahoo | Informational | None. Not pursued (see rejected) |
| "best sealed Pokémon products to hold" | Not read this pass. Owned keyword | Decision-support | Yes, refresh brief |

## Briefs produced
1. `briefs/2026-12-11-best-sealed-pokemon-products-to-hold.brief.md` (mode: refresh, rank 1: fixes directives, em dashes, stale Scarlet and Violet framing)
2. `briefs/2026-12-11-how-to-tell-if-sealed-pokemon-products-are-resealed.brief.md` (mode: new, rank 2)

## Rejected angles (and why)
- **How to tell if a Pokémon single card is fake.** Crowded SERP of large outlets, we have no differentiator, and no primary source. Revisit only with images and a sourced method.
- **Premium over MSRP on sealed as a stand-alone price-trend article.** Fails filter 4 and 1 in practice (reads as a price call, perishable). Folded into the refresh as a dated example.
- **Pokémon Center ETB buying guide.** Fails filter 4 (the honest answer is "buy this").
- **Japanese vs English pack price increases.** Search summaries only, not US, perishable.
- **30th Celebration and December product release news.** Pure news, no enduring question beyond print cycles.

## Suggestions for seo (not edits)
- Refresh brief proposes a new title; confirm and keep the owned primary keyword.
- Add the new slug to `keyword-map.md` with primary "how to tell if a Pokémon booster box is resealed". Cannibalization risk with `best-sealed-pokemon-products-to-hold` is low.
- Run a SERP read of "best sealed Pokémon products to hold" before the title change.

## Open questions for Jonathan
- Set up GSC and GA4 (`seo/ANALYTICS-SETUP.md`). Every brief still rests on SERP reading.
- Does the refresh brief's removal of the $3,000 allocation and tier list match intent? It cuts about a third of the article.
- Confirm US as the target market (carried from pass 1).
