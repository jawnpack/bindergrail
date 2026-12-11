import type { ReactNode } from "react";

// Collapsed hairline grid: 1px rules between cells and none doubled, made by
// a --line parent showing through 1px gaps. Children are IndexBlocks (each
// paints --bg). Columns step up at sm and lg.
const COLS = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

export default function IndexGrid({
  cols = 3,
  label,
  className = "",
  children,
}: {
  cols?: keyof typeof COLS;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <ul aria-label={label} className={`grid gap-px border border-line bg-line ${COLS[cols]} ${className}`}>
      {children}
    </ul>
  );
}
