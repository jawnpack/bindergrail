---
id: is-grading-pokemon-cards-worth-it.notes
kind: draft-notes
status: shipped
from: blog-writer
to: seo
created: 2026-12-11
inputs: [briefs/2026-12-11-is-grading-pokemon-cards-worth-it.brief.md, research/2026-12-11-digest.md, reviews/2026-12-11-is-grading-pokemon-cards-worth-it.seo-review.md]
---

# Notes: is-grading-pokemon-cards-worth-it

Draft: `drafts/is-grading-pokemon-cards-worth-it.mdx`. Title 54 chars, description 156 chars, 1,286 words after revision 1 (body, lists included). Tag Advice. No image (brief: "none yet; request").

## Source access this session (2026-12-11)
- PSA: `psacard.com/articles/articleview/15779/...`, the `/en-CA/` variant and `psacard.com/pricing` all returned **403**. No PSA figure is quoted from PSA. PSA fees and waits are attributed to ICv2 "as of Oct. 29, 2026" and the PSA page is linked for live numbers, per the brief's cap.
- CNBC, ICv2, CGC fee page, eBay fee page: opened and read.

## Data appendix
| Claim as written | Value | Source | Retrieved |
|---|---|---|---|
| eBay final value fee, trading cards, no store | 13.25% up to $7,500 | https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822 | 2026-12-11 |
| eBay per-order fee | $0.40 over $10 ($0.30 at or under $10) | same | 2026-12-11 |
| PSA Value reopened | 2026-10-29 | https://icv2.com/articles/news/view/63751/ ; CNBC below | 2026-12-11 |
| PSA Value fee | $39.99 per card (reported) | ICv2 | 2026-12-11 |
| PSA Value per-card maximum insurance value (written "maximum insurance value" since revision 1) | $500 (reported) | ICv2 | 2026-12-11 |
| PSA waits, as of Oct. 29 | Value 90 to 100, Standard 70 to 80, Priority 50 to 60 business days (reported) | ICv2 | 2026-12-11 |
| 90 business days about 18 weeks | 90 / 5 = 18 (ignores holidays) | node -e | 2026-12-11 |
| PSA backlog | 7.2M on 2026-10-20, down from 12.4M in July | https://www.cnbc.com/2026/11/06/card-pokemon-grading-psa-collectors-price.html | 2026-12-11 |
| PSA paused cheaper services | June 2026 | CNBC | 2026-12-11 |
| Charizard label gap | 1999 Base Set, PSA 9 about $3,440 vs CGC 9 about $1,890, eBay, 2026-09-29, per CNBC's PriceCharting review | CNBC | 2026-12-11 |
| CGC 9 as share of PSA 9 | 1890 / 3440 = 54.9%, written "about 55%" | node -e | 2026-12-11 |
| Grading volume share, Aug. 2026 | PSA about 65%, CGC about 28% (GemRate via CNBC) | CNBC | 2026-12-11 |
| CGC Standard | $55, 10 working days, max $3,000 | https://www.cgccards.com/submit/services-fees/cgc-grading/?view=cards | 2026-12-11 |
| CGC Bulk | $17, 150 working days, 25-card minimum, max $500 | same | 2026-12-11 |
| "fee near $40" | rounds PSA Value $39.99 | ICv2 | 2026-12-11 |
| Budget guide 2x threshold; promos left ungraded | as stated in that article | `content/blog/how-to-build-a-pokemon-collection-on-a-budget.mdx` | 2026-12-11 |
| Worked example inputs: raw $60, PSA 10 $250, PSA 9 $70, 40% odds of 10, $10 shipping/insurance share, 10% wait haircut, "last 90 days" comp window | Illustrative assumptions, labelled as such in the draft | none (hypothetical) | n/a |
| Worked example outputs: $51.65, $216.47, $60.32, $122.78, $49.99, $21.14, 26.5%, −$41.32 on a 9, $8.83 and 33.7% after haircut | Computed | `node -e`: net = p × (1 − 0.1325) − 0.40; EV = 0.4·n10 + 0.6·n9; break-even q = (cost + nraw − n9) / (n10 − n9) | 2026-12-11 |

## Brief items used and not used
- Used: backlog, pause and reopen, 20-day cut implied by the reported waits (the "cut by 20 days" wording itself not repeated, to avoid stacking a second unverified number), market share, Charizard example, contested premium (stated as contested, not quantified).
- Not used: PSA's Canadian figures (80 to 90 / 60 to 70 days, Value $56.99). Page 403; mentioned only that PSA has regional pages.
- Not used: Gut Check link (optional). Site-map says arcade tables are not live, so the game may run on empty fallbacks. Add later if Jonathan confirms it works on prod.

## Open questions
1. PSA pricing and turnaround are second-hand (ICv2). Jonathan or seo should open the PSA page in a browser and confirm $39.99, $500 and the day ranges before publish, or confirm the "reported by ICv2" framing is acceptable.
2. Backlog peaks conflict: CNBC 12.4M (July) vs ICv2 about 14M (June). Draft uses CNBC only.
3. Resolved in revision 1: Step 2 now says "any upcharge when a card's value exceeds your tier's limit", per seo blocker 2, with ICv2's exact term "maximum insurance value". No upcharge amount is claimed.
4. Market: draft assumes US prices (eBay US, CGC US, PSA US via ICv2). Digest asked Jonathan to confirm.
5. CGC fee page shows no effective date; quoted as "as of December 11, 2026" (retrieval date).
6. Keyword map has no primary keywords yet; seo should register "is grading Pokémon cards worth it" for this page and check cannibalization with the budget and make-money articles.
7. Self-check asks for a 10 percent cut; achieved about 5 percent (1,366 to 1,293 words) without losing sourced content. seo may push for more.

## Revision log

### Revision 1 (2026-12-11, seo review loop 1, verdict REVISE)
Blockers, applied exactly:
- **B1 (pipe tables):** both tables replaced with the reviewer's bullet lists, values unchanged. One addition: a run-in label (`**The inputs:**`, `**The results:**`) before each list. Without a paragraph between them, two adjacent `-` lists separated by a blank line merge into one list in Markdown. Verified by compiling the body with the repo's `@mdx-js/mdx`: 2 `ul`, 1 `ol`, no `table`, no `| Input` text.
- **B2 (line 19 and line 92 wording):** Step 2 sentence replaced word for word with the reviewer's text; "any value upcharge" in question 4 replaced with "any upcharge for cards above the tier's value limit". Appendix row and open question 3 updated.

Suggestions:
- **S1 accepted:** first sentence now opens with the exact query ("Is grading Pokémon cards worth it? Only when..."). Keyword now in the first 100 words.
- **S2 declined:** my instructions require the closing section to be "How to decide", and the keyword already sits in the title, description and first sentence. A third verbatim repeat in an H2 reads as stuffing. Easy to flip if seo still wants it.
- **S3 kept as open question, link retained:** the PSA announcement link stays (it is the primary source and the text points readers to it for live figures). Jonathan should open it in a browser before publish (open question 1). If it is dead, drop the link and keep ICv2.
- **S4 deferred:** no hero image; request from frontend-design after publish. Not blocking.
- **S5 accepted:** "Modern cards face the most risk here" now "Modern cards can face more risk here", matching the hedged source.

Not done this loop (by design): the three inbound link edits to published articles. The review schedules them for after PASS and publish, and drafts must not touch `content/blog/` before then.

Self-check after revision: 0 em/en/spaced dashes; 0 "Pokemon" outside URLs; 0 purchase verbs; 0 stale-time words; title 54; description 156; 1,286 words; 4 internal links, all slugs exist; every number in the body appears in the appendix (unchanged set).

## Revamp cleanup (2026-12-11, blog-writer, phase 6): JONATHAN MUST VERIFY

The PSA backlog, fee and turnaround figures are still second-hand. They stay in the article only as attributed reports, never as Binder Grail's own facts. **Jonathan: open PSA's pages in a browser and confirm, or approve the "reported by" framing, before relying on them.**

Re-checked this session (2026-12-11, WebFetch):
- CNBC (https://www.cnbc.com/2026/11/06/card-pokemon-grading-psa-collectors-price.html): "PSA reported a backlog of 7.2 million items on Oct. 20, down from 12.4 million in July." Also says PSA "suspended cheaper submission services in June". The Charizard figures ($3,440 PSA 9 and $1,890 CGC 9, Sept. 29) and GemRate shares (65% and 28%, August) match.
- ICv2 (https://icv2.com/articles/news/view/63751/, Oct. 29, 2026): Value $39.99 per card, $500 max insurance value, 90 to 100 business days. Standard 70 to 80, Priority 50 to 60.
- PSA's own pages: not retried. They returned 403 in the original drafting session.

Wording softened to what the sources support:
- "The waits are real. CNBC reported that PSA's backlog stood at 7.2 million..." became "Reported waits have been long. CNBC reported that PSA put its own backlog at 7.2 million..." (CNBC attributes the number to PSA).
- "after PSA paused its cheaper services in June" became "and that PSA suspended its cheaper services in June" (CNBC's claim, stated as CNBC's).
- "ICv2 reported estimates of" became "ICv2 reported PSA's estimates of".
- "a fee near $40" (unattributed) became "a grading fee near the $39.99 ICv2 reported for PSA's Value tier".
- "for today's figure" became "for live figures". Question 4 "today?" became "on the day you submit?".
- Title changed to sentence case: "Is grading Pokémon cards worth it? The break-even test" (54 chars).

Still open:
1. The sources disagree on the timeline. ICv2 says PSA closed Value in May 2026 and puts the backlog at "14 million cards in June 2026". CNBC gives 12.4 million in July and dates the suspension to June. The article cites CNBC only, with attribution.
2. ICv2 also gives prices for Standard ($59.99) and Priority ($79.99). The article doesn't use them.
