import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import MetaRow from "@/components/ui/MetaRow";
import SpecList from "@/components/ui/SpecList";
import Button from "@/components/ui/Button";
import JsonLd from "@/components/JsonLd";
import { buildGamesCollectionJsonLd } from "@/lib/seo/json-ld";
import GamesTable from "@/components/games/GamesTable";
import GameShots from "@/components/games/GameShots";
import { GAMES } from "@/components/games/catalog";
import { dailySeed } from "@/lib/arcade/dailySeed";
import { NEWSLETTER_NAME, NEWSLETTER_URL } from "@/lib/site-config";

// Games lobby: page head, the games table, house rules, newsletter line.
// Static, regenerated every 5 minutes so the daily number and date roll over
// shortly after midnight ET. The only client islands are the "Today" and
// "Best" cells (localStorage and /api/arcade/me).
export const revalidate = 300;

function dateLabel(dateET: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(dateET + "T12:00:00Z"));
}

// Pre-launch tense for anything not live (revamp decision 3): tokens,
// leaderboards, dailies.
const RULES = [
  { term: "Price", detail: "Free and unlimited. No sign-up needed." },
  { term: "Daily games", detail: "Coming soon. One shared puzzle a day, reset at midnight ET." },
  { term: "Leaderboards", detail: "Coming soon. Sign in to keep your scores once they open." },
  { term: "Tokens", detail: "Coming soon. Earned by playing, never sold." },
  { term: "Paid extras", detail: "Cosmetic only, if they ever come. Never pay to play, never pay to win." },
];

export default function ArcadeLobby() {
  const { number, dateET } = dailySeed();
  const liveGames = GAMES.filter((g) => g.launched);
  const live = liveGames.length;

  return (
    <>
      {/* Lists only games that are playable today. */}
      <JsonLd
        data={buildGamesCollectionJsonLd(
          {
            name: "Binder Grail games",
            description:
              "Free browser games about the Pokémon TCG hobby. Run a card shop in The Cardboard Flip and haggle in Table Talk.",
          },
          liveGames.map((g) => ({
            name: g.name,
            url: `https://bindergrail.com${g.href}`,
            description: g.oneLiner,
          })),
        )}
      />
      <Band rhythm="none" className="pt-4 md:pt-6">
        <Container width="wide">
          <div className="grid gap-6 rounded-4 bg-bg-band p-6 md:grid-cols-12 md:p-10">
            <SectionHeader
              as="h1"
              size="l"
              className="md:col-span-8"
              title="Games"
              lead="Practice the hobby without spending. Run a card shop or haggle at a show, free. Daily grading and pricing games are coming."
            />
            <MetaRow
              className="self-end md:col-span-4 md:justify-end"
              items={[
                { value: dateLabel(dateET), dateTime: dateET, label: "Today" },
                { value: `${live} of ${GAMES.length} playable`, label: "Games" },
              ]}
            />
          </div>
        </Container>
      </Band>

      <Band rhythm="tight">
        <Container width="wide">
          <GamesTable number={number} dateET={dateET} />
        </Container>
      </Band>

      <Band labelledBy="games-shots">
        <Container width="wide">
          <h2 id="games-shots" className="mb-8 text-center text-title-m text-fg">
            A look inside
          </h2>
          <GameShots />
        </Container>
      </Band>

      <Band labelledBy="games-rules">
        <Container width="wide" className="grid gap-8 md:grid-cols-12">
          <SectionHeader
            id="games-rules"
            size="m"
            kicker="How it works"
            title="Free to play, always"
            className="md:col-span-4"
          />
          <SpecList items={RULES} className="md:col-span-8" />
        </Container>
      </Band>

      <Band labelledBy="games-newsletter" rhythm="tight">
        <Container width="wide" className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7 lg:col-span-8">
            <h2 id="games-newsletter" className="text-title-s text-fg">
              Between games
            </h2>
            <p className="mt-2 max-w-measure-lead text-ui text-pretty text-fg-muted">
              {NEWSLETTER_NAME} is our free newsletter: market moves and a plain take on every new
              Pokémon TCG product.
            </p>
          </div>
          <div className="md:col-span-5 md:justify-self-end lg:col-span-4">
            <Button href={NEWSLETTER_URL} variant="secondary" arrow>
              Read {NEWSLETTER_NAME}
            </Button>
          </div>
        </Container>
      </Band>
    </>
  );
}
