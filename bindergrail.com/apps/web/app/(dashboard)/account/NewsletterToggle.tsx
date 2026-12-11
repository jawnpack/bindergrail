"use client";

import { fieldErrorClass } from "@/components/ui/field";
import { useNewsletterToggle } from "./useNewsletterToggle";

// The newsletter switch: a 44px hit area around a 24px track. Off is a
// --line-strong boundary (4.1:1) with a --fg-muted thumb (6.0:1); on is an
// --accent track (5.8:1 on the ground) with an --accent-fg thumb (6.1:1).
export default function NewsletterToggle({ initialSubscribed }: { initialSubscribed: boolean }) {
  const { subscribed, status, toggle } = useNewsletterToggle(initialSubscribed);

  return (
    <div>
      <div className="flex items-center gap-(--space-3)">
        <button
          type="button"
          role="switch"
          aria-checked={subscribed}
          aria-labelledby="nl-toggle-label"
          aria-describedby={status === "error" ? "nl-toggle-error" : undefined}
          onClick={toggle}
          disabled={status === "loading"}
          className="-my-2.5 -ml-2.5 inline-flex h-11 w-16 shrink-0 items-center justify-center rounded-2 disabled:opacity-60"
        >
          <span
            className={`relative inline-flex h-6 w-11 items-center rounded-2 border transition-colors duration-(--motion-fast) ease-system ${
              subscribed ? "border-accent bg-accent" : "border-line-strong bg-bg"
            }`}
          >
            <span
              className={`inline-block size-4 rounded-1 transition-transform duration-(--motion-fast) ease-system ${
                subscribed ? "translate-x-6 bg-accent-fg" : "translate-x-0.5 bg-fg-muted"
              }`}
            />
          </span>
        </button>
        <span id="nl-toggle-label" className="text-ui text-fg">
          {subscribed ? "Receiving weekly issues" : "Not subscribed"}
        </span>
      </div>
      {status === "error" && (
        <p id="nl-toggle-error" role="alert" className={`mt-(--space-2) ${fieldErrorClass}`}>
          Something went wrong. Please try again.
        </p>
      )}
    </div>
  );
}
