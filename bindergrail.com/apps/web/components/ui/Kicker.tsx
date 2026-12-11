import type { ReactNode } from "react";
import Mark from "./Mark";

// Eyebrow above a heading: the section mark, then mono caps, 12px, muted.
// The mark is the only accent; the text never is.
export default function Kicker({
  as: Tag = "p",
  className = "",
  markClassName = "",
  children,
}: {
  as?: "p" | "span" | "div";
  className?: string;
  /** Layout only, e.g. "lg:hidden" where a rail band already marks the section. */
  markClassName?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`flex items-start gap-(--space-3) font-mono text-caps uppercase text-fg-muted ${className}`}>
      <Mark className={markClassName} />
      <span className="min-w-0">{children}</span>
    </Tag>
  );
}
