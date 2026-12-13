import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { dailySeed } from "@/lib/arcade/dailySeed";
import { getPracticeCards } from "@/lib/arcade/gutcheck/queries";
import { DAILY_SIZE } from "@/lib/arcade/gutcheck/config";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";
import GutCheckGame from "@/components/games/gut-check/GutCheckGame";
import GradePreview from "@/components/games/gut-check/GradePreview";

export const metadata: Metadata = pageMetadata({
  title: "Gut Check practice: unlimited PSA grade guessing rounds",
  description:
    "Coming soon: unlimited Gut Check practice. Call the PSA grade of real graded Pokémon cards and see the confirmed grade, for as many rounds as you like.",
  path: "/arcade/gut-check/practice",
  og: { variant: "arcade", title: "Gut Check practice" },
  noindex: true,
});

// Practice never caches: each visit pulls a fresh sample.
export const dynamic = "force-dynamic";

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

export default async function GutCheckPracticePage() {
  const { number } = dailySeed();
  const cards = await getPracticeCards(DAILY_SIZE);

  return (
    <GameScreen
      id="gut-check"
      kicker="Gut Check · Practice"
      title="Practice calling grades"
      lead={
        cards.length > 0
          ? "Unlimited rounds on real graded cards."
          : "Coming soon: unlimited rounds on real graded cards."
      }
      howToPlay={HOW_TO_PLAY}
      keys={KEYS}
      coming={cards.length === 0}
    >
      {cards.length > 0 ? (
        <GutCheckGame cards={cards} challengeDate={null} puzzleNumber={number} mode="practice" />
      ) : (
        <ComingSoonPanel
          name="Gut Check practice"
          tagline="Unlimited rounds, when it opens"
          preview={<GradePreview />}
        />
      )}
    </GameScreen>
  );
}
