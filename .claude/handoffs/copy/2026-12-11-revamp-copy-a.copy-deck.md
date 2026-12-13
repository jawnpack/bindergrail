---
id: 2026-12-11-revamp-copy-a.copy-deck
kind: copy-deck
status: ready
from: copywriter
to: seo
created: 2026-12-11
inputs:
  - .claude/handoffs/revamp-decisions.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/specs/2026-12-11-revamp-c1-hub.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-shell-and-kit.design-spec.md
---

# Copy deck: revamp pass A (hub, shell, account, root metadata, llms.txt)

**Reader, job, one promise:** a stranger deciding in two seconds whether this site respects their money. Route them to the right door. Promise: we show the math and leave the decision to you.
**Tone dial:** hub spare and dry; account neutral and exact; upgrade honest and understated; about first person. One family line runs through hero, footer tagline and OG: "Budget the hobby. Keep the grail."

Cadence: every cadence word is read from `NEWSLETTER_CADENCE` (`lib/site-config.ts`), except `llms.txt` (static text; "weekly" is true today) and cadence-free strings. Old strings are quoted from HEAD. Character counts include spaces.

## Home (`app/(public)/(home)/page.tsx`)

| Slot | Old | New | Chars / max | Reason |
|---|---|---|---|---|
| hub.hero.kicker | Pokémon TCG · For frugal collectors | kept | 35/40 | On voice |
| hub.hero.h1 | Collect smarter. / Spend less. Chase your grail. | Budget the hobby. / Keep the grail. | 33/48 (claim 17/20) | Three-beat slogan replaced (inventory, voice sheet sample). Options considered: "Do the math first." (vague), "Collect on a budget." (collides with the Pocket Money H1) |
| hub.hero.lead | Market analysis, a free budget tracker, and a {cadence} newsletter for Pokémon TCG collectors on a budget. | Pokémon TCG analysis that shows its math, a free budget tracker, and a {cadence} newsletter. For collectors with a life outside the hobby. | 135/160, 23 words | Avoids repeating "budget" from the H1; names the audience |
| hub.hero.primaryButton | Explore Binder Grail | Read the guides | 15/24 | Names the destination; no "explore" |
| hub.hero.secondaryButton | Read Common Rare | kept | 16/24 | |
| hub.stats.label / terms / cost | Binder Grail at a glance; Guides, Last published, Newsletter, Cost; $0 | kept | 24/40; ≤14/16; 2/8 | $0 is true: everything live is free |
| hub.index.h2 | Everything on Binder Grail. / Six doors, one budget. | Everything here. / What's live and what's coming. | 47/48 | Status honesty; "one budget" meant nothing |
| block 1 title / desc / figure | Posts; Market analysis, sealed product strategy, and grading guidance.; {n} posts | Guides; Market analysis, sealed product strategy, and grading frameworks. You make the call.; {n} guides | 6/20; 84/90; 9 | "Guides" everywhere (nav, footer, blog H1) |
| block 2 desc | The weekly newsletter: market moves, restocks, a plain verdict on every product. | The {cadence} newsletter: market moves and a plain take on every new product. | 74/90 | "restocks" is purchase pressure; "verdict" reads as a buy call; cadence constant |
| block 3 desc | A free Pokémon budget tracker. Set a monthly budget and log what you buy. | A free Pokémon TCG budget tracker. Set a monthly limit and log every purchase. | 78/90 | Checker FAIL "buy" |
| block 4 desc (Origins) | A collection tracker in the works. Log every card, its condition and price paid. | A collection tracker in development: condition, price paid, and grading for every card. | 87/90 | Imperative "Log" read as live |
| block 5 desc (Games) | Free Pokémon TCG games. Start with The Cardboard Flip. | Free browser games about the hobby. Start with The Cardboard Flip. | 66/90 | Concrete; no live-daily claim |
| block 6 title / desc | About; Who writes Binder Grail, and why it exists. | Jon Paek; Over a decade in supply chain, applied to the Pokémon TCG. Why Binder Grail exists. | 8/20; 83/90 | Title duplicated its "About" label; claim from about page |
| hub.latest.h2 / all / caption | Latest posts. / Frameworks, not shopping lists.; All posts; caption "Latest posts" | Latest guides. / Frameworks, not shopping lists.; All guides; "Latest guides" | 46/48; 10/20 | Naming |
| hub.latest.col x3 | Date, Title, Tag | kept | ≤5/10 | |
| hub.pm.h2 | A Pokémon budget tracker / that's actually free. | A Pokémon budget tracker. / Free, no catch. | 41/48 | Cuts "actually" |
| hub.pm.lead | Set a monthly budget, log every purchase, and know where you stand. No fees, no catch. | Set a monthly limit, log every purchase, and save toward your grail. Know where you stand before you spend. | 107/160 | "no catch" moved to H2; adds the grail mechanic |
| promise.chip x4 | the four promises | kept | ≤21/22 | Fixed promises |
| hub.pm buttons | Start tracking free / See how it works | kept | 19, 16 /24 | |
| hub.pm.caption | Pocket Money, dashboard view | Pocket Money dashboard: budget, stashes, holds, and grail | 57/70 | Says what the image shows |
| hub.pm.feature 4 to 6 | Sale and return logging that flows the money back into your budget; Tags and category stashes, so you see where the money goes; Month-by-month history to spot the trend | Sales and returns that put the money back in your budget; Tags and category stashes that show where the money goes; Month-by-month history, so you see the trend | 56, 56, 44 /90 | Tighter, parallel. Features 1 to 3 kept |
| hub.game.h2 | The Cardboard Flip. / A card shop sim in your browser. | The Cardboard Flip. / A 30-day card shop sim. | 43/48 | Old string was 52, over the limit |
| hub.game.lead | You've got $1,500, 30 days, and a card shop across the street. Read the rumors and open your own shop before rent catches up. | You start with $1,500 and 30 days. Read the rumors, trade sealed product, make rent each week, and try to open your own card shop. | 130/160 | Facts from catalog and llms.txt; "across the street" unverified |
| hub.game.meta / buttons | Plays in your browser, No sign-up, About 10 min a run; Play free / All games | kept | ≤21/22; ≤9/20 | |
| hub.cr.h2 | The weekly read / for frugal collectors. | The {cadence} read / for frugal collectors. | 38/48 | Cadence constant |
| hub.cr.lead | Market moves and a plain read on every new Pokémon TCG product. Free. | Market moves and a plain take on every new Pokémon TCG product, written by the author of these guides. | 102/160 | "read" repeated the H2; "Free" lives in the qualifier |
| hub.cr.button / qualifier | Subscribe to Common Rare / Free. Unsubscribe anytime. | kept | 24/24; 26/60 | |

## About (`app/(public)/about/page.tsx`)

| Slot | Old | New | Chars / max | Reason |
|---|---|---|---|---|
| hero kicker / h1 / lead | About; About Binder Grail; current lead | kept | | Orientation H1 allowed |
| author label / h2 | Author; Jon Paek. / Supply chain, applied to cardboard. | kept | 44/48 | |
| facts[1].detail | Market analysis, sealed product strategy, grading guidance | Market analysis, sealed product strategy, and grading guidance | 62/90 | Oxford comma, parallel with bio |
| bio[2] | ...when the next set drops and nobody... | ...when the next set releases and nobody... | 260/420 | "drop" is release hype (voice sheet) |
| bio[0,1,3] | | kept | | Jon's voice; inventory fix already in |
| here h2 | What's here. / Free, and honest about status. | kept | 43/48 | |
| here.block CR desc | Market analysis and collecting strategy, free every week. No spam, no hype. | Market moves and collecting strategy, free and {cadence}. No spam, no hype. | 72/90 | Cadence constant |
| here.block PM desc | Set a monthly limit, log what you spend, and save toward your grail. No bank linking, no ads. | Set a monthly limit, log every purchase, and save toward your grail. No bank linking. | 85/90 | Old string was 93, over the limit |
| here.block Origins / Games desc | as home (old) | as home (new) | 87, 66 /90 | Same reasons |
| cr h2 | The weekly read / for frugal collectors. | The {cadence} read / for frugal collectors. | 38/48 | Cadence constant |

## Upgrade (`app/(public)/upgrade/page.tsx`, `layout.tsx`, `PremiumWaitlistForm.tsx`)

| Slot | Old | New | Chars / max | Reason |
|---|---|---|---|---|
| planned[0].body | Overlooked cards each week, with PSA population and price against the historical high. | Overlooked cards in every issue, with PSA population and price against the historical high. | 91/140 | Premium cadence is not decided; tie it to issues |
| hero, status line, panel, form strings, other planned items | | kept | all in limits | Already through a deck; honest and specific. "Market alerts: Restocks and sharp price moves" kept (planned feature, inventory verdict K) |
| layout description + OG description | ...PSA population data and market alerts. | ...PSA population data, and market alerts. | 148/160 | Oxford comma (string only) |

## Shell

| Slot | File | Old | New | Chars / max | Reason |
|---|---|---|---|---|---|
| nav.item 1 | nav-items.ts | Posts | Guides | 6/14 | Matches blog H1 "Guides" |
| nav.item 2 to 6 | nav-items.ts | Newsletter, Pocket Money, Origins, Games, About | kept | ≤12/14 | |
| nav.cta | nav-items.ts | Sign up | Sign up free | 12/16 | Inventory: one label, says the cost |
| nav.menu / nav.skip | MenuToggle, SiteHeader | Menu / Close; Skip to content | kept | | No edit to these files |
| footer heads | Footer.tsx | Read, Tools, Games, About | kept | | Match index labels |
| footer.link | Footer.tsx | Posts; Newsletter; Premium; About | Guides; Issue archive; Premium waitlist; About Binder Grail | 6, 13, 16, 18 /22 | "Newsletter" sat next to "Common Rare ↗"; premium is a waitlist; "About" duplicated its head |
| footer.tagline | Footer.tsx | Collect smarter. Spend less. Chase your grail. | Budget the hobby. Keep the grail. | 33/60 | Follows the new hero |
| footer.meta / disclaimer | Footer.tsx | | kept | 60/70; 75/110 | Placeholder comment removed |
| 404 kicker / headline | NotFoundContent.tsx | | kept | 21/28; 33/40 | |
| 404.lead | NotFoundContent.tsx | The page you're looking for doesn't exist or may have moved. | This page moved or never existed. | 33/90 | Cut |
| 404.buttons | NotFoundContent.tsx | Back to homepage / Browse all posts | Go home / Read the guides | 7, 15 /20 | Inventory |
| blog and newsletter not-found | | no strings | no edit | | They render NotFoundContent |

## Account (`(auth)`, `(dashboard)`)

| Slot | File | Old | New | Chars | Reason |
|---|---|---|---|---|---|
| signup intro | signup/page.tsx | Enter your email and we'll send you a magic link to get started. | A free account opens every Common Rare issue in the archive. Enter your email for a magic link. | 95/120 | Empty state names the value; issue pages are auth-gated (site-map) |
| magic link error fallback | MagicLinkForm.tsx | Something went wrong. Please try again. | The link didn't send. Try again in a minute. | 44/90 | Voice sheet sample |
| newsletter description | NewsletterPreferences.tsx | Our free weekly on Pokémon TCG markets and buying advice. | A free {cadence} read on Pokémon TCG markets and collecting strategy. | 66/120 | W4: "buying advice"; cadence constant (adds one import) |
| unsubscribe note | NewsletterPreferences.tsx | Unsubscribing removes you from Common Rare emails but keeps your Binder Grail account active. | Unsubscribing stops Common Rare emails. Your Binder Grail account stays active. | 79/120 | Cut |
| toggle label | NewsletterToggle.tsx | Receiving weekly issues / Not subscribed | Subscribed / Not subscribed | | Cadence-proof pair (inventory) |
| toggle error | NewsletterToggle.tsx | Something went wrong. Please try again. | Your preference didn't save. Try again. | 39/90 | What happened, next step |
| plan helper | PlanSummary.tsx | Upgrade to Common Rare Premium for exclusive sleeper card coverage and market alerts. | Common Rare Premium is not on sale yet. Join the waitlist to hear when it opens. | 80/120 | W2, decision 6 |
| plan button | PlanSummary.tsx | Upgrade to premium | Join the waitlist | 17/20 | W2, decision 6 |
| delete body | delete/page.tsx | Account deletion is coming soon. In the meantime, email us at hello@... and we'll take care of it promptly. | Self-serve deletion is coming. Until then, email hello@... and we'll delete your account. | 101 | Cut filler |
| login, sent screen, details, actions | | | kept | | On voice |

## Metadata (for seo to review)

- **Root default title** (`app/layout.tsx`): "Binder Grail: Pokémon TCG Market Analysis and Collecting" to "Binder Grail: Pokémon TCG market analysis and free tools" (56). Sentence case.
- **Root description and WebSite JSON-LD description**: "Practical Pokémon TCG market analysis, sealed product strategy, and honest buying advice for casual collectors." to "Pokémon TCG market analysis, free collecting tools, and the Common Rare newsletter, for collectors on a budget. The data and tradeoffs, so you make the call." (157). W3 fixed in both places; structure untouched.
- **Home description**: "Market analysis, a free Pokémon TCG budget tracker, and the Common Rare newsletter. Binder Grail helps budget-minded collectors spend smarter." to "Pokémon TCG market analysis that shows its math, a free budget tracker, and the Common Rare newsletter. For collectors with a real budget and a life." (149). Title kept (51, absolute). OG/Twitter kept.
- **About**: title (58) and description (154) kept.
- **Upgrade**: title (53) kept; description Oxford comma (148).
- **Proposed, not applied (structure is seo's):** titles for the noindex account routes: "Sign in", "Create your account", "Account", "Delete account".

## llms.txt (seo owns; wording only)

- Summary: "a games arcade" to "free browser games".
- Origins: "Pokémon TCG collection tracker for logging condition, price paid and collection value. Pre-launch" to "a planned Pokémon TCG collection tracker for condition, price paid and grading status. Not built yet". The value promise is cut.
- "[Binder Grail Arcade]" to "[Games]" (decision 2).
- Common Rare: "market moves, restock news and a plain verdict on each new product" to "market moves and a plain take on each new product".
- Make-money guide: "Four ways to profit ... ranked by difficulty and risk" to "Four approaches ... compared by difficulty and risk".

## Applied to

All under `bindergrail.com/apps/web/`: `app/(public)/(home)/page.tsx`, `app/(public)/about/page.tsx`, `app/(public)/upgrade/page.tsx`, `app/(public)/upgrade/layout.tsx`, `components/hub/LatestPosts.tsx` (slot comments only), `components/nav-items.ts`, `components/Footer.tsx`, `components/NotFoundContent.tsx`, `app/(auth)/signup/page.tsx`, `app/(auth)/MagicLinkForm.tsx`, `app/(dashboard)/account/NewsletterPreferences.tsx`, `app/(dashboard)/account/NewsletterToggle.tsx`, `app/(dashboard)/account/PlanSummary.tsx`, `app/(dashboard)/account/delete/page.tsx`, `app/layout.tsx`, `public/llms.txt`. Strings and slot comments only. The one code-adjacent change is the `NEWSLETTER_CADENCE` import in `NewsletterPreferences.tsx` plus template literals where cadence appears.

## Open items

1. **OG image tagline still old:** `apps/web/app/api/og/route.tsx:59` "Collect smarter. Spend less. Chase your grail." It should become "Budget the hobby. Keep the grail." That file belongs to frontend-design and seo.
2. **llms.txt FAIL x2 are article titles:** "How to Buy Pokémon Cards Like a Sneakerhead" (line 60) and "How to Buy Pokémon Cards for the Kids in Your Life" (line 69) mirror the published titles. They change only when blog-writer retitles.
3. **Table Talk status conflict:** decision 3 calls Table Talk unlaunched, but `lib/arcade/config.ts:64` has `launched: true`. My hub copy says "Free browser games" (plural), which needs two live games. If Table Talk is pulled, change block 5 to "A free browser game about the hobby, with more on the way. Start with The Cardboard Flip." (85).
4. **Raw Supabase errors still reach users:** `useMagicLink.ts` passes `error.message` into the form. My fallback covers only the empty case. backend-developer should map these errors (inventory account table).
5. **Account route titles:** seo, see the Metadata section.
6. **Signup intro claim:** "A free account opens every Common Rare issue in the archive." This relies on `/newsletter/[id]` being auth-gated (site-map, `proxy.ts`). Jon to confirm this is the account's main pitch.

## Self-check

`node scripts/check-copy.mjs` on all 22 files in scope (16 changed plus the 6 unchanged shell and account files): 0 FAIL in page and component files. 2 FAIL in `llms.txt`, both article titles (open item 2). WARN: "returns" in home `PM_FEATURES` and `llms.txt:13` (product returns logged in Pocket Money, not investment returns: kept); "Investing" in `llms.txt:53` (an article title: kept). Every slot was measured with `node -e`, and none is over its limit. `npx tsc --noEmit -p apps/web` exit 0. No em or en dashes, Pokémon is accented everywhere, no purchase directives, premium is called a waitlist.
