import type { ReactNode } from "react";

// The section name above a page heading: bold label in the section's accent.
export default function Kicker({
  as: Tag = "p",
  className = "",
  children,
}: {
  as?: "p" | "span" | "div";
  className?: string;
  children: ReactNode;
}) {
  return <Tag className={`text-meta font-bold text-accent-text ${className}`}>{children}</Tag>;
}
