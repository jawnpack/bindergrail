import type { ReactNode } from "react";
import StatusBadge from "@/components/ui/StatusBadge";
import { inlineLinkClass } from "@/components/ui/link";

// Panel content for a game that is not live yet: mono status line, the game
// name, an optional static preview (aria-hidden, the caller's), and one line
// pointing at a playable game. Server component, left aligned.

// {{game.soon.status}} max 10 · {{game.soon.body}} max 60 · {{game.soon.link}} max 40
const L = {
  status: "Coming",
  body: "This game is not live yet.",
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
    <div className="mx-auto flex w-full max-w-measure grow flex-col gap-8 p-6 sm:p-10">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge status="soon" label={L.status} />
        <span className="figures font-mono text-meta text-fg-muted">{tagline}</span>
      </div>
      <h2 className="text-title-m text-fg">{name}</h2>
      {preview ? <div aria-hidden="true">{preview}</div> : null}
      <p className="mt-auto border-t border-line pt-5 text-meta text-fg-muted">
        {L.body}{" "}
        <a href="/games/thecardboardflip" className={inlineLinkClass}>
          {L.link}
        </a>
      </p>
    </div>
  );
}
