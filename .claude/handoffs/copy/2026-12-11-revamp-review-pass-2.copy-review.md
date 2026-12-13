---
id: 2026-12-11-revamp-review-pass-2.copy-review
kind: copy-review
status: ready
from: copywriter
to: main session (then blog-writer, seo, frontend-design)
created: 2026-12-11
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-review-pass-1.copy-review.md
  - .claude/handoffs/drafts/shipped/2026-12-11-revamp-cleanup.notes.md
  - .claude/handoffs/reviews (design pass 2 ledger entry)
---

# Copy review, revamp phase 6, pass 2

**Method.** Rendered HTML fetched from the dev server (localhost:3000) and reduced to title, description, robots, headings, buttons, links and visible text for: `/`, `/blog`, all 12 articles, `/pocket-money`, `/origins`, `/about`, `/upgrade`, `/arcade`, `/arcade/table-talk`, `/arcade/gut-check`, `/arcade/gut-check/practice`, `/arcade/comp-check`, `/login`, `/signup`, root 404, `/blog/<missing>` 404, nav and footer on every page. `/newsletter` and `/newsletter/<id>` still return **500 in dev**, so the archive was reviewed from source. Edits are exact-match string replacements; no classNames, props or structure touched.

**Verdict.** The page copy holds. No dashes, no unaccented Pokémon, no buying directives, premium is a waitlist everywhere, cadence is weekly only, unlaunched games use "coming". The new design-pass slots ("Latest" 6/10, hidden "No." 3/6) are fine. The section marks are marks. Remaining problems are mostly in the **articles** (title-case headings, deks that repeat titles, a few headings that no longer match the rewritten bodies), which belong to blog-writer.

## Button-label rule (defined and applied)

One verb per destination, verb first:

| Destination | Verb | Primary button | Quiet / text link |
|---|---|---|---|
| Common Rare newsletter | Subscribe | "Subscribe free" (forms), "Subscribe to Common Rare" (band links where the H2 does not name it) | "Read Common Rare →" only when the link goes to reading issues |
| Binder Grail account (`/signup`) | Sign up | "Sign up free" (nav) | "Sign up" (footer), "Sign in" |
| Pocket Money | Start tracking | "Start tracking free" | "Returning? Sign in", "See how it works →" |
| Origins, Premium (pre-launch) | Join | "Join the waitlist" | none |
| Games | Play / Preview | "Play free →" (featured), "Play →" (live rows) | "Preview →" (coming rows) |
| Guides | Read | "Read the guides" | "All guides →" |

**Nav CTA.** "Sign up free" stays. It is short, it names the outcome (an account, which /signup explains as archive access), and it does not collide with "Subscribe", which is reserved for the newsletter.

## Findings fixed (old to new)

| # | Rendered on | File | Old | New | Why |
|---|---|---|---|---|---|
| 1 | `/` index block 2, beside a "Weekly" badge | `app/(public)/(home)/page.tsx:146` | The {cadence} newsletter from the author of these guides. Free. | A newsletter from the author of these guides. Free. (51/90) | "Weekly" appeared five times on the home page; this one sat next to the badge that says it. Cadence constant still used on the page (hero lead, badge, band H2). |
| 2 | `/pocket-money` hero button | `components/pocket-money/ProductStatement.tsx:25` | Create your free account | Start tracking free (19/24) | Three labels for one destination (home "Start tracking free", hero "Create your free account", FAQ "Start budgeting free"). Rule above. |
| 3 | `/pocket-money` FAQ aside | `app/(public)/pocket-money/page.tsx:127` | Start budgeting free | Start tracking free (19/24) | Same |
| 4 | Coming-soon panel on Gut Check, practice, Comp Check | `components/games/ComingSoonPanel.tsx:11` | Not live yet. It is still in development. | Still in development. (21/60) | Followed a "Coming" badge, a "coming soon" H2 and a "Coming soon:" lead. Four status statements in a row became three. |
| 5 | `/arcade/table-talk` How to play, step 3 | `app/arcade/table-talk/page.tsx:24` | Take the deal or walk away, but don't get thrown out. | Take the deal or walk away before the vendor loses patience. (60/70) | "Thrown out" still appeared five times on the page after pass 1. Matches the Games table one-liner and llms.txt ("loses patience"). |
| 6 | Table Talk title screen, scoring line | `components/games/table-talk/TableTalkIntro.tsx:15` | Your score is the money you save before you're thrown out. | Your score is the total you save off asking prices in one run. (62/90) | Same, and matches the Scoring section. The intro line and About keep one "thrown out" each as the game's stakes. |

## Table Talk status: consistent

Launched and playable everywhere it is named: Games table ("Quick play", "New", "Unlimited", "Play →"), `/arcade` lead and meta ("haggle in Table Talk"), its own page (indexable, "Free, unlimited runs"), "More games" lists ("New"), and `llms.txt` ("An endless card-show haggling game"). Nothing calls it coming. `lib/arcade/config.ts` has `launched: true`. The one stale source is `revamp-decisions.md` decision 3, which still lists Table Talk as unlaunched (coordinator file; see Open items).

## Checked and judged fine (no change)

- Hub hero, index, Pocket Money band, Cardboard Flip band, Common Rare band; About; Upgrade ("Not on sale yet", "Join the waitlist"); Origins ("In development / Waitlist only / No launch date"); auth screens; 404 copy. On voice, one family, distinct per section (hub plain, journal analytical, Pocket Money product-spec, games playful but not arcade-era).
- No arcade-voice leftovers in rendered pages (no cabinet, token, leaderboard or streak claims as if live; "Leaderboards" and "Tokens" rows say "Coming soon").
- Home hero "Read the guides" plus "Read Common Rare →": both are reading links, so "Read" twice is honest; left.
- WARN "returns" on home and Pocket Money refer to product returns logged in the app. Kept.

## Open items

**blog-writer** (content/blog is yours; nothing edited)
1. **Title-case H2s in 10 of 12 articles** (kids and deals are sentence case). Examples: "The Hobby Rewards Discipline More Than It Rewards Money", "Product Type Matters as Much as the Set", "Tip #1: Stop Chasing Everything". Sentence case is the house heading rule, and the H1s are now sentence case, so the mismatch shows on every page.
2. **Headings that no longer match the body after the rewrite:**
   - budget, "The Foundation: One Set, One Ratio": the section never mentions one set.
   - budget, quick reference: "Maintain a 1:2 ratio" then "$1.50 to $2" (1:1.5 to 1:2).
   - print-cycles, "The Real Reason Most Investors Lose Money": the body says "collectors", and the claim is unsourced.
   - modern-vs-vintage, "The Final Verdict" after the opener was relabelled "My Lean… With Caveats". Also "Who Should Be in Each Market" reads as advice.
   - make-money, "Easy Mode: Hold Sealed Pokémon Booster Boxes" ("Hold" as a directive). Title says "easy to expert mode" but the list also has "Avoid-at-All-Costs".
   - collect-2026, title "a complete guide": the piece is a 4-minute personal plan ("my plan, not a prescription"). "Complete" overclaims.
   - scalpers, "Three tools": Tool #2 ("Stake Out Your Local Big Box Store…") and #3 ("Hunt for Deals on Online Stores") are habits, not tools.
   - sneakerhead, title "three habits" while the headings say "Tip #1 to #3" plus "Bonus Tip".
   - best-sealed, "S-Tier: The Foundation of Any Sealed Portfolio" ("portfolio" drift).
3. **Deks that repeat the title** on `/blog` and directly under the H1: grading ("Is grading Pokémon cards worth it? A break-even formula…", and the first paragraph opens with the same question, so the reader sees it three times), kids ("A no-hype guide for parents…"), modern-vs-vintage ("Modern vs vintage Pokémon investing:…"). As search snippets these waste the first words. The grading dek also reads oddly: "all-in cost, wait, expected grade" ("wait," parses as an interjection; "the wait" fixes it).
4. **Oxford comma is inconsistent across the 12 descriptions**: missing in grading, budget, deals, best-sealed, make-money, collect-2026; present in modern-vs-vintage, sneakerhead, scalpers, print-cycles, evaluate. sneakerhead's list also mixes an imperative ("skip products…") with noun clauses.
5. **Term clash:** the budget article says Pocket Money splits cash into "buckets"; the product page and app say "stashes".
6. Opening voice drift: sneakerhead ("Let's rip into it", "scalpers who care more about making a dollar than being decent people") and scalpers ("Since you can't beat them, join them") are louder than the rest of the journal. Worth a pass when those pieces are refreshed.

**seo** (still open from pass 1)
7. Root and blog 404s render the home default title "Binder Grail: Pokémon TCG market analysis and free tools". Proposed: "Page not found". Also the root default reads "market analysis and free tools" while the home title reads "tools and market analysis"; pick one order.
8. `/newsletter` description still says "collecting strategy for budget-minded collectors". Proposed (148): "Every issue of Common Rare in one place: market moves and a plain take on every new Pokémon TCG product. Free to read with a Binder Grail account."
9. Table Talk meta description and JSON-LD still end "before you get thrown out". Suggest "before the vendor loses patience" to match the page, the table and llms.txt.

**frontend-design** (props or structure)
10. Home and About index pass `StatusBadge status="new"` for Games; the Cardboard Flip has been live since October ("live" is the honest badge). Open from pass 1.
11. Article meta still reads "Updated: Updated Jul 2026" (best-sealed, make-money). Open from pass 1.
12. `/arcade/table-talk` lists the three vendors twice (title screen and "The vendors" section), with slightly different lines ("Chatty, loves the hobby." vs "Loves the hobby."). Consider dropping the second list or pointing both at one source.
13. Gut Check pages render a present-tense "How to play" block above the future-tense "How it will work". On an unlaunched game the first block can go, or take "How it will play".

**main session / coordinator**
14. `revamp-decisions.md` decision 3 still names Table Talk as unlaunched. The site treats it as launched (`launched: true`). Update the decision or the config.
15. `/newsletter` and `/newsletter/<id>` return HTTP 500 in dev (open since pass 1).

**Jonathan**
16. About bio paragraph 4 (pass 1, finding 8) is still my wording in your voice. Confirm or reword.

## Self-check

- **apps/web**: `node scripts/check-copy.mjs` over 215 files (every `.ts/.tsx/.txt` in `apps/web/{app,components,lib}` plus `public/llms.txt`): **3 FAIL, 11 WARN** (pass 1: 5 FAIL, 9 WARN). FAILs are all false positives: `lib/blog-images.ts:17,23,27`, image file paths containing "pokemon". The two llms.txt FAILs are gone (seo retitled). WARNs: product "returns" (home, Pocket Money page and content, a beehiiv test fixture), `journal/text.ts:12,19` "return" (the JavaScript keyword, not visible text), vendor dialogue "really" (Table Talk data), and llms.txt "returns" (product returns) and "investing" x2 (the modern-vs-vintage article title). All kept.
- **12 articles**: without acks, **0 FAIL, 39 WARN**. With blog-writer's ack list (`--ack investing,investment,investments,investor,investors,profit,profits,return,returns,very,easily,"when to sell"`): **0 FAIL, 3 WARN, RESULT PASS**. The three are word counts under 900 (deals 691, scalpers 699, kids 770), justified in blog-writer's notes.
- **Changed files (6)**: RESULT PASS, 0 FAIL, 2 WARN (product "returns", kept).
- Slot counts (node): 51/90, 19/24, 19/24, 21/60, 60/70, 62/90. All within limits.
- Rendered spot check after edits: `/`, `/pocket-money`, `/arcade/table-talk`, `/arcade/gut-check` show the new strings. The Table Talk scoring line is in a client component and was verified in source.
