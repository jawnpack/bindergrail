"use client";

import { useId, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { fieldClass, fieldLabelClass, fieldNoteClass, fieldErrorClass } from "@/components/ui/field";
import { NEWSLETTER_CADENCE, NEWSLETTER_NAME } from "@/lib/site-config";
import { useWaitlistSignup } from "@/components/origins/useWaitlistSignup";
import WaitlistJoined from "@/components/origins/WaitlistJoined";

// The Origins waitlist island: visible label, one field and one button,
// optional newsletter opt-in, inline validation. Posts { email, source,
// optedIntoNewsletter } to /api/waitlist (contract unchanged). The message
// region is always in the DOM so screen readers hear errors when they appear.
// Strings are copy slots ({{origins.form.*}}, limits in the C5 spec).
export default function WaitlistForm({ app }: { app: "origins" | "pocket-money" }) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const { status, alreadyOnList, join, markInvalid } = useWaitlistSignup(app);

  if (status === "joined") return <WaitlistJoined alreadyOnList={alreadyOnList} />;

  const errorId = `${id}-error`;
  const invalid = status === "invalid";
  const message =
    status === "invalid"
      ? "Enter a full email address, like name@example.com." // {{origins.form.error.invalid}} max 60
      : status === "failed"
        ? "That did not go through. Try again in a minute." // {{origins.form.error.failed}} max 60
        : "";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!inputRef.current?.validity.valid) {
      markInvalid();
      inputRef.current?.focus();
      return;
    }
    await join(email.trim(), optIn);
    // On a failure, return the user to the field (success moves focus itself).
    inputRef.current?.focus();
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-busy={status === "loading" || undefined}
      className="flex max-w-measure-lead flex-col gap-(--space-2)"
    >
      {/* {{origins.form.label}} max 24 */}
      <label htmlFor={`${id}-email`} className={fieldLabelClass}>
        Email address
      </label>
      <div className="flex flex-col gap-(--space-3) sm:flex-row sm:gap-(--space-2)">
        <input
          ref={inputRef}
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={message ? errorId : undefined}
          className={`${fieldClass} sm:flex-1`}
        />
        {/* {{origins.form.button}} max 18 / {{origins.form.button.loading}} max 18 */}
        <Button
          type="submit"
          variant="primary"
          disabled={status === "loading"}
          className="whitespace-nowrap"
        >
          {status === "loading" ? "Joining…" : "Join the waitlist"}
        </Button>
      </div>

      {/* Always rendered: a live region must exist before its text changes. */}
      <p id={errorId} aria-live="polite" className={fieldErrorClass}>
        {message}
      </p>

      <label
        className={`flex min-h-11 cursor-pointer items-start gap-(--space-3) select-none ${fieldNoteClass}`}
      >
        <input
          type="checkbox"
          checked={optIn}
          onChange={(e) => setOptIn(e.target.checked)}
          className="mt-0.5 size-5 shrink-0 cursor-pointer accent-accent"
        />
        {/* {{origins.form.optin}} max 110 */}
        <span>
          Also send me {NEWSLETTER_NAME}, the free {NEWSLETTER_CADENCE} Pokémon TCG newsletter.
          Optional.
        </span>
      </label>
    </form>
  );
}
