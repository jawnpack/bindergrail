// One mono status line ("Status  Not on sale yet"): muted caps term, the
// value in --fg. Text, not a badge, so it can run longer than a badge label.
export default function StatusLine({ term, value }: { term: string; value: string }) {
  return (
    <p className="flex flex-wrap items-center gap-x-(--space-3) font-mono text-caps uppercase">
      <span className="text-fg-muted">{term}</span>
      <span aria-hidden="true" className="h-px w-(--space-5) bg-line-strong" />
      <span className="text-fg">{value}</span>
    </p>
  );
}
