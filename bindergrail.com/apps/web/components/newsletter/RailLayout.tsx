import type { ReactNode } from "react";

// The Ledger's two-column grid: a narrow left rail (--w-rail) for mono
// labels, numbers and months, and the main column. At 1024px and up the rail
// sits beside the content; below that it either stacks above it or is
// dropped (the main column then carries the same facts). The ledger table's
// first column uses the same width plus gap, so every block on the page
// shares one left edge. At lg the rail content sits inset on the violet
// RailBand (--space-3 from its edge).
export default function RailLayout({
  rail,
  railBelowLg = "hide",
  className = "",
  children,
}: {
  rail?: ReactNode;
  railBelowLg?: "stack" | "hide";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`grid grid-cols-1 lg:grid-cols-[var(--w-rail)_minmax(0,1fr)] lg:gap-x-(--space-6) ${className}`}
    >
      <div className={`lg:pl-(--space-3) ${railBelowLg === "stack" ? "mb-(--space-4) lg:mb-0" : "hidden lg:block"}`}>
        {rail}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
