"use client";

import Link from "next/link";
import { formatCurrency } from "@/lib/pocket-money/budget";
import type { WalletBreakdown } from "@/lib/pocket-money/wallet";
import type { WalletBucketRow } from "@/lib/pocket-money/queries";

export default function WalletCard({
  wallet,
  buckets,
  currency,
  onStashes,
  onEdit,
}: {
  wallet: WalletBreakdown;
  buckets: WalletBucketRow[];
  currency: string;
  onStashes: () => void;
  onEdit: () => void;
}) {
  const money = (n: number) => formatCurrency(n, currency);
  return (
    <section className="v2-card v2-pad" aria-labelledby="wallet">
      <div className="v2-title">
        <h2 id="wallet" className="v2-h2">
          Cash on hand
        </h2>
        <span style={{ display: "flex", gap: 6 }}>
          <button type="button" className="pm-btn" onClick={onStashes}>
            Stashes
          </button>
          <button type="button" className="pm-btn" onClick={onEdit}>
            Edit
          </button>
        </span>
      </div>
      <p className="v2-num" style={{ fontSize: 34, fontWeight: 800, margin: "8px 0 14px" }}>
        {money(wallet.freeToSpend)}
      </p>
      <p className="v2-empty" style={{ margin: "-10px 0 14px" }}>
        Your pocket and stashes together.
      </p>
      <ul className="v2-rows">
        <li>
          <span>Pocket</span>
          <span className="v2-num">{money(wallet.pocket)}</span>
        </li>
        {buckets.map((b) => (
          <li key={b.id}>
            <span>
              {b.name} stash{Number(b.amount) < 0 ? " (overspent)" : ""}
            </span>
            <span className="v2-num">{money(Number(b.amount))}</span>
          </li>
        ))}
        {wallet.reserved > 0 && (
          <li>
            <Link href="/wishlist" className="v2-link">
              Held for grails
            </Link>
            <span className="v2-num">{money(wallet.reserved)}</span>
          </li>
        )}
      </ul>
    </section>
  );
}
