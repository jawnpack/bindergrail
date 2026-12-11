import type { ReactNode } from "react";

// Spec sheet as a definition list: mono caps term, sans detail, one hairline
// per row. Two columns from sm up, stacked below.
export type Spec = { term: string; detail: ReactNode };

export default function SpecList({ items, className = "" }: { items: Spec[]; className?: string }) {
  return (
    <dl className={`border-b border-line ${className}`}>
      {items.map((s) => (
        <div
          key={s.term}
          className="grid gap-1 border-t border-line py-4 sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] sm:gap-6"
        >
          <dt className="pt-1 font-mono text-caps uppercase text-fg-muted">{s.term}</dt>
          <dd className="text-ui text-pretty text-fg">{s.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
