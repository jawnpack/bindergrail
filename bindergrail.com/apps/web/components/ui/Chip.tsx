import type { ReactNode } from "react";

// Spec tag: mono caps, hairline, 2px radius. Text, not decoration.
export default function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-7 items-center rounded-1 border border-line px-2.5 font-mono text-caps uppercase text-fg-muted">
      {children}
    </span>
  );
}
