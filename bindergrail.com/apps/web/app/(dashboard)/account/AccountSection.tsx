import type { ReactNode } from "react";

// One settings block: a card with a heading and its content.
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
    <section aria-labelledby={id} className="card p-5">
      <h2 id={id} className="mb-(--space-4) text-ui font-extrabold text-fg">
        {label}
      </h2>
      {children}
    </section>
  );
}
