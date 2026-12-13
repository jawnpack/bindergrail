import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import {
  getUserProfile,
  getWishlistItems,
  getCustomTags,
  getGrailFunds,
  getUserSettings,
} from "@/lib/pocket-money/queries";
import { activeFunds, reservedByItem } from "@/lib/pocket-money/wallet";
import { usesRevamp } from "@/lib/pocket-money/release";
import WishlistClient from "./WishlistClient";
import Shell from "@/components/v2/Shell";

export const dynamic = "force-dynamic";

export default async function WishlistPage({
  searchParams,
}: {
  searchParams: Promise<{ funds?: string }>;
}) {
  const { funds: openFundsForItemId } = await searchParams;
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [profile, items, customTags, grailFunds, settings] = await Promise.all([
    getUserProfile(supabase, user.id),
    getWishlistItems(supabase, user.id),
    getCustomTags(supabase, user.id),
    getGrailFunds(supabase, user.id),
    getUserSettings(supabase, user.id),
  ]);

  // Funds against acquired items are money already spent — scope to active.
  const activeItemIds = items
    .filter((i) => i.status === "active")
    .map((i) => i.id);
  const reserved = reservedByItem(activeFunds(grailFunds, activeItemIds));

  const grail = items.find((i) => i.is_grail && i.status === "active") ?? null;

  const revamp = usesRevamp(user.created_at, settings.onboarded_at);
  const content = (
    <WishlistClient
      userId={user.id}
      revamp={revamp}
      displayName={profile.display_name}
      avatarColor={profile.avatar_color}
      currency={profile.currency}
      items={items}
      customTags={customTags.map((t) => t.name)}
      reservedByItem={reserved}
      availableCash={settings.cash_reserve}
      // same source as the wallet's reserved figure
      grailAmountSaved={grail ? reserved[grail.id] ?? 0 : 0}
      // deep link from the dashboard's "reserved" figure
      openFundsForItemId={openFundsForItemId ?? null}
    />
  );
  return revamp ? <Shell>{content}</Shell> : content;
}
