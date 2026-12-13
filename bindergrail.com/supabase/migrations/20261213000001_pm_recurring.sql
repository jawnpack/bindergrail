-- Pocket Money revamp, phase 1: recurring transactions, reservations, and
-- atomic "post this charge" / "complete this hold" functions.
-- WRITTEN, NOT APPLIED. Review first.
--
-- Additive only: two new tables, two new nullable columns, new functions and one
-- trigger on a new table. No existing row, column, policy or trigger changes.
-- Safe to run more than once.

begin;

-- ─── Recurring rules ──────────────────────────────────────────────────────
create table if not exists public.pm_recurring (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.users (id) on delete cascade,
  name         text not null check (char_length(btrim(name)) between 1 and 80),
  amount       numeric not null check (amount > 0),
  tag          text,
  note         text,
  bucket_id    uuid references public.pm_wallet_buckets (id) on delete set null,
  cadence      text not null check (cadence in ('weekly', 'monthly', 'yearly')),
  -- First occurrence. Fixes the weekday or day of month for all later ones.
  anchor_date  date not null,
  -- Occurrences before this date are ignored: set to the user's "today" on
  -- create, resume and schedule edits so old dates never show up as overdue.
  active_from  date not null,
  auto_reserve boolean not null default false,
  paused       boolean not null default false,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists pm_recurring_user_idx
  on public.pm_recurring (user_id);

-- ─── Occurrences: a row exists only once one is reserved, posted or skipped ─
create table if not exists public.pm_recurring_occurrences (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null references public.users (id) on delete cascade,
  recurring_id   uuid not null references public.pm_recurring (id) on delete cascade,
  due_date       date not null,
  status         text not null check (status in ('reserved', 'posted', 'skipped')),
  amount         numeric not null check (amount > 0),
  bucket_id      uuid references public.pm_wallet_buckets (id) on delete set null,
  transaction_id uuid references public.pm_transactions (id) on delete set null,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now(),
  unique (recurring_id, due_date)
);

create index if not exists pm_recurring_occurrences_user_due_idx
  on public.pm_recurring_occurrences (user_id, due_date);

-- ─── Onboarding and time zone ─────────────────────────────────────────────
alter table public.pm_user_settings
  add column if not exists onboarded_at timestamptz,
  add column if not exists timezone text;

-- ─── Row level security ───────────────────────────────────────────────────
alter table public.pm_recurring enable row level security;
alter table public.pm_recurring_occurrences enable row level security;

drop policy if exists pm_recurring_own on public.pm_recurring;
create policy pm_recurring_own
  on public.pm_recurring for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and (bucket_id is null or exists (
      select 1 from public.pm_wallet_buckets b
      where b.id = bucket_id and b.user_id = (select auth.uid())))
  );

drop policy if exists pm_recurring_occurrences_own on public.pm_recurring_occurrences;
create policy pm_recurring_occurrences_own
  on public.pm_recurring_occurrences for all to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and exists (
      select 1 from public.pm_recurring r
      where r.id = recurring_id and r.user_id = (select auth.uid()))
  );

-- ─── Keep reservations in step with their rule ────────────────────────────
drop trigger if exists pm_recurring_updated_at on public.pm_recurring;
create trigger pm_recurring_updated_at
  before update on public.pm_recurring
  for each row execute function public.set_updated_at();

drop trigger if exists pm_recurring_occurrences_updated_at on public.pm_recurring_occurrences;
create trigger pm_recurring_occurrences_updated_at
  before update on public.pm_recurring_occurrences
  for each row execute function public.set_updated_at();

create or replace function public.pm_sync_reservations()
returns trigger language plpgsql set search_path = public as $$
begin
  update public.pm_recurring_occurrences
     set amount = new.amount, bucket_id = new.bucket_id
   where recurring_id = new.id and status = 'reserved';
  return new;
end;
$$;

drop trigger if exists pm_recurring_sync_reservations on public.pm_recurring;
create trigger pm_recurring_sync_reservations
  after update of amount, bucket_id on public.pm_recurring
  for each row execute function public.pm_sync_reservations();

-- ─── Post one recurring charge, all or nothing ────────────────────────────
-- security invoker: row level security applies. Inserting the transaction
-- fires pm_wallet_sync exactly as a manual entry does.
create or replace function public.pm_post_occurrence(
  p_recurring_id uuid,
  p_due_date     date,
  p_date         date,
  p_amount       numeric default null
) returns uuid language plpgsql security invoker set search_path = public as $$
declare
  r       public.pm_recurring;
  o       public.pm_recurring_occurrences;
  v_amount numeric;
  v_tx    uuid;
begin
  -- The row lock makes a double tap wait, then fail on "already_posted".
  select * into r from public.pm_recurring
   where id = p_recurring_id and user_id = auth.uid()
     for update;
  if not found then raise exception 'recurring_not_found'; end if;
  if p_due_date < r.anchor_date then raise exception 'invalid_due_date'; end if;

  select * into o from public.pm_recurring_occurrences
   where recurring_id = r.id and due_date = p_due_date;
  if o.status = 'posted' then raise exception 'already_posted'; end if;

  v_amount := coalesce(p_amount, o.amount, r.amount);

  insert into public.pm_transactions
    (user_id, type, name, amount, date, tag, tags, note, destination, bucket_id)
  values
    (r.user_id, 'spend', r.name, v_amount, p_date, r.tag,
     case when r.tag is null then '{}'::text[] else array[r.tag] end,
     r.note, null, r.bucket_id)
  returning id into v_tx;

  insert into public.pm_recurring_occurrences
    (user_id, recurring_id, due_date, status, amount, bucket_id, transaction_id)
  values
    (r.user_id, r.id, p_due_date, 'posted', v_amount, r.bucket_id, v_tx)
  on conflict (recurring_id, due_date) do update
    set status = 'posted', amount = excluded.amount,
        bucket_id = excluded.bucket_id, transaction_id = excluded.transaction_id;

  return v_tx;
end;
$$;

-- ─── Complete a hold, all or nothing ──────────────────────────────────────
create or replace function public.pm_complete_hold(
  p_hold_id uuid,
  p_date    date
) returns uuid language plpgsql security invoker set search_path = public as $$
declare
  h    public.pm_holds;
  v_tx uuid;
begin
  update public.pm_holds set status = 'done'
   where id = p_hold_id and user_id = auth.uid() and status = 'pending'
  returning * into h;
  if not found then raise exception 'hold_not_pending'; end if;

  insert into public.pm_transactions
    (user_id, type, name, amount, date, tag, tags, note, destination, bucket_id)
  values
    (h.user_id, 'spend', h.name, h.amount, p_date, h.tag,
     case when h.tag is null then '{}'::text[] else array[h.tag] end,
     h.note, null, h.bucket_id)
  returning id into v_tx;

  return v_tx;
end;
$$;

revoke execute on function public.pm_post_occurrence(uuid, date, date, numeric) from public, anon;
revoke execute on function public.pm_complete_hold(uuid, date) from public, anon;
grant execute on function public.pm_post_occurrence(uuid, date, date, numeric) to authenticated;
grant execute on function public.pm_complete_hold(uuid, date) to authenticated;

commit;
