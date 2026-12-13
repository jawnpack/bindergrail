-- Fix: deleting a stash charged the pocket for the stash's whole history.
-- WRITTEN, NOT APPLIED. Review first. Changes one existing function.
--
-- The app moves a deleted stash's balance to the pocket, then deletes it.
-- pm_transactions.bucket_id is ON DELETE SET NULL, and that update fires
-- pm_wallet_sync, which re-applied every past stash spend (and sale) to the
-- pocket. Detaching a transaction from a stash that no longer exists now moves
-- no money. Every other case is unchanged. Safe to run more than once.
--
-- It does not repair balances from stashes deleted earlier.

create or replace function public.pm_apply_wallet_change()
returns trigger language plpgsql as $$
declare
  delta numeric;
begin
  -- The stash was deleted: its balance already went back to the pocket.
  if tg_op = 'UPDATE'
     and old.bucket_id is not null
     and new.bucket_id is null
     and not exists (
       select 1 from public.pm_wallet_buckets where id = old.bucket_id)
  then
    return new;
  end if;

  -- Reverse the old row (UPDATE/DELETE)
  if tg_op in ('UPDATE', 'DELETE') then
    delta := -pm_wallet_delta(old.type, old.amount, old.destination);
    if delta <> 0 then
      if old.bucket_id is not null then
        update public.pm_wallet_buckets
          set amount = amount + delta where id = old.bucket_id;
      else
        insert into public.pm_user_settings (user_id, cash_reserve, updated_at)
        values (old.user_id, delta, now())
        on conflict (user_id) do update set
          cash_reserve = public.pm_user_settings.cash_reserve + excluded.cash_reserve,
          updated_at = now();
      end if;
    end if;
  end if;

  -- Apply the new row (INSERT/UPDATE)
  if tg_op in ('INSERT', 'UPDATE') then
    delta := pm_wallet_delta(new.type, new.amount, new.destination);
    if delta <> 0 then
      if new.bucket_id is not null then
        update public.pm_wallet_buckets
          set amount = amount + delta where id = new.bucket_id;
      else
        insert into public.pm_user_settings (user_id, cash_reserve, updated_at)
        values (new.user_id, delta, now())
        on conflict (user_id) do update set
          cash_reserve = public.pm_user_settings.cash_reserve + excluded.cash_reserve,
          updated_at = now();
      end if;
    end if;
  end if;

  if tg_op = 'DELETE' then return old; end if;
  return new;
end;
$$;
