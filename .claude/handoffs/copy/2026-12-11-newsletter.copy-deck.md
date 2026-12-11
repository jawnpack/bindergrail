---
id: 2026-12-11-newsletter.copy-deck
kind: copy-deck
status: ready
from: copywriter
to: seo
created: 2026-12-11
inputs: [bindergrail.com/apps/web/app/(public)/newsletter/page.tsx, bindergrail.com/apps/web/app/(public)/newsletter/NewsletterArchive.tsx]
---

# Copy deck: newsletter archive

**Reader, job, one promise:** A collector who found Common Rare through an article or the home page and wants to see what it covers. Job: decide whether the archive is worth an account. Promise: market analysis and collecting strategy for collectors on a budget, free with an account. Action: create a free account.
**Tone dial:** bold / succinct. No cadence and no platform named (both unconfirmed). No "buying advice", no "restock alerts" (purchase-pressure adjacent).

No design spec exists for /newsletter, so slot limits follow the agent defaults (headline 60, lead 160, button 24, helper 120 characters).

Fact check: `proxy.ts` gates every `/newsletter/<id>`, including the two preview cards, so "every issue is free to read with an account" is accurate. `getIssues()` returns `[]` on a missing key, a failed fetch or an exception, so the empty state must not claim nothing has been published.

| Slot id | Copy | Chars | Note |
|---|---|---|---|
| hero.kicker | Common Rare · Issue archive | 27 | Unchanged. |
| hero.title | Every issue, one place. | 23 | Unchanged. Amber `<em>` on "issue," kept. |
| hero.lead | Pokémon TCG market analysis and collecting strategy for collectors on a budget. Every issue is free to read with an account. | 124 | 21 words. Was "Two issues every week — market analysis, buying advice, and restock alerts.": em dash, unconfirmed cadence, purchase-framed. |
| gate.title | {lockedCount} more in the archive | 22 at n=12 | Was "Issues 1–{lockedCount} are free to read": en dash, and the range named the wrong issues (the locked ones are not 1 to n). Reads correctly at n=1 ("1 more in the archive"). Expression kept, no logic change. |
| gate.lead | Create a free Binder Grail account to read every issue. No payment needed. | 74 | Em dash and "unlock" removed. |
| gate.primary | Create free account | 19 | Unchanged. |
| gate.secondary | Sign in | 7 | Was "Already have an account? Sign in" (32, over the 24 button limit). The primary button beside it supplies the context. |
| empty | No issues to show right now. Check back soon. | 45 | Was "No issues published yet.": false when the feed fails. |
| filter.label | Filter issues by topic | 22 | Unchanged (aria label). Tag values `All, Market, Advice, News` are data keys and stay. |

## Metadata (for seo to review)
- Title (50 to 60): `Common Rare newsletter archive: Pokémon TCG analysis` (52). Sentence case. Renders as "... | Binder Grail". Was "Newsletter Archive" (title case, no keyword).
- Description (140 to 160): `Every issue of Common Rare in one place: Pokémon TCG market analysis and collecting strategy for budget-minded collectors, free to read with an account.` (152). Was em dash plus "buying advice".
- No OG fields on this page; not added (structure belongs to seo).
- Not in keyword-map.md. The page is `noindex` (audit item 2, Jonathan's call), so keyword targeting matters only if that changes.

## Applied to
`bindergrail.com/apps/web/app/(public)/newsletter/page.tsx` and `NewsletterArchive.tsx` (strings only; no structure, className, prop or logic edits).

## Open items
1. **Cadence unconfirmed.** This page said twice weekly; home and /about say weekly (/about here.cr.body "free every week", band.title "The weekly read", home badge). This page now names no cadence. Jon to confirm, then fix the others to match.
2. **Platform unconfirmed.** `lib/beehiiv.ts` reads Beehiiv; the `common-rare-writer` skill says Substack since Nov 2026. If Substack is current, this archive may be stale or empty in prod. Copy here names no platform. Jon or backend-developer to confirm.
3. `/newsletter` noindex decision (seo audit item 2) still with Jon.
