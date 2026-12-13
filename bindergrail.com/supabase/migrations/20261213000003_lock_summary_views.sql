-- Security fix: three summary views ran with their owner's rights, so anyone
-- holding the public anon key could read every user's monthly totals and budget.
-- WRITTEN, NOT APPLIED. Review first. No app code reads these views.
-- Safe to run more than once. No data changes.

alter view public.pm_monthly_summary set (security_invoker = true);
alter view public.pm_annual_summary  set (security_invoker = true);
alter view public.collection_summary set (security_invoker = true);

revoke all on public.pm_monthly_summary, public.pm_annual_summary, public.collection_summary from anon;
revoke insert, update, delete, truncate, references, trigger
  on public.pm_monthly_summary, public.pm_annual_summary, public.collection_summary from authenticated;
