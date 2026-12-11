// Ordered how-it-works rows: mono step number, title, one muted line,
// hairline between rows. Real <ol>, so the order is announced.
export default function StepList({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="border-b border-line">
      {steps.map((s, i) => (
        <li
          key={s.title}
          className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-(--space-4) border-t border-line py-(--space-5) sm:grid-cols-[3.5rem_minmax(0,1fr)]"
        >
          <span aria-hidden="true" className="figures pt-1 font-mono text-caps text-fg-muted">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="text-title-s text-fg">{s.title}</h3>
            <p className="mt-(--space-1) max-w-measure-card text-ui text-pretty text-fg-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
