"use client";

import { useState } from "react";
import AppNav from "./AppNav";
import TransactionModals from "./TransactionModals";
import type { TransactionModalData } from "./TransactionModals";
import { useToastedRefresh } from "./useToastedRefresh";
import TransactionList from "./TransactionList";
import Toast from "@/components/forms/Toast";
import { calcMonthTotals, formatCurrency } from "@/lib/pocket-money/budget";
import { addDays, monthOf } from "@/lib/pocket-money/schedule";
import type { TransactionRow } from "@/lib/pocket-money/queries";

const label = (month: string) =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

const previous = (month: string) => monthOf(addDays(`${month}-01`, -1));
const next = (month: string) => monthOf(addDays(`${month}-01`, 31));

export default function ActivityClient(
  props: TransactionModalData & {
    displayName: string | null;
    avatarColor: string | null;
    today: string;
    transactions: TransactionRow[];
  }
) {
  const current = monthOf(props.today);
  const [month, setMonth] = useState(current);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<TransactionRow | null>(null);
  const { toast, setToast, done } = useToastedRefresh();

  const rows = props.transactions.filter((t) => t.date.startsWith(month));
  const { spent, inflow } = calcMonthTotals(rows);
  const money = (n: number) => formatCurrency(n, props.currency);

  return (
    <>
      <AppNav
        active="activity"
        displayName={props.displayName}
        avatarColor={props.avatarColor}
        onAdd={() => setAdding(true)}
      />
      <main className="v2-main v2-narrow">
        <div className="v2-title">
          <h1 className="v2-h1">{label(month)}</h1>
          <span style={{ display: "flex", gap: 6 }}>
            <button type="button" className="pm-btn" onClick={() => setMonth(previous(month))}>
              Previous
            </button>
            <button type="button" className="pm-btn" disabled={month >= current} onClick={() => setMonth(next(month))}>
              Next
            </button>
          </span>
        </div>
        <dl className="v2-stats v2-card v2-pad">
          <div>
            <dt className="v2-label">Spent from budget</dt>
            <dd className="v2-num">{money(spent)}</dd>
          </div>
          <div>
            <dt className="v2-label">Returns</dt>
            <dd className="v2-num">{money(inflow)}</dd>
          </div>
          <div>
            <dt className="v2-label">Entries</dt>
            <dd className="v2-num">{rows.length}</dd>
          </div>
        </dl>
        <section aria-label="Transactions">
          {rows.length === 0 ? (
            <p className="v2-card v2-pad v2-empty">Nothing logged this month.</p>
          ) : (
            <div className="v2-card" style={{ padding: 12 }}>
              <TransactionList
                transactions={rows}
                currency={props.currency}
                bucketNames={Object.fromEntries(props.buckets.map((b) => [b.id, b.name]))}
                onEdit={setEditing}
              />
            </div>
          )}
        </section>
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
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
