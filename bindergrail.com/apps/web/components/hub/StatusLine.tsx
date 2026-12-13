// One status pill ("Status: Not on sale yet").
export default function StatusLine({ term, value }: { term: string; value: string }) {
  return (
    <p className="inline-flex min-h-8 items-center gap-1.5 rounded-full bg-surface px-3.5 text-meta shadow-card">
      <span className="text-fg-muted">{term}:</span>
      <span className="font-bold text-fg">{value}</span>
    </p>
  );
}
