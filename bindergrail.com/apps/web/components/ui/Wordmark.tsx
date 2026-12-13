import Link from "next/link";

// The wordmark, set like Pocket Money's: lowercase, 800, second word in the
// section's accent. Server component; reads only semantic tokens, so it takes
// the palette of the [data-surface] it sits in.
export default function Wordmark({
  prefetch = false,
  className = "",
}: {
  prefetch?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      prefetch={prefetch}
      className={`-mx-1 inline-flex min-h-11 shrink-0 items-center rounded-2 px-1 text-title-s whitespace-nowrap text-fg ${className}`}
    >
      binder&nbsp;<span className="text-accent">grail</span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
