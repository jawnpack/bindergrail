import type { ReactNode } from "react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";
import { quietLinkClass } from "@/components/ui/link";
import EscapeToGames from "./EscapeToGames";
import GameRules from "./GameRules";
import GameKeyList, { type GameKey } from "./GameKeyList";
import MoreGames from "./MoreGames";

// The frame every game renders inside: back link, the page's one <h1>, then
// a plain --bg-raised panel with a hairline (the game island goes in it) and
// a side column with rules, keys and the other games. Below lg the side
// column stacks under the panel, so rules are never hidden on a phone.
// Server component; the game itself is the client island passed as children.

// {{game.back}} max 16 · {{game.rules.head}} / {{game.keys.head}} / {{game.more.head}} max 16
const L = { back: "All games", rules: "How to play", keys: "Keyboard", more: "More games" };

export default function GameScreen({
  id,
  kicker,
  title,
  lead,
  howToPlay,
  keys,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
  howToPlay: string[];
  keys: GameKey[];
  children: ReactNode;
}) {
  return (
    <Container width="wide" className="py-(--section-y-tight)">
      <EscapeToGames />
      <Link href="/arcade" prefetch={false} className={quietLinkClass}>
        <span aria-hidden="true">←</span>
        <span className="link-underline">{L.back}</span>
      </Link>

      <header className="mt-6 mb-10 max-w-measure-lead">
        <Kicker className="mb-3">{kicker}</Kicker>
        <h1 className="text-title-l text-balance text-fg">{title}</h1>
        {lead ? <p className="mt-4 text-lead text-pretty text-fg-muted">{lead}</p> : null}
      </header>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <section
          aria-label={`${kicker} game`}
          className="flex min-h-96 flex-col rounded-3 border border-line bg-bg-raised lg:col-span-8"
        >
          {children}
        </section>

        <aside className="flex flex-col gap-10 lg:col-span-4">
          <div>
            <h2 id={`${id}-rules`} className="mb-3 font-mono text-caps uppercase text-fg-muted">
              {L.rules}
            </h2>
            <GameRules steps={howToPlay} labelId={`${id}-rules`} />
          </div>
          <div className="hidden md:block">
            <h2 id={`${id}-keys`} className="mb-4 font-mono text-caps uppercase text-fg-muted">
              {L.keys}
            </h2>
            <GameKeyList keys={keys} labelId={`${id}-keys`} />
          </div>
          <div>
            <h2 id={`${id}-more`} className="mb-3 font-mono text-caps uppercase text-fg-muted">
              {L.more}
            </h2>
            <MoreGames currentId={id} labelId={`${id}-more`} />
          </div>
        </aside>
      </div>
    </Container>
  );
}
