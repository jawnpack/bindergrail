import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildGameJsonLd } from "@/lib/seo/json-ld";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SpecList from "@/components/ui/SpecList";
import GameScreen from "@/components/games/GameScreen";
import TableTalkGame from "@/components/games/table-talk/TableTalkGame";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: "Table Talk: a card-show haggling game for collectors",
  description:
    "Table Talk is a free card-show haggling game. Read the vendor, pick your tactics, and talk the price down before you get thrown out. Unlimited runs, no sign-up.",
  path: "/arcade/table-talk",
  og: { variant: "arcade", title: "Table Talk" },
  socialDescription: "Work the table, read the vendor, and walk away with the biggest discount.",
});

// How-to-play steps max 70 each; key actions max 24.
const HOW_TO_PLAY = [
  "A vendor offers a card at their asking price.",
  "Use tactics to talk the price down. Watch how they react.",
  "Take the deal or walk away, but don't get thrown out.",
];

const KEYS = [
  { key: "Tab", action: "Move between tactics" },
  { key: "Enter", action: "Choose" },
  { key: "Esc", action: "Back to games" },
];

// Vendor notes: term max 24, detail max 70.
const VENDOR_NOTES = [
  { term: "The Friendly Collector", detail: "Loves the hobby. Build rapport before you push." },
  { term: "The Busy Dealer", detail: "Distracted and time-pressed. Strike fast, keep it moving." },
  { term: "The Tough Negotiator", detail: "Knows every comp. Subtlety works; bullying backfires." },
];

// Fully static; the game is one client island.
export default function TableTalkPage() {
  return (
    <>
      <GameScreen
        id="table-talk"
        kicker="Table Talk · Quick play"
        title="Haggle at the card show"
        lead="Talk a card-show vendor down from the asking price. Free, unlimited runs."
        howToPlay={HOW_TO_PLAY}
        keys={KEYS}
      >
        <TableTalkGame />
      </GameScreen>

      {/* Crawlable content. h2 max 40, paragraphs max 420. */}
      <Band labelledBy="table-talk-about">
        <Container width="wide" column="measure">
          <div className="flex flex-col gap-10">
            <section>
              <h2 id="table-talk-about" className="text-title-m text-fg">
                About Table Talk
              </h2>
              <p className="mt-4 text-body text-pretty text-fg">
                Table Talk is a card-show bargaining game. Each vendor offers a card at a marked-up
                price, and it&apos;s on you to talk them down. Read their mood, pick the right
                tactic, and know when to take the deal or walk. Push too hard and they&apos;ll have
                you thrown out of the show.
              </p>
            </section>
            <section aria-labelledby="table-talk-vendors">
              <h2 id="table-talk-vendors" className="mb-3 font-mono text-caps uppercase text-fg-muted">
                The vendors
              </h2>
              <SpecList items={VENDOR_NOTES} />
            </section>
            <section aria-labelledby="table-talk-scoring">
              <h2 id="table-talk-scoring" className="font-mono text-caps uppercase text-fg-muted">
                Scoring
              </h2>
              <p className="mt-3 text-body text-pretty text-fg">
                Your score is the total saved off the asking price across every deal in a run.
                Modern cards are the safe warm-up, Vintage the big swings. Walking away is free;
                only an angry vendor ends the run.
              </p>
            </section>
          </div>
        </Container>
      </Band>

      <JsonLd
        data={buildGameJsonLd({
          slug: "/arcade/table-talk",
          name: "Table Talk",
          description:
            "An endless card-show haggling game: read the vendor, pick your tactics, and bank the biggest discount before you get thrown out.",
        })}
      />

    </>
  );
}
