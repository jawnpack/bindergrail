"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { fieldClass, fieldLabelClass, fieldErrorClass, fieldSuccessClass } from "@/components/ui/field";

// Newsletter signup leaf (Common Rare, via Beehiiv). Posts
// { email, utmSource: "site" } to /api/subscribe (contract: backend audit
// section 1). It creates no account. Strings are copy slots
// (spec 2026-12-11-revamp-c2-blog, section 5).
export default function SignUpForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, utmSource: "site" }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p role="status" className={fieldSuccessClass}>
        {/* {{signup.success}} max 60 */}
        You&apos;re subscribed. The next issue comes to this inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-measure flex-col gap-2">
      <label htmlFor="signup-email" className={fieldLabelClass}>
        {/* {{form.label}} max 24 */}
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
        <input
          id="signup-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={status === "error" ? "signup-email-error" : undefined}
          className={`${fieldClass} sm:flex-1`}
        />
        <Button
          type="submit"
          variant="primary"
          disabled={status === "loading"}
          className="whitespace-nowrap"
        >
          {/* {{article.cta.button}} max 18; {{signup.loading}} max 18 */}
          {status === "loading" ? "Subscribing…" : "Subscribe free"}
        </Button>
      </div>
      {status === "error" && (
        <p id="signup-email-error" role="alert" className={fieldErrorClass}>
          {/* {{signup.error}} max 60 */}
          That didn&apos;t go through. Try again in a minute.
        </p>
      )}
    </form>
  );
}
