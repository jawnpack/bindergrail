import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import MetaRow from "@/components/ui/MetaRow";
import SpecList from "@/components/ui/SpecList";
import Button from "@/components/ui/Button";
import GamesTable from "@/components/games/GamesTable";
import { GAMES } from "@/components/games/catalog";
import { dailySeed } from "@/lib/arcade/dailySeed";
import { NEWSLETTER_NAME, NEWSLETTER_URL } from "@/lib/site-config";

// Games lobby, template "Index table" (lane D spec,
// .claude/handoffs/specs/2026-12-11-revamp-d-games.design-spec.md).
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

// {{games.rules.*}} terms max 16, details max 110. Pre-launch tense for
// anything not live (revamp decision 3): tokens, leaderboards, dailies.
const RULES = [
  { term: "Price", detail: "Free. Unlimited play, no sign-up needed." },
  { term: "Daily games", detail: "Coming. One shared puzzle a day, resetting at midnight ET." },
  { term: "Leaderboards", detail: "Coming. Sign in to keep your scores when they open." },
  { term: "Tokens", detail: "Coming. Earned by playing, never sold." },
  { term: "Paid extras", detail: "Cosmetic only, if they come. Never pay to play or pay to win." },
];

export default function ArcadeLobby() {
  const { number, dateET } = dailySeed();
  const live = GAMES.filter((g) => g.launched).length;

  return (
    <>
      <Band rule={false} rhythm="tight">
        <Container width="wide">
          <div className="grid gap-8 md:grid-cols-12">
            <SectionHeader
              as="h1"
              size="l"
              className="md:col-span-8"
              // {{games.kicker}} max 28 · {{games.h1}} max 24 · {{games.lead}} max 140
              kicker="Binder Grail games"
              title="Games"
              lead="Free browser games about the Pokémon TCG hobby. Run a card shop, haggle at a show, and soon, grade and price cards daily."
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

      <Band rhythm="tight" rule={false} className="pt-0">
        <Container width="wide">
          <GamesTable number={number} dateET={dateET} />
        </Container>
      </Band>

      <Band labelledBy="games-rules">
        <Container width="wide" className="grid gap-8 md:grid-cols-12">
          {/* {{games.rules.kicker}} max 28 · {{games.rules.title}} max 40 */}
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
          {/* {{games.news.title}} max 40 · {{games.news.body}} max 110 · {{games.news.cta}} max 22 */}
          <div className="md:col-span-8">
            <h2 id="games-newsletter" className="text-title-s text-fg">
              Between games
            </h2>
            <p className="mt-2 max-w-measure-lead text-ui text-pretty text-fg-muted">
              {NEWSLETTER_NAME} is the Binder Grail newsletter on the Pokémon TCG market. Free.
            </p>
          </div>
          <div className="md:col-span-4 md:justify-self-end">
            <Button href={NEWSLETTER_URL} variant="secondary" arrow>
              Read {NEWSLETTER_NAME}
            </Button>
          </div>
        </Container>
      </Band>
    </>
  );
}
