# Revamp decisions (coordinator, 2026-12-11)

Binding for every agent in the revamp. Owner's facts: Beehiiv stays the newsletter provider. One issue per week, moving to two if subscriber count justifies it.

1. **Palettes and shell.** Nav and footer take each section's palette. Each section has its own layout, palette and template. One family: Inter and JetBrains Mono, weights 400 and 500, hairline rules, no shadows.
2. **Arcade is called "Games" in nav, footer and headings.** The `/arcade` route and every URL stay.
3. **Pre-launch honesty.** Arcade tables are not live in prod. Gut Check and Comp Check are unlaunched; Table Talk and The Cardboard Flip are launched and playable (Table Talk saves no scores until the tables exist). Copy uses "coming" tense for anything not live: no leaderboard, streak or token claims as if running. Games not launched are noindex until launch (seo), except the one live static game.
4. **Unverified claims are cut,** not softened: no Friday recap, no "vote for the next game", no welcome-email promise, no "create an account to unlock the archive" (the article CTA is a newsletter signup, say so).
5. **Cadence is one constant** in `apps/web/lib/site-config.ts` (backend-developer creates it): `NEWSLETTER_CADENCE = "weekly"`. Copy that names the cadence imports it. Never write "twice weekly" until it happens.
6. **Premium is not for sale yet.** Account and upgrade say waitlist, never "Upgrade".
7. **No directive buying language, no em dashes, always Pokémon.** Article bodies are blog-writer's later pass (dash and directive cleanup), not part of the page revamp.
8. **No URL changes.** Keep every current URL, OG params, auth and API paths. Any redirect is a 308 in next.config via seo.
9. **Out of scope this round:** Pocket Money app internals, Stripe, the arcade database migrations.
10. **Cardboard Flip static game** gets restyled via tokens in a late pass; the change must also be noted for the tcgscalper repo.
