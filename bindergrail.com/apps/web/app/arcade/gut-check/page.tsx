import type { Metadata } from "next";
import { getTodayPlay } from "@/lib/arcade/gutcheck/queries";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";
import GutCheckGame from "@/components/games/gut-check/GutCheckGame";
import GradePreview from "@/components/games/gut-check/GradePreview";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Gut Check — Guess the PSA Grade",
  description:
    "Gut Check is a daily card-grading game. Study a real, already-graded Pokémon card, predict its PSA grade, then see the confirmed grade and the visible clues behind it.",
  alternates: { canonical: "https://bindergrail.com/arcade/gut-check" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Gut Check — Guess the PSA Grade",
    description:
      "Predict the PSA grade of real graded Pokémon cards and learn what the graders see.",
    url: "https://bindergrail.com/arcade/gut-check",
  },
};

// {{gutcheck.rules.*}} max 70 each · {{game.keys.*}} action max 24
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
      {/* {{gutcheck.kicker}} max 28 · {{gutcheck.h1}} max 40 · {{gutcheck.lead}} max 120 */}
      <GameScreen
        id="gut-check"
        kicker="Gut Check"
        title="Can you guess the PSA grade?"
        lead={
          play
            ? "Five graded cards a day, shown raw. Call each grade, then see what the graders saw."
            : "Coming soon: five graded cards a day, shown raw. Call each grade, then see what the graders saw."
        }
        howToPlay={HOW_TO_PLAY}
        keys={KEYS}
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

      {/* Crawlable content, real HTML. {{gutcheck.about.*}}: h2 max 40, paragraphs max 420. */}
      <Band labelledBy="gut-check-about">
        <Container width="measure" className="flex flex-col gap-10">
          <section>
            <h2 id="gut-check-about" className="text-title-m text-fg">
              About Gut Check
            </h2>
            <p className="mt-4 text-body text-pretty text-fg">
              Gut Check is a daily game for Pokémon collectors who want to get better at reading
              card condition. Each day you get five real, already-graded cards. Study the photos
              and the condition notes, predict the PSA grade, then see the confirmed grade and a
              short explanation of the visible clues: centering, corners, edges, surface, and
              whitening.
            </p>
          </section>
          <section aria-labelledby="gut-check-how">
            <h2 id="gut-check-how" className="font-mono text-caps uppercase text-fg-muted">
              How it works
            </h2>
            <ol className="mt-3 border-b border-line">
              {[
                "Everyone gets the same five cards each day (resets at midnight ET).",
                "Call each grade from 1 to 10, with an optional confidence.",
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
              Graders weigh centering, corner sharpness, edge wear, surface scratches and print
              lines together. No single flaw decides a grade on its own. Gut Check is a skill and
              education game built on known graded examples; it won&apos;t tell you what an
              ungraded card will grade.
            </p>
            <p className="mt-6 border-t border-line pt-4 text-meta text-fg-muted">
              Binder Grail is not affiliated with, endorsed by, or a partner of PSA. &ldquo;PSA
              grade&rdquo; refers to the grade PSA already assigned to the real example shown.
            </p>
          </section>
        </Container>
      </Band>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": "https://bindergrail.com/arcade/gut-check#game",
          name: "Gut Check",
          applicationCategory: "GameApplication",
          operatingSystem: "Web",
          url: "https://bindergrail.com/arcade/gut-check",
          description:
            "A daily Pokémon card-grading game. Predict the PSA grade of real graded cards and learn the visible clues behind each grade.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }}
      />
    </>
  );
}
