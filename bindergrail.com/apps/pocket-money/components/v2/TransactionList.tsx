import { formatCurrency } from "@/lib/pocket-money/budget";
import { formatDay } from "@/lib/pocket-money/schedule";
import type { TransactionRow } from "@/lib/pocket-money/queries";

const KIND = { spend: null, return: "return", sale: "sale" } as const;

/** One card per entry: name (two lines at most), details under it, amount right. */
export default function TransactionList({
  transactions,
  currency,
  bucketNames,
  onEdit,
}: {
  transactions: TransactionRow[];
  currency: string;
  bucketNames: Record<string, string>;
  onEdit: (tx: TransactionRow) => void;
}) {
  return (
    <ul className="v2-stack">
      {transactions.map((tx) => {
        const inflow = tx.type !== "spend";
        const stash = tx.bucket_id ? bucketNames[tx.bucket_id] : undefined;
        const tags = tx.tags?.length ? tx.tags : tx.tag ? [tx.tag] : [];
        const meta = [formatDay(tx.date), KIND[tx.type], stash, tags.join(", ")]
          .filter(Boolean)
          .join(" · ");
        return (
          <li key={tx.id}>
            <button type="button" className="v2-row" onClick={() => onEdit(tx)}>
              <span style={{ minWidth: 0 }}>
                <span className="v2-row-name">{tx.name}</span>
                <span className="v2-row-meta">{meta}</span>
              </span>
              <span className="v2-row-amount" data-inflow={inflow}>
                {inflow ? "+" : "-"}
                {formatCurrency(Number(tx.amount), currency)}
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
