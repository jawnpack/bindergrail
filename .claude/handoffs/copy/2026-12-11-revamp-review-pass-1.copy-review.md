---
id: 2026-12-11-revamp-review-pass-1.copy-review
kind: copy-review
status: ready
from: copywriter
to: main session (then seo, frontend-design, blog-writer)
created: 2026-12-11
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-a.copy-deck.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-b.copy-deck.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-c.copy-deck.md
  - .claude/handoffs/specs/2026-12-11-cardboard-flip-restyle.note.md
---

# Copy review, revamp phase 6, pass 1

**Method.** I fetched the rendered HTML from the shared dev server (curl, localhost:3000) and extracted the title, meta description, OG, robots, alt text, aria-labels and visible text for: `/`, `/blog`, six articles (`how-to-build-a-pokemon-collection-on-a-budget`, `is-grading-pokemon-cards-worth-it`, `understanding-pokemon-print-cycles`, `how-to-buy-pokemon-cards-for-kids`, `where-to-find-good-pokemon-card-deals`, `best-sealed-pokemon-products-to-hold`), `/pocket-money`, `/origins`, `/about`, `/upgrade`, `/arcade`, `/arcade/gut-check`, `/arcade/gut-check/practice`, `/arcade/table-talk`, `/arcade/comp-check`, `/login`, `/signup`, two 404s (root and `/blog/<missing>`), plus the nav and footer on every page. `/newsletter` returned **500 in dev** twice (no error text in the payload), so I reviewed its strings from source. `/account` is auth-gated and cannot be signed in to locally, so I reviewed it from source too. The Cardboard Flip is client-rendered, so I reviewed it from `index.html` and `js/*.js`. Edits are strings only, made as exact-match replacements. No classNames, props or structure were touched.

**Verdict.** The revamp copy holds up. It is bold, the family line runs through every surface, there are no dashes in the page copy, Pokémon is always accented, premium is called a waitlist everywhere, the cadence is weekly only, and unlaunched games use "coming" tense. The problems were repetition between neighbouring slots, one promise line that had split into two wordings, three bits of game wording that clashed, and the Cardboard Flip's dashes and emoji.

## Findings fixed (old to new)

| # | Where (rendered on) | File | Old | New | Why |
|---|---|---|---|---|---|
| 1 | `/arcade` news block | `app/arcade/page.tsx:110` | …market moves and a plain **read** on every new Pokémon TCG product. | …a plain **take**… | The promise line had split: hub and OG said "take", these three said "read". One wording now. |
| 2 | Every article CTA | `components/journal/NewsletterSignup.tsx:16` | …a plain read on every new… | …a plain take on every new… (114/120) | Same |
| 3 | `/newsletter` lead | `components/newsletter/ArchiveHeader.tsx:42` | Market moves and a plain read on… | Market moves and a plain take on… (108/140) | Same |
| 4 | `/` index block 2 (Common Rare) | `app/(public)/(home)/page.tsx:146` | The {cadence} newsletter: market moves and a plain take on every new product. | The {cadence} newsletter from the author of these guides. Free. (60/90) | Repeated the Common Rare section lead on the same page almost word for word |
| 5 | `/` Common Rare section lead | same, `:274` | Market moves and a plain take on every new Pokémon TCG product, written by the author of these guides. | Market moves and a plain take on every new Pokémon TCG product. No hype, no shopping lists. (91/160) | The author clause moved to block 2. This lead now states the content and the stance. |
| 6 | `/blog` kicker over H1 "Guides" | `app/(public)/blog/BlogIndex.tsx:22` | Pokémon TCG · Guides | Pokémon TCG · Analysis (22/30) | Kicker and H1 said "Guides" one line apart |
| 7 | `/about` section 2 H2 under the label "What's here" | `app/(public)/about/page.tsx:76` | What's here. / Free, and honest about status. | Read, track, play. / Free, honest about status. (44/48) | The label and the H2 repeated each other. The new claim names the three verbs of the grid. |
| 8 | `/about` bio, last paragraph | same, `BIO[3]` | What I publish: market analysis, sealed product strategy, grading guidance, and a frugal approach… No hype, no filler, no shopping lists. | Everything here assumes a real budget and a real life. I show the data and the tradeoffs, and the call stays yours. (115) | Restated the "Publishes" and "Never" spec rows directly above it. **Jon's voice: confirm.** |
| 9 | `/about` Common Rare card, beside a "Weekly" badge | same, `:84` | Market moves and collecting strategy, free and {cadence}. No spam, no hype. | Market moves and a plain take on every new Pokémon TCG product. No spam, no hype. (81/90) | The badge already says "Weekly". Uses the one promise line. The cadence constant is still used on the page (badge and H2). |
| 10 | `/upgrade` kicker over H1 "Common Rare Premium" | `app/(public)/upgrade/page.tsx:35` | Common Rare · Premium | Pokémon TCG · Premium data (26/40) | Kicker repeated the H1. Follows the "Pokémon TCG · X" kicker family. |
| 11 | `/arcade/gut-check/practice` H1 under kicker "Gut Check · Practice" | `app/arcade/gut-check/practice/page.tsx:44` | Gut Check practice | Practice calling grades (23/24) | Kicker and H1 were the same words. JSON-LD `name` and OG title unchanged. |
| 12 | `/arcade/table-talk` lead | `app/arcade/table-talk/page.tsx:48` | Talk a card-show vendor down before you get thrown out. Free, unlimited runs. | Talk a card-show vendor down from the asking price. Free, unlimited runs. (73/160) | "Thrown out" appeared five times on one page (lead, intro, score line, about, scoring) |
| 13 | `/arcade/table-talk` About | same, `:66` | …have you thrown out of the convention. | …have you thrown out of the show. | Every other line says "card show" |
| 14 | Table Talk run-over screen | `components/games/table-talk/RunOver.tsx:9` | …asked to leave the convention. | …asked to leave the show. (119/160) | Same |
| 15 | `/arcade/gut-check` "How it will work" step 2 | `app/arcade/gut-check/page.tsx:97` | …with an optional confidence. | …with an optional confidence level. (64/70) | Noun was missing |
| 16 | Cardboard Flip back link (sheet) | `public/games/thecardboardflip/index.html:15` | Back to the arcade | All games | Decision 2. Matches the `GameScreen` back link. |
| 17 | Cardboard Flip OG description | same, `:10` | Read the rumors, flip the hype, open your own card shop. | Read the rumors, flip the hype, and open your own card shop. | Parallel list (deck B fixed the banner, not this one) |
| 18 | Cardboard Flip end screen placeholders | same, `:102-103`; `js/progress.js:309-310` | "—" | "Never" (shop) / "Not pulled" (grail) | Em dash placeholders (flagged by frontend-design) |
| 19 | Cardboard Flip inventory "avg cost" | `js/game.js:369` | "—" | "None" | Same |
| 20 | Cardboard Flip intro cut scene | `js/intro.js:21,23,55,62` | HEAT KICKS SNEAKERS — 11:47 PM / HEAT KICKS — the last sneaker spot on the block — is closing for good. / THE CARD SHOP — COUNTER (x2) | HEAT KICKS SNEAKERS, 11:47 PM / HEAT KICKS, the last sneaker spot on the block, is closing for good. / THE CARD SHOP COUNTER (x2) | Em dashes |
| 21 | Cardboard Flip odds sheet | `js/game.js:461-462` | {lo}–{hi}× paid; {a}–{b}× | {lo} to {hi}× paid; {a} to {b}× | En-dash ranges become "to" |
| 22 | Cardboard Flip emoji in UI strings | `js/market.js` (rumor tags 🔎📣📰📉📦🧢), `js/progress.js` (💸🏠🏪🙏⚡🔥📦, the shop and grail moment), `js/game.js` (🏪💻📦🏆) | e.g. "🔎 LEAKER: …", "⚡ GOD PACK ⚡", "🏆 GRAIL" | "LEAKER: …", "GOD PACK", "GRAIL PULLED"; the other emoji are dropped and the text kept | Emoji placeholders (frontend-design note). They clash with the minimal type system and add nothing the label does not say. |
| 23 | Cardboard Flip source comments | `js/{market,rules,intro,game,progress}.js` | 10 em dashes in comments; "16-bit arcade-style" | colons, commas, periods; "intro cut scene" | Not visible. Done so the files pass check-copy and match what tcgscalper should get. |

**Cardboard Flip mechanics.** `index.html` loads `js/game.bundle.js`, a plain concatenation of the five sources (`scripts/bundle-cardboard-flip.mjs`). I checked that the bundle matched its sources byte for byte, then applied every edit to the source and the bundle in the same pass, each edit required to match exactly once in both. Afterwards the bundle still equals what `npm run build:flip` would produce (re-verified), and `node --check` passes. No build was run. The bundle's own header comment (from the bundler script) still contains an em dash. It is invisible and lives in `scripts/bundle-cardboard-flip.mjs`, outside my files.

**tcgscalper needs the same edits.** Copy `js/market.js`, `js/rules.js`, `js/intro.js`, `js/game.js` and `js/progress.js` from this folder into github.com/jawnpack/tcgscalper `js/`, and in its `main.html` change the GAME_HOME label to "All games", the end-screen placeholders to "Never" / "Not pulled", and the OG description to add "and". Otherwise the next sync from tcgscalper brings the dashes and emoji back. This is in addition to the restyle port in `specs/2026-12-11-cardboard-flip-restyle.note.md`.

## Checked and judged fine (no change)

- Titles and descriptions as rendered: home, blog, Pocket Money, Origins, About, Upgrade, Games and the four game pages are sentence case, in range, and contain no dashes. Login and signup carry the root description (noindex, acceptable).
- Hub hero, Pocket Money hero ("Collect on a budget. Not a prayer."), Origins (future tense, "No launch date"), upgrade ("Not on sale yet", "Join the waitlist"), the 404 ("This card's not in the binder." / "This page moved or never existed."), and the auth screens are on voice.
- Alt text: Pocket Money dashboard images are descriptive on `/` and `/pocket-money`. Logo images are `alt=""` inside links labelled "Binder Grail home" (correct). Articles in this set have no hero images.
- The gate, empty state and error strings (`IssueGate`, `ArchiveEmpty`, `SignUpForm`, `WaitlistForm`, `MagicLinkForm`, `NewsletterToggle`, `GutCheckGame`) say what happened and the next step.
- "Buy low. Sell high." (Cardboard Flip intro, twice) and the BUY/MAX buttons are a character's line and a game control in a fictional market, not a direction to the reader. Kept. check-copy flags them as FAIL; they are the only FAILs left in the game files.
- WARN "returns" on home and Pocket Money copy refers to product returns logged in the app. Kept.

## Left for others

**Jonathan**
1. **About bio paragraph 4** (finding 8) is your voice. I replaced a line that duplicated the spec list. Revert or reword if you prefer.
2. **Table Talk status.** The hub and About index show Games as "new", and the Games table shows Table Talk as "New" and playable. Decision 3 calls Table Talk unlaunched, but `lib/arcade/config.ts` has `launched: true` (carried over from deck A, open item 3). Pick one.
3. **Cardboard Flip attract screen**: "JAWNPACK PRESENTS / TAP TO START / © 2026" (`js/intro.js:157-159`) is arcade-cabinet framing, and the "© 2026" sits under a Binder Grail-hosted page. The game's own identity, so it is your call. It is not flagged by any check.
4. **Cardboard Flip share text** (`js/progress.js:209-248`) still uses emoji (🏪💵🔥🏆🎁💸😳 and the 🟩🟥⬜ grid). It is the pasted social card, where the grid is the format, so I left it. Say the word and it goes plain.
5. **tcgscalper**: port the js edits above.

**frontend-design** (props or structure, not strings)
6. `app/(public)/(home)/page.tsx:178` and the About index pass `StatusBadge status="new"` for Games. The Cardboard Flip has been live since October, so "live" is the honest badge. It is a prop, so I did not change it.
7. Article meta reads "Updated: Updated Jul 2026" to screen readers (`blog/[slug]/page.tsx:136` puts "Updated" in both the sr-only label and the visible value). Suggest showing the label visibly or dropping the word from the value.

**seo** (metadata; strings proposed, not applied)
8. Root and blog 404s render the home title "Binder Grail: Pokémon TCG market analysis and free tools". Proposed title: "Page not found" (template adds the brand).
9. `/newsletter` description still has the "collecting strategy for budget-minded collectors" echo that deck B removed from the lead. Proposed (148): "Every issue of Common Rare in one place: market moves and a plain take on every new Pokémon TCG product. Free to read with a Binder Grail account."
10. Table Talk JSON-LD description (`app/arcade/table-talk/page.tsx:93`) says "An endless … bank the biggest discount before you get thrown out". Suggest it match the meta description. The Gut Check and Origins JSON-LD items from decks B and C are still open.

**blog-writer**
11. The `/blog` index and article ledes render frontmatter descriptions with em dashes (make-money, sneakerhead, scalpers) and purchase directives ("The best sealed Pokémon products to invest in", "where to actually buy", "when to buy or sell", "What to buy", "The best places to buy"). Titles are title case ("Where to Actually Find Good Pokémon Card Deals (Ranked)", "How to Evaluate a New Pokémon Set Before You Buy"). These are on the first page a search visitor sees, so they are worth prioritising in the article pass.
12. `llms.txt` FAIL x2 are those article titles (deck A, open item 2).

**backend-developer / main session**
13. `/newsletter` returns HTTP 500 on the dev server (two attempts, about a minute apart). Possibly missing Beehiiv env locally or a mid-edit file. Worth a look before preview.

## Self-check

- `node scripts/check-copy.mjs` over all 203 `.ts/.tsx/.txt` files in `apps/web/{app,components,lib}` plus `public/llms.txt`. **Before: 5 FAIL, 9 WARN. After: 5 FAIL, 9 WARN.** All five FAILs are known false positives or belong to blog-writer: `lib/blog-images.ts:17,23,27` (image file paths containing "pokemon") and `public/llms.txt:59,68` (published article titles). The WARNs are product "returns", one article title, and vendor dialogue ("really"). My edits added none.
- Changed page and component files (12, including `index.html`): **RESULT PASS**, 0 FAIL, 1 WARN (home "returns", product returns, kept).
- Cardboard Flip sources: em and en dashes went from 45 lines to 0, and emoji in UI strings to 0 (share text kept, item 4). Remaining FAILs: "buy" as a game control or code identifier.
- Every changed slot was measured with `node -e`. All are within their limits (the About H2 was trimmed from 49 to 44 of 48).
- Rendered spot check after the edits: `/about`, `/upgrade` and `/arcade/table-talk` show the new strings.
