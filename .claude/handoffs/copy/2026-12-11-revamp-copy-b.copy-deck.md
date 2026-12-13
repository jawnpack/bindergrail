---
id: 2026-12-11-revamp-copy-b.copy-deck
kind: copy-deck
status: ready
from: copywriter
to: seo
created: 2026-12-11
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/specs/2026-12-11-revamp-c2-blog.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-c3-newsletter.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-d-games.design-spec.md
---

# Copy deck: revamp pass B (blog UI, newsletter, games)

Applied in place. Strings only: no markup, classNames, props or logic changed. Every `{{slot}}` comment in scope is removed (limits kept as plain comments where the file is a string table). Placeholders kept as written are listed as "kept" so seo and design can see each slot was judged. Counts are characters including spaces.

## Blog (journal)

| Slot | File | Old | New | Chars / max | Reason |
|---|---|---|---|---|---|
| index.kicker | `app/(public)/blog/BlogIndex.tsx` | Binder Grail guides | Pokémon TCG · Guides | 20 / 30 | Topic first, matches the family kicker pattern ("Pokémon TCG · Budget tracker"). |
| index.h1 | same | Guides | kept | 6 / 24 | Matches nav. |
| index.lead | same | Pokémon TCG guides on sealed product, grading, print cycles and set releases. | Frameworks and data on sealed product, grading, print cycles, and set releases. You make the call. | 98 / 140 | Says the method and the stance (no picks). Oxford comma. |
| index.filter.label / noun | same | Filter guides by topic / guide, guides | kept | 22 / 32 | |
| index.columns | `components/journal/ArticleIndex.tsx` | Date, Title, Tag, Time | kept | ≤5 / 8 | No slot marker in file; unchanged. |
| article.backLink | `blog/[slug]/page.tsx` | All guides | kept | 10 / 16 | |
| article.outline.label | same | On this page | kept | 12 / 20 | |
| article.related.label | `components/journal/RelatedReading.tsx` | Related reading | Read next | 9 / 24 | Shorter, names the action. |
| article.cta.kicker | `components/journal/NewsletterSignup.tsx` | {NEWSLETTER_NAME} newsletter | kept | 22 / 30 | States it is the newsletter (decision 4). |
| article.cta.title | same | Get the next guide in your inbox. | The newsletter behind these guides. | 35 / 48 | The newsletter sends issues, not guides; title now says what the form is. |
| article.cta.lead | same | {NAME} is the free {CADENCE} newsletter behind these guides. Unsubscribe anytime. | {NEWSLETTER_NAME}, free and {NEWSLETTER_CADENCE}: market moves and a plain read on every new Pokémon TCG product. Unsubscribe anytime. | 114 / 120 | Says what is in it; cadence still from the constant. |
| article.cta.button / signup.loading / success / error / form.label | `components/SignUpForm.tsx` | Subscribe free / Subscribing… / You're subscribed. The next issue comes to this inbox. / That didn't go through. Try again in a minute. / Email address | kept | 14, 12 / 18; 54 / 60; 47 / 60; 13 / 24 | Placeholders were already final. No welcome-email promise. |
| meta labels | `blog/[slug]/page.tsx` | Updated, min read, sr labels | kept | | |

## Newsletter

| Slot | File | Old | New | Chars / max | Reason |
|---|---|---|---|---|---|
| archive.kicker / h1 | `components/newsletter/ArchiveHeader.tsx` | Common Rare · Issue archive / Every issue, one place. | kept | 27 / 28; 23 / 32 | |
| archive.lead | same | Pokémon TCG market analysis and collecting strategy for collectors on a budget. Every issue is free to read with an account. | Market moves and a plain read on every new Pokémon TCG product. Every issue is free to read with an account. | 108 / 140 | Cut the "collectors … collecting" echo; same promise line as hub and blog. |
| archive.meta.* | same | N issues / Published {CADENCE} / Latest {date} | kept | ≤16 / 22 / 28 | Cadence from constant. |
| subscribe.button / helper | `SubscribeLink.tsx` | Subscribe free / Email from {host}. Free, {CADENCE}. | kept | 14 / 18; 52 / 70 | Honest host and cadence. |
| filter.rail / label | `IssueArchive.tsx` | Topic / Filter issues by topic | kept | | |
| ledger.caption / empty | same | Common Rare issues, newest first / No {tag} issues yet. | kept | 32 / 40; ≤22 / 60 | "All" never reaches the empty row (ArchiveEmpty covers it). |
| ledger.head.* | `IssueLedger.tsx` | Month, No., Title, Tag, Date | kept | | |
| gate.* | `IssueGate.tsx` | {n} more in the archive / Create a free Binder Grail account to read every issue. No payment needed. / Create a free account / Sign in | kept | ≤26 / 32; 75 / 110; 21 / 24; 7 / 12 | True: the issue route is auth-gated. |
| empty.title / action | `ArchiveEmpty.tsx` | The archive didn’t load. / Read on Common Rare | kept | 24 / 40; 19 / 24 | |
| empty.body | same | Recent issues are on the Common Rare site. | Every issue is still on the Common Rare site. | 45 / 120 | Reassures nothing is lost; does not claim nothing was published. |
| issue.backLink / kicker / meta.reading | `IssueHeader.tsx` | Archive / Common Rare / N min read | kept | | |
| pager.label / prev / next / archive | `IssuePager.tsx` | More issues / Previous issue / Next issue / Archive | kept | | |
| pager.archive.title | same | Every issue, one place | Back to every issue | 19 / 24 | The H1 line reused as a link read as a heading; this names the destination. |
| issue.cta.kicker | `IssueSubscribe.tsx` | Common Rare | kept | 11 / 16 | |
| issue.cta.line | same | Get the next issue by email. | Get the next one in your inbox. | 31 / 48 | Plainer; matches inventory W1 wording. |

## Games

| Slot | File | Old | New | Chars / max | Reason |
|---|---|---|---|---|---|
| games.kicker | `app/arcade/page.tsx` | Binder Grail games | Pokémon TCG · Free games | 24 / 28 | Topic and price up front. |
| games.h1 | same | Games | kept | 5 / 24 | Decision 2. |
| games.lead | same | Free browser games about the Pokémon TCG hobby. Run a card shop, haggle at a show, and soon, grade and price cards daily. | Free browser games about the Pokémon TCG hobby. Run a card shop or haggle at a show. Daily grading and pricing games are coming. | 128 / 140 | "and soon, grade" was a garden path; coming tense in its own sentence. |
| games.rules Price | same | Free. Unlimited play, no sign-up needed. | Free and unlimited. No sign-up needed. | 38 / 110 | Tighter. |
| games.rules Daily games | same | Coming. One shared puzzle a day, resetting at midnight ET. | Coming soon. One shared puzzle a day, reset at midnight ET. | 59 / 110 | Coming-soon tense, said plainly. |
| games.rules Leaderboards | same | Coming. Sign in to keep your scores when they open. | Coming soon. Sign in to keep your scores once they open. | 56 / 110 | |
| games.rules Tokens | same | Coming. Earned by playing, never sold. | Coming soon. Earned by playing, never sold. | 43 / 110 | Matches the fixed promise. |
| games.rules Paid extras | same | Cosmetic only, if they come. Never pay to play or pay to win. | Cosmetic only, if they ever come. Never pay to play, never pay to win. | 70 / 110 | Parallel pair. |
| games.rules kicker / title | same | How it works / Free to play, always | kept | | |
| games.news.title / cta | same | Between games / Read {NEWSLETTER_NAME} | kept | 13 / 40; 16 / 22 | |
| games.news.body | same | {NAME} is the Binder Grail newsletter on the Pokémon TCG market. Free. | {NEWSLETTER_NAME} is our free newsletter: market moves and a plain read on every new Pokémon TCG product. | 99 / 110 | Same promise line as the other surfaces; no Friday recap. |
| games.table.* | `components/games/GamesTable.tsx` | Game, Type, Status, Today, Best; Unlimited, Not open, Played, None yet, Not tracked, Play, Preview | kept | ≤11 / 14 | Already sentence case, honest. |
| game.oneLiner (Flip) | `components/games/catalog.ts` | A 30-day story game. Make rent, dodge debt, open your own card shop. | A 30-day story game. Make rent, dodge debt, and open your own card shop. | 72 / 90 | Parallel list needs "and". |
| game.oneLiner (others), type, status | same | as placeholders | kept | | Unlaunched rows already carry a "Coming" badge on the same row, so the one-liners stay descriptive. |
| game.back / heads | `GameScreen.tsx` | All games, How to play, Keyboard, More games | kept | | |
| game.soon.body | `ComingSoonPanel.tsx` | This game is not live yet. | Not live yet. It is still in development. | 41 / 60 | Says why, honestly. Link "Play The Cardboard Flip while you wait" kept (38 / 40). |
| gutcheck kicker / h1 / leads | `app/arcade/gut-check/page.tsx` | | kept | | Lead already switches to "Coming soon:" when no daily exists. |
| gutcheck.about para | same | Gut Check is a daily game for Pokémon collectors who want to get better at reading card condition. Each day you get five real, already-graded cards. … | Gut Check is a daily game in development for Pokémon collectors who want to read card condition better. Each day will bring five real cards that PSA has already graded, shown raw. Study the photos and the condition notes, call the PSA grade, then see the confirmed grade and the visible clues behind it: centering, corners, edges, surface, and whitening. | 354 / 420 | Spec asked: unlaunched game was described in present tense. "Shown raw" matches W7. |
| gutcheck.how head | same | How it works | How it will work | 16 / 40 | Pre-launch tense. |
| gutcheck.how step 1 | same | Everyone gets the same five cards each day (resets at midnight ET). | Everyone gets the same five cards each day, reset at midnight ET. | 65 / 70 | Cleaner punctuation. |
| gutcheck.grade para | same | …surface scratches and print lines together… | …surface scratches, and print lines together… | | Oxford comma. |
| compcheck tagline | `app/arcade/comp-check/page.tsx` | 10-card chain, daily | 10-card chain a day, when it opens | 34 | Pre-launch tense, parallels Gut Check's tagline. |
| gutcheck.play.sending | `components/games/gut-check/GutCheckGame.tsx` | Sending | Sending… | 8 / 24 | Busy-state convention (ellipsis character). |
| tabletalk.deal.ask | `components/games/table-talk/DealSummary.tsx` | Original ask | Asking price | 12 / 20 | Same term as the Negotiation screen ("Asking"). |
| tabletalk.over.head | `RunOver.tsx` | You're done | Run over | 8 / 20 | Names the state, not the player. |
| tabletalk.over.body | same | …Security saw what happened… | …Security saw the whole thing… | 125 / 160 | Slightly drier. |
| tabletalk.intro.body | `TableTalkIntro.tsx` | Work the table. Read the vendor. Talk the price down, and quit before someone gets annoyed enough to throw you out. | Read the vendor. Talk the price down. Take the deal or walk before someone gets annoyed enough to throw you out. | 112 / 140 | Names the real choice (deal or walk). |
| other Table Talk / Gut Check UI labels | `components/games/**` | | kept | | Already sentence case and accurate ("Deal at $x", "Deals made", "Leaderboards open soon.", "Dead on", "Off by n"). |
| tactic hint | `lib/arcade/tabletalk/data.ts` | Big swing — big risk. | Big swing, big risk. | 20 | Em dash. |
| tactic hint | same | Might snap a discount — or snap them. | Might snap a discount. Might snap them. | 39 | Em dash; parallel fragments. |
| vendor dialogue (line 132) | same | “Great eye — want to hear the story on it?” | “Great eye. Want to hear the story on it?” | | Em dash, visible in UI. **Outside the two hints named in the task**; changed so the file reaches 0 FAIL. Revert if that file must stay limited to the two hints. |
| flip.body | `components/CardboardFlipBanner.tsx` | …You've got $1,500… before rent catches up with you. (165) | Sneaker resale is dead. You have $1,500, 30 days, and a card shop across the street. Read the rumors, flip the hype, and open your own shop before rent wins. | 157 / 160 | Was over the slot. |
| flip.strip.cta | same | Play the demo | Play free | 9 / 18 | The game is complete and free; "demo" implies a paid full version. Matches the feature CTA. |
| flip kicker / title / meta / strip line | same | | kept | | Accurate and on-voice. |

## Metadata (for seo review; strings only, structure untouched)

| Page | Field | Old | New | Chars |
|---|---|---|---|---|
| `/blog` | title | Pokémon TCG Guides: Collecting, Grading and Sealed Product | Pokémon TCG guides: collecting, grading, and sealed product | 59 |
| `/blog` | description | …collecting and investing guides … market timing… | Pokémon TCG guides on sealed product, grading, print cycles, and set releases. Frameworks, data, and tradeoffs, so you can make each call yourself. | 147 |
| `/newsletter` | title, description | | kept (52, 152) | |
| `/newsletter/[id]` | title | `${issue.title} \| Common Rare` / "Issue Not Found" | `issue.title` / "Issue not found" | W14: the template already appends the brand. |
| `/arcade` (layout) | title | Arcade | Free Pokémon TCG games: run a card shop, haggle at a show | 57 |
| `/arcade` | description | The Binder Grail Arcade — daily Pokémon TCG games… | Free browser games about the Pokémon TCG hobby. Run a card shop in The Cardboard Flip and haggle in Table Talk. Daily grading and pricing games are coming soon. | 160 |
| `/arcade` | og.title / og.description | Binder Grail Arcade / Daily Pokémon TCG games — … | Binder Grail games / Free Pokémon TCG browser games. Run a card shop, haggle at a show. Daily games are coming soon. | 18 / 95 |
| `/arcade/gut-check` | title (+ og) | Gut Check — Guess the PSA Grade | Gut Check: a PSA grade guessing game for Pokémon cards | 54 |
| `/arcade/gut-check` | description | Gut Check is a daily card-grading game… | Coming soon: Gut Check, a daily card-grading game. Study five real graded Pokémon cards shown raw, call each PSA grade, and see the clues the graders weighed. | 158 |
| `/arcade/gut-check` | og.description | Predict the PSA grade… | Coming soon: call the PSA grade of real graded Pokémon cards and learn what graders look for. | 93 |
| `/arcade/gut-check/practice` | title | Gut Check — Practice | Gut Check practice: unlimited PSA grade guessing rounds | 55 |
| `/arcade/gut-check/practice` | description | Unlimited Gut Check practice… | Coming soon: unlimited Gut Check practice. Call the PSA grade of real graded Pokémon cards and see the confirmed grade, for as many rounds as you like. | 151 |
| `/arcade/comp-check` | title | Comp Check | Comp Check: higher or lower on Pokémon card prices | 50 |
| `/arcade/comp-check` | description | Comp Check — a daily Pokémon price game… | Coming soon: Comp Check, a daily Pokémon card price game. See what the last card sold for, call whether the next one sold for more or less, and build a streak. | 159 |
| `/arcade/table-talk` | title (+ og) | Table Talk — Haggle at the Card Show | Table Talk: a card-show haggling game for collectors | 52 |
| `/arcade/table-talk` | description | Table Talk is an endless card-show haggling game… (164) | Table Talk is a free card-show haggling game. Read the vendor, pick your tactics, and talk the price down before you get thrown out. Unlimited runs, no sign-up. | 160 |

Also a code comment in practice page: "Practice never caches — each…" became a colon (not visible; removes a raw dash from source).

## Open questions and items

1. **JSON-LD descriptions (seo):** Gut Check's `SoftwareApplication` description still reads "A daily Pokémon card-grading game…" as if live, with a $0 Offer, for an unlaunched game. Not touched (JSON-LD is seo's). Same for the `/blog` BreadcrumbList "Blog" vs visible "Guides".
2. **Gut Check About copy at launch:** now future tense ("in development", "will bring"). When Gut Check launches, change it back to present tense and "How it will work" to "How it works".
3. **Signup success:** "The next issue comes to this inbox." assumes Beehiiv does not require double opt-in confirmation. If the publication uses double opt-in, change to "Check your inbox to confirm." (`lib/beehiiv.ts` sends `send_welcome_email: true`, but per decision 4 the copy does not promise it.)
4. **Table Talk "no sign-up"** in the metadata description: true from code reading (play works signed out; score post is optional). Confirm on preview.
5. **data.ts dialogue line 132** changed beyond the two named hints (see Games table). Revert if out of bounds.
6. **Consistency sweep:** grep of `apps/web` (app, components, lib, llms.txt) for "twice weekly", "Every Friday", "cast a vote", "INSERT COIN", "high scores", "cabinet", "Binder Grail Arcade", "welcome email", "unlock the": no hits outside the `site-config.ts` comment. No visible "Arcade" label left in app/components.
7. Every vendor in `data.ts` is "he" (inventory, low priority): not addressed.

## Self-check

- `node scripts/check-copy.mjs` on all 38 touched files: **0 FAIL**. 1 WARN kept: `lib/arcade/tabletalk/data.ts:137` "really" inside vendor dialogue ("You really know your stuff."), a character's voice, not site copy.
- Slot counts measured with `node -e` (table above); all within limits.
- `npx tsc --noEmit -p apps/web`: exit 0. `npm run test:arcade --workspace=bindergrail.com`: 21 pass, 0 fail.
