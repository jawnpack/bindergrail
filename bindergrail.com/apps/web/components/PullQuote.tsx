import type { ReactNode } from "react";

// A line lifted from the article and set large between two hairlines, with a
// short accent rule as its only mark. It repeats body text, so it is hidden
// from screen readers (they have already heard it).
export default function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside aria-hidden="true" className="my-(--space-8) border-y border-line py-(--space-6)">
      <span className="mb-(--space-4) block h-px w-8 bg-accent" />
      <p className="text-title-m text-balance text-fg">{children}</p>
    </aside>
  );
}
