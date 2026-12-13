---
id: 2026-12-11-revamp-cleanup.notes
kind: draft-notes
status: ready
from: blog-writer
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/copy/2026-12-11-revamp-review-pass-1.copy-review.md
  - .claude/handoffs/seo/2026-12-11-revamp-review-pass-1.seo-review.md
  - .claude/handoffs/drafts/shipped/is-grading-pokemon-cards-worth-it.notes.md
---

# Revamp phase 6: blog content cleanup (12 articles)

This pass edited all 12 files in `apps/web/content/blog/` in place, as a refresh authorized by the coordinator's task.

- **Slugs, filenames, canonicals and dates:** unchanged.
- **Sourced figures:** all kept.
- **New factual claims:** none added.
- **`updated`:** not set. This is a copy cleanup, not a content revision. `updated` stays on best-sealed and make-money (2026-07-05) only. If Jonathan wants a fresh dateModified signal, that is his call.

**Commit note:** the main session's commit `fc4d0a2` (16:30, "review pass 1 fixes") picked up four of these files mid-pass: best-sealed, budget, kids and sneakerhead. Their committed content is my final version, so `git status` shows no diff for them. The other eight are modified and uncommitted. I committed nothing.

## Global rules applied

- Every em and en dash is gone. Each was replaced with a period, colon, comma or parentheses. Numeric ranges use "to": "$400 to $500", "Months 1 to 3", "5 to 10 years", "30 to 40%", "$5 to $10".
- Every "buy / buys / buying / grab / pick up" is gone, including descriptive uses, because the checker FAILs them all. Directive purchase lines became data or tradeoff framing ("tends to", "has the edge", "in this framework") or the author's labelled first-person practice ("my own lean as of February 2026", "the rule I use"). "buyer(s)" is kept: it describes the market, not the reader.
- Perishable words are out: "currently", "right now", "today's figure", "this year" without an anchor. Where the old text described a market moment, it now carries the article's own date ("as of January 2026" for collect-2026, "as of February 2026" for evaluate, sneakerhead and modern-vs-vintage).
- Promises of returns are softened in make-money ("It's easier than you think" and "turn their interest into profit" are cut) and modern-vs-vintage ("modern is the better investment right now" is now a labelled lean, and "Almost certainly" became "In my view, likely").
- Anchor text for links to the sealed article no longer repeats the banned "best sealed Pokémon products to hold" pattern. It now reads "tier breakdown of sealed Pokémon products".

## Heading ids (outline and fragment links)

`slugify` drops punctuation, so removing a dash from a heading keeps its id. Only reworded H2s get new ids. I grepped the repo (`apps/web/app`, `components`, `content/blog`, `public/llms.txt`) for `/blog/...#fragment` links and found none, so no internal link breaks. The outline is built from the same MDX, so it updates itself. External deep links to the old fragments, if any exist, will land at the top of the page. H3s carry no id.

**Reworded H2s (old id to new id):**
- best-sealed: `stop-buying-whatever-s-on-the-shelf` to `product-type-matters-as-much-as-the-set`
- best-sealed: `how-to-allocate-3-000-in-sealed-product-today` to `what-a-3-000-sealed-allocation-could-look-like`
- budget: `where-to-actually-buy` to `where-you-source-cards-matters`
- kids: `where-to-actually-buy-and-what-to-avoid` to `where-to-shop-safely-and-what-to-avoid`
- sneakerhead: `tip-1-stop-buying-everything` to `tip-1-stop-chasing-everything`
- sneakerhead: `tip-2-invest-in-a-monitoring-service` to `tip-2-weigh-the-cost-of-a-monitoring-service`
- sneakerhead: `tip-3-stop-shopping-singles-and-graded-cards-at-local-card-shops` to `tip-3-know-why-local-card-shop-singles-cost-more`
- sneakerhead: `bonus-tip-learn-to-talk-the-talk-by-watching-vendor-buying-content` to `bonus-tip-learn-to-talk-the-talk-by-watching-vendors-negotiate`
- collect-2026: `i-am-always-buying-sealed-product-but-not-just-any-sealed-product` to `i-am-always-adding-sealed-product-but-not-just-any-sealed-product`
- evaluate: `step-4-how-does-the-evaluation-change-my-buying-behavior` to `step-4-how-does-the-evaluation-change-my-spending`
- make-money: `it-s-easier-than-you-think-if-you-know-the-modes` to `know-the-modes-before-you-spend`
- make-money: `easy-mode-buy-sealed-pokemon-booster-boxes` to `easy-mode-hold-sealed-pokemon-booster-boxes`
- make-money: `hard-mode-buy-graded-pokemon-cards` to `hard-mode-trade-graded-pokemon-cards`
- make-money: `expert-mode-buy-raw-singles-and-grade-them` to `expert-mode-grade-raw-singles`
- modern-vs-vintage: `the-debate-has-a-clear-answer-with-caveats` to `my-lean-on-the-debate-with-caveats`
- scalpers: `tool-1-since-you-can-t-beat-them-join-them-discord-notification-communities` to `tool-1-discord-notification-communities`
- print-cycles: `the-best-and-worst-times-to-buy` to `the-lowest-cost-and-highest-risk-windows`

Every other H2 is unchanged, apart from a dash removed in some (same id).

## Frontmatter (title chars / description chars, computed with node)

| Article | New title | T | D |
|---|---|---|---|
| best-sealed | Sealed Pokémon products to hold long-term: a tier framework | 59 | 151 |
| budget | How to build a Pokémon card collection on a budget | 50 | 150 |
| kids | Pokémon cards for kids: a no-hype guide for parents | 51 | 150 |
| sneakerhead | Shopping for Pokémon cards like a sneakerhead: three habits | 59 | 153 |
| collect-2026 | How to collect Pokémon cards in 2026: a complete guide | 54 | 159 |
| evaluate | How to evaluate a new Pokémon set before you spend | 50 | 155 |
| make-money | How to make money with Pokémon cards: easy to expert mode | 57 | 160 |
| grading | Is grading Pokémon cards worth it? The break-even test | 54 | 156 (description unchanged) |
| modern-vs-vintage | Modern vs vintage Pokémon investing: risk, supply, liquidity | 60 | 152 |
| scalpers | Three tools that help you beat Pokémon TCG scalpers | 51 | 143 |
| print-cycles | Pokémon print cycles: how reprints move prices over time | 56 | 152 |
| deals | Where to find good Pokémon card deals: a ranked guide | 53 | 156 |

**Keyword tradeoff (for seo):** the kids and sneakerhead primaries both contain "buy" ("how to buy Pokémon cards for kids", "buy Pokémon cards like a sneakerhead"). The checker FAILs "buy" in any title and cannot ack a FAIL. So the titles now use "Pokémon cards for kids" and "Shopping for Pokémon cards like a sneakerhead", and the slugs keep "buy". seo may want to check rankings for those two after deploy. The best-sealed title also drops "best", per voice rule 5.

## Per-article body changes

- **best-sealed:** Recast the opener from "Stop buying..." to a product-type thesis. Replaced "If you only buy one product type... make it booster boxes" with "booster boxes clear the bar most consistently". Added a line saying the tiers compare formats, and that set and amount are the reader's call. The three-box structure is now "one way to structure box holdings". The Pokémon Center ETB timing is now framed as availability, not an instruction. Tier lines lost their "buy them to..." and "hard pass" phrasing. The $3,000 section is now labelled illustrative ("not a shopping list"). "Currently available" became "available at the time", plus one sentence on what would change the split (interpretation, not a fact). 14 dashes removed.
- **budget:** Rewrote every buy verb ("spending at value floors", "paying for individual packs", "spend deliberately"). The sourcing section now gives the reason before the rule: "LGS price singles to cover costs", "eBay favors the seller". Exceptions are now described as "in this framework". The quick reference was rewritten without directives. The grading threshold wording is kept because the grading article cites it. "Right now" removed. 17 dashes removed. 1,482 words (was over 1,500).
- **kids:** Recast the directives ("Buy what a kid will enjoy", "Only buy sealed product...", "Don't buy graded slabs...") as tradeoffs and safe-source statements. "Currently popular" became "popular". No dashes before or after. Outbound links unchanged. It now receives an in-body inbound link from deals.
- **sneakerhead:** Retitled. Four H2s reworded. The Prismatic Evolutions vs Destined Rivals call is now "my own lean as of February 2026". "Current hype cycle" and "right now" removed. Monitor services are framed as "weigh the cost". **New outbound link to deals** (Tip #3): "How Marketplace stacks up against card shows, local stores and online platforms is laid out in [where to find good Pokémon card deals]". 12 dashes removed.
- **collect-2026:** Opening anchored "as of January 2026". Added one line framing the piece as the author's plan, not a prescription. The plan list is now "adding / watching / checking". The PSA 10 skip became the author's own hold-off, and the predicted "massive pullback" became "my expectation... significant pullback". The Charizard rule became "the rule I use". "Prismatic Evolution" typo fixed to "Prismatic Evolutions". **New outbound link to modern-vs-vintage** (PSA section): "How older cards compare with modern ones as a long-term hold is the subject of [modern vs vintage Pokémon investing]". 8 dashes removed.
- **evaluate:** Intro recast ("when prices tend to be lowest", "which formats hold up"). Step 4 is now framed as conviction and spending. "My gut said buy more" became "go deeper". Prismatic demand anchored "as of February 2026". Fixed a structural bug: the sealed-products paragraph sat between list items 4 and 5 and split the numbered list. It now follows item 5. 11 dashes removed.
- **make-money:** Retitled. Four headings reworded. Cut the opener's promise and added "It is not financial advice". "Buy before the peak" became "get in before the peak". The ranked list uses colons. 17 dashes removed.
- **grading:** Sentence-case title and softened PSA wording. See the "Revamp cleanup" section appended to `drafts/shipped/is-grading-pokemon-cards-worth-it.notes.md`, which marks the PSA backlog and price figures as **Jonathan must verify**. CNBC and ICv2 were re-fetched this session and support the attributed wording.
- **modern-vs-vintage:** "Clear answer" became a labelled lean, dated February 2026. The 70/30 allocation is now "one way to read the tradeoffs... a starting framework rather than a rule", with what would move it. The MSRP flip model is presented as "one simple model". 9 dashes removed. It now receives an in-body inbound link from collect-2026.
- **scalpers:** Retitled (was 61 chars). The Tool #1 heading lost its dash clause; "can't beat them, join them" moved into the body. Buy verbs recast. "Very" cut. 5 dashes removed.
- **print-cycles:** Retitled (was 66). Phase copy recast ("funding someone else's exit", "the window long-term holders have used to accumulate"). "Prepare to buy" became "decide in advance what price would justify adding product". "Panic buying" became "panic demand". The closing imperatives ("Buy during saturation. Sell into hype.") became a description of what the cycle tends to reward. "Investment budget" became "Pokémon budget". 14 dashes removed.
- **deals:** Retitled (dropped "Actually" and "(Ranked)" in title case). New description. Three buy verbs recast. **New outbound link to kids** (intro): "It isn't a gift guide either: if you're shopping for a child rather than your own binder, [Pokémon cards for kids: a no-hype guide for parents] covers the simpler retail route." It now receives an in-body inbound link from sneakerhead.

## Data appendix

No figure was added or changed. Every number in the bodies predates this pass, and I did not verify figures in the eleven non-grading articles (out of scope; they were never sourced in a notes file). Changes to number formatting only: ranges written with "to". The grading figures were re-checked against CNBC and ICv2 on 2026-12-11 (URLs in the grading notes).

## WARN justification (acked)

- **"investment / investing / investor(s) / profit(s) / return(s) / when to sell":** keep. These are topic words in the money and market articles: make-money, modern-vs-vintage (keyword "modern vs vintage Pokémon investing"), print-cycles and best-sealed. In kids they are anti-investment framing ("Skip the investment framing"). In grading and budget, "return" describes a quoted grading threshold. None promises returns.
- **"very" (grading, x2: "very different prices") and "easily" (scalpers, "easily forgettable"):** keep. The grading article passed seo review as published, and "easily forgettable" is an idiom.
- **Word count under 900:** kids 770, scalpers 699, deals 691. Not padded: the task forbids new factual claims, and these were short before the pass (wc 813 / 743 / 701). Expanding them needs a refresh brief.

## Open questions

1. **Jonathan:** verify the PSA figures in the grading article (see its notes) or approve the "reported by" framing.
2. **seo:** `public/llms.txt` still lists the old title-case article titles, two of which contain "Buy" (the checker FAILs them, per the copy review). You own that file, so I didn't edit it. The new titles are in the table above.
3. **seo:** keyword-in-title tradeoff for kids and sneakerhead (above).
4. **Jonathan:** decide whether this pass deserves an `updated` date. I left it unset.
5. The unsourced figures in the older articles predate this pass and are unverified: $400 to $500 monthly, 15% discount, 200% gains, 36 packs, PSA pop and price examples, 70/30, 30 to 40%. A future refresh should source them or cut them.
