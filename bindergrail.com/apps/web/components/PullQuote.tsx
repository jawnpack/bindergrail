import type { ReactNode } from "react";

// A line lifted from the article and set large on a tinted panel. It repeats body text, so it is hidden
// from screen readers (they have already heard it).
export default function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside aria-hidden="true" className="my-(--space-8) rounded-3 bg-bg-band p-6">
      <p className="text-title-m text-balance text-fg">{children}</p>
    </aside>
  );
}
