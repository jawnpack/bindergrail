// How-to-play steps as a numbered mono list: "01" index in --fg-muted, the
// step in --fg. One hairline per step. Server component.
export default function GameRules({ steps, labelId }: { steps: string[]; labelId: string }) {
  return (
    <ol aria-labelledby={labelId} className="border-b border-line">
      {steps.map((step, i) => (
        <li
          key={step}
          className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 border-t border-line py-3 font-mono text-meta"
        >
          <span aria-hidden="true" className="figures text-fg-muted">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="text-pretty text-fg">{step}</span>
        </li>
      ))}
    </ol>
  );
}
