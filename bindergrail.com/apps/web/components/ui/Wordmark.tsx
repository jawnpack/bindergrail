import Link from "next/link";

// The Binder Grail wordmark, typeset (replaces the serif two-tone PNG).
// Inter 500 at UI size with title tracking, then an optional section tag:
// an accent slash and the section name in mono caps, so every surface names
// itself in the same spot ("Binder Grail / Guides"). Server component; reads
// only semantic tokens, so it takes the palette of the [data-surface] it
// sits in. The accessible name is the visible text plus a hidden suffix
// ("Binder Grail Guides, home"), so it starts with what sighted voice-control
// users see (WCAG 2.5.3). Only the slash and the mark are aria-hidden.
export default function Wordmark({
  section,
  sectionClassName = "",
  prefetch = false,
  className = "",
}: {
  section?: string;
  /** Layout only, e.g. hide the tag where the header is tight. */
  sectionClassName?: string;
  prefetch?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      prefetch={prefetch}
      className={`group -mx-1 inline-flex min-h-11 shrink-0 items-center rounded-2 px-1 ${className}`}
    >
      {/* Text on one baseline (name 16px, tag 12px caps); the mark centres. */}
      <span className="flex items-baseline gap-(--space-2)">
        {/* Mark: a 2x2 binder page, hairline squares, one filled in the
            accent (the grail slot). Decorative. */}
        <span aria-hidden="true" className="grid size-4 grid-cols-2 gap-px self-center">
          <span className="border border-fg" />
          <span className="border border-fg" />
          <span className="border border-fg" />
          <span className="bg-accent transition-[opacity] duration-(--motion-fast) ease-system group-hover:opacity-70" />
        </span>
        <span className="text-ui font-medium tracking-(--tracking-title) whitespace-nowrap text-fg">
          Binder Grail
        </span>
        {/* The space keeps the accessible name two words apart; a flex
            container drops it visually. */}
        {section ? " " : null}
        {section ? (
          <span className={`ml-(--space-1) font-mono text-caps uppercase whitespace-nowrap ${sectionClassName}`}>
            <span aria-hidden="true" className="text-accent-text">/</span>
            <span className="ml-(--space-2) text-fg-muted">{section}</span>
          </span>
        ) : null}
        <span className="sr-only">, home</span>
      </span>
    </Link>
  );
}
