---
id: 2026-12-11-revamp-copy-c.copy-deck
kind: copy-deck
status: ready
from: copywriter
to: seo
created: 2026-12-11
inputs:
  - .claude/handoffs/specs/2026-12-11-revamp-c4-pocket-money.design-spec.md
  - .claude/handoffs/specs/2026-12-11-revamp-c5-origins.design-spec.md
  - .claude/handoffs/specs/2026-12-11-pm-web-account-signin.backend-spec.md
  - .claude/handoffs/copy/2026-12-11-revamp-copy-inventory.audit.md
  - .claude/handoffs/revamp-decisions.md
---

# Copy deck: revamp pass C (/pocket-money, /origins, Pocket Money app strings)

**Reader, job, one promise.** /pocket-money: a collector who overspent last month; decide in one screen; "free forever, no bank linking, no ads"; action: create an account. /origins: a collector curious about a tracker that is not built; join the waitlist; "we'll tell you when it opens"; action: join the waitlist. Pocket Money app: a user doing chores; strings say what happened and the next step.
**Tone dial:** bold, succinct. Pocket Money warm and wry; Origins quiet and future tense.

Headline options weighed (pm.hero.h1): "Collect on a budget. Not a prayer." (kept, inventory verdict K) / "Budget the hobby. Keep the grail." (hub line, would duplicate) / "Hobby money, on a leash." (cute, weaker). Origins h1 kept: "Your collection. Every card. One place." (parallel fragments, the lead carries the future tense).

## /pocket-money (`app/(public)/pocket-money/page.tsx`, `components/pocket-money/*`)

| Slot id | Old | New | Chars | Reason |
|---|---|---|---|---|
| pm.hero.kicker | Pokémon TCG · Budget tracker | unchanged | 28 | |
| pm.hero.h1 | Collect on a budget. Not a prayer. | unchanged | 34 | Strongest line on the site |
| pm.hero.lead | Set your monthly limit. Log every purchase. Know where you stand before you swipe. | Set a monthly limit. Log every purchase. Know where you stand before you swipe. | 79 | Tighter article |
| pm.hero.primaryButton | Create your free account | unchanged | 24 | |
| pm.hero.signin | Already tracking? Sign in | Returning? Sign in | 18 | Old was 25, over the 24 limit |
| pm.qualifier x3 | Free forever / No bank linking / No ads | unchanged | 12 / 15 / 6 | The fixed promises |
| pm.screenshot.alt | Pocket Money's dashboard on a phone: the month's remaining ... (160) | Pocket Money dashboard on a phone: remaining and spent totals, budget bar, wallet stashes, the active grail, and pending holds | 126 | Old was over 140 |
| pm.screenshot.caption | The dashboard, on a phone | unchanged | 25 | |
| pm.specs.h2 / steps.h2 / faq.h2 | What it does / How it works / Questions collectors ask | unchanged | 12 / 12 / 24 | |
| pm.faq.cta | Start budgeting free | unchanged | 20 | |
| spec Transactions | Log spends, returns and sales, ... | Log spends, returns, and sales, each with up to 3 tags. Every entry stays editable. | 83 | Oxford comma |
| spec Currencies | USD, GBP, EUR, JPY, KRW, CAD or AUD, chosen at sign up. | USD, GBP, EUR, JPY, KRW, CAD, or AUD, chosen at signup. | 55 | Oxford comma; noun "signup" |
| step 1 body | Name, email, password and your currency. Pocket Money signs in with a password. | Name, email, password, and currency. Pocket Money has its own password sign-in. | 79 | Oxford comma; "own" sets up FAQ 1 |
| step 3 body | Each spend, return or sale ... | Each spend, return, or sale is one short form, with up to 3 tags. | 65 | Oxford comma |
| Other SPECS / STEPS rows | | unchanged | all under limits | Verified by frontend-design against the app |

**FAQS (visible list and FAQPage JSON-LD, one array; structure untouched):**

| # | Old answer (abridged) | New answer | Chars | Reason |
|---|---|---|---|---|
| 1 | Yes. Pocket Money is completely free. Create an account and your login works across every Binder Grail tool. | Yes. Free forever, with no ads. Pocket Money signs in with an email and a password, separate from the email link that signs you in on bindergrail.com. | 150 | W12: the one-login claim is false (backend spec: web is magic link only, PM is password only). Uses the promise wording, cuts "completely" |
| 2 | No, and it never will. Pocket Money is privacy-first: you log transactions yourself ... completely out of it. ... | No, and it never will. You log each entry yourself, which takes seconds and keeps your bank accounts out of it. Nothing to link, nothing to leak. | 145 | Cut "privacy-first", "completely" |
| 3 | No. It was built by a collector ... work just as well ... | No. A collector built it for hobby money of every kind. Stashes and custom tags work as well for sneakers, gaming, vinyl, or whatever you collect. | 146 | Active voice, cut "just" |
| 4 | ... and watch every balance update automatically. | ... and see every balance update as you go. | 211 | Cut "automatically" |
| 5 | That is exactly what Pocket Money is built for. ... balances plus pending holds ... | That is what Pocket Money is for. Give each hobby its own stash, tag every purchase with up to 3 tags, and see per-stash balances and pending holds at a glance. | 160 | Cut "exactly" |
| 6 | ... get a full gold celebration when it is fully funded. | ... get a gold celebration when it is funded. | 167 | Cut "full" x2 |
| 7 | ... can land in your pocket, in any stash, or get reserved for a wishlist item. | ... can go to your pocket or any stash, or be reserved for a wishlist item. | 162 | Parallel verbs |

Questions unchanged. All answers under 280.

## /origins (`app/(public)/origins/page.tsx`, `components/WaitlistForm.tsx`, `components/origins/WaitlistJoined.tsx`)

| Slot id | Old | New | Chars | Reason |
|---|---|---|---|---|
| origins.kicker | Origins · Pokémon TCG collection tracker | unchanged | 40 | |
| origins.h1 | Your collection. / Every card. / One place. | unchanged | 39 | |
| origins.lead | A collection tracker for every card you own: condition, price paid and grading status. It is in development. Join the waitlist for launch. | Origins will track every card you own: condition, price paid, and grading status. Join the waitlist to hear when it opens. | 122 | Future tense carries pre-launch; the status line already says "In development"; Oxford comma |
| origins.form.label | Email address | unchanged | 13 | |
| origins.form.button / .loading | Join the waitlist / Joining… | unchanged | 17 / 8 | |
| origins.form.optin | ... newsletter. Optional. | Also send me Common Rare, the free weekly Pokémon TCG newsletter. Unsubscribe anytime. | 86 | A checkbox is already optional; the useful fact is the exit. Constants kept |
| origins.form.error.invalid | Enter a full email address, like name@example.com. | unchanged | 50 | |
| origins.form.error.failed | That did not go through. Try again in a minute. | That didn't go through. Try again in a minute. | 46 | Matches the upgrade and newsletter forms |
| origins.form.success.label | On the list / Already on the list | unchanged | 11 / 19 | |
| origins.form.success.body | We will email you when Origins opens. | We'll email you when Origins opens. | 35 | Does not promise "one email" (the route also sends a confirmation) |
| origins.form.success.repeat | This email was already on the Origins waitlist. Nothing else to do. | This email is already on the Origins waitlist. Nothing else to do. | 66 | Tense: it still is |
| origins.status.label / facts | Status / In development / Waitlist only / No launch date | unchanged | 6 / 14, 13, 14 | |

## Pocket Money app (`apps/pocket-money`, strings only)

| File | Old | New | Reason |
|---|---|---|---|
| `app/(auth)/signup/page.tsx:9-15` | USD — US Dollar (x7) | USD (US Dollar) (x7) | Em dashes |
| `app/(auth)/signup/page.tsx` name field | placeholder "Ash Ketchum" | "Your name" | Character name leans on a trademark |
| `app/(auth)/signup/page.tsx` budget helper | This is your monthly envelope — your hobby money, your rules. | This is your monthly envelope. Your hobby money, your rules. | Em dash |
| `app/(auth)/signup/page.tsx` step 3 card | Flip something? Put it back in the Bag. | Sold something? Send it to your wallet, a stash, or your grail. | "the Bag" is undefined in the app; destinations verified in `AddTransactionForm` (wallet, stash picker, reserve for a wishlist item) |
| `app/(auth)/signup/page.tsx`, `login/page.tsx` | Creating account... / Saving... / Signing in... | … (ellipsis character) | Match the web app |
| `components/forms/EditBudgetForm.tsx:171` | Your monthly envelope — hobby money, your rules. | Your monthly envelope. Your hobby money, your rules. | Em dash; matches signup |
| `components/forms/ManageBucketsForm.tsx:354` | – take (en dash) | − take (minus sign U+2212) | En dash used as a minus glyph beside "+ add" |
| `components/wishlist/AddWishlistItemForm.tsx:231` | Optional — condition, grade, version... | Optional: condition, grade, version… | Em dash |
| `components/wishlist/GrailShare.tsx:80` | Caught my grail: X — 12 days in the making. | Caught my grail: X (12 days in the making). | Em dash in the share caption; template literal only, logic unchanged |
| `components/wishlist/GrailShare.tsx:145` | Image saved + caption copied — paste it into your post. | Image saved and caption copied. Paste it into your post. | Em dash, "+" in prose |
| `components/wishlist/GrailShare.tsx:215` | Instagram / TikTok — save image + copy caption | Instagram or TikTok: save image, copy caption | Em dash |
| `components/wishlist/AddFundsForm.tsx:336` | Nothing reserved yet — once you add funds you can take them back here. | Nothing reserved yet. Add funds first, then you can take them back here. | Em dash |
| `app/(app)/account/AccountClient.tsx:239` | Couldn't copy — grab it from the address bar. | Couldn't copy. Copy the link from the address bar. | Em dash, "grab" |

## Metadata (for seo to review; structure untouched)

- /pocket-money title (57): `Pocket Money: a free hobby budget app with wallet stashes` (was em dash, title case). OG title matches.
- /pocket-money description (152): `A free budget app for Pokémon TCG and other hobby money: monthly limits, wallet stashes, pending holds, and a grail fund. No bank linking, ever. No ads.`
- /pocket-money OG description (107): `Set a monthly budget, split cash into stashes, track holds, and save for your grail. Free, no bank linking.`
- /pocket-money `keywords`: "Pokemon TCG budget tracker" → "Pokémon TCG budget tracker". Recommend seo drops the array.
- /origins title (54): `Origins: a Pokémon TCG collection tracker, coming soon`. OG title matches.
- /origins description (156): `Coming soon: Origins, a Pokémon TCG collection tracker that will log condition, price paid, and grading status for every card. Join the waitlist for launch.` (cut "Search the full database" and "collection value at a glance": live claims and a value promise).
- /origins OG description (110): `Coming soon: a Pokémon TCG collection tracker from Binder Grail. In development. Join the waitlist for launch.`
- Pocket Money app default title (57): `Pocket Money: a free Pokémon TCG and hobby budget tracker`. Description (146): `Set a monthly budget, log every purchase, and track your Pokémon TCG spending. Free forever, with no bank linking and no ads. A Binder Grail tool.`

## Applied to

`apps/web/app/(public)/pocket-money/page.tsx`, `apps/web/components/pocket-money/ProductStatement.tsx`, `apps/web/components/pocket-money/content.ts`, `apps/web/app/(public)/origins/page.tsx`, `apps/web/components/WaitlistForm.tsx`, `apps/web/components/origins/WaitlistJoined.tsx`, `apps/pocket-money/app/layout.tsx`, `apps/pocket-money/app/(auth)/signup/page.tsx`, `apps/pocket-money/app/(auth)/login/page.tsx`, `apps/pocket-money/components/forms/EditBudgetForm.tsx`, `apps/pocket-money/components/forms/ManageBucketsForm.tsx`, `apps/pocket-money/components/wishlist/AddWishlistItemForm.tsx`, `apps/pocket-money/components/wishlist/GrailShare.tsx`, `apps/pocket-money/components/wishlist/AddFundsForm.tsx`, `apps/pocket-money/app/(app)/account/AccountClient.tsx`. Every `{{slot}}` comment in scope removed (one FAQS comment added to say the array feeds the JSON-LD).

## Open items

1. **seo, Origins JSON-LD** (`origins/page.tsx:43`): description still says "Track every Pokémon card you own ... see your collection value at a glance" (live claim and value promise) and carries a `$0` Offer for an app that does not exist. Proposed text: "A planned Pokémon TCG collection tracker for condition, price paid, and grading status. In development." Not edited (JSON-LD is seo's).
2. **backend-developer, Origins confirmation email** (`apps/web/lib/resend.ts:33-37`): present tense ("Log every card you own"), a value promise ("see what your binder is actually worth"), and "That's the only reason we'll use this address", which contradicts the newsletter opt-in on the same form. Proposed: "Origins is the collection tracker Binder Grail is building: every card you own, with condition, price paid, and grading status." / "We'll email you when it opens." Also `font-weight: 700` and hex there (known debt).
3. **Decision for Jonathan** (backend spec options 1 to 3): a web-only account cannot sign in to Pocket Money today. FAQ 1 now states the truth. If option 1 or 2 ships, FAQ 1 and step 1 change.
4. **Home Origins card** (`app/(public)/page.tsx`, inventory W10) still says "Track every card you own ... what it's worth" if not yet fixed by the hub copywriter: grep found no remaining instance in `apps/web/app` outside /origins, so it appears handled. `public/llms.txt:16` already says "planned".
5. Not changed, judged true: FAQ 6 "gold celebration" and spec "numbers turn red" come from the existing verified copy; worth a glance in the app.

## Self-check

- `node scripts/check-copy.mjs` on all 15 touched files: RESULT PASS, 0 FAIL. 4 WARN kept: "return/returns" in the JSON-LD featureList, `SPECS`, `STEPS` (product returns, i.e. refunds logged in the app) and `AddFundsForm` ("returns the cash to your pocket", a verb about moving money in the app). None is investment language.
- Lengths measured with `node -e`; every slot within its limit (table above).
- `npx tsc --noEmit -p apps/web`: exit 0. `npx tsc --noEmit -p apps/pocket-money`: exit 0. `npm run test:wallet --workspace=pocket-money`: 7 pass, 0 fail.
- No em or en dashes, "Pokémon" accented, no purchase directives, no live claims for Origins, no "one email" promise.
