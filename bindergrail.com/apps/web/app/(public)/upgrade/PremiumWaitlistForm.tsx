"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { fieldClass, fieldLabelClass, fieldErrorClass, fieldSuccessClass } from "@/components/ui/field";

// The one interactive leaf on /upgrade. Posts { email, utmSource } to
// /api/subscribe (contract: backend audit section 1). Strings are copy slots.
export default function PremiumWaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, utmSource: "premium-waitlist" }),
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
        You&apos;re on the list. We&apos;ll email you when premium launches.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex max-w-measure-lead flex-col gap-2">
      <label htmlFor="premium-email" className={fieldLabelClass}>
        Email address
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
        <input
          id="premium-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          aria-invalid={status === "error" ? true : undefined}
          aria-describedby={status === "error" ? "premium-email-error" : undefined}
          className={`${fieldClass} sm:flex-1`}
        />
        <Button type="submit" variant="primary" disabled={status === "loading"} className="whitespace-nowrap">
          {status === "loading" ? "Joining…" : "Join the waitlist"}
        </Button>
      </div>
      {status === "error" && (
        <p id="premium-email-error" role="alert" className={fieldErrorClass}>
          That didn&apos;t go through. Try again in a minute.
        </p>
      )}
    </form>
  );
}
