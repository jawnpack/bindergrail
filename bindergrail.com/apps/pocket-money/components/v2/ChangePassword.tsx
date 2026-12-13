"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== again) {
      return setStatus({ ok: false, text: "The two passwords don't match." });
    }
    setSaving(true);
    const { error } = await createClient().auth.updateUser({ password });
    setSaving(false);
    if (error) return setStatus({ ok: false, text: error.message });
    setPassword("");
    setAgain("");
    setStatus({ ok: true, text: "Password changed." });
  }

  return (
    <section className="v2-main v2-narrow" style={{ paddingTop: 0 }} aria-labelledby="password">
      <form className="v2-card v2-pad pm-form" onSubmit={handleSubmit}>
        <h2 id="password" className="v2-label">
          Change password
        </h2>
        <label>
          <span className="pm-label">New password</span>
          <input className="pm-input" type="password" autoComplete="new-password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <label>
          <span className="pm-label">Type it again</span>
          <input className="pm-input" type="password" autoComplete="new-password" minLength={8} required value={again} onChange={(e) => setAgain(e.target.value)} />
        </label>
        {status && (
          <p role="status" className={status.ok ? "pm-hint" : "pm-error"}>
            {status.text}
          </p>
        )}
        <button type="submit" className="pm-btn pm-btn-primary pm-btn-block" disabled={saving}>
          {saving ? "Saving..." : "Change password"}
        </button>
      </form>
    </section>
  );
}
