import Button from "@/components/ui/Button";
import StatRows, { money, type Stat } from "./StatRows";

// Thrown out: what happened, the run's figures, Play again and All games.

// {{tabletalk.over.*}} head 20 · body 160 · note 60 · ctas 20
const L = {
  head: "You're done",
  body: "The vendor waves you off. “Okay, that's enough.” Security saw what happened, and you've been asked to leave the convention.",
  leaderboard: "Leaderboards open soon.",
  again: "Play again",
  allGames: "All games",
  finalSavings: "Final savings",
  deals: "Deals made",
  avg: "Average per deal",
  bestDeal: "Best deal",
  bestDiscount: "Best discount",
  runLength: "Run length",
  mostSeen: "Most seen",
};

export type RunSummary = {
  savings: number;
  cards: number;
  bestDeal: number;
  bestDiscountPct: number;
  vendorsSeen: number;
  topVendorLabel: string | null;
};

export default function RunOver({ run, onAgain }: { run: RunSummary; onAgain: () => void }) {
  const stats: Stat[] = [
    { label: L.finalSavings, value: money(run.savings), highlight: true },
    { label: L.deals, value: String(run.cards) },
    { label: L.avg, value: run.cards ? money(run.savings / run.cards) : money(0) },
    { label: L.bestDeal, value: money(run.bestDeal) },
    { label: L.bestDiscount, value: `${run.bestDiscountPct}%` },
    { label: L.runLength, value: `${run.vendorsSeen} ${run.vendorsSeen === 1 ? "vendor" : "vendors"}` },
  ];
  if (run.topVendorLabel) stats.push({ label: L.mostSeen, value: run.topVendorLabel, text: true });

  return (
    <div className="flex flex-col gap-6" aria-live="polite">
      <div>
        <p className="mb-2 font-mono text-caps uppercase text-status-error">{L.head}</p>
        <p className="text-ui text-pretty text-fg">{L.body}</p>
      </div>
      <StatRows stats={stats} />
      <p className="text-meta text-fg-muted">{L.leaderboard}</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button onClick={onAgain}>{L.again}</Button>
        <Button href="/arcade" variant="secondary" prefetch={false}>
          {L.allGames}
        </Button>
      </div>
    </div>
  );
}
