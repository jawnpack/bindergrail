import FilterGroup from "@/components/ui/FilterGroup";
import { GRADES, type Confidence } from "@/lib/arcade/gutcheck/config";

// Grade buttons 1 to 10 (5 x 2 grid, 44px, mono figures) and the optional
// confidence toggle. Controlled: the game owns both values.
const CONFIDENCES: readonly Confidence[] = ["low", "medium", "high"];

// {{gutcheck.picker.*}} max 24
const L = { grade: "Call the grade", confidence: "Confidence (optional)" };

export default function GradePicker({
  guess,
  confidence,
  onGuess,
  onConfidence,
}: {
  guess: number | null;
  confidence: Confidence | null;
  onGuess: (g: number) => void;
  onConfidence: (c: Confidence) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span id="grade-label" className="font-mono text-caps uppercase text-fg-muted">
          {L.grade}
        </span>
        <div role="group" aria-labelledby="grade-label" className="grid grid-cols-5 gap-2">
          {GRADES.map((g) => {
            const on = guess === g;
            return (
              <button
                key={g}
                type="button"
                aria-pressed={on}
                onClick={() => onGuess(g)}
                className={`figures min-h-11 rounded-2 border font-mono text-ui transition-[background-color,border-color,color] duration-(--motion-fast) ease-system ${
                  on
                    ? "border-accent bg-accent text-accent-fg"
                    : "border-line-strong bg-bg text-fg hover:bg-bg-selected"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-mono text-caps uppercase text-fg-muted">{L.confidence}</span>
        <FilterGroup<Confidence>
          label={L.confidence}
          options={CONFIDENCES}
          // Optional: before a choice no option matches, so none is pressed.
          value={confidence ?? ("" as Confidence)}
          onChange={onConfidence}
        />
      </div>
    </div>
  );
}
