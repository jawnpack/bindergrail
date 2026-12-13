"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AppNav from "@/components/v2/AppNav";
import Toast from "@/components/forms/Toast";
import RecurringForm from "@/components/recurring/RecurringForm";
import { createClient } from "@/lib/supabase/client";
import { formatCurrency } from "@/lib/pocket-money/budget";
import { addDays, formatDay, occurrencesBetween } from "@/lib/pocket-money/schedule";
import { monthlyCost } from "@/lib/pocket-money/spendable";
import type { Occurrence } from "@/lib/pocket-money/spendable";
import { localToday } from "@/lib/pocket-money/today";
import { clearOccurrence } from "@/lib/pocket-money/upcoming-actions";
import type { RecurringRuleRow } from "@/lib/pocket-money/queries";

const EVERY = { weekly: "weekly", monthly: "monthly", yearly: "yearly" };

export default function RecurringClient({
  userId,
  displayName,
  avatarColor,
  currency,
  today,
  rules,
  occurrences,
  buckets,
  customTags,
}: {
  userId: string;
  displayName: string | null;
  avatarColor: string | null;
  currency: string;
  today: string;
  rules: RecurringRuleRow[];
  occurrences: Occurrence[];
  buckets: Array<{ id: string; name: string }>;
  customTags: string[];
}) {
  const router = useRouter();
  const [editing, setEditing] = useState<RecurringRuleRow | "new" | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const names = new Map(rules.map((r) => [r.id, r.name]));
  const skipped = occurrences
    // Recent past dates too, so a skipped overdue charge can be restored.
    .filter((o) => o.status === "skipped" && o.due_date >= addDays(today, -60))
    .sort((a, b) => a.due_date.localeCompare(b.due_date));

  function done(message: string) {
    setEditing(null);
    setToast(message);
    router.refresh();
  }

  /** The next date still to be paid, looking a little over a year ahead. */
  function nextDate(rule: RecurringRuleRow) {
    const settled = new Set(
      occurrences
        .filter((o) => o.recurring_id === rule.id && o.status !== "reserved")
        .map((o) => o.due_date)
    );
    return occurrencesBetween(rule, today, addDays(today, 400)).find(
      (d) => !settled.has(d)
    );
  }

  async function togglePause(rule: RecurringRuleRow) {
    const { error } = await createClient()
      .from("pm_recurring")
      .update(
        rule.paused
          ? { paused: false, active_from: localToday() }
          : { paused: true }
      )
      .eq("id", rule.id);
    done(
      error
        ? "That didn't save. Try again."
        : `${rule.name} ${rule.paused ? "resumed" : "paused"}.`
    );
  }

  return (
    <>
      <AppNav
        active="recurring"
        displayName={displayName}
        avatarColor={avatarColor}
      />
      <main className="v2-main v2-narrow">
        <div className="v2-card">
        <div className="pm-section">
          <div className="pm-heading">
            <h1 style={{ fontSize: 15, fontWeight: 500 }}>Recurring</h1>
            <button type="button" className="pm-btn pm-btn-primary" onClick={() => setEditing("new")}>
              Add recurring
            </button>
          </div>
          {rules.length > 0 && (
            <p className="pm-hint" style={{ marginTop: 6 }}>
              About {formatCurrency(monthlyCost(rules), currency)} a month.
            </p>
          )}
        </div>

        <div className="pm-section">
          {rules.length === 0 ? (
            <p className="pm-hint">
              Add a subscription, preorder plan or club fee. It shows up in
              Coming up before it&apos;s due.
            </p>
          ) : (
            <ul className="pm-list">
              {rules.map((rule) => {
                const next = rule.paused ? undefined : nextDate(rule);
                return (
                  <li key={rule.id} className="pm-item">
                    <div className="pm-item-top">
                      <div>
                        <p className="pm-item-name">{rule.name}</p>
                        <p className="pm-hint">
                          {EVERY[rule.cadence]}
                          {next ? ` · next ${formatDay(next)}` : ""}
                          {rule.paused && <span className="pm-chip">paused</span>}
                          {rule.auto_reserve && !rule.paused && (
                            <span className="pm-chip">reserved</span>
                          )}
                        </p>
                      </div>
                      <p className="pm-item-amount">{formatCurrency(Number(rule.amount), currency)}</p>
                    </div>
                    <div className="pm-actions">
                      <button type="button" className="pm-btn" onClick={() => setEditing(rule)}>
                        Edit
                      </button>
                      <button type="button" className="pm-btn" onClick={() => togglePause(rule)}>
                        {rule.paused ? "Resume" : "Pause"}
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {skipped.length > 0 && (
          <div className="pm-section">
            <h2 className="pm-heading">Skipped</h2>
            <ul className="pm-list">
              {skipped.map((o) => (
                <li key={`${o.recurring_id}:${o.due_date}`} className="pm-item pm-item-top">
                  <span className="pm-item-name">
                    {names.get(o.recurring_id)} · {formatDay(o.due_date)}
                  </span>
                  <button
                    type="button"
                    className="pm-btn"
                    onClick={async () =>
                      done((await clearOccurrence(o.recurring_id, o.due_date)) ?? "Restored.")
                    }
                  >
                    Undo skip
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        </div>
      </main>

      {editing && (
        <RecurringForm
          userId={userId}
          rule={editing === "new" ? null : editing}
          buckets={buckets}
          customTags={customTags}
          onClose={() => setEditing(null)}
          onSaved={done}
        />
      )}
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
    </>
  );
}
