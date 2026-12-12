import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { getTodayPlay } from "@/lib/arcade/gutcheck/queries";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";
import GutCheckGame from "@/components/games/gut-check/GutCheckGame";
import GradePreview from "@/components/games/gut-check/GradePreview";

// Unlaunched: noindex and out of the sitemap until the daily tables are live.
// At launch, drop `noindex`, add the route back to sitemap.ts (it reads the
// `launched` flag in lib/arcade/config.ts) and add buildGameJsonLd.
export const metadata: Metadata = pageMetadata({
  title: "Gut Check: a PSA grade guessing game for Pokémon cards",
  description:
    "Coming soon: Gut Check, a daily card-grading game. Study five real graded Pokémon cards shown raw, call each PSA grade, and see the clues the graders weighed.",
  path: "/arcade/gut-check",
  og: { variant: "arcade", title: "Gut Check" },
  socialDescription:
    "Coming soon: call the PSA grade of real graded Pokémon cards and learn what graders look for.",
  noindex: true,
});

// How-to-play steps max 70 each; key actions max 24.
const HOW_TO_PLAY = [
  "Study the front, the back, and the condition notes.",
  "Call the grade from 1 to 10.",
  "Reveal the confirmed grade and the clues behind it.",
];

const KEYS = [
  { key: "1-0", action: "Call the grade" },
  { key: "Enter", action: "Lock in, next card" },
  { key: "Esc", action: "Back to games" },
];

// ISR: today's frozen daily is public data; regenerate every 5 minutes so the
// day rolls over shortly after midnight ET. Gameplay is unchanged.
export const revalidate = 300;

export default async function GutCheckPage() {
  const play = await getTodayPlay();

  return (
    <>
      <GameScreen
        id="gut-check"
        kicker="Gut Check"
        title="Can you guess the PSA grade?"
        lead={
          play
            ? "Five graded cards a day, shown raw. Call each grade, then see what the graders saw."
            : "Coming soon: five graded cards a day, shown raw. Call each grade, then see what the graders saw."
        }
        // Pre-launch, "How it will work" below carries the rules.
        howToPlay={play ? HOW_TO_PLAY : undefined}
        keys={KEYS}
        coming={!play}
      >
        {play ? (
          <GutCheckGame
            cards={play.cards}
            challengeDate={play.challenge.challenge_date}
            puzzleNumber={play.number}
            mode="daily"
          />
        ) : (
          <ComingSoonPanel
            name="Gut Check"
            tagline="5 cards a day, when it opens"
            preview={<GradePreview />}
          />
        )}
      </GameScreen>

      {/* Crawlable content, real HTML. h2 max 40, paragraphs max 420. */}
      <Band labelledBy="gut-check-about">
        <Container width="wide" column="measure">
          <div className="flex flex-col gap-10">
            <section>
              <h2 id="gut-check-about" className="text-title-m text-fg">
                About Gut Check
              </h2>
              <p className="mt-4 text-body text-pretty text-fg">
                Gut Check is a daily game in development for Pokémon collectors who want to read
                card condition better. Each day will bring five real cards that PSA has already
                graded, shown raw. Study the photos and the condition notes, call the PSA grade, then
                see the confirmed grade and the visible clues behind it: centering, corners, edges,
                surface, and whitening.
              </p>
            </section>
            <section aria-labelledby="gut-check-how">
              <h2 id="gut-check-how" className="font-mono text-caps uppercase text-fg-muted">
                How it will work
              </h2>
              <ol className="mt-3 border-b border-line">
                {[
                  "Everyone gets the same five cards each day, reset at midnight ET.",
                  "Call each grade from 1 to 10, with an optional confidence level.",
                  "Reveal the confirmed grade, how far off you were, and the clues behind it.",
                  "Share your result as a grid of squares: exact, within one, or further off.",
                ].map((step, i) => (
                  <li
                    key={step}
                    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 border-t border-line py-3 text-ui text-fg"
                  >
                    <span aria-hidden="true" className="figures font-mono text-meta text-fg-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-pretty">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="gut-check-grade">
              <h2 id="gut-check-grade" className="font-mono text-caps uppercase text-fg-muted">
                What moves a grade
              </h2>
              <p className="mt-3 text-body text-pretty text-fg">
                Graders weigh centering, corner sharpness, edge wear, surface scratches, and
                print lines together. No single flaw decides a grade on its own. Gut Check is a skill and
                education game built on known graded examples; it won&apos;t tell you what an
                ungraded card will grade.
              </p>
              <p className="mt-6 border-t border-line pt-4 text-meta text-fg-muted">
                Binder Grail is not affiliated with, endorsed by, or a partner of PSA. &ldquo;PSA
                grade&rdquo; refers to the grade PSA already assigned to the real example shown.
              </p>
            </section>
          </div>
        </Container>
      </Band>

    </>
  );
}
