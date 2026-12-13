"use client";

import { formatCurrency, getBudgetStatus, getStatusCopy } from "@/lib/pocket-money/budget";
import { getSpendable } from "@/lib/pocket-money/spendable";

/** The month's headline: what's left after spending and commitments. */
export default function SpendableHero({
  monthName,
  currency,
  budget,
  spent,
  inflow,
  committed,
  onEditBudget,
}: {
  monthName: string;
  currency: string;
  budget: number;
  spent: number;
  inflow: number;
  committed: number;
  onEditBudget: () => void;
}) {
  const spendable = getSpendable(budget, spent, inflow, committed);
  const money = (n: number) => formatCurrency(n, currency);
  // Returns add room, so the bar is drawn against budget plus returns.
  const room = budget + inflow;
  const share = (n: number, used: number) =>
    room <= 0 ? 0 : Math.max(0, Math.min((n / room) * 100, 100 - used));
  const spentShare = share(spent, 0);
  const committedShare = share(committed, spentShare);

  return (
    <section className="v2-hero" aria-labelledby="spendable">
      <h1 id="spendable" className="v2-label">
        Spendable in {monthName}
      </h1>
      <p className="v2-figure v2-num" data-negative={spendable < 0}>
        {money(spendable)}
      </p>
      <p className="pm-hint">{getStatusCopy(getBudgetStatus(spent + committed - inflow, budget))}</p>
      <div className="v2-meter" aria-hidden="true">
        <i className="v2-meter-spent" style={{ width: `${spentShare}%` }} />
        <i className="v2-meter-committed" style={{ width: `${committedShare}%` }} />
      </div>
      <dl className="v2-stats">
        <div>
          <dt className="v2-label">
            Budget
            <button type="button" className="v2-link" style={{ minHeight: 44, marginBlock: -12, marginLeft: 12 }} onClick={onEditBudget}>
              Edit
            </button>
          </dt>
          <dd className="v2-num">{money(budget)}</dd>
        </div>
        <div>
          <dt className="v2-label">Spent</dt>
          <dd className="v2-num">{money(spent)}</dd>
        </div>
        {inflow > 0 && (
          <div>
            <dt className="v2-label">Returns</dt>
            <dd className="v2-num">{money(inflow)}</dd>
          </div>
        )}
        <div>
          <dt className="v2-label">Set aside</dt>
          <dd className="v2-num">{money(committed)}</dd>
        </div>
      </dl>
    </section>
  );
}
