import type { ReactNode } from "react";

// The one-line note set under a primary action ("Free. Unsubscribe
// anytime."). Fraunces italic, muted, never a link.
export default function Qualifier({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`note text-fg-muted ${className}`}>{children}</p>;
}
