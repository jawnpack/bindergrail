import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import {
  getUserProfile,
  getOrCreateMonthlyBudget,
  getCustomTags,
  getUserSettings,
} from "@/lib/pocket-money/queries";
import AccountClient from "./AccountClient";
import Shell from "@/components/v2/Shell";
import { usesRevamp } from "@/lib/pocket-money/release";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;

  const [profile, budget, customTags, settings] = await Promise.all([
    getUserProfile(supabase, user.id),
    getOrCreateMonthlyBudget(supabase, user.id, year, month),
    getCustomTags(supabase, user.id),
    getUserSettings(supabase, user.id),
  ]);

  const revamp = usesRevamp(user.created_at, settings.onboarded_at);
  const content = (
    <AccountClient
      revamp={revamp}
      userId={user.id}
      email={user.email ?? ""}
      displayName={profile.display_name}
      avatarColor={profile.avatar_color}
      currency={budget.currency}
      currentBudget={budget.budget_amount}
      currentYear={year}
      currentMonth={month}
      customTags={customTags}
    />
  );
  return revamp ? <Shell>{content}</Shell> : content;
}
