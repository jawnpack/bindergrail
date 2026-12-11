import { GRADES } from "@/lib/arcade/gutcheck/config";

// Static preview of the grade call for the coming-soon panel: the 1 to 10
// grid with one grade chosen. Decorative (ComingSoonPanel hides it from
// assistive tech); no interaction, no motion.
const CHOSEN = 8;

export default function GradePreview() {
  return (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-caps uppercase text-fg-muted">Call the grade</span>
      <div className="grid grid-cols-5 gap-2">
        {GRADES.map((g) => (
          <span
            key={g}
            className={`figures flex min-h-11 items-center justify-center rounded-2 border font-mono text-ui ${
              g === CHOSEN ? "border-accent bg-accent text-accent-fg" : "border-line-strong bg-bg text-fg"
            }`}
          >
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
