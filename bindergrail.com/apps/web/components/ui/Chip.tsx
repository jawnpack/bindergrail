import type { ReactNode } from "react";

// A soft pill tag. Text, not decoration.
export default function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-8 items-center rounded-full bg-accent-tint px-3.5 text-label text-accent-text">
      {children}
    </span>
  );
}
