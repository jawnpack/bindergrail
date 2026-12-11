// Mono section number ("01"). Decorative: the label or heading beside it
// carries the meaning, so screen readers skip it.
export default function SectionNumber({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span aria-hidden="true" className={`figures font-mono text-caps text-fg-muted ${className}`}>
      {String(n).padStart(2, "0")}
    </span>
  );
}
