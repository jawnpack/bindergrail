import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";
import MetaRow from "@/components/ui/MetaRow";
import Button from "@/components/ui/Button";

// Pointer to the static Cardboard Flip game. No pixel face, no mock "game
// screen" art: the feature variant shows a mono data panel (the game's day,
// cash and three prices) as the one visual. The game is static HTML served by
// a rewrite, so links are plain <a> (Button and SmartLink handle /games/*).
// Copy strings are placeholders kept from the previous banner (copywriter).
// Slots: {{flip.kicker}} 28 · {{flip.title}} 20 · {{flip.body}} 160 ·
// {{flip.meta}} x3 22 · {{flip.cta}} 18 · {{flip.strip.label}} 12 ·
// {{flip.strip.line}} 110 · {{flip.strip.cta}} 18. Section label is "Games"
// (revamp decision 2); the panel figures are illustrative, aria-hidden.
const GAME_URL = "/games/thecardboardflip";

type Variant = "feature" | "strip";

export default function CardboardFlipBanner({ variant = "strip" }: { variant?: Variant }) {
  return variant === "feature" ? <Feature /> : <Strip />;
}

const PRICES: [string, string][] = [
  ["Dark Flames", "$163"],
  ["Masks of Dawn", "$141"],
  ["The Base Set", "$600"],
];

function Feature() {
  return (
    <Band rhythm="tight" labelledBy="flip-title">
      <Container width="content" className="grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-6">
          <Kicker className="mb-4">Games · Free game</Kicker>
          <h2 id="flip-title" className="mb-5 text-title-m text-fg">
            The Cardboard Flip
          </h2>
          <p className="mb-6 max-w-measure-lead text-ui text-pretty text-fg-muted">
            Sneaker resale is dead. You&apos;ve got $1,500, 30 days, and a card shop across the
            street. Read the rumors, flip the hype, and open your own shop before rent catches up
            with you.
          </p>
          <MetaRow
            className="mb-8"
            items={[
              { value: "Plays in your browser" },
              { value: "No sign-up" },
              { value: "About 10 minutes a run" },
            ]}
          />
          <Button href={GAME_URL} variant="quiet" className="text-accent-text">
            Play free
          </Button>
        </div>

        <div
          aria-hidden="true"
          className="figures rounded-3 border border-line bg-bg-raised font-mono text-meta text-fg md:col-span-6"
        >
          <div className="flex justify-between gap-3 border-b border-line px-4 py-3 text-fg-muted">
            <span>DAY 4 · THU</span>
            <span>$3,212</span>
          </div>
          <p className="border-b border-line px-4 py-3">
            <span className="mb-1 block text-caps uppercase text-fg-muted">Feed</span>
            A mega-streamer is opening a case of Dark Flames live this week.
          </p>
          <ul className="px-4 py-2">
            {PRICES.map(([name, price]) => (
              <li key={name} className="flex justify-between gap-3 border-b border-line py-2 last:border-0">
                <span>{name}</span>
                <span>{price}</span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Band>
  );
}

function Strip() {
  return (
    <a
      href={GAME_URL}
      className="group block rounded-2 border border-line px-5 py-4 transition-[border-color] duration-(--motion-fast) ease-system hover:border-line-strong"
    >
      <span className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-5">
        <span className="shrink-0 font-mono text-caps uppercase text-fg-muted">Games</span>
        <span className="flex-1 text-meta text-fg">
          <span className="font-medium">The Cardboard Flip.</span>{" "}
          <span className="text-fg-muted">
            Can you flip $1,500 into your own card shop in 30 days? A free game from Binder Grail.
          </span>
        </span>
        <span className="shrink-0 text-meta text-accent-text">
          <span className="link-underline">Play the demo</span> →
        </span>
      </span>
    </a>
  );
}
