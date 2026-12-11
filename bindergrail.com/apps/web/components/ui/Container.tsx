import type { ReactNode } from "react";

// Widths: measure (long-form column), prose (article frame), content
// (standard section), wide (index grids, header). Gutters scale with the
// viewport.
// `column` keeps a narrower column inside the frame but left-aligned on it,
// so the content shares the header's left edge instead of centring on its
// own (Ledger, 404, game notes). Use it with width="wide".
const WIDTH = {
  measure: "max-w-measure",
  prose: "max-w-prose",
  content: "max-w-content",
  wide: "max-w-wide",
} as const;

type Width = keyof typeof WIDTH;

export default function Container({
  width = "content",
  column,
  className = "",
  children,
}: {
  width?: Width;
  column?: Width;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full px-(--gutter) ${WIDTH[width]} ${className}`}>
      {column ? <div className={`w-full ${WIDTH[column]}`}>{children}</div> : children}
    </div>
  );
}
