import type { ReactNode } from "react";

// A card for one sign-up form: title, one intro line, the form (passed in as
// the client island) and an optional footer.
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
    <section aria-label={label} className="card p-5 md:p-6">
      <p className="text-title-s text-fg">{label}</p>
      <p className="mt-2 text-ui text-pretty text-fg-muted">{intro}</p>
      <div className="mt-5">{children}</div>
      {footer ? <div className="mt-4">{footer}</div> : null}
    </section>
  );
}
