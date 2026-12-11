import type { Metadata } from "next";
import { dailySeed } from "@/lib/arcade/dailySeed";
import { getPracticeCards } from "@/lib/arcade/gutcheck/queries";
import { DAILY_SIZE } from "@/lib/arcade/gutcheck/config";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";
import GutCheckGame from "@/components/games/gut-check/GutCheckGame";
import GradePreview from "@/components/games/gut-check/GradePreview";

export const metadata: Metadata = {
  title: "Gut Check — Practice",
  description:
    "Unlimited Gut Check practice: predict the PSA grade of real graded Pokémon cards, as many rounds as you want.",
  alternates: { canonical: "https://bindergrail.com/arcade/gut-check/practice" },
};

// Practice never caches — each visit pulls a fresh sample.
export const dynamic = "force-dynamic";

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

export default async function GutCheckPracticePage() {
  const { number } = dailySeed();
  const cards = await getPracticeCards(DAILY_SIZE);

  return (
    // {{gutcheck.practice.kicker}} max 28 · {{gutcheck.practice.h1}} max 40 · lead max 120
    <GameScreen
      id="gut-check"
      kicker="Gut Check · Practice"
      title="Gut Check practice"
      lead={
        cards.length > 0
          ? "Unlimited rounds on real graded cards."
          : "Coming soon: unlimited rounds on real graded cards."
      }
      howToPlay={HOW_TO_PLAY}
      keys={KEYS}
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
