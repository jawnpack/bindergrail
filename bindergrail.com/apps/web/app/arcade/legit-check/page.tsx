import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildGameJsonLd } from "@/lib/seo/json-ld";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import JsonLd from "@/components/JsonLd";
import { etDateString } from "@/lib/arcade/dailySeed";
import {
  isPlayable,
  openCaseIds,
  todayCaseId,
  todayCaseNumber,
} from "@/lib/arcade/legitcheck/daily";
import { getCase } from "@/lib/arcade/legitcheck/live";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";
import LegitCheckGame from "@/components/games/legit-check/LegitCheckGame";

export const metadata: Metadata = pageMetadata({
  title: "Legit Check: a free game to spot fake Pokémon cards and scams",
  description:
    "Legit Check is a free daily game. Read a real-card listing, ask two questions, and decide whether to buy it, call it fake, or walk from a scam. Unlimited practice, no sign-up.",
  path: "/arcade/legit-check",
  og: { variant: "arcade", title: "Legit Check" },
  socialDescription:
    "Read the listing, ask two questions, make the call. A new case every day.",
});

const HOW_TO_PLAY = [
  "Read the listing and the seller.",
  "Ask up to two questions.",
  "Call it: buy, fake card, or scam.",
];

const KEYS = [
  { key: "1-4", action: "Ask a question" },
  { key: "B F S", action: "Buy, fake or scam" },
  { key: "Esc", action: "Back to games" },
];

// ISR so the case rolls over shortly after midnight ET.
export const revalidate = 300;

export default async function LegitCheckPage() {
  const day = todayCaseNumber();
  const todayId = todayCaseId();
  // The price lookup can fail; then the page shows a holding panel, not a made-up price.
  const first = isPlayable() ? await getCase(todayId).catch(() => null) : null;

  return (
    <>
      <GameScreen
        id="legit-check"
        kicker="Legit Check"
        title="Would you buy this card?"
        lead="One listing a day. Ask two questions, then buy it, call it fake, or walk from a scam."
        howToPlay={HOW_TO_PLAY}
        keys={KEYS}
        coming={!first}
      >
        {first ? (
          <LegitCheckGame
            first={first.open}
            day={day}
            todayId={todayId}
            openIds={openCaseIds()}
            dateET={etDateString()}
          />
        ) : (
          <ComingSoonPanel
            name="Legit Check"
            tagline="Prices are loading. Back shortly."
          />
        )}
      </GameScreen>

      {/* Crawlable content. h2 max 40, paragraphs max 420. */}
      <Band labelledBy="legit-check-about">
        <Container width="wide" column="measure">
          <div className="flex flex-col gap-10">
            <section>
              <h2 id="legit-check-about" className="text-title-m text-fg">
                About Legit Check
              </h2>
              <p className="mt-4 text-body text-pretty text-fg">
                Legit Check puts you on the buyer&apos;s side of a card listing.
                Each case shows a real Pokémon card, today&apos;s market price,
                the asking price and the seller. Ask two questions, then call
                it: buy it, fake card, or scam. The answer explains what gave it
                away.
              </p>
            </section>
            <section aria-labelledby="legit-check-rules">
              <h2 id="legit-check-rules" className="text-label text-fg-muted">
                Daily case and practice
              </h2>
              <p className="mt-3 text-body text-pretty text-fg">
                There is one new case a day, and finishing it builds your
                streak. Earlier and bonus cases are always open for practice.
                They never touch your streak, so play as many as you like.
                Listings and sellers are invented; card names, set details and
                prices are real.
              </p>
            </section>
          </div>
        </Container>
      </Band>

      <JsonLd
        data={buildGameJsonLd({
          slug: "/arcade/legit-check",
          name: "Legit Check",
          description:
            "A free daily game: read a real-card listing, ask two questions, and call it a buy, a fake or a scam.",
        })}
      />
    </>
  );
}
