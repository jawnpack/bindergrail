"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { localToday } from "@/lib/pocket-money/today";

const STEPS = ["budget", "cash", "recurring", "grail", "tour"] as const;
const CURRENCIES = ["USD", "GBP", "EUR", "JPY", "KRW", "CAD", "AUD"];

const TITLES: Record<(typeof STEPS)[number], [string, string]> = {
  budget: ["Your monthly budget", "What you're happy to spend on your hobby each month."],
  cash: ["Money you have now", "Hobby cash you're holding today, such as from past sales."],
  recurring: ["Anything that repeats?", "A subscription, preorder plan or club fee. We set it aside before it's due."],
  grail: ["Chasing a grail?", "The one thing you're saving for."],
  tour: ["Where things are", "That's it. Here's the map."],
};

const TOUR = [
  ["Home", "What you can still spend this month, and what's due soon."],
  ["Log", "The middle button. Add a purchase, return or sale."],
  ["Activity", "Everything you've logged, month by month."],
  ["Recurring", "Charges that repeat. Reserve, pay or skip them."],
  ["Wishlist", "Things you want. Set money aside for your grail."],
];

export default function WelcomeWizard({
  userId,
  currency: startCurrency,
  budget: startBudget,
  cash: startCash,
  grailName,
}: {
  userId: string;
  currency: string;
  budget: number | null;
  cash: number;
  grailName: string | null;
}) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [currency, setCurrency] = useState(startCurrency);
  const [budget, setBudget] = useState(startBudget ? String(startBudget) : "");
  const [cash, setCash] = useState(startCash ? String(startCash) : "");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(() => localToday());
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const step = STEPS[index];
  const [title, hint] = TITLES[step];
  const supabase = createClient();

  function next() {
    setName("");
    setAmount("");
    setError("");
    setIndex((i) => i + 1);
  }

  /** Each step writes only what changed, so replaying the tour is harmless. */
  async function save(): Promise<boolean> {
    if (step === "budget") {
      const value = Number(budget);
      if (value === startBudget && currency === startCurrency) return true;
      const [year, month] = localToday().split("-").map(Number);
      const { data: row } = await supabase
        .from("pm_monthly_budgets")
        .select("id")
        .eq("user_id", userId)
        .eq("year", year)
        .eq("month", month)
        .maybeSingle();
      const values = { budget_amount: value, currency };
      const { error: budgetError } = row
        ? await supabase.from("pm_monthly_budgets").update(values).eq("id", row.id)
        : await supabase.from("pm_monthly_budgets").insert({ user_id: userId, year, month, ...values });
      const { error: userError } = await supabase.from("users").update({ currency }).eq("id", userId);
      return !budgetError && !userError;
    }
    if (step === "cash") {
      if (cash === "" || Number(cash) === startCash) return true;
      const { error: cashError } = await supabase
        .from("pm_user_settings")
        .upsert({ user_id: userId, cash_reserve: Number(cash) });
      return !cashError;
    }
    if (step === "recurring" && name.trim() && amount) {
      const { error: ruleError } = await supabase.from("pm_recurring").insert({
        user_id: userId,
        name: name.trim(),
        amount: Number(amount),
        cadence: "monthly",
        anchor_date: date,
        active_from: localToday(),
        auto_reserve: true,
      });
      return !ruleError;
    }
    if (step === "grail" && !grailName && name.trim()) {
      const { error: grailError } = await supabase.from("pm_wishlist_items").insert({
        user_id: userId,
        name: name.trim(),
        target_price: amount ? Number(amount) : null,
        is_grail: true,
        status: "active",
      });
      return !grailError;
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    if (step === "tour") {
      const { error: doneError } = await supabase
        .from("pm_user_settings")
        .upsert({ user_id: userId, onboarded_at: new Date().toISOString() });
      if (doneError) {
        setSaving(false);
        return setError("That didn't save. Try again.");
      }
      router.push("/dashboard");
      router.refresh();
      return;
    }
    const ok = await save();
    setSaving(false);
    if (!ok) return setError("That didn't save. Try again.");
    next();
  }

  return (
    <main className="v2-main v2-narrow">
      <p className="v2-label">
        Step {index + 1} of {STEPS.length}
      </p>
      <div className="v2-progress" aria-hidden="true">
        <i style={{ width: `${((index + 1) / STEPS.length) * 100}%` }} />
      </div>
      <form className="v2-card v2-pad pm-form" onSubmit={handleSubmit}>
        <h1 className="v2-h1">{title}</h1>
        <p className="v2-empty">{hint}</p>

        {step === "budget" && (
          <>
            <label>
              <span className="pm-label">Each month</span>
              <input className="pm-input v2-big" type="number" inputMode="decimal" min="0" step="0.01" required value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="200" />
            </label>
            <label>
              <span className="pm-label">Currency</span>
              <select className="pm-input" value={currency} onChange={(e) => setCurrency(e.target.value)}>
                {CURRENCIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </>
        )}

        {step === "cash" && (
          <label>
            <span className="pm-label">Amount</span>
            <input className="pm-input v2-big" type="number" inputMode="decimal" step="0.01" value={cash} onChange={(e) => setCash(e.target.value)} placeholder="0.00" />
          </label>
        )}

        {step === "grail" && grailName && <p className="v2-wish-name">Your grail: {grailName}</p>}

        {(step === "recurring" || (step === "grail" && !grailName)) && (
          <>
            <label>
              <span className="pm-label">What is it?</span>
              <input className="pm-input" maxLength={80} required={amount !== ""} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label>
              <span className="pm-label">{step === "grail" ? "Price" : "Amount each month"}</span>
              <input className="pm-input" type="number" inputMode="decimal" min="0.01" step="0.01" required={step === "recurring" && name.trim() !== ""} value={amount} onChange={(e) => setAmount(e.target.value)} />
            </label>
            {step === "recurring" && (
              <label>
                <span className="pm-label">Next charge</span>
                <input className="pm-input" type="date" required value={date} onChange={(e) => setDate(e.target.value)} />
              </label>
            )}
          </>
        )}

        {step === "tour" && (
          <ul className="v2-rows">
            {TOUR.map(([label, text]) => (
              <li key={label} style={{ display: "block" }}>
                <p className="v2-row-name">{label}</p>
                <p className="v2-row-meta">{text}</p>
              </li>
            ))}
          </ul>
        )}

        {error && <p className="pm-error">{error}</p>}
        <button type="submit" className="pm-btn pm-btn-primary pm-btn-block" disabled={saving}>
          {saving ? "Saving..." : step === "tour" ? "Go to Home" : "Continue"}
        </button>
        {step !== "budget" && step !== "tour" && (
          <button type="button" className="v2-link" onClick={next}>
            Skip for now
          </button>
        )}
      </form>
    </main>
  );
}
