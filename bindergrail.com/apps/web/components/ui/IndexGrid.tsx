import type { ReactNode } from "react";

// Collapsed hairline grid: the list draws the top and left rules, each cell
// draws its own right and bottom rule, so no rule is doubled and an
// unfilled last row shows plain ground (no --line cells). Children are
// IndexBlocks (each paints --bg). Columns step up at sm and lg.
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
    <ul
      aria-label={label}
      className={`grid border-t border-l border-line bg-bg *:border-r *:border-b *:border-line ${COLS[cols]} ${className}`}
    >
      {children}
    </ul>
  );
}
