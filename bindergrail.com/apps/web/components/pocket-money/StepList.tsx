// Ordered how-it-works steps: a numbered pill, title, one muted line. A real
// <ol>, so the order is announced.
export default function StepList({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-2.5">
      {steps.map((s, i) => (
        <li key={s.title} className="card flex gap-4 p-5">
          <span
            aria-hidden="true"
            className="figures grid size-8 shrink-0 place-items-center rounded-full bg-accent-tint text-meta font-extrabold text-accent-text"
          >
            {i + 1}
          </span>
          <div>
            <h3 className="text-title-s text-fg">{s.title}</h3>
            <p className="mt-1 max-w-measure-card text-ui text-pretty text-fg-muted">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
