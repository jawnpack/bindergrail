---
id: 2026-12-11-revamp-review-pass-3.copy-review
kind: copy-review
status: ready
from: copywriter
to: main session (then blog-writer, seo)
created: 2026-12-12
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-review-pass-2.copy-review.md
  - .claude/handoffs/drafts/shipped/2026-12-11-pass-3-blog.notes.md
  - .claude/handoffs/specs/2026-12-11-revamp-review-pass-3.design-spec.md
---

# Copy review, revamp phase 6, pass 3 (final)

**Method.** I fetched the rendered HTML from the dev server (localhost:3000) and reduced it to the title, description, robots, headings, buttons, links and visible text. Pages covered: `/`, `/blog`, all 12 articles (headings and openers skimmed, bodies read for directive language), `/pocket-money`, `/origins`, `/about`, `/upgrade`, `/arcade`, `/arcade/table-talk`, `/arcade/gut-check`, `/arcade/gut-check/practice`, `/arcade/comp-check`, `/login`, `/signup`, the root and blog 404s, nav and footer on every page, and `/games/thecardboardflip`. The Flip start screens, cut scene and tutorial are rendered by JS, so I read them in source (`public/games/thecardboardflip/js/intro.js`). `/newsletter` still returns 500 in dev. I took headless screenshots at 1440 of `/pocket-money` and modern-vs-vintage to look for the one-word last lines. All edits are exact-match string replacements. I touched no structure, classNames or props.

**Verdict.** The pages are ready to ship. I found no dashes or unaccented "Pokemon" in any rendered text. The button rule holds on every surface. Premium is a waitlist everywhere, cadence is weekly only, and unlaunched games use "coming". Each section keeps its own voice inside one family: the hub is plain, the journal analytical, Pocket Money reads like a product spec and the games are playful without sounding arcade-era. A few directive-leaning sentences remain in older articles. I fixed two clean ones and list the rest below.

## Fixes (old to new)

| # | Rendered on | File:line | Old | New | Why |
|---|---|---|---|---|---|
| 1 | `/pocket-money` How it works, step 01 | `components/pocket-money/content.ts:58` | …has its own password sign-in. | …has its own password sign-in. (79 chars) | Design pass 3 flagged it: "sign-in." sat alone on the last line at 768 and 1440, and I confirmed it at 1440. The no-break space is the smallest copy fix. Verified in the rendered HTML (bytes C2 A0). |
| 2 | `/about` bio, paragraph 4 | `app/(public)/about/page.tsx:44` | …I show the data and the tradeoffs, and the call stays yours. (114) | …I show the data and the tradeoffs. You decide. (101) | Jon's voice in paragraphs 1 to 3 is short and declarative. "The call stays yours" was the one writerly turn. It also echoed "make your own call" at the end of paragraph 3. **Jonathan to confirm** (open since pass 1). |
| 3 | collect-2026 body | `content/blog/how-to-collect-pokemon-cards-in-2026.mdx:40` | So don't deny yourself the thrill of owning your favorite cards. | So I don't deny myself the thrill of owning my favorite cards. | It was a spending directive aimed at the reader. It now matches the article's first person ("my plan, not a prescription") and the next sentence ("The tradeoff I make…"). The fact is unchanged. |
| 4 | make-money, Easy mode | `content/blog/how-to-make-money-with-pokemon-cards.mdx:28` | For anyone new to Pokémon card investing, sealed booster boxes are the lowest-complexity starting point: … | Of the four modes, sealed booster boxes carry the lowest complexity for someone new to Pokémon card investing: … | The old line was a "start here" recommendation. The new one compares the four modes on complexity, which is the article's stated measure. The fact is unchanged. Blog-writer flagged it in the pass-3 notes. |

## One-word last lines

- **Pocket Money step 01**: fixed (above).
- **modern-vs-vintage**: the design spec names "one paragraph" but not which one. At 1440 every paragraph ends on two or more words ("single announcement.", "from modern.", "comes in."). My headless captures at 375 clipped the column, so I could not identify the paragraph at narrow widths. I did not add a no-break space by guess. **frontend-design**: name the paragraph and width, and I will make it a one-character edit (or blog-writer can, since it is in `content/blog`).

## Button-label rule (pass 2): holds

Checked on every rendered page:
- **Common Rare**: "Subscribe free" (article form, home form), "Subscribe to Common Rare" (home and About bands), "Read Common Rare →" (home hero, Games "Between games").
- **Account**: "Sign up free" (nav), "Sign up" (footer), "Sign in" (signup quiet link).
- **Pocket Money**: "Start tracking free" in the hero, FAQ aside and FAQ end. "Returning? Sign in" and "See how it works →" are the quiet links.
- **Waitlists**: "Join the waitlist" on Origins and Upgrade.
- **Games**: "Play free →" (home band), "Play →" (live rows), "Preview →" (coming rows), "Play The Cardboard Flip while you wait →" (coming panels).
- **Guides**: "Read the guides" (hero, 404) and "All guides →".

Labels outside the rule are fine as written: 404 "Go home", Upgrade "Go to your account →", auth "Send magic link", Table Talk "Start haggling →", and the in-game Flip labels (HOW TO PLAY, JUMP RIGHT IN, NEXT DAY, PLAY AGAIN).

## Directive buying language still in article bodies (not fixed: a framework rule, a labelled lean, or more than a small wording change)

| File:line | Sentence | Call |
|---|---|---|
| `how-to-build-a-pokemon-collection-on-a-budget.mdx:39` | "for every $1 you spend on raw singles, hold at least $1.50 to $2 worth of sealed product." | The article's core ratio rule. It is an allocation rule, not a product pick. Kept, but blog-writer could frame it as "the rule I use" in a refresh. |
| same:41 | "Sealed product, specifically booster boxes, Pokémon Center ETBs, and select premium collections… is your Fort Knox." | Names specific formats as "yours". Refresh brief: tie it to the tier article's criteria instead. |
| same:84, 85 | "hold $1.50 to $2 in sealed product"; "Source singles face-to-face" | Quick-reference imperatives about the ratio and channels. Kept with the rule above. |
| `best-sealed-pokemon-products-to-hold.mdx:88` | "…you stop being a shelf shopper and start building a position." | Investment framing ("position") rather than a buy call. Worth softening in a refresh. |
| `understanding-pokemon-print-cycles.mdx:59` | "One practical rule for capital management: keep 30 to 40% of your Pokémon budget liquid at all times." | Labelled as one rule, and it argues for holding back spending. Kept. The "capital management" tone is money-advice adjacent. |
| `modern-vs-vintage-pokemon-investing.mdx:53` | "One simple model…: flip modern product acquired at MSRP… and roll a portion of those profits into vintage cards…" | Labelled as a model. It is the most advice-like passage left on the site. Refresh brief. |
| `how-to-make-money-with-pokemon-cards.mdx:50, 61` | "Avoid-at-all-costs mode"; "Flipping raw singles: avoid." | A "do not" rather than a buy call, and part of the labelled ranking. Kept. |
| `how-to-buy-pokemon-cards-for-kids.mdx:9, 23` | "…that means sealed booster packs or an Elite Trainer Box…"; H2 "Booster packs and Elite Trainer Boxes over single cards" | A gift guide whose reasoning (dollar-for-fun, scam risk) is in the body. Format guidance for a non-collector, not an investment call. Kept. |
| `how-to-collect-pokemon-cards-in-2026.mdx:52` | "If you do want a PSA 10, the rule I use is to stay with the Charizards, the Pikachus, the Umbreons…" | Labelled as Jon's rule. Kept. |

## Consistency sweep

- Premium is a waitlist on every surface ("Not on sale yet", footer "Premium waitlist"). Origins says "In development / Waitlist only / No launch date". Pocket Money promises appear verbatim (free forever, no bank linking, no ads, your data is yours). Games: "Earned by playing, never sold" and "Never pay to play".
- The cadence is "weekly" only. Nothing says "twice weekly".
- `revamp-decisions.md` decision 3 now lists Table Talk as launched, which matches the site (closes pass-2 item 14).
- Pass-2 design items 10 to 13 are closed in the render: the Games badge reads "live", the Table Talk vendors appear once, and Gut Check shows only "How it will work".

## Open items

**seo** (metadata is yours; strings proposed)
1. The root and blog 404s still render the default title "Binder Grail: Pokémon TCG market analysis and free tools". Proposed: "Page not found". The root default order ("market analysis and free tools") also still differs from the home title ("tools and market analysis").
2. The Table Talk meta description still ends "before you get thrown out" (`app/arcade/table-talk/page.tsx` metadata). The page, table and llms.txt say "before the vendor loses patience".
3. The Cardboard Flip description (`public/games/thecardboardflip/index.html` meta) is missing the Oxford comma and says "trade sealed trading card product". Proposed (150 chars): "A free 30-day flipping challenge in your browser. Start with $1,500, read the rumors, trade sealed product, and open your own card shop."
4. `/newsletter` description: proposal from pass 2 still open.

**blog-writer**
5. The directive-leaning sentences in the table above (refresh brief).
6. The modern-vs-vintage one-word line, once design names the paragraph.

**Cardboard Flip source (tcgscalper repo), low priority**
7. "▶ Replay intro & tutorial" (`js/intro.js:388`) uses "&" in a label. "Replay intro and tutorial" if the source is touched. The tutorial's "Sat & Sun" is in-game shorthand and can stay. The game's "Buy low. Sell high." is a character line about the game's own market, not a reader directive.

**main session**
8. `/newsletter` and `/newsletter/<id>` still return 500 in dev, so I reviewed them only from source in earlier passes. Check them on the preview deploy.

**Jonathan**
9. Confirm About bio paragraph 4: "Everything here assumes a real budget and a real life. I show the data and the tradeoffs. You decide."

## Self-check

- **apps/web** (216 files: every `.ts/.tsx/.txt` in `app`, `components` and `lib`, plus `public/llms.txt`): **3 FAIL, 10 WARN** (pass 2: 3 FAIL, 11 WARN). All 3 FAILs are false positives: image file paths in `lib/blog-images.ts:17,23,27`. The WARNs are product "returns" (home, Pocket Money page and content, a beehiiv test fixture), the JavaScript keyword `return` in `journal/text.ts:12,19`, vendor dialogue "really" in Table Talk data, and llms.txt "returns" and "investing" (an article title). All kept.
- **12 articles**: without acks, **0 FAIL, 37 WARN**. With the pass-2 ack list, **0 FAIL, 3 WARN, RESULT PASS**. The 3 WARNs are word counts under 900 (kids 812, scalpers 732, deals 691), which blog-writer justified.
- **Changed files (4)**, with acks: RESULT PASS.
- **Rendered text scan** over every fetched page: 0 em or en dashes, 0 spaced hyphens, 0 unaccented "Pokemon".
- **Slot counts (node):** 79 (PM step body), 101 (bio paragraph), 62 and 159 (article sentences). No slot limit applies beyond the existing layouts.
- **Rendered after the edits:** `/about` shows "You decide." and `/pocket-money` serves "password sign-in".
