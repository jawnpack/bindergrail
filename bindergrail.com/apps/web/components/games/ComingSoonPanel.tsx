import type { ReactNode } from "react";
import StatusBadge from "@/components/ui/StatusBadge";

// Panel content for a game that is not live yet: mono status line, the game
// name, an optional static preview (aria-hidden, the caller's), and one line
// pointing at a playable game. Server component, left aligned.

// Labels: status max 10, body max 60, link max 40.
const L = {
  status: "Coming",
  body: "Not live yet. It is still in development.",
  link: "Play The Cardboard Flip while you wait",
};

export default function ComingSoonPanel({
  name,
  tagline,
  preview,
}: {
  name: string;
  tagline: string;
  preview?: ReactNode;
}) {
  return (
    <div className="flex w-full max-w-measure grow flex-col gap-8 p-6 sm:p-10">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status="soon" label={L.status} />
        <span className="figures font-mono text-meta text-fg-muted">{tagline}</span>
      </div>
      {/* The page h1 already names the game, so the panel heading is for
          assistive tech only (the preview itself is aria-hidden). */}
      <h2 className="sr-only">{name}: coming soon</h2>
      {preview ? <div aria-hidden="true">{preview}</div> : null}
      <div className="mt-auto border-t border-line pt-5">
        <p className="text-meta text-fg-muted">{L.body}</p>
        <a href="/games/thecardboardflip" className="inline-flex min-h-11 items-center gap-(--space-2) text-meta text-accent-text transition-[color] duration-(--motion-fast) ease-system hover:text-fg">
          <span className="link-underline">{L.link}</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </div>
  );
}
