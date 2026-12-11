import Button from "@/components/ui/Button";
import type { ResultKind } from "@/lib/arcade/gutcheck/config";
import type { DistributionRow, RevealResult } from "@/lib/arcade/gutcheck/types";

// After a guess: the confirmed grade against the call (mono figures), the
// verdict as status text, card identity, teaching notes, how everyone
// guessed (bars in --accent with the percentage as text), and Next.
// No state of its own; rendered inside the client game.

// {{gutcheck.reveal.*}}
const L = {
  graded: "Graded",
  called: "You called",
  crowd: "How everyone guessed",
  next: "Next card",
  last: "See results",
};

const VERDICT_TONE: Record<ResultKind, string> = {
  exact: "text-status-ok",
  close: "text-status-warn",
  miss: "text-status-error",
};

// {{gutcheck.verdict.*}} max 14
function verdictLabel(result: ResultKind, distance: number): string {
  if (result === "exact") return "Dead on";
  if (result === "close") return "Close";
  return `Off by ${distance}`;
}

export default function RevealPanel({
  reveal,
  distribution,
  guess,
  onNext,
  isLast,
}: {
  reveal: RevealResult;
  distribution: DistributionRow[];
  guess: number | null;
  onNext: () => void;
  isLast: boolean;
}) {
  const total = distribution.reduce((s, d) => s + d.n, 0);
  const identity = [reveal.card_name, reveal.set_name, reveal.collector_number]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex flex-col gap-6" aria-live="polite">
      <dl className="grid grid-cols-2 border-y border-line">
        <div className="border-r border-line py-4 pr-4">
          <dt className="font-mono text-caps uppercase text-fg-muted">{L.graded}</dt>
          <dd className="figures mt-1 font-mono text-title-l text-fg">{reveal.confirmed_grade}</dd>
        </div>
        <div className="py-4 pl-4">
          <dt className="font-mono text-caps uppercase text-fg-muted">{L.called}</dt>
          <dd className="figures mt-1 font-mono text-title-l text-fg-muted">{guess ?? ""}</dd>
        </div>
      </dl>

      <div className="flex flex-col gap-2">
        <p className={`font-mono text-caps uppercase ${VERDICT_TONE[reveal.result]}`}>
          {verdictLabel(reveal.result, reveal.distance)}
        </p>
        {identity ? <p className="text-meta text-fg-muted">{identity}</p> : null}
        {reveal.teaching_points ? (
          <p className="text-ui text-pretty text-fg">{reveal.teaching_points}</p>
        ) : null}
      </div>

      {total > 0 ? (
        <div className="flex flex-col gap-2">
          <p className="font-mono text-caps uppercase text-fg-muted">{L.crowd}</p>
          <ul className="flex flex-col gap-1.5">
            {distribution.map((d) => {
              const pct = Math.round((d.n / total) * 100);
              return (
                <li
                  key={d.guessed_grade}
                  className="figures grid grid-cols-[2rem_minmax(0,1fr)_3rem] items-center gap-3 font-mono text-meta"
                >
                  <span className="text-fg">{d.guessed_grade}</span>
                  <span className="h-2 rounded-1 border border-line bg-bg">
                    <span className="block h-full bg-accent" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="text-right text-fg-muted">{pct}%</span>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <Button onClick={onNext} arrow className="w-full sm:w-auto sm:self-start">
        {isLast ? L.last : L.next}
      </Button>
    </div>
  );
}
