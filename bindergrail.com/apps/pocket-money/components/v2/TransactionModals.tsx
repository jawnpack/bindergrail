"use client";

import AddTransactionForm from "@/components/forms/AddTransactionForm";
import EditTransactionForm from "@/components/forms/EditTransactionForm";
import type { TransactionRow, WalletBucketRow } from "@/lib/pocket-money/queries";

export interface TransactionModalData {
  userId: string;
  currency: string;
  wishlistItems: Array<{ id: string; name: string; isGrail: boolean }>;
  buckets: WalletBucketRow[];
  customTags: string[];
}

/** The existing add and edit forms, shared by Home and Activity. */
export default function TransactionModals({
  userId,
  currency,
  wishlistItems,
  buckets,
  customTags,
  adding,
  editing,
  onClose,
  onDone,
}: TransactionModalData & {
  adding: boolean;
  editing: TransactionRow | null;
  onClose: () => void;
  onDone: (message: string) => void;
}) {
  function added(name: string, type: string, destination?: string) {
    onClose();
    if (type === "sale" && destination === "grail_fund") {
      onDone("Sale logged. Funds reserved for your wishlist item.");
    } else if (type === "sale") {
      onDone("Sale logged. Funds added to your wallet.");
    } else if (type === "return") {
      onDone("Return logged.");
    } else {
      onDone(`Got ${name}! Added to your Bag.`);
    }
  }

  return (
    <>
      {adding && (
        <AddTransactionForm
          compact
          userId={userId}
          currency={currency}
          wishlistItems={wishlistItems}
          buckets={buckets}
          customTags={customTags}
          onClose={onClose}
          onSuccess={added}
        />
      )}
      {editing && (
        <EditTransactionForm
          transaction={editing}
          buckets={buckets}
          customTags={customTags}
          onClose={onClose}
          onSuccess={(message) => {
            onClose();
            onDone(message);
          }}
        />
      )}
    </>
  );
}
