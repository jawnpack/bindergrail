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

// Labels max 16. An unlaunched game ("coming") titles its rules in the
// future tense and hides the keyboard list (there is nothing to press yet).
// Omit `howToPlay` when the page explains the rules itself.
const L = {
  back: "All games",
  rules: "How to play",
  rulesComing: "How it will play",
  keys: "Keyboard",
  more: "More games",
};

export default function GameScreen({
  id,
  kicker,
  title,
  lead,
  howToPlay,
  keys,
  coming = false,
  children,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
  howToPlay?: string[];
  keys: GameKey[];
  coming?: boolean;
  children: ReactNode;
}) {
  return (
    <>
      {/* Rose header band, the same signature as the lobby head. */}
      <div className="border-b border-line-band bg-bg-band">
        <Container width="wide" className="pt-(--space-6) pb-(--space-8)">
          <EscapeToGames />
          <Link href="/arcade" prefetch={false} className={quietLinkClass}>
            <span aria-hidden="true">←</span>
            <span className="link-underline">{L.back}</span>
          </Link>

          <header className="mt-6 max-w-prose">
            <Kicker className="mb-3">{kicker}</Kicker>
            <h1 className="text-title-l text-balance text-fg">{title}</h1>
            {lead ? <p className="mt-4 max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p> : null}
          </header>
        </Container>
      </div>

      <Container width="wide" className="py-(--section-y-tight)">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <section
            aria-label={`${kicker} game`}
            className="flex min-h-96 flex-col rounded-3 border border-line bg-bg-raised lg:col-span-8 lg:self-start"
          >
            {children}
          </section>

          <aside className="flex flex-col gap-10 lg:col-span-4">
            {howToPlay && howToPlay.length > 0 ? (
              <div>
                <h2 id={`${id}-rules`} className="mb-3 font-mono text-caps uppercase text-fg-muted">
                  {coming ? L.rulesComing : L.rules}
                </h2>
                <GameRules steps={howToPlay} labelId={`${id}-rules`} />
              </div>
            ) : null}
            {coming ? null : (
              <div className="hidden md:block">
                <h2 id={`${id}-keys`} className="mb-4 font-mono text-caps uppercase text-fg-muted">
                  {L.keys}
                </h2>
                <GameKeyList keys={keys} labelId={`${id}-keys`} />
              </div>
            )}
            <div>
              <h2 id={`${id}-more`} className="mb-3 font-mono text-caps uppercase text-fg-muted">
                {L.more}
              </h2>
              <MoreGames currentId={id} labelId={`${id}-more`} />
            </div>
          </aside>
        </div>
      </Container>
    </>
  );
}
