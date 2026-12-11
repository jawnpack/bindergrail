"use client";

import { useId, useState } from "react";
import Button from "@/components/ui/Button";
import {
  fieldClass,
  fieldLabelClass,
  fieldNoteClass,
  fieldErrorClass,
  fieldSuccessClass,
} from "@/components/ui/field";

// Waitlist leaf. Posts { email, source, optedIntoNewsletter } to /api/waitlist
// (contract: backend audit section 1). Strings are copy slots.
export default function WaitlistForm({ app }: { app: "origins" | "pocket-money" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          source: app,
          optedIntoNewsletter: optIn,
        }),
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
        You&apos;re on the list. We&apos;ll email you at launch.
      </p>
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex max-w-measure-lead flex-col gap-3">
        <label htmlFor={`${id}-email`} className={`${fieldLabelClass} -mb-1`}>
          Email address
        </label>
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">

          <input
            id={`${id}-email`}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            aria-invalid={status === "error" ? true : undefined}
            aria-describedby={status === "error" ? `${id}-error` : undefined}
            className={`${fieldClass} sm:flex-1`}
          />
          <Button
            type="submit"
            variant="primary"
            disabled={status === "loading"}
            className="whitespace-nowrap"
          >
            {status === "loading" ? "Joining…" : "Notify me"}
          </Button>
        </div>

        <label className={`flex min-h-11 cursor-pointer items-start gap-3 select-none ${fieldNoteClass}`}>
          <input
            type="checkbox"
            checked={optIn}
            onChange={(e) => setOptIn(e.target.checked)}
            className="mt-0.5 size-5 shrink-0 cursor-pointer accent-accent"
          />
          <span>
            Also subscribe me to Common Rare, the free weekly Pok&eacute;mon TCG newsletter.
            Optional, unsubscribe anytime.
          </span>
        </label>
      </form>
      {status === "error" && (
        <p id={`${id}-error`} role="alert" className={`mt-2 ${fieldErrorClass}`}>
          Something went wrong. Try again.
        </p>
      )}
    </div>
  );
}
