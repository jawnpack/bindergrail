import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import ActivityClient from "@/components/v2/ActivityClient";
import Shell from "@/components/v2/Shell";
import { createServerClient } from "@/lib/supabase/server";
import {
  getAllTransactions,
  getCustomTags,
  getUserProfile,
  getUserSettings,
  getWalletBuckets,
  getWishlistItems,
} from "@/lib/pocket-money/queries";
import { usesRevamp } from "@/lib/pocket-money/release";
import { todayIn } from "@/lib/pocket-money/schedule";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Activity" };

export default async function ActivityPage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [profile, settings, transactions, buckets, customTags, wishlist] =
    await Promise.all([
      getUserProfile(supabase, user.id),
      getUserSettings(supabase, user.id),
      getAllTransactions(supabase, user.id),
      getWalletBuckets(supabase, user.id),
      getCustomTags(supabase, user.id),
      getWishlistItems(supabase, user.id),
    ]);
  if (!usesRevamp(user.created_at, settings.onboarded_at)) notFound();

  return (
    <Shell>
      <ActivityClient
        userId={user.id}
        displayName={profile.display_name}
        avatarColor={profile.avatar_color}
        currency={profile.currency}
        today={todayIn(settings.timezone)}
        transactions={transactions}
        buckets={buckets}
        customTags={customTags.map((t) => t.name)}
        wishlistItems={wishlist
          .filter((i) => i.status === "active")
          .map((i) => ({ id: i.id, name: i.name, isGrail: i.is_grail }))}
      />
    </Shell>
  );
}
