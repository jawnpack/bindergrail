// Mono section number ("01"). Decorative by default: the label or heading
// beside it carries the meaning, so screen readers skip it. Pass
// `decorative={false}` where the number is data (an index column). The
// section's prefix and frame come from .section-num in globals.css ("§ 01"
// in the journal, "No. 01" in the newsletter, a hairline cell on the hub).
export default function SectionNumber({
  n,
  decorative = true,
  className = "",
}: {
  n: number;
  decorative?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden={decorative || undefined}
      className={`section-num figures font-mono text-caps text-fg-muted ${className}`}
    >
      {String(n).padStart(2, "0")}
    </span>
  );
}
