"use client";

import { useState, type ReactNode } from "react";
import FilterGroup from "@/components/ui/FilterGroup";

// Topic filter for the /blog index. The list is server-rendered and passed
// in as children, so every article link is in the HTML without JS; this
// leaf only sets data-filter on the wrapper, and each row hides itself with
// a group-data variant (ArticleRow). A polite live line reports the count.
export default function TagFilter<T extends string>({
  options,
  counts,
  label,
  noun,
  children,
}: {
  options: readonly T[];
  counts: Record<T, number>;
  label: string;
  noun: { one: string; many: string };
  children: ReactNode;
}) {
  const [value, setValue] = useState<T>(options[0]);
  const n = counts[value];

  return (
    <div data-filter={value} className="group/index">
      <div className="mb-(--space-6) flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <FilterGroup options={options} value={value} onChange={setValue} label={label} />
        <p aria-live="polite" className="figures font-mono text-meta text-fg-muted">
          {n} {n === 1 ? noun.one : noun.many}
        </p>
      </div>
      {children}
    </div>
  );
}
