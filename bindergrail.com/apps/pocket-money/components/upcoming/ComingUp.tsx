"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import HoldForm from "./HoldForm";
import PayForm from "./PayForm";
import { formatCurrency } from "@/lib/pocket-money/budget";
import { formatDay } from "@/lib/pocket-money/schedule";
import { comingUp } from "@/lib/pocket-money/spendable";
import type { UpcomingInput, UpcomingItem } from "@/lib/pocket-money/spendable";
import { clearOccurrence, reserve, skip } from "@/lib/pocket-money/upcoming-actions";
import type { HoldRow } from "@/lib/pocket-money/queries";

interface ComingUpProps extends Omit<UpcomingInput, "holds"> {
  userId: string;
  currency: string;
  holds: HoldRow[];
  buckets: Array<{ id: string; name: string }>;
  customTags: string[];
  onToast: (message: string) => void;
}

/** Holds and recurring charges for the next 30 days, in one dated list. */
export default function ComingUp({
  userId,
  currency,
  today,
  holds,
  rules,
  occurrences,
  buckets,
  customTags,
  onToast,
}: ComingUpProps) {
  const router = useRouter();
  const [paying, setPaying] = useState<UpcomingItem | null>(null);
  const [editing, setEditing] = useState<HoldRow | "new" | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const items = comingUp({ today, holds, rules, occurrences });
  const bucketNames = new Map(buckets.map((b) => [b.id, b.name]));
  const autoReserved = new Set(rules.filter((r) => r.auto_reserve).map((r) => r.id));

  function done(message: string) {
    setPaying(null);
    setEditing(null);
    onToast(message);
    router.refresh();
  }

  async function run(key: string, action: Promise<string | null>, success: string) {
    setBusy(key);
    const error = await action;
    setBusy(null);
    done(error ?? success);
  }

  return (
    <section className="pm-section" aria-labelledby="coming-up">
      <div className="pm-heading">
        <h2 id="coming-up" style={{ fontSize: 13, fontWeight: 500 }}>
          Coming up
        </h2>
        <span style={{ display: "flex", gap: 6 }}>
          <Link className="pm-btn" href="/recurring" style={{ textDecoration: "none", display: "inline-flex", alignItems: "center" }}>
            Recurring
          </Link>
          <button type="button" className="pm-btn pm-btn-primary" onClick={() => setEditing("new")}>
            Add hold
          </button>
        </span>
      </div>

      {items.length === 0 ? (
        <p className="pm-hint" style={{ marginTop: 10 }}>
          Nothing due in the next 30 days.
        </p>
      ) : (
        <ul className="pm-list">
          {items.map((item) => {
            const key = `${item.kind}:${item.id}:${item.dueDate}`;
            const stash = item.bucketId ? bucketNames.get(item.bucketId) : null;
            const recurring = item.kind === "recurring";
            return (
              <li key={key} className="pm-item">
                <div className="pm-item-top">
                  <div>
                    <p className="pm-item-name">{item.name}</p>
                    <p className="pm-hint">
                      {formatDay(item.dueDate)} · {recurring ? "recurring" : "hold"}
                      {stash ? ` · ${stash} stash` : ""}
                      {item.overdue && <span className="pm-chip pm-chip-late">overdue</span>}
                      {item.reserved && <span className="pm-chip">reserved</span>}
                    </p>
                  </div>
                  <p className="pm-item-amount">{formatCurrency(item.amount, currency)}</p>
                </div>
                <div className="pm-actions">
                  <button type="button" className="pm-btn" onClick={() => setPaying(item)}>
                    Mark paid
                  </button>
                  {recurring && !item.reserved && (
                    <button
                      type="button"
                      className="pm-btn"
                      disabled={busy === key}
                      onClick={() => run(key, reserve(userId, item), `Reserved for ${item.name}.`)}
                    >
                      Reserve
                    </button>
                  )}
                  {recurring && item.reserved && !autoReserved.has(item.id) && (
                    <button
                      type="button"
                      className="pm-btn"
                      disabled={busy === key}
                      onClick={() => run(key, clearOccurrence(item.id, item.dueDate), "Released.")}
                    >
                      Release
                    </button>
                  )}
                  {recurring ? (
                    <button
                      type="button"
                      className="pm-btn"
                      disabled={busy === key}
                      onClick={() => run(key, skip(userId, item), "Skipped. Undo it on the Recurring page.")}
                    >
                      Skip
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="pm-btn"
                      onClick={() => setEditing(holds.find((h) => h.id === item.id) ?? null)}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {paying && <PayForm item={paying} onClose={() => setPaying(null)} onPaid={done} />}
      {editing && (
        <HoldForm
          userId={userId}
          hold={editing === "new" ? null : editing}
          buckets={buckets}
          customTags={customTags}
          onClose={() => setEditing(null)}
          onSaved={done}
        />
      )}
    </section>
  );
}
