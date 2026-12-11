import Button from "@/components/ui/Button";
import { vendorTension } from "@/lib/arcade/tabletalk/engine";
import { ERAS, TACTICS, TACTIC_ORDER, VENDORS } from "@/lib/arcade/tabletalk/data";
import type { EncounterState, TacticId } from "@/lib/arcade/tabletalk/types";
import { money } from "./StatRows";
import VendorMood, { TENSION } from "./VendorMood";

// One encounter: run figures, the vendor and their mood, the card and the
// asking price (one mono figure), the vendor's last line, the tactic buttons,
// and Deal / Walk away. No state; the game passes the encounter and handlers.

// {{tabletalk.neg.*}} labels max 16 · cta "Deal at $x" max 20
const L = {
  saved: "Saved",
  deals: "Deals",
  vendor: "Vendor",
  mood: "Mood",
  distracted: "Checking their phone",
  asking: "Asking",
  raw: "Raw",
  graded: "Graded",
  tactics: "Tactics",
  deal: "Deal at",
  walk: "Walk away",
};

export default function Negotiation({
  enc,
  savings,
  deals,
  vendorNumber,
  onTactic,
  onDeal,
  onWalk,
}: {
  enc: EncounterState;
  savings: number;
  deals: number;
  vendorNumber: number;
  onTactic: (id: TacticId) => void;
  onDeal: () => void;
  onWalk: () => void;
}) {
  const vendor = VENDORS[enc.vendor];
  const tension = vendorTension(enc);
  const card = enc.card;
  const grade =
    card.condition_type === "graded"
      ? `${card.grading_company ?? L.graded} ${card.grade ?? ""}`.trim()
      : L.raw;

  return (
    <div className="flex flex-col gap-6">
      <dl className="figures grid grid-cols-3 border-y border-line font-mono text-meta">
        {[
          [L.saved, money(savings)],
          [L.deals, String(deals)],
          [L.vendor, `#${vendorNumber}`],
        ].map(([k, v], i) => (
          <div key={k} className={`py-3 ${i > 0 ? "border-l border-line pl-3" : ""}`}>
            <dt className="text-caps uppercase text-fg-muted">{k}</dt>
            <dd className="mt-1 text-fg">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-ui font-medium text-fg">{vendor.label}</p>
          <p className="mt-1 text-meta text-fg-muted" aria-live="polite">
            {enc.distractedTurns > 0 ? L.distracted : TENSION[tension].label}
          </p>
        </div>
        <VendorMood tension={tension} label={L.mood} />
      </div>

      <div className="rounded-2 border border-line bg-bg p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="text-ui text-fg">{card.display_name}</p>
          <p className="font-mono text-caps uppercase text-fg-muted">
            {ERAS[card.era_category].label} · {grade}
          </p>
        </div>
        <p className="figures mt-1 font-mono text-meta text-fg-muted">
          {card.set_name} · {card.year}
        </p>
        <p className="mt-4 font-mono text-caps uppercase text-fg-muted">{L.asking}</p>
        <p className="figures font-mono text-title-l text-fg" aria-live="polite">
          {money(enc.currentPrice)}
        </p>
      </div>

      <blockquote className="border-l-2 border-accent pl-4">
        <p className="mb-1 font-mono text-caps uppercase text-fg-muted">
          {vendor.label.replace("The ", "")}
        </p>
        <p className="text-ui text-pretty text-fg" aria-live="polite">
          {enc.lastReaction ? enc.lastReaction.line : vendor.reactions.open[0]}
        </p>
      </blockquote>

      <div>
        <p id="tactics-label" className="mb-2 font-mono text-caps uppercase text-fg-muted">
          {L.tactics}
        </p>
        <div role="group" aria-labelledby="tactics-label" className="grid gap-2 sm:grid-cols-2">
          {TACTIC_ORDER.map((tid) => (
            <button
              key={tid}
              type="button"
              onClick={() => onTactic(tid)}
              className="flex min-h-14 flex-col items-start justify-center gap-0.5 rounded-2 border border-line-strong bg-bg px-4 py-2 text-left transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-selected"
            >
              <span className="text-ui text-fg">{TACTICS[tid].label}</span>
              <span className="text-meta text-fg-muted">{TACTICS[tid].hint}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
        <Button onClick={onDeal}>
          <span className="figures">
            {L.deal} {money(enc.currentPrice)}
          </span>
        </Button>
        <Button onClick={onWalk} variant="secondary">
          {L.walk}
        </Button>
      </div>
    </div>
  );
}
