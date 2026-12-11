---
id: 2026-12-11-pm-web-account-signin.backend-spec
kind: backend-spec
status: draft (stub, not built)
from: backend-developer
to: main-session
created: 2026-12-11
inputs:
  - bindergrail.com/apps/web/app/(auth)/useMagicLink.ts
  - bindergrail.com/apps/pocket-money/app/(auth)/actions.ts
  - bindergrail.com/apps/pocket-money/app/(auth)/login/page.tsx
---

# Can a web account sign in to Pocket Money?

WRITTEN, NOT APPLIED. No code or SQL is part of this stub.

## Finding

Mostly no. The identity is shared (one `auth.users`), but the two apps use different sign-in methods:

- Web (`/login`, `/signup`): magic link only, `signInWithOtp`, callback `/auth/callback`. No password is ever set.
- Pocket Money (`/login`, `/signup`): password only, `signInWithPassword` and `signUp` in `app/(auth)/actions.ts`. No magic link, no "forgot password" or reset flow anywhere in the app (grep for resetPassword, verifyOtp, signInWithOtp finds nothing). Its `/auth/callback` only exchanges a code (used for email confirmation).

A person who joined on bindergrail.com has an `auth.users` row with no password. On Pocket Money they cannot sign in, and cannot set a password. Using "sign up" with the same email likely fails as already registered (Supabase may return an obfuscated success without a session, depending on the email-confirmation setting; unverified). The reverse works: a Pocket Money user (has a password) can use the web magic link, which creates a web session on the same account.

Sessions are per site on purpose (`sb-<ref>` vs `pm-auth` cookies), so there is no automatic single sign-on. That is deliberate and must not change.

## Options (needs a decision, cheapest first)

1. Add "Forgot password / set a password" to Pocket Money: `resetPasswordForEmail` with `redirectTo` to a PM page that calls `updateUser({ password })`. Works for web-only users as a first-time password. Needs the PM URL in the Supabase Auth redirect allow-list (Jonathan, dashboard).
2. Add the magic link to Pocket Money login (reuse the web `useMagicLink` pattern with the `pm-auth` cookie client). One identity, no passwords.
3. Leave as is and say "use your Pocket Money password" in copy. Weakest.

## Routes / SQL

Routes: none yet. SQL: none. Out of scope for the revamp round (decision 9: Pocket Money internals). Before building, confirm in Supabase Auth settings whether email confirmation is on, and that PM URLs are in the redirect allow-list.

## After you deploy

Not applicable until built.
