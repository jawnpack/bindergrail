import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import {
  getCustomTags,
  getOccurrences,
  getRecurringRules,
  getUserProfile,
  getUserSettings,
  getWalletBuckets,
} from "@/lib/pocket-money/queries";
import { usesRevamp } from "@/lib/pocket-money/release";
import { todayIn } from "@/lib/pocket-money/schedule";
import RecurringClient from "./RecurringClient";
import Shell from "@/components/v2/Shell";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Recurring" };

export default async function RecurringPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [profile, settings, rules, occurrences, buckets, customTags] =
    await Promise.all([
      getUserProfile(supabase, user.id),
      getUserSettings(supabase, user.id),
      getRecurringRules(supabase, user.id),
      getOccurrences(supabase, user.id),
      getWalletBuckets(supabase, user.id),
      getCustomTags(supabase, user.id),
    ]);
  if (!usesRevamp(user.created_at, settings.onboarded_at)) notFound();

  return (
    <Shell>
    <RecurringClient
      userId={user.id}
      displayName={profile.display_name}
      avatarColor={profile.avatar_color}
      currency={profile.currency}
      today={todayIn(settings.timezone)}
      rules={rules}
      occurrences={occurrences}
      buckets={buckets}
      customTags={customTags.map((t) => t.name)}
    />
    </Shell>
  );
}
