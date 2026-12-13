import type { ReactNode } from "react";

// A full-width section. Sections are separated by white space and cards;
// the palette comes from the layout's [data-surface], never a prop.
//  rhythm  default --section-y, tight --section-y-tight, none (caller pads)
export default function Band({
  rhythm = "default",
  id,
  className = "",
  labelledBy,
  children,
}: {
  rhythm?: "default" | "tight" | "none";
  id?: string;
  className?: string;
  labelledBy?: string;
  children: ReactNode;
}) {
  const pad =
    rhythm === "default" ? "py-(--section-y)" : rhythm === "tight" ? "py-(--section-y-tight)" : "";
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${pad} ${className}`}>
      {children}
    </section>
  );
}
