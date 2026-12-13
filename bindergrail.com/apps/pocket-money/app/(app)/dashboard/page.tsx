import { redirect } from "next/navigation";
import { createServerClient } from "@/lib/supabase/server";
import {
  getUserProfile,
  getOrCreateMonthlyBudget,
  getAllBudgets,
  getAllTransactions,
  getPendingHolds,
  getActiveGrail,
  getCustomTags,
  getUserSettings,
  getWishlistItems,
  getGrailFunds,
  getWalletBuckets,
  getRecurringRules,
  getOccurrences,
} from "@/lib/pocket-money/queries";
import { isTester } from "@/lib/pocket-money/tester";
import { todayIn } from "@/lib/pocket-money/schedule";
import {
  activeFunds,
  computeWallet,
  reservedByItem,
} from "@/lib/pocket-money/wallet";
import DashboardClient from "./DashboardClient";
import HomeClient from "@/components/v2/HomeClient";
import Shell from "@/components/v2/Shell";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createServerClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Testers see the revamp, dated in their own time zone. Everyone else keeps
  // the current app. The settings read comes first because it holds the zone.
  const tester = isTester(user.id);
  const settings = await getUserSettings(supabase, user.id);
  const now = new Date();
  const today = todayIn(tester ? settings.timezone : null, now);
  const initialYear = tester ? Number(today.slice(0, 4)) : now.getFullYear();
  const initialMonth = tester ? Number(today.slice(5, 7)) : now.getMonth() + 1;

  // One parallel round trip. The current-month budget row is ensured (carrying
  // forward last month's amount) alongside the history fetch; if it was just
  // created, it won't be in the history yet, so it's merged in below.
  const [
    currentBudget,
    profile,
    budgetHistory,
    allTransactions,
    holds,
    grail,
    customTags,
    wishlistItems,
    grailFunds,
    walletBuckets,
    rules,
    occurrences,
  ] = await Promise.all([
    getOrCreateMonthlyBudget(supabase, user.id, initialYear, initialMonth),
    getUserProfile(supabase, user.id),
    getAllBudgets(supabase, user.id),
    getAllTransactions(supabase, user.id),
    getPendingHolds(supabase, user.id),
    getActiveGrail(supabase, user.id),
    getCustomTags(supabase, user.id),
    getWishlistItems(supabase, user.id),
    getGrailFunds(supabase, user.id),
    getWalletBuckets(supabase, user.id),
    tester ? getRecurringRules(supabase, user.id) : [],
    tester ? getOccurrences(supabase, user.id) : [],
  ]);

  const allBudgets = budgetHistory.some(
    (b) => b.year === initialYear && b.month === initialMonth
  )
    ? budgetHistory
    : [
        ...budgetHistory,
        {
          year: initialYear,
          month: initialMonth,
          budget_amount: currentBudget.budget_amount,
          currency: currentBudget.currency,
        },
      ];

  // Money committed to grails already caught has been SPENT — scope the
  // reserve to items still active so it can't linger in the wallet.
  const activeItemIds = wishlistItems
    .filter((i) => i.status === "active")
    .map((i) => i.id);
  const heldFunds = activeFunds(grailFunds, activeItemIds);
  const wallet = computeWallet(settings.cash_reserve, walletBuckets, heldFunds);
  const savedByItem = reservedByItem(heldFunds);

  const activeWishlist = wishlistItems
    .filter((i) => i.status === "active")
    .map((i) => ({ id: i.id, name: i.name, isGrail: i.is_grail }));
  const grailSummary = grail
    ? {
        id: grail.id,
        name: grail.name,
        targetPrice: grail.target_price,
        // same source as the wallet's reserved figure
        amountSaved: savedByItem[grail.id] ?? 0,
      }
    : null;
  const tagNames = customTags.map((t) => t.name);

  if (tester) {
    return (
      <Shell>
        <HomeClient
          userId={user.id}
          displayName={profile.display_name}
          avatarColor={profile.avatar_color}
          currency={currentBudget.currency}
          today={today}
          timeZone={settings.timezone}
          onboarded={settings.onboarded_at !== null}
          budget={currentBudget.budget_amount}
          transactions={allTransactions}
          holds={holds}
          rules={rules}
          occurrences={occurrences}
          wallet={wallet}
          buckets={walletBuckets}
          customTags={tagNames}
          wishlistItems={activeWishlist}
          grail={
            grailSummary && {
              name: grailSummary.name,
              targetPrice: grailSummary.targetPrice,
              amountSaved: grailSummary.amountSaved,
            }
          }
        />
      </Shell>
    );
  }

  return (
    <DashboardClient
      userId={user.id}
      displayName={profile.display_name}
      avatarColor={profile.avatar_color}
      currency={currentBudget.currency}
      allBudgets={allBudgets}
      wishlistItems={activeWishlist}
      customTags={tagNames}
      wallet={wallet}
      buckets={walletBuckets}
      allTransactions={allTransactions}
      holds={holds}
      grailItem={grailSummary}
      initialYear={initialYear}
      initialMonth={initialMonth}
    />
  );
}
