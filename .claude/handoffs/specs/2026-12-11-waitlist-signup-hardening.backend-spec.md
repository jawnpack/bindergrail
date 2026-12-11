---
id: 2026-12-11-waitlist-signup-hardening.backend-spec
kind: backend-spec
status: ready
from: backend-developer
to: main-session
created: 2026-12-11
inputs: []
---

# Backend spec: waitlist and subscribe hardening

**Goal:** make `/api/waitlist` dedupe for real, and decide how to rate-limit anonymous writes.
**Status: WRITTEN, NOT APPLIED. No migration file was written; the SQL below is a proposal for Jonathan to review and run.**

## Live finding (Supabase `ngxsvupjtczrspcyilwz`, 2026-12-11)
- `public.waitlist` exists with RLS on, 0 rows, **no migration in the repo** (hand-created). Columns: id, email, source, opted_into_newsletter, created_at.
- **No unique constraint on `email`** (list_tables shows none). The route's `23505` branch therefore never fires: a repeat submit inserts a duplicate row, re-sends the Resend confirmation and re-pushes to Beehiiv. This is the email-bombing vector (anyone can make us mail any address repeatedly).
- 0 rows on a live page suggests the insert may be failing, or nobody has signed up. I cannot read policies (no execute_sql). Check first.

## Step 1: read-only checks (Jonathan, SQL editor)
```sql
select policyname, cmd, roles, with_check from pg_policies where tablename = 'waitlist';
select indexname, indexdef from pg_indexes where tablename = 'waitlist';
select lower(email), count(*) from public.waitlist group by 1 having count(*) > 1;
```
Expected: one INSERT policy for `anon` (and `authenticated`) with check `true`; no select/update policy (good, keeps the list private); only the primary key index; zero duplicates. If no INSERT policy exists, the route returns 500 on every signup: tell main-session.

## Step 2: proposed SQL (run once, only if step 1 shows no duplicates; if it does, dedupe by hand first)
```sql
create unique index if not exists waitlist_email_lower_key
  on public.waitlist (lower(email));
```
The route already lowercases email, so the index and route agree. Rollback: `drop index if exists public.waitlist_email_lower_key;`. After this, a repeat submit gets `23505`, the route returns `{success:true, alreadyOnList:true}` and skips Resend and Beehiiv. No code change needed.
Optional second statement, only if you want DB-level shape limits: `alter table public.waitlist add constraint waitlist_source_len check (char_length(source) <= 48) not valid;`

## Decisions needed (not done)
1. **Rate limiting** per IP for `/api/subscribe` and `/api/waitlist`. Options: Vercel WAF rate-limit rule on those two paths (no code, recommended, dashboard setting) or Upstash Ratelimit (new dependency and env vars). Needs Jonathan's call.
2. **`lib/beehiiv.ts` `subscribeToBeehiiv`** ignores `res.ok` and has no timeout, so Beehiiv failures (bad key, 4xx) return success to the user, and a hung call can stall the route. Fix is small (check `res.ok`, throw, `AbortSignal.timeout(8000)`), but the file is outside this task's scope and is in the dirty working tree; main-session to approve. Same for `lib/resend.ts` (no timeout).
3. Someone who first joins the waitlist without opt-in and later opts in is skipped by Beehiiv (`alreadyOnList`). Fixing needs an UPDATE policy or service role; recommend leaving as is (consent stays explicit).
4. Confirm the newsletter is still on Beehiiv (site-map note) before investing further.

## Code changed (routes, no behavior change for valid input)
See HANDOFF. Callers audited: `components/WaitlistForm.tsx` (source `origins`), `(public)/upgrade/page.tsx` (`premium-waitlist`), `components/SignUpForm.tsx` (`site`), pocket-money signup (`pocketmoney-signup`); all pass the new tag pattern `^[a-z0-9][a-z0-9_-]{0,47}$`.
