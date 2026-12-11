-- Pocket Money: per-user custom tags (account page + wishlist/transaction tag picker).
-- The table is used by the app and typed in packages/database/src/types.ts but
-- does not exist in the live database (checked 2026-12-11). This creates it.
-- Idempotent: safe to run more than once. WRITTEN, NOT APPLIED: review, then run
-- in the Supabase SQL editor.
--
-- The 10-tag limit and the case-insensitive duplicate check are enforced in the
-- app (MAX_CUSTOM_TAGS in lib/pocket-money/tags.ts). The app does not rely on a
-- DB-side count limit, so none is added. The unique index below is a cheap
-- backstop against duplicates from concurrent tabs.

create table if not exists public.pm_user_tags (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users (id) on delete cascade,
  name       text not null check (char_length(btrim(name)) between 1 and 30),
  color      text,
  created_at timestamptz not null default now()
);

alter table public.pm_user_tags enable row level security;

-- One policy per operation, scoped to the owner. Tags are never public.
drop policy if exists pm_user_tags_select on public.pm_user_tags;
create policy pm_user_tags_select
  on public.pm_user_tags for select to authenticated
  using (user_id = (select auth.uid()));

drop policy if exists pm_user_tags_insert on public.pm_user_tags;
create policy pm_user_tags_insert
  on public.pm_user_tags for insert to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists pm_user_tags_update on public.pm_user_tags;
create policy pm_user_tags_update
  on public.pm_user_tags for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists pm_user_tags_delete on public.pm_user_tags;
create policy pm_user_tags_delete
  on public.pm_user_tags for delete to authenticated
  using (user_id = (select auth.uid()));

-- Same name as in 20261110000001_pocket_money_indexes.sql, so whichever runs
-- first wins and the other skips. Serves getCustomTags (eq user_id, order created_at)
-- and covers the user_id foreign key.
create index if not exists pm_user_tags_user_created_idx
  on public.pm_user_tags (user_id, created_at);

-- No duplicate tag names per user, ignoring case and surrounding spaces.
create unique index if not exists pm_user_tags_user_name_uniq
  on public.pm_user_tags (user_id, lower(btrim(name)));
