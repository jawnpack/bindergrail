import type { ReactNode } from "react";

// The one-line mono qualifier set under a primary action ("Free. Unsubscribe
// anytime."). Muted, 14px, never a link.
export default function Qualifier({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-mono text-meta text-fg-muted ${className}`}>{children}</p>;
}
