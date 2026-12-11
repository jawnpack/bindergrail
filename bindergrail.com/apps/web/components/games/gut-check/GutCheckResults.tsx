import Button from "@/components/ui/Button";
import { puzzleLabel } from "@/lib/arcade/dailySeed";
import type { ResultKind } from "@/lib/arcade/gutcheck/config";
import ResultMark from "./ResultMark";

// End screen: exact count as a mono figure, the result row, the local daily
// streak, share and the next actions. No state; the game passes everything.

// {{gutcheck.results.*}}
const L = {
  practice: "Gut Check practice",
  daily: "Gut Check",
  exact: "exact",
  streak: "Daily streak",
  share: "Share result",
  copied: "Copied",
  practiceCta: "Practice",
  againCta: "Play again",
  allGames: "All games",
  nextDaily: "The next Gut Check opens at midnight ET.",
  nextPractice: "Practice is unlimited.",
};

const RESULT_TEXT: Record<ResultKind, string> = { exact: "exact", close: "close", miss: "off" };

export default function GutCheckResults({
  mode,
  puzzleNumber,
  results,
  total,
  streak,
  copied,
  onShare,
}: {
  mode: "daily" | "practice";
  puzzleNumber: number;
  results: ResultKind[];
  total: number;
  streak: number | null;
  copied: boolean;
  onShare: () => void;
}) {
  const exact = results.filter((r) => r === "exact").length;
  return (
    <div className="flex flex-col gap-8">
      <p className="figures font-mono text-caps uppercase text-fg-muted">
        {mode === "daily" ? `${L.daily} ${puzzleLabel(puzzleNumber)}` : L.practice}
      </p>

      <p className="figures flex items-baseline gap-3 font-mono">
        <span className="text-display text-fg">{exact}</span>
        <span className="text-title-s text-fg-muted">
          / {total} {L.exact}
        </span>
      </p>

      <div>
        <ul className="flex gap-2" aria-label={results.map((r) => RESULT_TEXT[r]).join(", ")}>
          {results.map((r, i) => (
            <li key={i}>
              <ResultMark state={r} size="lg" />
            </li>
          ))}
        </ul>
        {streak != null ? (
          <p className="figures mt-4 font-mono text-meta text-fg-muted">
            {L.streak} <span className="text-fg">{streak}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap sm:items-center">
        <Button onClick={onShare}>
          <span aria-live="polite">{copied ? L.copied : L.share}</span>
        </Button>
        <Button href="/arcade/gut-check/practice" variant="secondary" prefetch={false}>
          {mode === "daily" ? L.practiceCta : L.againCta}
        </Button>
        <Button href="/arcade" variant="quiet" prefetch={false} className="text-fg-muted hover:text-fg">
          {L.allGames}
        </Button>
      </div>

      <p className="text-meta text-fg-muted">{mode === "daily" ? L.nextDaily : L.nextPractice}</p>
    </div>
  );
}
