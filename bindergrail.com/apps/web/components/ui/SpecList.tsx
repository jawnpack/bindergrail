import type { ReactNode } from "react";

// Term and detail pairs as a stack of small cards. Two columns from sm up.
export type Spec = { term: string; detail: ReactNode };

export default function SpecList({ items, className = "" }: { items: Spec[]; className?: string }) {
  return (
    <dl className={`grid gap-2.5 ${className}`}>
      {items.map((s) => (
        <div
          key={s.term}
          className="card grid gap-1 p-4 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-5 sm:px-5"
        >
          <dt className="text-ui font-extrabold text-fg">{s.term}</dt>
          <dd className="text-ui text-pretty text-fg-muted">{s.detail}</dd>
        </div>
      ))}
    </dl>
  );
}
