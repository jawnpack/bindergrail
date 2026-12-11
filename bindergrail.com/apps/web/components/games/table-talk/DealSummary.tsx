import Button from "@/components/ui/Button";
import StatRows, { money } from "./StatRows";

// After a deal: the card, ask vs paid vs saved, the discount as one mono
// figure, the run so far, and Next vendor.

export type LastDeal = {
  name: string;
  ask: number;
  paid: number;
  savings: number;
  discountPct: number;
};

// {{tabletalk.deal.*}} max 20 each
const L = {
  head: "Deal",
  ask: "Original ask",
  paid: "You paid",
  saved: "You saved",
  off: "off",
  runSaved: "Run total saved",
  deals: "Deals made",
  next: "Next vendor",
};

export default function DealSummary({
  deal,
  runSavings,
  runDeals,
  onNext,
}: {
  deal: LastDeal;
  runSavings: number;
  runDeals: number;
  onNext: () => void;
}) {
  return (
    <div className="flex flex-col gap-6" aria-live="polite">
      <div>
        <p className="mb-2 font-mono text-caps uppercase text-status-ok">{L.head}</p>
        <h2 className="text-title-s text-fg">{deal.name}</h2>
      </div>
      <p className="figures flex items-baseline gap-2 font-mono">
        <span className="text-title-l text-fg">{deal.discountPct}%</span>
        <span className="text-ui text-fg-muted">{L.off}</span>
      </p>
      <StatRows
        stats={[
          { label: L.ask, value: money(deal.ask) },
          { label: L.paid, value: money(deal.paid) },
          { label: L.saved, value: money(deal.savings), highlight: true },
        ]}
      />
      <StatRows
        stats={[
          { label: L.runSaved, value: money(runSavings) },
          { label: L.deals, value: String(runDeals) },
        ]}
      />
      <Button onClick={onNext} arrow className="w-full sm:w-auto sm:self-start">
        {L.next}
      </Button>
    </div>
  );
}
