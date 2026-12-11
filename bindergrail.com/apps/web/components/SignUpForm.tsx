"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { fieldClass, fieldLabelClass, fieldErrorClass, fieldSuccessClass } from "@/components/ui/field";

// Newsletter signup leaf. Posts { email, utmSource: "site" } to /api/subscribe
// (contract: backend audit section 1). Strings are copy slots.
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
        You&apos;re in. Check your inbox for a welcome email.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-measure-lead flex-col gap-2">
      <label htmlFor="signup-email" className={fieldLabelClass}>
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
      <input
        id="signup-email"
        type="email"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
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
        {status === "loading" ? "Signing up…" : "Sign up — it's free"}
      </Button>
      </div>
      {status === "error" && (
        <p id="signup-email-error" role="alert" className={fieldErrorClass}>
          Something went wrong. Please try again.
        </p>
      )}
    </form>
  );
}
