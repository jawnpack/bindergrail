"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_TAGS } from "@/lib/pocket-money/tags";
import { localToday } from "@/lib/pocket-money/today";
import { deleteHold } from "@/lib/pocket-money/upcoming-actions";
import type { HoldRow } from "@/lib/pocket-money/queries";

/** Add a hold, or edit and delete one. */
export default function HoldForm({
  userId,
  hold,
  buckets,
  customTags,
  onClose,
  onSaved,
}: {
  userId: string;
  hold: HoldRow | null;
  buckets: Array<{ id: string; name: string }>;
  customTags: string[];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [name, setName] = useState(hold?.name ?? "");
  const [amount, setAmount] = useState(hold ? String(hold.amount) : "");
  const [dueDate, setDueDate] = useState(() => hold?.due_date ?? localToday());
  const [bucketId, setBucketId] = useState(hold?.bucket_id ?? "");
  const [tag, setTag] = useState(hold?.tag ?? "");
  const [note, setNote] = useState(hold?.note ?? "");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const tags = [...DEFAULT_TAGS.map((t) => t.name), ...customTags];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const values = {
      name: name.trim(),
      amount: parseFloat(amount),
      due_date: dueDate,
      bucket_id: bucketId || null,
      tag: tag || null,
      note: note || null,
    };
    const table = createClient().from("pm_holds");
    const { error: saveError } = hold
      ? await table.update(values).eq("id", hold.id)
      : await table.insert({ ...values, user_id: userId, status: "pending" });
    setSaving(false);
    if (saveError) return setError("That didn't save. Try again.");
    onSaved(hold ? "Hold updated." : "Hold added.");
  }

  async function handleDelete() {
    if (!hold || !window.confirm(`Delete the hold "${hold.name}"?`)) return;
    const message = await deleteHold(hold.id);
    if (message) return setError(message);
    onSaved("Hold deleted.");
  }

  return (
    <Modal title={hold ? "Edit hold" : "Add a hold"} onClose={onClose}>
      <form className="pm-form" onSubmit={handleSubmit}>
        <label>
          <span className="pm-label">What&apos;s on hold?</span>
          <input
            className="pm-input"
            required
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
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
          />
        </label>
        <label>
          <span className="pm-label">Due date</span>
          <input
            className="pm-input"
            type="date"
            required
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </label>
        <label>
          <span className="pm-label">Comes out of</span>
          <select
            className="pm-input"
            value={bucketId}
            onChange={(e) => setBucketId(e.target.value)}
          >
            <option value="">Monthly budget</option>
            {buckets.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name} stash
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="pm-label">Tag</span>
          <select
            className="pm-input"
            value={tag}
            onChange={(e) => setTag(e.target.value)}
          >
            <option value="">No tag</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="pm-label">Note</span>
          <input
            className="pm-input"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Optional"
          />
        </label>
        {error && <p className="pm-error">{error}</p>}
        <button
          type="submit"
          className="pm-btn pm-btn-primary pm-btn-block"
          disabled={saving}
        >
          {saving ? "Saving..." : hold ? "Save hold" : "Add hold"}
        </button>
        {hold && (
          <button
            type="button"
            className="pm-btn pm-btn-danger pm-btn-block"
            onClick={handleDelete}
          >
            Delete hold
          </button>
        )}
      </form>
    </Modal>
  );
}
