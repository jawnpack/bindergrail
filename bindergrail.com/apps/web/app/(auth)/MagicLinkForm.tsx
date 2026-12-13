"use client";

import { useState, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import { fieldClass, fieldLabelClass, fieldErrorClass } from "@/components/ui/field";
import { useMagicLink } from "./useMagicLink";
import MagicLinkSent from "./MagicLinkSent";

// The email form, swapped for the confirmation once sent. The page supplies
// the heading (header) and any link below the form (footer) as server-rendered
// slots, so this island holds only the field and its state.
export default function MagicLinkForm({
  header,
  sentAction,
  footer,
  issueId,
}: {
  header: ReactNode;
  /** Finishes "Click it to …" on the sent screen. */
  sentAction: string;
  footer?: ReactNode;
  /** Newsletter issue to open once signed in. */
  issueId?: string;
}) {
  const [email, setEmail] = useState("");
  const { status, errorMsg, send } = useMagicLink();

  if (status === "sent") return <MagicLinkSent email={email} sentAction={sentAction} />;

  const invalid = status === "error";

  return (
    <>
      {header}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void send(email, issueId);
        }}
        className="flex flex-col gap-(--space-5)"
      >
        <div className="flex flex-col gap-(--space-2)">
          <label htmlFor="auth-email" className={fieldLabelClass}>
            Email address
          </label>
          <input
            id="auth-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            aria-invalid={invalid || undefined}
            aria-describedby={invalid ? "auth-error" : undefined}
            className={fieldClass}
          />
          {invalid && (
            <p id="auth-error" role="alert" className={fieldErrorClass}>
              {errorMsg || "The link didn't send. Try again in a minute."}
            </p>
          )}
        </div>
        <p className="note text-fg-muted">
          A new account also gets Common Rare, our weekly email. Unsubscribe any time.
        </p>
        <Button type="submit" variant="primary" disabled={status === "loading"} className="w-full">
          {status === "loading" ? "Sending…" : "Send magic link"}
        </Button>
      </form>
      {footer ? <p className="mt-(--space-6) text-meta text-fg-muted">{footer}</p> : null}
    </>
  );
}
