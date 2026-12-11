import type { ReactNode } from "react";

// Eyebrow above a heading: mono caps, 12px, muted. Accent never.
export default function Kicker({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: "p" | "span" | "div";
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag className={`font-mono text-caps uppercase text-fg-muted ${className}`}>{children}</Tag>
  );
}
