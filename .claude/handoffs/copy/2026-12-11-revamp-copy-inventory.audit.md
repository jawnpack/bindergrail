---
id: 2026-12-11-revamp-copy-inventory.audit
kind: audit
status: ready
from: copywriter
to: main-session
created: 2026-12-11
inputs:
  - .claude/handoffs/_shared/house-rules.md
  - .claude/handoffs/_shared/site-map.md
  - .claude/handoffs/copy/2026-12-11-about.copy-deck.md
  - .claude/handoffs/copy/2026-12-11-newsletter.copy-deck.md
  - .claude/handoffs/copy/2026-12-11-upgrade-and-auth-sent.copy-deck.md
  - .claude/handoffs/specs/design-system.md
---

# Copy audit: full-site inventory before the revamp (minimal, techy, light)

**Verdict:** needs work. The voice is mostly right on the hub, about, upgrade and newsletter pages (already through copy decks). The arcade is a different product voice (pixel caps, "INSERT COIN") and holds most of the dashes, the buying words and every wrong live-state claim.
**Evidence quality:** source reading plus `scripts/check-copy.mjs`. Nothing was rendered. Live state of arcade tables is taken from `site-map.md` (live check 2026-12-11: arcade and Gut Check tables are not applied).
**Scope read:** every `.tsx` under `apps/web/app` and `apps/web/components`, `apps/web/lib/arcade/**` (game strings), `public/llms.txt`, `public/games/thecardboardflip` metadata, the 12 article files (counts only), and the public strings in `apps/pocket-money` (layout, login, signup, OG, manifest). Nothing outside `.claude/handoffs` was edited.

**Facts applied in this audit (from the main session, 2026-12-11):** Common Rare publishes one issue per week, may move to two. Beehiiv is the provider (the Substack note in `site-map.md` is stale). Premium is not for sale.

---

## 1. Wrong now (fix first)

| # | File:line | Current text | Why it is wrong | Proposed fix |
|---|---|---|---|---|
| W1 | `components/SignUpForm.tsx` + `app/(public)/blog/[slug]/page.tsx:282-283` | "Enjoyed this? Get the next one in your inbox." / "Create a free account to unlock the full archive and stay in the loop." / button "Sign up — it's free" | The form posts to `/api/subscribe` (Beehiiv newsletter). It creates no account and unlocks no archive. Also an em dash and "unlock". | Title "Get the next one in your inbox." Lead "Common Rare is the free newsletter behind these guides. Unsubscribe anytime." Button "Subscribe free". |
| W2 | `app/(dashboard)/account/PlanSummary.tsx:10,13` | "Upgrade to Common Rare Premium for exclusive sleeper card coverage and market alerts." / "Upgrade to premium" | Implies premium is for sale. Logged-in users see it on every account visit. | "Premium is not on sale yet. Join the waitlist to hear when it opens." Button "Join the waitlist". |
| W3 | `app/layout.tsx:13,55` (root description + WebSite JSON-LD) | "...honest buying advice for casual collectors." | Contradicts "never tell readers what to buy". It is the fallback description for every page without its own (login, signup, account, arcade games). Checker FAIL x2. | "Pokémon TCG market analysis, free collecting tools, and the Common Rare newsletter for collectors on a budget." (seo to fit 140 to 160) |
| W4 | `app/(dashboard)/account/NewsletterPreferences.tsx:10` | "Our free weekly on Pokémon TCG markets and buying advice." | Same contradiction. | "Our free weekly on Pokémon TCG markets and collecting strategy." |
| W5 | `app/arcade/page.tsx:186-188` | "Every Friday, Common Rare recaps the week's answers, high scores and the cards that stumped everyone." | No verified Friday send day, no recap section, and no dailies or scores exist live. | Cut until the recap exists. Interim: heading "Between games", body "Common Rare covers the Pokémon TCG market once a week. Free." Button "Read Common Rare". |
| W6 | `app/arcade/gut-check/page.tsx:91` vs `lib/arcade/shareText.ts:9-12` | "Share your result as a grid: 🟩 exact, 🟨 within one, 🟥 further off." | The share code emits 🟨 exact, 🟦 close, ⬛ miss, 🟥 wrong. The legend and the output disagree. | Match the code: "Share your result as a grid: 🟨 exact, 🟦 within one, ⬛ off, 🟥 wrong." (backend-developer to confirm the four states.) |
| W7 | `config.ts:46`, `app/arcade/page.tsx:103` vs `gut-check/page.tsx:79` | "Five raw cards a day." / "Five raw cards. Call the grade." vs "five real, already-graded cards" | Raw and already graded cannot both be true. | "Five graded cards, shown raw. Call the grade." Use the same line everywhere. |
| W8 | `app/arcade/layout.tsx:30,37`, `comp-check/page.tsx:10`, `gut-check/page.tsx:13,20`, `practice/page.tsx:13` | "daily Pokémon TCG games. Grade raw cards in Gut Check, call sold prices in Comp Check..." / "Comp Check — a daily Pokémon price game" / "Gut Check is a daily card-grading game" | Gut Check and Comp Check are `launched: false` and show Coming Soon. The metadata describes them as live. | Arcade: "Free browser games about the Pokémon TCG hobby. Run a card shop in The Cardboard Flip and haggle in Table Talk. Daily games are on the way." Comp Check and Gut Check: open with "Coming soon:". |
| W9 | `components/arcade/tabletalk/TableTalkGame.tsx:235`, `app/arcade/page.tsx:139-150`, `PlayerHud`, `StreakStrip`, `GameShell:94` | "Signed in? Your run total is on the leaderboard." / "Earn tokens for clearing dailies, keeping streaks and posting high scores." / "TODAY'S TOP 5" | Arcade tables are not applied in production, so there is no leaderboard, tokens or streaks yet. The code falls back to empty values. | Leave as-is only if the migrations ship before the revamp. Otherwise: "Leaderboards open soon." The token block becomes "How tokens will work", written in future tense. |
| W10 | `app/(public)/page.tsx:301-302` | "Track every card you own. Log condition, price paid, and grading status — so you always know what's in your binder and what it's worth." | Origins is pre-launch, and present-tense imperatives read as live. Also an em dash. | "A collection tracker in the works: condition, price paid, and grading status for every card you own." |
| W11 | `app/(public)/origins/page.tsx:21,29,76-78,83` | Meta: "Track every card you own. Search the full Pokémon TCG database..." (OG drops "Coming soon"). Lead: "Search the full card database. Log what you own..." | It reads as a live product, and the OG text has no pre-launch signal. JSON-LD declares a `SoftwareApplication` with a $0 Offer for an app that does not exist (seo). | Lead: "A collection tracker for every card you own. Condition, price paid, and grading status, in one place. Join the waitlist for launch." OG: start with "Coming soon:". |
| W12 | `app/(public)/pocket-money/page.tsx:61,210` | "Create an account and your login works across every Binder Grail tool." / "Your Binder Grail account works here too." | Same identity, but sign-in differs: the web uses a magic link with no password, while Pocket Money signs in by password only (`login/page.tsx`, "Try signing in with your password"). A web-only user has no password. **Unverified: backend-developer to confirm** whether a web user can get into Pocket Money. | If not: "One email, one identity across Binder Grail. Pocket Money signs in with a password." |
| W13 | `components/arcade/SelectGame.tsx:35,89` | "CAST A VOTE" / "Vote for the next game in the Common Rare newsletter." | No evidence of voting in the newsletter. **Jon to confirm.** | Cut if no vote exists: "More games are in the works." |
| W14 | `app/(public)/newsletter/[id]/page.tsx:29,88-90` | Title `${issue.title} \| Common Rare` / "Get every issue in your inbox." + button "Browse the archive" | The template appends "\| Binder Grail", so the title gets a double suffix. The headline promises email but the button goes to the archive. | Title: `${issue.title}` (template adds the brand). Button: "Subscribe free" to commonrare.bindergrail.com. |
| W15 | `app/arcade/page.tsx:207-212`, `FeaturedCabinet.tsx:57` | Footer "HIGH SCORES" goes to `#scores` (the footer itself). "HOW TO PLAY" goes to `/arcade` (the same page). | Dead links that suggest features. | Cut both. |

**Cadence:** "weekly" is true today on home (`page.tsx:61,63,132,332,335,341`), about (`:27,28,105`), WaitlistForm `:87`, NewsletterToggle `:38`, NewsletterPreferences `:10`, PM signup `:317`, llms.txt `:5,33` and upgrade `:13` ("each week"). There are 14 strings. If the move to two happens, every one changes. Proposal for frontend-design or backend-developer: one exported constant (for example `NEWSLETTER_CADENCE` in `lib/brand/`) so copy reads from it. Until then, prefer cadence-free wording in new slots ("Free. Unsubscribe anytime.").

---

## 2. `check-copy.mjs` results

Run from `/Users/jonathanpaek/bindergrail.com/bindergrail.com` on all 83 `.tsx` files in `apps/web/app` and `apps/web/components` plus `public/llms.txt`. **34 FAIL, 33 WARN.** The checker's line numbers are positions in its extracted string list, not file lines. File lines below come from grep.

**FAIL (34)**
- `app/(public)/origins/page.tsx`: em dash x3 (`:19, :27, :83`)
- `app/(public)/page.tsx`: "buy" x2 (`:67` "log what you buy", `:189` same). Descriptive, not a directive, but it FAILs. Rewrite to "log every purchase".
- `app/(public)/pocket-money/page.tsx`: em dash x2 (`:29, :49`), "Pokemon" x1 (`:39`, `keywords` meta), spaced hyphen x1 (`:222`, inside `calc()`, **false positive**)
- `app/arcade/comp-check/page.tsx`: em dash x1 (`:10`)
- `app/arcade/gut-check/page.tsx`: em dash x3 (`:11, :18, :26`)
- `app/arcade/gut-check/practice/page.tsx`: em dash x2 (`:11, :21`)
- `app/arcade/layout.tsx`: em dash x2 (`:30, :37`)
- `app/arcade/page.tsx`: em dash x1 (checker); grep finds 3 (`:139, :144, :152`)
- `app/arcade/table-talk/page.tsx`: em dash x6, "Buy" x1 (`:24`)
- `app/layout.tsx`: "buying" x2 (`:13, :55`)
- `components/CardboardFlipBanner.tsx`: "BUY" x1 (`:76`, mock game screen)
- `components/PocketMoneyScreenshotStrip.tsx`: spaced hyphen x2 (`:84, :85`, `calc()`, **false positive**)
- `components/SignUpForm.tsx`: em dash x1 (`:62`)
- `components/arcade/gutcheck/GutCheckGame.tsx`: em dash x2 (`:135, :203`)
- `components/arcade/tabletalk/TableTalkGame.tsx`: spaced hyphen x1 (`:209`, sort comparator, **false positive**)

Real FAILs: 30. False positives: 4.

**WARN (33)**
- 29 are the JS keyword `return`, picked up by the JSX-text regex across arrow functions. All are **false positives**, in: MagicLinkForm, BlogIndex, `blog/[slug]` (13), home, pocket-money (1), og route, Footer, Nav, PocketMoneyScreenshotStrip, GameShell, PixelSprite, SelectGame, GutCheckGame, TableTalkGame (2), ui/Card.
- `blog/page.tsx`: "investing" in the meta description. **Rewrite** (see inventory).
- `blog/[slug]/page.tsx`: "unlock" in the CTA lead. **Rewrite** (W1).
- `pocket-money/page.tsx`: "returns" / "Returns" x3. **Keep.** These are product returns (refunds logged in the app), not investment returns.

**Checker gaps (for backend-developer, owner of the script):** (1) It misses dashes in JSX text that a `{" "}` or `<span>` splits. Grep finds 38 visible em-dash lines in `apps/web/app` + `components`; the checker reports 23. (2) The `return` false positives bury real WARNs. (3) `Pok&eacute;mon` (WaitlistForm `:87`) is invisible to both checks. Render-correct, but use a literal "é".

**Also checked (outside the task file list, user-facing):** `lib/arcade/tabletalk/data.ts` FAIL em dash x3 (`:53` "Big swing — big risk.", `:74` "Might snap a discount — or snap them.", `:132` dialogue) and WARN "really" x1 (`:137`, character dialogue, keep). Pocket Money app: em dash x12 (`layout.tsx:16`; signup `:10-15` currency labels and `:457`; `GrailShare.tsx:80,145,215`; `AddFundsForm.tsx:336`; `AddWishlistItemForm.tsx:231`; `AccountClient.tsx:239`), "grab" x1 (`AccountClient.tsx:239` "grab it from the address bar", UI instruction, not a purchase; rewrite to avoid the FAIL). Cardboard Flip static game JS: raw em-dash counts (including comments) are game.bundle.js 23, game.js 4, intro.js 6, market.js 8, progress.js 3, rules.js 1. `index.html` has 2, both placeholder glyphs in result fields (`:98-99`, data, not prose).

---

## 3. Flag lists

**Em dashes (visible, apps/web):** listed in section 2. Plus `app/(public)/page.tsx:132,301`, `table-talk/page.tsx:23,49,54,60,64,68,76`, `gut-check/page.tsx:81,98`, `TableTalkGame.tsx:154,217`. All page-title separators (`Origins —`, `Pocket Money —`, `Gut Check —`, `Table Talk —`) become colons in sentence case.

**Unaccented "Pokemon":** one in apps/web prose: `pocket-money/page.tsx:39` (`keywords` meta). Recommend that seo drops the `keywords` array (search engines ignore it). None in Pocket Money app strings. None in the 12 articles' prose.

**Buying directives / purchase framing (non-article):** root description and JSON-LD "buying advice" (W3), NewsletterPreferences "buying advice" (W4), FeaturedCabinet `:48` "Buy low, sell high" (a money cliché and a directive: rewrite), CardboardFlipBanner mock "BUY", Table Talk "Buy or walk away" / "know when to buy" / "every card you buy" / game button "BUY $x" / "Cards bought" / "Cards purchased", home "log what you buy" x2. "Restock alerts" on home `:335` and "restocks" `:61` read as purchase pressure (the newsletter deck already cut "restock alerts" from /newsletter). Upgrade "Market alerts: Restocks and sharp price moves" is kept because it describes a planned feature, not a call to act.

**Arcade-flavoured language:** "INSERT COIN" (`arcade/page.tsx:33`), "HIGH SCORES" (`:187, :208`, `FeaturedCabinet:58`), "PRESS START" (`FeaturedCabinet:30,55`), "NOW PLAYING" (`:19`), "cabinet" (`arcade/page.tsx:144`, `ComingSoonScreen:46`, `SelectGame:88,104`, `GameShell` "MORE CABINETS"), "[PLAYER]" placeholder (`GameShell:104`), "SELECT GAME", "STORY SIM", "BINDER GRAIL ARCADE", "PLAYER" HUD, the marquee ticker, and ALL-CAPS for every label. No "level up" or "player one" found. The site's own name "Arcade" (nav, footer, route) is itself the flavour. **Decision for Jonathan:** keep the `/arcade` route but label the section "Games" in nav, footer and headings.

---

## 4. Inventory by section

Verdict key: **K** keep, **R** rewrite, **C** cut. Lines without a reason are kept as-is.

### Global (root layout, nav, footer, 404, OG, llms.txt)
| File:line | Current | V | Reason |
|---|---|---|---|
| `app/layout.tsx:9` | "Binder Grail: Pokémon TCG Market Analysis and Collecting" (default title) | R | Title case. It shows on login, signup and account. Sentence case: "Binder Grail: Pokémon TCG analysis and tools". |
| `app/layout.tsx:13,55` | "...honest buying advice for casual collectors." | R | W3. "Casual" conflicts with "budget-minded". |
| `Nav.tsx:21` | "Posts" | R | The revamp hub has guides, not a feed. "Guides" (seo to confirm against `/blog` keyword). |
| `Nav.tsx:22` | "CR Newsletter" | R | Strangers do not know "CR". "Common Rare". |
| `Nav.tsx:23,24,28` | "Origins", "Pocket Money", "About" | K | |
| `Nav.tsx:27` | "Arcade" + "(new)" | R | "Games" (decision). Drop "new" after launch. |
| `Nav.tsx:101,144` | "Sign up" / "Sign up free" | R | Desktop and mobile disagree. Use one: "Sign up free". |
| `Nav.tsx:109` | "Close menu" / "Open menu" | K | |
| `Footer.tsx:11-38` | column heads "Read", "Tools", "Play", "About"; links | R | "Play" becomes "Games". "Posts" becomes "Guides". "Premium" becomes "Premium waitlist" (W2 sweep). "About" is duplicated as head and link: rename the head "Binder Grail". |
| `Footer.tsx:76` | "Collect smarter. Spend less. Chase your grail." | R | Tied to the old hero. Replace with the new hero line (see 6). |
| `Footer.tsx:102,105` | "© {year} Binder Grail" / "Pokémon TCG tools and market analysis for frugal collectors." | K | Add a new slot: "Independent. Not affiliated with The Pokémon Company, PSA, or any retailer." |
| `not-found.tsx:20,23` | "This card's not in the binder." / "The page you're looking for doesn't exist or may have moved." | K / R | Headline keep. Lead: "This page moved or never existed." |
| `not-found.tsx:27,30` | "Back to homepage" / "Browse all posts" | R | "Go home" / "Read the guides". |
| `api/og/route.tsx:59` | "Collect smarter. Spend less. Chase your grail." | R | Follows the new hero. |
| `api/og/route.tsx:111,155` | "BINDER GRAIL" / "Pokémon TCG guides for frugal collectors" | K | |
| `public/llms.txt:3-7` | summary | R | "a games arcade" becomes "free browser games". Cadence string (see 1). seo owns. |
| `public/llms.txt:52` | "Four ways to profit, from sealed holds..." | R | Money-return framing. "Four approaches, from sealed holds to flipping, compared by difficulty and risk." seo owns. |
| `public/llms.txt:39-74` | guide titles | K | Mirror article titles. They change only if blog-writer retitles. |

### Hub: home (`app/(public)/page.tsx`)
| Line | Current | V | Reason |
|---|---|---|---|
| 17,25,31 | "Binder Grail: Pokémon TCG tools and market analysis" (51) | K | Sentence case and in range. |
| 19 | home description (142) | R | "spend smarter" is soft. "Pokémon TCG market analysis, a free budget tracker, and the Common Rare newsletter, for collectors who want the hobby without the overspend." (seo to fit) |
| 26,32 | OG/Twitter "Pokémon TCG tools and market analysis for budget-minded collectors." | K | |
| 61 | "The weekly newsletter: market moves, restocks, a plain verdict on every product." | R | "restocks" (pressure). "Verdict" can read as a buy call. "The weekly newsletter: market moves and a plain read on every new product." |
| 63 | badge "Weekly" | K | True today (cadence constant). |
| 67 | "A free Pokémon budget tracker. Set a monthly budget and log what you buy." | R | FAIL. "...Set a monthly budget and log every purchase." |
| 73 | "Daily Pokémon TCG games, free to play. Start with The Cardboard Flip." | R | No dailies are live. "Free Pokémon TCG games. Start with The Cardboard Flip." |
| 75 | badge "new" | K | |
| 81-85 | PM feature list (6 items) | K | Accurate. Line 84 "actually": cut. |
| 121 | kicker "Pokémon TCG · For frugal collectors" | K | |
| 124-128 | H1 "Collect smarter. Spend less. Chase your grail." | R | Three-beat slogan from the old site. Revamp hero options in 6. |
| 131-133 | lead with em dash, "built to help you collect consciously" | R | Em dash, and "consciously" repeats "budget-conscious". "Market analysis, a free budget tracker, and a weekly newsletter for Pokémon TCG collectors on a budget." (20 words) |
| 137 | button "Explore Binder Grail" (goes to /blog) | R | Label does not name the destination. "Read the guides". |
| 140 | "Read Common Rare, our newsletter" | R | 32 chars over the 24 secondary-button limit. "Read Common Rare". |
| 175 | dashboard alt text | K | Descriptive. |
| 187 | kicker "Pocket Money · A Binder Grail app" | K | |
| 188 | "A Pokémon budget tracker that's actually free" | K | Earns its claim with the chips. |
| 189 | lead "...log what you buy, and always know where you stand before the next drop. No account fees, no catch." | R | FAIL "buy". "drop" is release hype. "Set a monthly budget, log every purchase, and know where you stand. No fees, no catch." |
| 193 | chips "Free forever", "No bank linking, ever", "No ads", "Your data is yours" | K | The four fixed promises. |
| 221,224 | "Start tracking free" / "See how it works" | K | |
| 235,237 | "Latest" / "All posts" | R | "All posts" becomes "All guides" (match nav). |
| 293 | "Tools" (heading over Origins only) | R | One item under "Tools" while Pocket Money sits elsewhere. "Coming next". |
| 299 | "a Binder Grail app" | K | |
| 305 | "Learn more" | R | "Join the waitlist". |
| 329 | kicker "Common Rare · A Binder Grail newsletter" | K | |
| 332 | "The weekly read for frugal collectors." | K | Matches about. |
| 335 | lead "Market moves, restock alerts, and a plain verdict on every new Pokémon TCG product. Free, every week." | R | Cut "restock alerts" (same reason as /newsletter deck). "Market moves and a plain read on every new Pokémon TCG product. Free." |
| 339,341 | "Subscribe to Common Rare" / "Free, every week. Unsubscribe anytime." | K / R | Helper: "Free. Unsubscribe anytime." (cadence is already in the H2). |

### Hub: about (`app/(public)/about/page.tsx`): already through a copy deck
| Line | Current | V | Reason |
|---|---|---|---|
| 8,10,15,17 | metadata | K | OG title "About Binder Grail" is fine. |
| 28,33,38 | "What's here" bodies | K | Accurate, Origins framed as "in the works". |
| 47,49 | "About Binder Grail" / lead | K | Orientation H1 is allowed. |
| 58 | "Knowing when to hold and when to sell is applied logistics." | R | Money-advice drift ("when to sell/hold"). "Reading the market is applied logistics." |
| 61,64,67 | bio paragraphs | K | Jon's voice. Specific and dry. |
| 93,108 | "Subscribe to Common Rare" x2 | K | |
| 105 | "The weekly read for frugal collectors." | K | |

### Upgrade (`app/(public)/upgrade/`): already through a copy deck
| Line | Current | V | Reason |
|---|---|---|---|
| layout `:4,11` | "Common Rare Premium waitlist: deeper Pokémon TCG data" (53) | K | |
| layout `:6,13` | "...the full Sleeper List, PSA population data and market alerts." | R | Missing Oxford comma: "data, and market alerts". |
| page `:12-22` | three planned features | K | Labelled "What's planned". |
| page `:52,73,77` | success / "Join the waitlist" / error | K | |
| page `:90-101` | kicker, H1, "Not on sale yet", lead, helper | K | Honest and specific. |
| page `:130-133` | "Already have an account? Go to your account" | K | |

### Journal: blog index and article chrome
| File:line | Current | V | Reason |
|---|---|---|---|
| `blog/page.tsx:8` | "Pokémon TCG Guides: Collecting, Grading and Sealed Product" | R | Title case, and no Oxford comma. "Pokémon TCG guides: collecting, grading, and sealed product" (59). |
| `blog/page.tsx:10` | "...collecting and investing guides on sealed product, grading, print cycles and market timing..." | R | WARN "investing" and "market timing" (money drift). "Pokémon TCG guides on sealed product, grading, print cycles, and set releases. Frameworks and data so you can decide for yourself." (seo to fit) |
| `blog/page.tsx:24` | OG image "Pokémon TCG guides and market analysis" | K | |
| `BlogIndex.tsx:30` | H1 "All posts" | R | "Guides" (matches nav). |
| `BlogIndex.tsx:9,36` | filters "All / Market / Advice", "Filter posts by topic" | K | "posts" becomes "guides". |
| `[slug]/page.tsx:236` | "← All posts" | R | "All guides". |
| `[slug]/page.tsx:142,152` | fallback alt "Pokémon TCG blog image" | R | Useless alt. Fall back to `alt=""` (decorative) and require alt in MDX. |
| `[slug]/page.tsx:248` | "· Updated {Month Year}" | K | |
| `[slug]/page.tsx:281-283` | CTA kicker, title, lead | R | W1. |
| `ArticleHero.tsx:25` | "{n} min read" | K | |
| Frontmatter (surfaced on cards, OG, home "Latest") | e.g. "Best Sealed Pokémon Products to Hold Long-Term"; descriptions with "where to actually buy", "What to buy", "when to buy or sell", "The best places to buy", "killing your budget", em dashes in 3 descriptions | R | Owned by blog-writer. Listed in 5 because they surface in hub cards. |

### Newsletter (`/newsletter`, `/newsletter/[id]`): already through a copy deck
| File:line | Current | V | Reason |
|---|---|---|---|
| `newsletter/page.tsx:10-11` | title/description | K | Indexing decision is still open (noindex). |
| `newsletter/page.tsx:37-43` | kicker, "Every issue, one place.", lead | K | |
| `NewsletterArchive.tsx:10,130` | filters, "Filter issues by topic" | K | |
| `NewsletterArchive.tsx:78,81` | "{n} more in the archive" / "Create a free Binder Grail account to read every issue. No payment needed." | K | |
| `NewsletterArchive.tsx:85` | "Create free account" | R | Missing article. "Create a free account". |
| `NewsletterArchive.tsx:117` | "No issues to show right now. Check back soon." | R | This state shows when the Beehiiv fetch fails or returns nothing. Say what happened and give a next step: "The archive didn't load. Read recent issues at commonrare.bindergrail.com." |
| `[id]/page.tsx:27` | "Issue Not Found" | R | Title case. "Issue not found". |
| `[id]/page.tsx:29,88-90` | double suffix; CTA mismatch | R | W14. |
| `[id]/page.tsx:61` | "← Archive" | K | |

### Pocket Money landing (`app/(public)/pocket-money/page.tsx`)
| Line | Current | V | Reason |
|---|---|---|---|
| 1-7 | Canva logo comments with em dashes | K | Code comments, not visible. |
| 26 | OG fallback "Pocket Money: envelope budgeting with wallet stashes" | K | |
| 29,49 | "Pocket Money — Hobby Budget App with Wallet Stashes" | R | Em dash and title case. "Pocket Money: a hobby budget app with wallet stashes" (52). |
| 31 | description (154) | K | Accurate and promise-safe. |
| 32-43 | `keywords` array incl. "Pokemon TCG budget tracker" | C | FAIL, and search engines ignore it (seo). |
| 51 | OG description | K | |
| 61 | FAQ "Yes. Pocket Money is completely free. Create an account and your login works across every Binder Grail tool." | R | Use the promise wording: "Yes. Free forever, with no ads." Login claim per W12. |
| 65 | "No, and it never will. ...Nothing to link, nothing to leak." | R | Cut "completely" and "privacy-first". Otherwise strong. |
| 69,73,77,81,85 | FAQ answers | R | Cut "just", "exactly", "fully", "automatically". The content is accurate. |
| 90-94 | hero points | K | "whatever" is casual but on-voice. |
| 100-120 | six feature cards | K | Line 100: cut "Classic envelope budgeting." (repeats). |
| 170,173 | "a Binder Grail app" / "Open the app" | K | |
| 180 | kicker "Pokémon TCG · Budget tracker" | K | |
| 183-185 | "Collect on a budget. Not a prayer." | K | The strongest headline on the site. Bold, specific, family voice. |
| 188-189 | "Set your monthly limit. Log every purchase. Know exactly where you stand before you swipe." | R | Cut "exactly". |
| 203,206,210 | "Create your free account" / "Already tracking? Sign in" / helper | K / K / R | Helper per W12. |
| 236-237 | "Budgeting built for hobby money" + lead | K | |
| 258,260 | "Questions collectors ask" / "Start budgeting free" | K | |
| Strip `:20-41` | captions | R | `:41` "Works great on your phone": unproven adjective. "On your phone, too." |
| Strip `:61-62` | "See it in action" / "Real screenshots, no mockups. This is the app you get." | K | Specific, and it earns trust. |

### Origins (`app/(public)/origins/page.tsx`, `OriginsScreenshotStrip.tsx`)
| Line | Current | V | Reason |
|---|---|---|---|
| 19,27 | "Origins — Pokémon TCG Collection Tracker" | R | Em dash, title case, no pre-launch signal. "Origins: a Pokémon TCG collection tracker (coming soon)" (55). |
| 21,29 | descriptions | R | W11. The OG version must say "Coming soon". |
| 47-49 | JSON-LD SoftwareApplication + Offer | R | Owned by seo. A non-existent app should not be marked up as available. |
| 62 | badge "Coming soon" | K | |
| 67 | kicker "Pokémon TCG · Collection tracker" | K | |
| 70-74 | "Your collection. Every card. One place." | K | Deliberate parallel fragments. It reads as a promise of what is coming. |
| 77-78 | lead | R | W11. |
| 83-85 | bullets ("Search the TCGdex database — every set, every card") | R | Em dash. Reframe in future tense: "Every set and card from the TCGdex database". |
| 94,96 | "Get notified at launch" / "No spam. Just a launch notification." | R | "Just". "One email at launch. No spam." |
| Strip `:39` | "App preview · scroll to see more" | R | Images are mockups (site-map). "Design preview. The app is in development." |
| Strip `:11,19,27` | alt texts | K | Factual about the images. |

### Games (arcade lobby, game pages, components, game strings)
Whole-section verdict: **rewrite to the games voice (see 6), sentence case, no arcade jargon.** Item notes:
| File:line | Current | V | Reason |
|---|---|---|---|
| `arcade/layout.tsx:28` | title "Arcade" | R | 6 chars, and the title has no keyword. "Free Pokémon TCG games: flip, haggle, and grade" (47, seo to fit). |
| `arcade/layout.tsx:30,37` | descriptions | R | Em dashes. W8. |
| `arcade/page.tsx:33-40` | marquee ticker incl. "INSERT COIN" | C | Arcade flavour, and motion copy carries no information. |
| `:71,74` | "BINDERGRAIL.COM" / "BINDER GRAIL ARCADE" | R | The site header already frames the page. H1: "Games". |
| `:44-57` | frame tiers COMMON/RARE/HOLO/GRAIL, "50 TOKENS" etc. | R | Future tense until tokens are live (W9). |
| `:93-96` | "TODAY'S DAILIES" / "{date} · resets at midnight ET" | R | Hide until a daily launches. Then: "Today's dailies". |
| `:103,112` | "Five raw cards. Call the grade." / "Higher or lower on sold prices." | R / K | W7. |
| `:106,115` | "NOT PLAYED" | K | Sentence case: "Not played". |
| `:136-153` | tokens block with 3 em dashes, "cabinet", "high scores" | R | "Play is free and unlimited. Tokens are earned by playing, never sold." Future tense for earning (W9). The paid line stays: "Paid extras, when they come, are cosmetic: themes and optional enhancements. Never pay to play or pay to win." |
| `:184-193` | "MISSED A DAILY?" band | R | W5. |
| `:204-215` | arcade footer ("BINDER GRAIL ARCADE 2026", "HIGH SCORES", "HOW TO PLAY") | C | It duplicates the site footer and holds dead links (W15). |
| `FeaturedCabinet.tsx:19,21-31,38,55,58` | "NOW PLAYING", "THE CARDBOARD FLIP", "DAY 01 / 30", "PRESS START", "STORY SIM", "30 DAYS", "HIGH SCORES" | R | Jargon. Button: "Play free". Chips: "Story", "30 days". Cut "HIGH SCORES". |
| `FeaturedCabinet.tsx:48-49` | "Buy low, sell high and make rent every week..." | R | Directive and money cliché. "Flip sealed product, make rent every week, and open your own card shop in 30 days." |
| `FeaturedBest.tsx:14` | "NO RUNS YET" | K | Sentence case: "No runs yet". |
| `config.ts:34,46,57,68,37,71` | blurbs; "UNLIMITED RUNS", "ENDLESS VENDORS" | K / R | Flip and Comp Check blurbs keep. Gut Check per W7. Table Talk `:68` "before he loses his patience" becomes "before the vendor loses patience" (matches llms.txt). |
| `SelectGame.tsx:15-18,57,88-89,95,104` | "ALL/DAILY/ARCADE/STORY", "SELECT GAME", "NEXT CABINET", "CAST A VOTE", "COMING SOON", "This cabinet is still being wired up." | R | Filter "Arcade" becomes "Quick play". Heading "All games". Vote per W13. "Still in development." |
| `ComingSoonScreen.tsx:43,46` | "COMING SOON" / "This cabinet is being wired up. New dailies drop at midnight ET." | R | It implies dailies exist. "This game is not live yet. Play The Cardboard Flip while you wait." |
| `DailyTile.tsx:37,42`, `CabinetCard.tsx:85` | "COMING SOON" / "PLAY" | K | Sentence case. |
| `CabinetCard.tsx:17,27,54,56` | "OPEN YOUR OWN SHOP", "GRADE", "SAL", "Hundred eighty. Firm. ...Mostly firm." | K | Illustration flavour. The dialogue line is good. |
| `PlayerHud.tsx:18,22,28`, `TopBarTokens.tsx:24` | "TOKENS", "DAY STREAK", "SIGN IN" | K | Sentence case. Hide until live (W9). |
| `StreakStrip.tsx:36,38,61` | "DAILY STREAK", "{n} DAYS", "Play both dailies today to keep it alive." | K | Shows only after launch. |
| `GameShell.tsx:58,93,94,104,112` | "HOW TO PLAY", "YOUR STATS", "TODAY'S TOP 5", "[PLAYER]" / "[--]", "MORE CABINETS" | R | Empty placeholders read as broken. Empty state: "No scores yet today." "More games". |
| `GameKeys` / KEYS arrays | "Move between tactics", "Activate", "Back to lobby", "Call the grade", "Lock in / next", "Higher / lower", "Next card" | K | "Back to lobby" becomes "Back to games". |
| `gut-check/page.tsx:11,18` | "Gut Check — Guess the PSA Grade" | R | "Gut Check: guess the PSA grade of a Pokémon card" (48). |
| `gut-check/page.tsx:26` (also practice `:21`) | "Study the card — front, back and the condition notes." | R | "Study the front, the back, and the condition notes." |
| `gut-check/page.tsx:75` | H1 "Can You Guess the PSA Grade? \| Gut Check" | R | A pipe in an H1, and title case. "Can you guess the PSA grade?" |
| `gut-check/page.tsx:78-82` | intro with em dash | R | "...the visible clues: centering, corners, edges, surface, and whitening." |
| `gut-check/page.tsx:86-91` | how-it-works list | R | W6 legend. The rest keeps. |
| `gut-check/page.tsx:97-100` | "What moves a grade" with em dash | R | Swap the dash for a period. The disclaimer is good. |
| `gut-check/page.tsx:103-105` | PSA non-affiliation | K | Model disclaimer. Reuse it on the footer. |
| `practice/page.tsx:11,13,55` | "Gut Check — Practice" / description / "Practice mode" | R | "Gut Check practice: unlimited PSA grade guessing" (47). Description per W8. |
| `comp-check/page.tsx:8,10` | "Comp Check" / em-dash description | R | Title has no keyword. "Comp Check: higher or lower on Pokémon card prices (coming soon)". |
| `comp-check/page.tsx:15-17` | how to play | K | |
| `table-talk/page.tsx:7,14,49` | "Table Talk — Haggle at the Card Show" | R | "Table Talk: a card-show haggling game" (37; seo may extend). |
| `table-talk/page.tsx:9,16` | descriptions | K | |
| `table-talk/page.tsx:22-24` | how to play ("— watch how they react", "Buy or walk away") | R | "Use tactics to talk the price down. Watch how they react." "Take the deal or walk away, but don't get thrown out." |
| `table-talk/page.tsx:52-55,60-68,74-76` | body, vendors, scoring (6 em dashes, "buy" x2) | R | Colons for the vendor list. "know when to deal or walk". "every card you take home in a run". "Walking away is free. Only an angry vendor ends the run." |
| `TableTalkGame.tsx:148-160` | "Card-show haggling", "TABLE TALK", "Work the table... — and quit before...", "▶ START HAGGLING", "Score = total money saved before you're thrown out." | R | Em dash. "Start haggling". "Your score is the money you save before you're thrown out." |
| `TableTalkGame.tsx:188-229` | result rows ("You paid", "Cards bought", "Cards purchased", "Avg / card") | R | "Cards bought" and "Cards purchased" for one stat: use "Deals made" in both. |
| `TableTalkGame.tsx:215-218` | thrown-out text with em dash | R | Swap the dash for a period. |
| `TableTalkGame.tsx:235,239,337,339` | leaderboard line, "PLAY AGAIN", "BUY $x", "WALK AWAY" | R | W9. "Deal at $x". |
| `GutCheckGame.tsx:55-57` | "DEAD ON" / "CLOSE" / "OFF BY n" | K | Sentence case. |
| `GutCheckGame.tsx:135` | "Couldn't submit — check your connection and try again." | R | "Your guess didn't send. Check your connection and try again." |
| `GutCheckGame.tsx:190-203` | "COPIED!", "SHARE RESULT", "PRACTICE", "PLAY AGAIN", "Next Gut Check drops at midnight ET.", "Practice is unlimited — play as much as you want." | R | "Copied", "Share result". "The next Gut Check opens at midnight ET." "Practice is unlimited." |
| `GutCheckGame.tsx:243,250,302,340,359,418,445` | alts, "IMAGE PENDING", "CALL THE GRADE", "LOCK IN", "Zoomed card", "HOW EVERYONE GUESSED", "SEE RESULTS" / "NEXT CARD" | K | Sentence case. "IMAGE PENDING" becomes "Image coming". |
| `lib/arcade/tabletalk/data.ts:45-88` | tactic labels and hints (2 em dashes) | R | "Big swing, big risk." "Might snap a discount. Might snap them." Others keep. |
| `lib/arcade/tabletalk/data.ts:114-200` | vendor blurbs and dialogue | K | Good character writing. Every vendor is "he": vary it (low priority). |
| `CardboardFlipBanner.tsx:24,30-32,35,43,45` | "New · A Binder Grail game · Free demo", story lead, chips, "Play free", "About 10 minutes a run" | K | Concrete and on-voice ("Sneaker resale is dead." is fiction framing). |
| `CardboardFlipBanner.tsx:56-81` | mock game screen incl. "BUY", "LEAKER: A mega-streamer is opening a case of Dark Flames live this week." | R | FAIL "BUY". frontend-design to swap the text mock for a real screenshot image. |
| `CardboardFlipBanner.tsx:102,105` | "Can you flip $1,500 into your own card shop in 30 days? A free game from Binder Grail." / "Play the demo" | K | |
| `public/games/thecardboardflip/index.html` | title "The Cardboard Flip"; descriptions "$1,500. 30 days. Flip sealed trading card product..." | K | Static, game-owned. In-game "BUY" is a mechanic. Dash counts in section 2. |

### Account (auth + dashboard)
| File:line | Current | V | Reason |
|---|---|---|---|
| `(auth)/layout.tsx`, `(dashboard)/layout.tsx` | no title (inherits the root default) | R | Add titles: "Sign in", "Create your account", "Account", "Delete account" (noindex, but tabs and history show them). seo. |
| `login/page.tsx:7` | "Sign in" / "Enter your email and we'll send you a magic link." | K | |
| `signup/page.tsx:10-11,17,22` | "Create your account" / "...magic link to get started." / "Already have an account? Sign in" | K | "to get started" can go. |
| `MagicLinkForm.tsx:41,49,62` | "Email address", "your@email.com", "Sending…" / "Send magic link" | K | |
| `MagicLinkForm.tsx:57` + `useMagicLink.ts:27` | raw Supabase `error.message`, else "Something went wrong. Please try again." | R | Raw provider errors reach users. Map them: rate limit becomes "Too many requests. Wait a minute, then try again."; invalid email becomes "That email doesn't look right. Check it and try again."; fallback "The link didn't send. Try again in a minute." (backend-developer for the mapping). |
| `MagicLinkSent.tsx:5-8` | "Check your inbox" / "We sent a magic link to {email}. Click it to {action}. No password needed." | K | |
| `account/page.tsx:29` | "Account" | K | |
| `AccountDetails.tsx:7,12,15` | "Your account", "Free", "Member since {date}" | K | |
| `NewsletterPreferences.tsx:7-8,10,14-15` | labels / W4 / unsubscribe note | K / R / K | |
| `NewsletterToggle.tsx:38` | "Receiving weekly issues" / "Not subscribed" | K | Cadence constant. Pair: "Subscribed" / "Not subscribed" is cadence-proof. |
| `NewsletterToggle.tsx:43` | "Something went wrong. Please try again." | R | "Your preference didn't save. Try again." |
| `PlanSummary.tsx` | W2 | R | |
| `AccountActions.tsx:9,13` | "Delete account" / "Sign out" | K | |
| `delete/page.tsx:7-13` | "Account deletion is coming soon. In the meantime, email us at ... and we'll take care of it promptly." | R | Cut "promptly" and "In the meantime". "Self-serve deletion is coming. Until then, email hello@bindergrail.com and we'll delete your account." |
| `delete/page.tsx:16` | "← Back to account" | K | |

### Forms (shared)
| File:line | Current | V | Reason |
|---|---|---|---|
| `SignUpForm.tsx:36` | "You're in. Check your inbox for a welcome email." | K | Verify that Beehiiv sends a welcome email (Jon). |
| `SignUpForm.tsx:62` | "Signing up…" / "Sign up — it's free" | R | W1. "Subscribing…" / "Subscribe free". |
| `SignUpForm.tsx:66` | "Something went wrong. Please try again." | R | "That didn't go through. Try again in a minute." (matches upgrade). |
| `WaitlistForm.tsx:46,75` | "You're on the list. We'll email you at launch." / "Joining…" / "Notify me" | K | |
| `WaitlistForm.tsx:87-88` | "Also subscribe me to Common Rare, the free weekly Pok&eacute;mon TCG newsletter. Optional, unsubscribe anytime." | K | Literal "é". Cadence constant. |
| `WaitlistForm.tsx:94` | "Something went wrong. Try again." | R | As SignUpForm. |
| `upgrade/page.tsx:68`, all forms | placeholder "your@email.com" | K | |

### Pocket Money app: public strings (`apps/pocket-money`)
| File:line | Current | V | Reason |
|---|---|---|---|
| `app/layout.tsx:16` | "Pocket Money — Pokémon TCG Budget Tracker" | R | Em dash and title case. "Pocket Money: a free Pokémon TCG budget tracker" (47). |
| `app/layout.tsx:20` | "Set a monthly budget, log every purchase, and track your Pokémon TCG spending. A Binder Grail tool." (99) | R | Short. Add the promise: "...Free forever, no bank linking, no ads." |
| `manifest.ts:6-7` | "Pocket Money" | K | |
| `login/page.tsx:111,125,137,169,186` | "Sign in to Pocket Money", placeholders, "Signing in..." / "Sign in", "Don't have an account? Sign up" | K | Use "…" (the web app uses the ellipsis character). |
| `login/page.tsx:36` | "That sign-in link didn't work. Try signing in with your password." | K | Good error pattern. |
| `signup/page.tsx:10-15` | "GBP — British Pound" etc. | R | Em dashes. "GBP (British Pound)". |
| `signup/page.tsx:142` | "Your session expired. Sign in and set your budget from the dashboard." | K | Model error. |
| `signup/page.tsx:180-202` | "Check your email" / "...to activate your account, then sign in to finish setting up your budget." / "Go to sign in" | K | |
| `signup/page.tsx:230,237` | "Welcome, Trainer." / "Create your account to start tracking your Pokémon TCG budget." | K | "Trainer" is the one in-world wink. It is acceptable as long as it stays singular. |
| `signup/page.tsx:252` | placeholder "Ash Ketchum" | R | A character name as a placeholder leans on a trademark. "Your name". |
| `signup/page.tsx:274,317-318,346` | "Min. 8 characters", newsletter opt-in, "Creating account..." / "Continue" | K | |
| `signup/page.tsx:400-402,457,484` | "What's your monthly hobby budget?", "You can change this any time in settings.", "This is your monthly envelope — your hobby money, your rules.", "Set my budget" | K / K / R / K | Em dash: "This is your monthly envelope. Your hobby money, your rules." |
| `signup/page.tsx:510,526-535` | "Step 3 of 3", "Here's your Pocket Money.", three cards | R | `:535` "Flip something? Put it back in the Bag.": "the Bag" is undefined anywhere in the app. "Sold something? Send the money to your pocket, a stash, or your grail." |
| `api/og/grail/route.tsx:17,75` | "My grail" / "Caught the day it hit the list." | K | |
| In-app (behind auth, not inventoried line by line) | 5 em dashes in GrailShare, AddFundsForm, AddWishlistItemForm, AccountClient; "grab it from the address bar" | R | List for a later Pocket Money pass. |

---

## 5. Published articles: dash and directive counts (bodies untouched)

12 files in `apps/web/content/blog/` (site-map lists 11; `is-grading-pokemon-cards-worth-it` is staged, not committed). Counts are checker hits for the whole file (frontmatter + body). "Directives" includes descriptive uses of "buy" ("how to buy"); blog-writer judges each.

| Article | Em/en dash | Purchase-directive FAIL | Other FAIL | Money-advice WARN |
|---|---|---|---|---|
| best-sealed-pokemon-products-to-hold | 14 | 19 | title 46, desc 124, time word 1 | 7 |
| how-to-build-a-pokemon-collection-on-a-budget | 17 | 22 | title 45, time words 2 | 2 |
| how-to-buy-pokemon-cards-for-kids | 0 | 14 | desc 130, time word 1 | 3 |
| how-to-buy-pokemon-cards-like-a-sneakerhead | 12 | 19 | title 43, time word 1 | 1 |
| how-to-collect-pokemon-cards-in-2026 | 8 | 12 | desc 126, time words 4 | 0 |
| how-to-evaluate-a-new-pokemon-set | 11 | 11 | title 48 | 3 |
| how-to-make-money-with-pokemon-cards | 17 | 6 | none | 8 |
| is-grading-pokemon-cards-worth-it | 0 | 0 | none | 3 |
| modern-vs-vintage-pokemon-investing | 9 | 3 | title 63, desc 134, time words 2 | 11 |
| three-things-to-beat-pokemon-tcg-scalpers | 5 | 8 | title 61, desc 139 | 1 |
| understanding-pokemon-print-cycles | 14 | 12 | title 66, desc 136 | 8 |
| where-to-find-good-pokemon-card-deals | 0 | 4 | none | 0 |
| **Total** | **107** | **130** | | **47** |

Unaccented "Pokemon" in prose: 0. Spaced-hyphen dashes: 0. The frontmatter descriptions surface on hub cards and OG images. Worst offenders: "where to actually buy" (budget), "What to buy, what to avoid" (2026), "when to buy or sell" (print cycles), "The best places to buy" (deals), em dashes in sneakerhead, make-money and scalpers descriptions.

---

## 6. Voice and tone sheet (one family, nine rooms)

**Family rules (every section):** a knowledgeable friend who has done the math. Claim first, specific second. Sentence case everywhere, including buttons and game UI (no ALL CAPS copy; use a caps CSS style where the design wants it, so screen readers and the checker see real case). No em dashes, no hype words ("drop", "insane", "must"), no purchase directives, no unverified numbers. One promise per surface. Numbers are set as figures. "Pokémon" always accented.

**Signature moves the revamp keeps:** the short parallel fragment ("Collect on a budget. Not a prayer."), the plain negative promise ("No bank linking, ever."), and status honesty ("Not on sale yet").

| Section | Reader and job | Register | Sentence shape | Do | Don't | Sample (new) |
|---|---|---|---|---|---|---|
| **Hub** (`/`) | A stranger deciding in two seconds whether this site respects their money. Route them. | Confident, spare, a little dry | 3 to 7 word headline, one-sentence lead, nouns over adjectives | Name the three doors plainly. Let the status badges carry the "live / soon" truth | Slogans with three beats. "Explore", "discover". Cadence promises in more than one place | "Budget the hobby. Keep the grail." / "Pokémon TCG analysis, a free budget tracker, and a weekly newsletter for collectors with a real budget." |
| **Journal** (`/blog`) | A searcher with a specific question. Answer it, show the method. | Analytical, calm, evidence first | Declarative, with dated figures and labelled leans | "Here's how to decide." Frameworks, tradeoffs, time windows | "Best X to buy", "don't miss", rankings framed as picks | Index lead: "Frameworks and data for the questions collectors ask. You make the call." |
| **Newsletter** (`/newsletter`, CTAs) | A reader weighing one more email. | Brief, collegial, low pressure | One line plus a reassurance | State what's in it and what it costs (nothing) | "Alerts", "first to know", urgency. Naming a send day | "Market moves and a plain read on every new product. Free. Unsubscribe anytime." |
| **Pocket Money** | A collector who overspent last month. | Warm, wry, practical. The most personal voice | Imperative verbs, short ("Set. Log. Know.") | Lead with the four promises. Concrete mechanics (stashes, holds, grail) | Finance-app language ("optimize", "insights"), bank or AI claims, "completely" | "Collect on a budget. Not a prayer." (keep) |
| **Origins** | A collector curious about a tracker that isn't built yet. | Quiet, precise, future tense where it matters | Noun fragments for vision, one plain status line | Say "coming soon" in the first screen and in every meta string | Present-tense feature claims, value promises ("what it's worth"), JSON-LD as if live | "Your collection. Every card. One place." + "In development. Join the waitlist for launch." |
| **Games** (`/arcade`, games) | Someone with five minutes who likes the hobby. | Playful but grown-up. Wit lives in the game text, not the chrome | Short instructions, one joke at most per screen | Say what the game is in one line and how long a run takes. "Free, unlimited" | "INSERT COIN", "PRESS START", "cabinet", "high scores", ALL CAPS, live claims for unlaunched games, "buy" in instructions | "Table Talk. Talk a card-show vendor down before you get thrown out. Free, unlimited runs." |
| **Account** (`/login`, `/signup`, `/account`) | A user doing a chore. | Neutral, exact, kind | Label, one helper sentence, a button naming the outcome | Errors say what happened plus the next step | Blame, raw provider errors, upsells | "The link didn't send. Try again in a minute." |
| **Upgrade** (`/upgrade`) | A free reader curious about more. | Honest, understated | Status first, then what's planned | "Not on sale yet." Planned features as a list | "Exclusive", "unlock", "upgrade now", prices, scarcity | "Common Rare Premium. Not on sale yet. Join the waitlist to hear when it opens." |
| **About** (`/about`) | Someone checking who is behind the analysis. | First person, plain, credentialed without bragging | Short paragraphs, concrete career nouns | Supply-chain lens, the reason the site exists, independence | Testimonials, follower counts, "passionate" | "I spent a decade in supply chain. Print cycles are supply problems." |

---

## 7. Copy slots frontend-design should reserve (character limits)

Counts include spaces. "Words" is a secondary limit where it matters.

**Global**
| Slot | Limit | Notes |
|---|---|---|
| nav.item | 14 | "Common Rare" (11) is the longest |
| nav.cta | 16 | "Sign up free" |
| footer.column.head | 12 | |
| footer.link | 22 | "The Cardboard Flip" (18) |
| footer.tagline | 60 | one line |
| footer.disclaimer | 110 | **new slot**: non-affiliation line |
| statusBadge.label | 12 | "Coming soon" |
| 404.headline / lead / buttons | 40 / 90 / 20 | |

**Page templates (hub, product, waitlist, games index)**
| Slot | Limit | Notes |
|---|---|---|
| hero.kicker | 40 | "Pokémon TCG · Budget tracker" |
| hero.h1 | 48 (8 words) | Allow a 2 to 3 line break pattern |
| hero.lead | 160 (25 words) | |
| hero.primaryButton | 24 (1 to 3 words) | |
| hero.secondaryButton | 24 | "Read Common Rare" |
| hero.helper | 120 | under buttons |
| promise.chip | 22 | "No bank linking, ever" (21) |
| feature.title / feature.body | 28 / 140 | Pocket Money cards are about 200 today; cut to fit |
| section.h2 / section.lead | 48 / 200 | |
| entryCard.title / body | 20 / 90 | hub "doors" |
| faq.q / faq.a | 60 / 280 | |
| screenshot.caption | 70 | |
| status.line | 60 | "Not on sale yet", "In development" |

**Journal**
| Slot | Limit | Notes |
|---|---|---|
| index.h1 / index.lead | 24 / 140 | |
| card.title / card.description | from frontmatter (60 / 160) | design must survive 66 until articles are retitled |
| article.backLink | 16 | |
| article.cta.kicker / title / lead / button | 30 / 48 / 120 / 18 | |

**Newsletter**
| Slot | Limit |
|---|---|
| gate.title / body / primary / secondary | 32 / 110 / 24 / 12 |
| empty.title / body / action | 40 / 120 / 24 |
| issue.cta.line / button | 48 / 18 |

**Forms and states (all sections)**
| Slot | Limit |
|---|---|
| field.label | 24 |
| field.placeholder | 24 |
| form.button (idle / busy) | 20 / 16 |
| form.success | 90 |
| form.error | 90 (what happened + next step) |
| optIn.label | 120 |
| account.section.label | 24 |
| account.row.helper | 120 |

**Games**
| Slot | Limit | Notes |
|---|---|---|
| game.title | 20 | "The Cardboard Flip" |
| game.oneLiner | 90 | lobby card and meta seed |
| game.chip | 14 | "30 days", "Story" |
| game.runLength | 28 | "About 10 minutes a run" |
| howToPlay.step | 70 (max 4 steps) | |
| key.action | 20 | |
| result.label / result.value | 18 / 12 | "Deals made" |
| result.verdict | 12 | "Dead on", "Off by 2" |
| leaderboard.empty | 40 | "No scores yet today." |
| comingSoon.title / body | 24 / 110 | |
| tokens.explainer | 240 | |
| dialogue.line | 70 | Table Talk bubbles |

**Metadata (copywriter supplies, seo owns)**
| Slot | Limit |
|---|---|
| meta.title (template adds the brand) | 50 to 60 |
| meta.description | 140 to 160 |
| og.title / og.description | 60 / 110 |
| og.image.headline / subline | 60 / 50 |

---

## Open items and consistency sweep

1. **Site-map correction (main session owns `site-map.md`):** the Hosts section says the newsletter "moved to Substack... Unverified". Per the main session, Beehiiv is the provider. The `common-rare-writer` skill note is stale. No user-facing copy names Substack. The agents README "Needs Jonathan" item "Beehiiv or Substack" can close.
2. **Cadence constant** (section 1): frontend-design or backend-developer to add it. 14 strings depend on it.
3. **Arcade live state** (W9): copy depends on whether the arcade migrations ship before the revamp. Decide first, then write tense.
4. **Unverified, Jon to confirm:** newsletter voting (W13), Friday recap (W5), Beehiiv welcome email (SignUpForm success), and web-to-Pocket Money sign-in (W12, backend-developer).
5. **"Arcade" to "Games" label** (nav, footer, H1): Jonathan's call. seo to weigh `/arcade` vs a "games" keyword.
6. **Checker gaps** (section 2): backend-developer.
7. Frontmatter title and description failures across 9 articles: blog-writer refresh pass.

HANDOFF
artifact: .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
status: ready
next: main-session (route: frontend-design for slots and the revamp spec; seo for metadata, JSON-LD on Origins and games, keywords array, llms.txt; backend-developer for checker gaps, auth error mapping, W12 sign-in check; blog-writer for frontmatter and article dash and directive pass)
ask: Decide the four open questions (arcade live state, "Games" label, newsletter vote and Friday recap, cadence constant), then have frontend-design reserve the section 7 slots in the revamp spec. Copywriter will write per-section copy decks against that spec.
changed: none (audit only; nothing outside .claude/handoffs edited)
verified: node scripts/check-copy.mjs on 83 apps/web .tsx files + llms.txt (34 FAIL, of which 4 false positive; 33 WARN, of which 29 false positive); on 12 articles (counts in section 5); on apps/web/lib/arcade (3 FAIL, 1 WARN); on apps/pocket-money app + components (12 em dash FAIL, 1 "grab" FAIL)
blockers: none for the audit. Copy decks are blocked on open items 2 to 5.
