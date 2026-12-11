// The section mark: a small accent shape before an eyebrow. One element,
// seven shapes; the shape comes from the layout's [data-surface] (.mark in
// globals.css: square, margin bar, ledger rule, coin, diamond, play).
// Decorative. Sits in a one-line box so it centres on the first text line.
export default function Mark({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`flex h-lh shrink-0 items-center ${className}`}>
      <span className="mark" />
    </span>
  );
}
