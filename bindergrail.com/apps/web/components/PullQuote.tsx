import type { ReactNode } from "react";

// A line lifted from the article and set large. It repeats body text, so it's
// hidden from screen readers (they've already heard it).
export default function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside
      aria-hidden="true"
      className="my-(--space-8) border-y border-line py-(--space-6) text-title-m text-balance text-fg"
    >
      <span className="mr-1 text-accent-text">“</span>
      {children}
      <span className="ml-1 text-accent-text">”</span>
    </aside>
  );
}
