import type { ReactNode } from "react";

// A full-width section. Sections are separated by one hairline and white
// space; the palette comes from the layout's [data-surface], never a prop.
//  rhythm  default --section-y, tight --section-y-tight, none (caller pads)
//  tone    base (page ground) or raised (--bg-raised, one per page at most)
export default function Band({
  rhythm = "default",
  rule = true,
  tone = "base",
  id,
  className = "",
  labelledBy,
  children,
}: {
  rhythm?: "default" | "tight" | "none";
  rule?: boolean;
  tone?: "base" | "raised";
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const pad =
    rhythm === "default" ? "py-(--section-y)" : rhythm === "tight" ? "py-(--section-y-tight)" : "";
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`${rule ? "border-t border-line" : ""} ${tone === "raised" ? "bg-bg-raised" : ""} ${pad} ${className}`}
    >
      {children}
    </section>
  );
}
