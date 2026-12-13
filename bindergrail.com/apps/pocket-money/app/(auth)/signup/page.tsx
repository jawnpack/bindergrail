"use client";

import { useState } from "react";
import { signUpAction } from "../actions";

const CURRENCIES: { code: string; label: string }[] = [
  { code: "USD", label: "USD (US Dollar)" },
  { code: "GBP", label: "GBP (British Pound)" },
  { code: "EUR", label: "EUR (Euro)" },
  { code: "JPY", label: "JPY (Japanese Yen)" },
  { code: "KRW", label: "KRW (South Korean Won)" },
  { code: "CAD", label: "CAD (Canadian Dollar)" },
  { code: "AUD", label: "AUD (Australian Dollar)" },
];

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 12px",
  border: "0.5px solid var(--pm-gray-border)",
  borderRadius: 8,
  fontSize: 14,
  color: "var(--pm-ink)",
  backgroundColor: "var(--pm-white)",
  outline: "none",
  fontFamily: "inherit",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: 12,
  fontWeight: 500,
  color: "var(--pm-ink)",
  marginBottom: 6,
};

export default function SignupPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [currency, setCurrency] = useState("USD");
  const [newsletterOptIn, setNewsletterOptIn] = useState(false);
  const [confirmEmailNotice, setConfirmEmailNotice] = useState(false);

  async function handleStep1(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signUpAction({ email, password, displayName, currency });

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }

    // Explicit opt-in only; best-effort, never blocks signup
    if (newsletterOptIn) {
      fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, utmSource: "pocketmoney-signup" }),
      }).catch(() => {});
    }

    // Email confirmation enabled: no session yet, so the profile/budget
    // writes would fail against RLS. Ask the user to confirm first.
    if (result.needsConfirmation) {
      setLoading(false);
      setConfirmEmailNotice(true);
      return;
    }

    if (result.profileError) {
      setError(result.profileError);
      setLoading(false);
      return;
    }

    // Setup carries on there. A full load so the new session is picked up.
    window.location.assign("/welcome");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "48px 24px 32px",
        backgroundColor: "var(--pm-white)",
      }}
    >
      <div style={{ width: "100%", maxWidth: 400 }}>
        {/* ── Confirm-email notice ── */}
        {confirmEmailNotice && (
          <div style={{ textAlign: "center", paddingTop: 24 }}>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: "var(--pm-ink)",
                marginBottom: 10,
              }}
            >
              Check your email
            </h1>
            <p
              style={{
                fontSize: 13,
                color: "var(--pm-gray-text)",
                lineHeight: 1.6,
                marginBottom: 20,
              }}
            >
              We sent a confirmation link to <strong>{email}</strong>. Click it
              to activate your account, then sign in to finish setting up your
              budget.
            </p>
            <a
              href="/login"
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "var(--pm-green-dark)",
              }}
            >
              Go to sign in
            </a>
          </div>
        )}

        {!confirmEmailNotice && (
          <>
            <h1
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: "var(--pm-ink)",
                marginBottom: 6,
              }}
            >
              Welcome, Trainer.
            </h1>
            <p
              style={{
                fontSize: 13,
                color: "var(--pm-gray-text)",
                lineHeight: 1.5,
                marginBottom: 28,
              }}
            >
              Create your account to start tracking your Pokémon TCG budget.
            </p>

            <form
              onSubmit={handleStep1}
              style={{ display: "flex", flexDirection: "column", gap: 16 }}
            >
              <div>
                <label style={labelStyle}>Display name</label>
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Your name"
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  minLength={8}
                  required
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  style={{ ...inputStyle, appearance: "none" }}
                >
                  {CURRENCIES.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <label
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 8,
                  fontSize: 12,
                  color: "var(--pm-gray-text)",
                  cursor: "pointer",
                  lineHeight: 1.5,
                }}
              >
                <input
                  type="checkbox"
                  checked={newsletterOptIn}
                  onChange={(e) => setNewsletterOptIn(e.target.checked)}
                  style={{
                    marginTop: 2,
                    cursor: "pointer",
                    accentColor: "var(--pm-green-mid)",
                  }}
                />
                <span>
                  Also subscribe me to Common Rare, the free weekly Pokémon TCG
                  newsletter. Optional, unsubscribe anytime.
                </span>
              </label>

              {error && (
                <p style={{ fontSize: 13, color: "var(--pm-red-mid)" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  backgroundColor: "var(--pm-green-mid)",
                  color: "var(--pm-white)",
                  border: "none",
                  borderRadius: 10,
                  padding: 13,
                  fontSize: 14,
                  fontWeight: 500,
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.6 : 1,
                  fontFamily: "inherit",
                  marginTop: 4,
                }}
              >
                {loading ? "Creating account…" : "Continue"}
              </button>
            </form>

            <p
              style={{
                textAlign: "center",
                marginTop: 20,
                fontSize: 13,
                color: "var(--pm-gray-text)",
              }}
            >
              Already have an account?{" "}
              <a
                href="/login"
                style={{ color: "var(--pm-green-dark)", fontWeight: 500 }}
              >
                Sign in
              </a>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
