// How-to-play steps as numbered cards. Server component.
export default function GameRules({ steps, labelId }: { steps: string[]; labelId: string }) {
  return (
    <ol aria-labelledby={labelId} className="grid gap-2.5">
      {steps.map((step, i) => (
        <li key={step} className="card flex gap-3 p-4 text-meta">
          <span aria-hidden="true" className="figures font-extrabold text-accent-text">
            {i + 1}
          </span>
          <span className="text-pretty text-fg">{step}</span>
        </li>
      ))}
    </ol>
  );
}
