---
id: 2026-12-11-upgrade-and-auth-sent.copy-deck
kind: copy-deck
status: ready
from: copywriter
to: seo
created: 2026-12-11
inputs: [bindergrail.com/apps/web/app/(public)/upgrade/page.tsx, bindergrail.com/apps/web/app/(public)/upgrade/layout.tsx, bindergrail.com/apps/web/app/(auth)/MagicLinkSent.tsx, bindergrail.com/apps/web/app/(auth)/useMagicLink.ts]
---

# Copy deck: /upgrade (premium waitlist) and the magic-link sent screen

## Part 1: /upgrade

**Reader, job, one promise, one action:** A Common Rare reader or account holder curious about premium. Job: find out what premium is and whether they can have it. Promise: deeper data on top of the free newsletter, not on sale yet. Action: join the free waitlist.
**Tone dial:** bold, succinct, plain about status. Nothing on this page may read as an offer to pay.

Facts used: Premium is a waitlist (site-map.md). The form POSTs to `/api/subscribe` with `utmSource: "premium-waitlist"`, which calls `subscribeToBeehiiv`: joining the waitlist subscribes the address to the newsletter. The form label now says so.

No design spec slot limits for /upgrade; agent defaults apply (headline 60, lead 160, button 24, helper 120).

| Slot id | Copy | Chars | Note |
|---|---|---|---|
| hero.kicker | Common Rare · Premium | 21 | Unchanged. |
| hero.title | Common Rare Premium | 19 | Unchanged label H1. |
| hero.status | Not on sale yet | 15 | Was "Coming soon". States the status a buyer needs to know. |
| hero.lead | A deeper data layer on top of the free newsletter: the full Sleeper List, PSA population and price history, and market alerts. | 126 | 22 words. Was "Exclusive sleeper card coverage, key buying moments, and market alerts (em dash) delivered every week." Cut em dash, "buying moments" (purchase framing), "exclusive" (hype), "every week" (cadence not verified). |
| form.label | Join the free waitlist. It also adds you to the Common Rare newsletter. | 71 | Was "Get notified when premium launches". Discloses the Beehiiv subscribe the form performs. |
| form.button | Join the waitlist | 17 | Was "Notify me". Names the outcome. |
| form.loading | Joining… | 8 | Unchanged. |
| form.success | You're on the list. We'll email you when premium launches. | 58 | Unchanged. |
| form.error | That didn't go through. Try again in a minute. | 46 | Was "Something went wrong. Please try again." Says what happened and the next step. |
| included.title | What's planned | 14 | Was "What's included". Premium is not built; "included" implied a product you can have. |
| f1.title | The full Sleeper List | 21 | Was "Full Sleeper List" (title case). |
| f1.desc | Overlooked cards each week, with PSA population and price against the historical high. | 86 | Was "10 undervalued cards per week ...". "10" unverified; "undervalued" reads as a buy call. Now describes the data. |
| f2.title | Market alerts | 13 | Was "Premium market alerts" (redundant on this page). |
| f2.desc | Restocks and sharp price moves, sent when they happen. | 54 | Was "Buying windows and restock signals (em dash) delivered when timing matters." Cut em dash and "buying windows" (purchase timing directive). |
| f3.title | Every free issue, too | 21 | Was "Everything in the free newsletter, plus the alpha". "Alpha" is trading jargon implying an edge. |
| f3.desc | All regular Common Rare issues, with the premium layer on top. | 62 | Comma added. |
| footer | Already have an account? Go to your account | 43 | Unchanged. |

## Part 2: magic-link sent screen and hook

| Slot id | Copy | Chars | Note |
|---|---|---|---|
| sent.title | Check your inbox | 16 | Unchanged. |
| sent.body | We sent a magic link to {email}. Click it to {sentAction}. No password needed. | 85 (signup) | Em dash replaced with a period. `sentAction` is "sign in" or "create your account"; both read as complete sentences. |
| useMagicLink.ts | (no string change) | | The hook holds no literal copy. It passes Supabase's raw `error.message` to the UI, e.g. "Email rate limit exceeded". Proposal for frontend-design: map known errors to house copy ("Too many requests. Wait a minute, then try again." / "That address doesn't look right. Check it and try again."), fall back to "That didn't go through. Try again in a minute." This is logic, so not done here. |
| form.loading | Sending… | 8 | Lives in `MagicLinkForm.tsx`, not `useMagicLink.ts`. Passes the rules; left unchanged and untouched (file outside this pass). |

## Metadata (for seo to review; applied in `upgrade/layout.tsx`, strings only)

- Title (50 to 60): `Common Rare Premium waitlist: deeper Pokémon TCG data` (53). Renders "... | Binder Grail". Was "Go Premium (em dash) Common Rare by Binder Grail": em dash, brand repeat, and "Go Premium" read as a purchase call. OG title matches.
- Description (140 to 160): `Common Rare Premium is not on sale yet. Join the free waitlist to hear when it opens: the full Sleeper List, PSA population data and market alerts.` (147). OG description matches.

## Out of scope, reported

- `upgrade/page.tsx` line 120: `font-semibold` on feature titles (weight rule, legacy debt). frontend-design.
- `upgrade/page.tsx`: whole page is `"use client"` for the form; WaitlistForm should be an island. frontend-design.
- `(dashboard)/account/page.tsx` lines 85 to 88: "Upgrade to Common Rare Premium for exclusive sleeper card coverage ..." and button "Upgrade to premium" imply premium is for sale now. Suggested: body "Common Rare Premium is in the works. Join the waitlist to hear when it opens." button "See premium". Next copy pass.
- `arcade/page.tsx` line 152: em dash in "Paid upgrades (coming soon): ... enhancements (em dash) cosmetic and optional." Next copy pass.
- The waitlist subscribes through Beehiiv; site-map says the newsletter may have moved to Substack. If Beehiiv is dead, waitlist signups go nowhere. Needs Jonathan.
