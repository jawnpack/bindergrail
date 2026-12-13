"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_TAGS } from "@/lib/pocket-money/tags";
import { localToday } from "@/lib/pocket-money/today";
import type { Cadence } from "@/lib/pocket-money/schedule";
import type { RecurringRuleRow } from "@/lib/pocket-money/queries";

export default function RecurringForm({
  userId,
  rule,
  buckets,
  customTags,
  onClose,
  onSaved,
}: {
  userId: string;
  rule: RecurringRuleRow | null;
  buckets: Array<{ id: string; name: string }>;
  customTags: string[];
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const [name, setName] = useState(rule?.name ?? "");
  const [amount, setAmount] = useState(rule ? String(rule.amount) : "");
  const [cadence, setCadence] = useState<Cadence>(rule?.cadence ?? "monthly");
  const [anchor, setAnchor] = useState(() => rule?.anchor_date ?? localToday());
  const [bucketId, setBucketId] = useState(rule?.bucket_id ?? "");
  const [tag, setTag] = useState(rule?.tag ?? "");
  const [autoReserve, setAutoReserve] = useState(rule?.auto_reserve ?? true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const tags = [...DEFAULT_TAGS.map((t) => t.name), ...customTags];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    const values = {
      name: name.trim(),
      amount: parseFloat(amount),
      cadence,
      anchor_date: anchor,
      bucket_id: bucketId || null,
      tag: tag || null,
      auto_reserve: autoReserve && !bucketId,
    };
    const rescheduled =
      rule && (rule.anchor_date !== anchor || rule.cadence !== cadence);

    const { error: saveError } = rule
      ? await supabase
          .from("pm_recurring")
          .update({
            ...values,
            // A new schedule starts from today, never back-dated.
            ...(rescheduled ? { active_from: localToday() } : {}),
          })
          .eq("id", rule.id)
      : await supabase
          .from("pm_recurring")
          .insert({ ...values, user_id: userId, active_from: localToday() });

    // Reservations on the old dates no longer mean anything.
    if (!saveError && rule && rescheduled) {
      await supabase
        .from("pm_recurring_occurrences")
        .delete()
        .eq("recurring_id", rule.id)
        .eq("status", "reserved");
    }

    setSaving(false);
    if (saveError) return setError("That didn't save. Try again.");
    onSaved(rule ? "Recurring charge updated." : "Recurring charge added.");
  }

  async function handleDelete() {
    if (
      !rule ||
      !window.confirm(
        `Delete "${rule.name}"? Spends already logged stay in your history.`
      )
    )
      return;
    const { error: deleteError } = await createClient()
      .from("pm_recurring")
      .delete()
      .eq("id", rule.id);
    if (deleteError) return setError("That didn't delete. Try again.");
    onSaved("Recurring charge deleted.");
  }

  return (
    <Modal
      title={rule ? "Edit recurring charge" : "New recurring charge"}
      onClose={onClose}
    >
      <form className="pm-form" onSubmit={handleSubmit}>
        <label>
          <span className="pm-label">What is it?</span>
          <input
            className="pm-input"
            required
            autoFocus
            maxLength={80}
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
          <span className="pm-label">Repeats</span>
          <select
            className="pm-input"
            value={cadence}
            onChange={(e) => setCadence(e.target.value as Cadence)}
          >
            <option value="weekly">Every week</option>
            <option value="monthly">Every month</option>
            <option value="yearly">Every year</option>
          </select>
        </label>
        <label>
          <span className="pm-label">{rule ? "Schedule starts" : "Next charge"}</span>
          <input
            className="pm-input"
            type="date"
            required
            value={anchor}
            onChange={(e) => setAnchor(e.target.value)}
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
        {!bucketId && (
          <label className="pm-check">
            <input
              type="checkbox"
              checked={autoReserve}
              onChange={(e) => setAutoReserve(e.target.checked)}
            />
            <span>
              Reserve it from each month&apos;s budget, so it isn&apos;t counted
              as spendable.
            </span>
          </label>
        )}
        {error && <p className="pm-error">{error}</p>}
        <button
          type="submit"
          className="pm-btn pm-btn-primary pm-btn-block"
          disabled={saving}
        >
          {saving ? "Saving..." : "Save"}
        </button>
        {rule && (
          <button
            type="button"
            className="pm-btn pm-btn-danger pm-btn-block"
            onClick={handleDelete}
          >
            Delete
          </button>
        )}
      </form>
    </Modal>
  );
}
