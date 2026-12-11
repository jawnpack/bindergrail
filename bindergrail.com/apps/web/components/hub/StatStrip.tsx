import type { ReactNode } from "react";

// The hub's data strip: a row of figures as a definition list on hairlines
// (mono caps term, mono tabular value, optional inline visual such as a
// Sparkline). Two cells per row below lg, all in one row from lg. Cells are
// plain --bg on the hero band, ruled in --line-band.
export type Stat = { term: string; value: ReactNode; visual?: ReactNode };

export default function StatStrip({ items, label }: { items: Stat[]; label: string }) {
  return (
    <dl aria-label={label} className="grid grid-cols-2 gap-px border border-line-band bg-line-band lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.term} className="flex flex-col gap-(--space-3) bg-bg p-(--space-4) md:p-(--space-5)">
          <dt className="font-mono text-caps uppercase text-fg-muted">{s.term}</dt>
          <dd className="flex flex-wrap items-center gap-x-(--space-4) gap-y-(--space-2) font-mono text-ui font-normal text-fg figures md:text-title-s">
            <span>{s.value}</span>
            {s.visual}
          </dd>
        </div>
      ))}
    </dl>
  );
}
