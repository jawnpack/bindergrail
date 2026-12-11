import type { ReactNode } from "react";

// A framed panel for one sign-up form: mono label, one intro line, the form
// (passed in as the client island), an optional footer under a hairline.
// Hairline frame on --bg-raised, no shadow.
export default function WaitlistPanel({
  label,
  intro,
  footer,
  children,
}: {
  label: string;
  intro: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section aria-label={label} className="rounded-3 border border-line bg-bg-raised p-(--space-5) md:p-(--space-6)">
      <p className="font-mono text-caps uppercase text-fg-muted">{label}</p>
      <p className="mt-(--space-3) text-ui text-pretty text-fg">{intro}</p>
      <div className="mt-(--space-5)">{children}</div>
      {footer ? <div className="mt-(--space-5) border-t border-line pt-(--space-4)">{footer}</div> : null}
    </section>
  );
}
