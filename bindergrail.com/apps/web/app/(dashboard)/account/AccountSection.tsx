import type { ReactNode } from "react";

// One settings block: a hairline rule, a mono caps heading, then its content.
export default function AccountSection({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-(--space-5)">
      <h2 id={id} className="mb-(--space-4) font-mono text-caps uppercase text-fg-muted">
        {label}
      </h2>
      {children}
    </section>
  );
}
