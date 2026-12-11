// Label / figure rows (a <dl>): sans label in --fg-muted, mono tabular
// figure in --fg; one optional row is highlighted in --accent-text. A row
// whose value is a name, not a figure, sets `text` to stay in the sans.
export type Stat = { label: string; value: string; highlight?: boolean; text?: boolean };

export default function StatRows({ stats }: { stats: Stat[] }) {
  return (
    <dl className="border-b border-line">
      {stats.map((s) => (
        <div key={s.label} className="flex items-baseline justify-between gap-4 border-t border-line py-2.5">
          <dt className="text-meta text-fg-muted">{s.label}</dt>
          <dd
            className={`text-right text-ui ${s.text ? "" : "figures font-mono"} ${s.highlight ? "text-accent-text" : "text-fg"}`}
          >
            {s.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export const money = (n: number) => `$${n.toFixed(2)}`;
