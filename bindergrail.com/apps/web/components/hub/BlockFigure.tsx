import type { ReactNode } from "react";

// A figure for an IndexBlock's status slot ("12 posts"): mono, tabular,
// muted, same 24px row height as StatusBadge so every block's label row
// lines up. With no children it is an empty spacer of that height.
// (Kit request in the C1 spec: IndexBlock label row min-h-6, then the
// spacer use goes away.)
export default function BlockFigure({ children }: { children?: ReactNode }) {
  if (!children) return <span aria-hidden="true" className="block min-h-6" />;
  return (
    <span className="inline-flex min-h-6 items-center font-mono text-caps uppercase text-fg-muted figures">
      {children}
    </span>
  );
}
