import type { Metadata } from "next";
import GameScreen from "@/components/games/GameScreen";
import ComingSoonPanel from "@/components/games/ComingSoonPanel";

export const metadata: Metadata = {
  title: "Comp Check",
  description:
    "Comp Check — a daily Pokémon price game. Did the next card sell for more or less? Build the longest streak.",
  alternates: { canonical: "https://bindergrail.com/arcade/comp-check" },
};

// {{compcheck.rules.*}} max 70 each · {{game.keys.*}} action max 24
const HOW_TO_PLAY = [
  "See what the last card sold for.",
  "Guess if the next one sold for more or less.",
  "One wrong call ends your streak.",
];

const KEYS = [
  { key: "↑ ↓", action: "Higher or lower" },
  { key: "Enter", action: "Next card" },
  { key: "Esc", action: "Back to games" },
];

// Static preview of one round (decorative, aria-hidden in the panel): a
// known sale, the unknown next sale, and the two calls. No motion.
function CompPreview() {
  return (
    <dl className="figures grid grid-cols-2 rounded-2 border border-line bg-bg font-mono">
      <div className="border-r border-line p-4">
        <dt className="text-caps uppercase text-fg-muted">Last sold</dt>
        <dd className="mt-2 text-title-m text-fg">$42.00</dd>
      </div>
      <div className="p-4">
        <dt className="text-caps uppercase text-fg-muted">Next sold</dt>
        <dd className="mt-2 text-title-m text-fg-muted">$??.??</dd>
      </div>
      <div className="col-span-2 flex justify-between border-t border-line px-4 py-3 text-meta text-fg-muted">
        <span>↑ Higher</span>
        <span>↓ Lower</span>
      </div>
    </dl>
  );
}

// Static: the page has no date-driven content until Comp Check launches.
export default function CompCheckPage() {
  return (
    // {{compcheck.kicker}} max 28 · {{compcheck.h1}} max 40 · {{compcheck.lead}} max 120
    <GameScreen
      id="comp-check"
      kicker="Comp Check"
      title="Higher or lower?"
      lead="Coming soon: a daily chain of real Pokémon card sales. Call whether the next one sold for more or less."
      howToPlay={HOW_TO_PLAY}
      keys={KEYS}
    >
      <ComingSoonPanel name="Comp Check" tagline="10-card chain, daily" preview={<CompPreview />} />
    </GameScreen>
  );
}
