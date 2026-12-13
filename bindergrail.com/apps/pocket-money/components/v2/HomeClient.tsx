"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import AppNav from "./AppNav";
import SpendableHero from "./SpendableHero";
import WalletCard from "./WalletCard";
import TransactionModals from "./TransactionModals";
import type { TransactionModalData } from "./TransactionModals";
import { useToastedRefresh } from "./useToastedRefresh";
import ComingUp from "@/components/upcoming/ComingUp";
import TimeZoneSync from "@/components/upcoming/TimeZoneSync";
import GrailStrip from "@/components/dashboard/GrailStrip";
import TransactionList from "./TransactionList";
import EditBudgetForm from "@/components/forms/EditBudgetForm";
import EditWalletForm from "@/components/forms/EditWalletForm";
import ManageBucketsForm from "@/components/forms/ManageBucketsForm";
import Toast from "@/components/forms/Toast";
import { calcMonthTotals } from "@/lib/pocket-money/budget";
import { monthOf } from "@/lib/pocket-money/schedule";
import { committedForMonth, totalOf } from "@/lib/pocket-money/spendable";
import type { Occurrence, RecurringRule } from "@/lib/pocket-money/spendable";
import type { HoldRow, TransactionRow } from "@/lib/pocket-money/queries";
import type { WalletBreakdown } from "@/lib/pocket-money/wallet";

interface HomeProps extends TransactionModalData {
  displayName: string | null;
  avatarColor: string | null;
  today: string;
  timeZone: string | null;
  onboarded: boolean;
  budget: number;
  transactions: TransactionRow[];
  holds: HoldRow[];
  rules: RecurringRule[];
  occurrences: Occurrence[];
  wallet: WalletBreakdown;
  grail: { name: string; targetPrice: number | null; amountSaved: number } | null;
}

export default function HomeClient(props: HomeProps) {
  const { userId, currency, today, holds, rules, occurrences, buckets, wallet, grail, transactions } = props;
  // The Log tab on other pages lands here with ?log=1.
  const [adding, setAdding] = useState(useSearchParams().get("log") === "1");
  // Tidy the address straight away. Changing it after saving raced with the
  // data refresh and left the old figures on screen.
  useEffect(() => {
    if (window.location.search) window.history.replaceState(null, "", "/dashboard");
  }, []);
  const [editing, setEditing] = useState<TransactionRow | null>(null);
  const [panel, setPanel] = useState<"budget" | "wallet" | "stashes" | null>(null);
  const { toast, setToast, done } = useToastedRefresh();

  const month = monthOf(today);
  const [year, monthNumber] = month.split("-").map(Number);
  const monthName = new Date(Date.UTC(year, monthNumber - 1)).toLocaleDateString("en-US", {
    month: "long",
    timeZone: "UTC",
  });
  const { spent, inflow } = calcMonthTotals(transactions.filter((t) => t.date.startsWith(month)));
  const committed = totalOf(committedForMonth({ today, holds, rules, occurrences }, month));
  const bucketNames = Object.fromEntries(buckets.map((b) => [b.id, b.name]));
  const closePanel = () => setPanel(null);

  return (
    <>
      <TimeZoneSync userId={userId} saved={props.timeZone} />
      <AppNav
        active="dashboard"
        displayName={props.displayName}
        avatarColor={props.avatarColor}
        onAdd={() => setAdding(true)}
      />
      <main className="v2-main v2-two">
        <div className="v2-column">
          {!props.onboarded && (
            <Link href="/welcome" className="v2-card v2-pad" style={{ textDecoration: "none", color: "inherit" }}>
              <p className="v2-h2">Finish setting up</p>
              <p className="v2-empty">Five short steps and a quick tour. Skip any you like.</p>
            </Link>
          )}
          <SpendableHero
            monthName={monthName}
            currency={currency}
            budget={props.budget}
            spent={spent}
            inflow={inflow}
            committed={committed}
            onEditBudget={() => setPanel("budget")}
          />
          <div className="v2-card">
            <ComingUp
              userId={userId}
              currency={currency}
              today={today}
              holds={holds}
              rules={rules}
              occurrences={occurrences}
              buckets={buckets}
              customTags={props.customTags}
              onToast={setToast}
            />
          </div>
        </div>
        <div className="v2-column">
          <WalletCard
            wallet={wallet}
            buckets={buckets}
            currency={currency}
            onStashes={() => setPanel("stashes")}
            onEdit={() => setPanel("wallet")}
          />
          {grail && (
            <Link href="/wishlist" className="v2-card" style={{ textDecoration: "none" }}>
              <GrailStrip {...grail} currency={currency} />
            </Link>
          )}
          <section className="v2-card" aria-labelledby="recent">
            <div className="v2-title" style={{ padding: "16px 20px 8px" }}>
              <h2 id="recent" className="v2-h2">
                Recent activity
              </h2>
              <Link href="/activity" className="v2-link">
                All activity
              </Link>
            </div>
            <div style={{ padding: "0 12px 12px" }}>
              {transactions.length === 0 ? (
                <p className="v2-empty" style={{ padding: 8 }}>
                  Nothing logged yet. Tap Log transaction to add your first.
                </p>
              ) : (
                <TransactionList
                  transactions={transactions.slice(0, 6)}
                  currency={currency}
                  bucketNames={bucketNames}
                  onEdit={setEditing}
                />
              )}
            </div>
          </section>
        </div>
      </main>

      <TransactionModals
        {...props}
        adding={adding}
        editing={editing}
        onClose={() => {
          setAdding(false);
          setEditing(null);
        }}
        onDone={done}
      />
      {panel === "stashes" && (
        <ManageBucketsForm
          userId={userId}
          pocketAmount={wallet.pocket}
          buckets={buckets}
          currency={currency}
          onClose={closePanel}
          onChanged={done}
        />
      )}
      {panel === "wallet" && (
        <EditWalletForm
          userId={userId}
          currentAmount={wallet.pocket}
          onClose={closePanel}
          onSuccess={() => {
            closePanel();
            done("Wallet updated.");
          }}
        />
      )}
      {panel === "budget" && (
        <EditBudgetForm
          userId={userId}
          year={year}
          month={monthNumber}
          monthLabel={`${monthName} ${year}`}
          currentAmount={props.budget}
          currency={currency}
          onClose={closePanel}
          onSuccess={() => {
            closePanel();
            done("Budget updated.");
          }}
        />
      )}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
