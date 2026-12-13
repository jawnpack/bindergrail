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
import { usesRevamp } from "@/lib/pocket-money/release";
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

  // The revamp is dated in the user's own time zone; classic screens keep the
  // server's. The settings read comes first because it decides which and holds
  // the zone.
  const settings = await getUserSettings(supabase, user.id);
  const revamp = usesRevamp(user.created_at, settings.onboarded_at);
  const now = new Date();
  const today = todayIn(revamp ? settings.timezone : null, now);
  const initialYear = revamp ? Number(today.slice(0, 4)) : now.getFullYear();
  const initialMonth = revamp ? Number(today.slice(5, 7)) : now.getMonth() + 1;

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
    revamp ? getRecurringRules(supabase, user.id) : [],
    revamp ? getOccurrences(supabase, user.id) : [],
  ]);

  // A brand new account that hasn't set anything up starts with the setup
  // steps. This also covers arriving from the email confirmation link.
  if (
    revamp &&
    !settings.onboarded_at &&
    allTransactions.length === 0 &&
    budgetHistory.every((b) => Number(b.budget_amount) === 0)
  ) {
    redirect("/welcome");
  }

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

  if (revamp) {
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
