---
id: 2026-12-11-pm-user-tags.backend-spec
kind: backend-spec
status: ready
from: backend-developer
to: main-session
created: 2026-12-11
inputs: []
---

# Backend spec: pm_user_tags (custom tags)

**WRITTEN, NOT APPLIED.**

**Goal:** Create the missing `public.pm_user_tags` table. The app reads and writes it (`getCustomTags` in `lib/pocket-money/queries.ts`, add/delete on `/account` in `AccountClient.tsx`, create-inline in `AddWishlistItemForm.tsx`) but live `list_tables` (2026-12-11) shows it does not exist, so every custom-tag action currently errors ("Couldn't add that tag") and the tag list silently reads as empty.

**Data model:** `id uuid pk`, `user_id uuid -> auth.users on delete cascade`, `name text` (1 to 30 chars after trim), `color text null` (not used by the app yet), `created_at timestamptz`. RLS on, owner-only policies for select, insert, update (using + with check) and delete, all `to authenticated` with `(select auth.uid())`. No anon access. Indexes: `(user_id, created_at)` (same name as the one in `20261110000001_pocket_money_indexes.sql`, also covers the FK) and unique `(user_id, lower(btrim(name)))` as a duplicate backstop. The 10-tag max stays app-side (`MAX_CUSTOM_TAGS`); the app does not depend on a DB limit, so none added.

**Migration file:** `supabase/migrations/20261211000001_pm_user_tags.sql` (WRITTEN, NOT APPLIED)
**Types updated:** `packages/database/src/types.ts` no change needed; the existing `pm_user_tags` entry already matches (Row/Insert/Update, `Relationships: []`).
**Routes / actions:** none changed. `user_id` comes from the client session in the insert; RLS `with check` rejects any other id.
**Security review:** Owner-only RLS per operation. No service role. Name length is checked in the DB. Advisors (security, 2026-12-11) show nothing about this table (it does not exist yet). Existing unrelated findings are not touched here: 3 SECURITY DEFINER views (`collection_summary`, `pm_monthly_summary`, `pm_annual_summary`), mutable search_path on `pm_wallet_delta`, `pm_apply_wallet_change`, `set_updated_at`, anon/authenticated execute on `handle_new_user` and `rls_auto_enable`, leaked-password protection off.

**Ordering note:** `20261110000001_pocket_money_indexes.sql` creates an index on `pm_user_tags`. If it was or is run before this migration, that one statement errors because the table is missing. Run this migration first. If the indexes migration already ran partway, re-run it after; it is idempotent.

**For Jonathan to run (exact steps):**
1. Open the Supabase dashboard, project `ngxsvupjtczrspcyilwz`, then SQL Editor, New query.
2. Paste the full contents of `bindergrail.com/supabase/migrations/20261211000001_pm_user_tags.sql`. Click Run.
3. Expected: "Success. No rows returned". Table Editor now lists `pm_user_tags` with an RLS-enabled badge and 4 policies (Authentication, Policies).
4. Optional check, new query: `select indexname from pg_indexes where tablename = 'pm_user_tags';` should list 3 rows (pkey, `pm_user_tags_user_created_idx`, `pm_user_tags_user_name_uniq`).
5. Rollback if needed: `drop table public.pm_user_tags;` (new, empty table, nothing else depends on it).

**Verification:** No app code changed, so no typecheck needed. Prod-only checks after applying:
1. Pocket Money `/account`: add a tag "Test". Expected: toast "Tag added", it appears in the list.
2. Add "test" again. Expected: "That tag already exists." (app check; DB unique index is the backstop).
3. Wishlist add form: create a tag inline. Expected: it saves and is selectable.
4. Delete the tag on `/account`. Expected: removed after refresh.
5. Sign in as a second user: they must not see the first user's tags.
