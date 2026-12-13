"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { localToday } from "@/lib/pocket-money/today";
import { pay } from "@/lib/pocket-money/upcoming-actions";
import type { UpcomingItem } from "@/lib/pocket-money/spendable";

/** Confirm a hold or recurring charge and log it as a spend. */
export default function PayForm({
  item,
  onClose,
  onPaid,
}: {
  item: UpcomingItem;
  onClose: () => void;
  onPaid: (message: string) => void;
}) {
  const [date, setDate] = useState(localToday);
  const [amount, setAmount] = useState(String(item.amount));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const message = await pay(item, date, parseFloat(amount));
    setSaving(false);
    if (message) return setError(message);
    onPaid(`${item.name} logged.`);
  }

  return (
    <Modal title={`Log ${item.name}`} onClose={onClose}>
      <form className="pm-form" onSubmit={handleSubmit}>
        <label>
          <span className="pm-label">Amount</span>
          <input
            className="pm-input"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            required
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            // A hold is logged at its own amount: edit the hold to change it.
            readOnly={item.kind === "hold"}
          />
        </label>
        <label>
          <span className="pm-label">Date paid</span>
          <input
            className="pm-input"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        {error && <p className="pm-error">{error}</p>}
        <button
          type="submit"
          className="pm-btn pm-btn-primary pm-btn-block"
          disabled={saving}
        >
          {saving ? "Logging..." : "Log it"}
        </button>
      </form>
    </Modal>
  );
}
