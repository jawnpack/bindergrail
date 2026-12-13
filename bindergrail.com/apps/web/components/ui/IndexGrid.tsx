import type { ReactNode } from "react";

// A grid of cards. Children are IndexBlocks. Columns step up at sm and lg.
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
    <ul aria-label={label} className={`grid gap-4 ${COLS[cols]} ${className}`}>
      {children}
    </ul>
  );
}
