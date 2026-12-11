"use client";

import { useRef, useState, type ReactNode } from "react";
import { makeRng, type Rng } from "@/lib/arcade/tabletalk/rng";
import { applyTactic, createEncounter, dealResult } from "@/lib/arcade/tabletalk/engine";
import { CARDS } from "@/lib/arcade/tabletalk/cards";
import { VENDORS } from "@/lib/arcade/tabletalk/data";
import type { EncounterState, TacticId, VendorId } from "@/lib/arcade/tabletalk/types";
import { useKeepInView } from "../useKeepInView";
import TableTalkIntro from "./TableTalkIntro";
import Negotiation from "./Negotiation";
import DealSummary, { type LastDeal } from "./DealSummary";
import RunOver from "./RunOver";

// Table Talk run state: encounters, deals, the run tally and the best-effort
// score post (/api/arcade/table-talk/score, body unchanged). Each phase is
// rendered by its own component.

type RunStats = {
  savings: number;
  cards: number;
  bestDeal: number;
  bestDiscountPct: number;
  vendorsSeen: number;
  vendorCounts: Record<VendorId, number>;
};

const EMPTY_RUN: RunStats = {
  savings: 0,
  cards: 0,
  bestDeal: 0,
  bestDiscountPct: 0,
  vendorsSeen: 0,
  vendorCounts: { friendly: 0, busy: 0, tough: 0 },
};

export default function TableTalkGame() {
  const rngRef = useRef<Rng | null>(null);
  if (rngRef.current === null) rngRef.current = makeRng();
  const rng = rngRef.current;

  const [phase, setPhase] = useState<"title" | "negotiate" | "deal" | "over">("title");
  const [enc, setEnc] = useState<EncounterState | null>(null);
  const [run, setRun] = useState<RunStats>(EMPTY_RUN);
  const [lastDeal, setLastDeal] = useState<LastDeal | null>(null);
  const recentRef = useRef<string[]>([]);
  const panelRef = useRef<HTMLDivElement>(null);
  useKeepInView(panelRef, `${phase}-${run.vendorsSeen}`);

  function spawn(stats: RunStats) {
    const e = createEncounter(rng, {
      cardPool: CARDS,
      recentCardIds: recentRef.current,
    });
    recentRef.current = [e.card.card_id, ...recentRef.current].slice(0, 6);
    setEnc(e);
    setRun({
      ...stats,
      vendorsSeen: stats.vendorsSeen + 1,
      vendorCounts: {
        ...stats.vendorCounts,
        [e.vendor]: stats.vendorCounts[e.vendor] + 1,
      },
    });
    setPhase("negotiate");
  }

  function start() {
    recentRef.current = [];
    spawn(EMPTY_RUN);
  }

  async function submitScore(stats: RunStats) {
    try {
      await fetch("/api/arcade/table-talk/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          score: Math.round(stats.savings),
          cards: stats.cards,
          runLength: stats.vendorsSeen,
          bestDiscountPct: stats.bestDiscountPct,
        }),
      });
    } catch {
      /* leaderboard is best-effort */
    }
  }

  function doTactic(tacticId: TacticId) {
    if (!enc || phase !== "negotiate") return;
    const e2 = applyTactic(enc, tacticId, rng);
    setEnc(e2);
    if (e2.crashed) {
      setPhase("over");
      void submitScore(run);
    }
  }

  function takeDeal() {
    if (!enc || phase !== "negotiate") return;
    const d = dealResult(enc);
    const stats: RunStats = {
      ...run,
      savings: Math.round((run.savings + d.savings) * 100) / 100,
      cards: run.cards + 1,
      bestDeal: Math.max(run.bestDeal, d.savings),
      bestDiscountPct: Math.max(run.bestDiscountPct, d.discountPct),
    };
    setRun(stats);
    setLastDeal({
      name: enc.card.display_name,
      ask: enc.openingAsk,
      paid: enc.currentPrice,
      savings: d.savings,
      discountPct: d.discountPct,
    });
    setPhase("deal");
  }

  function walkAway() {
    if (!enc) return;
    spawn(run);
  }

  let body: ReactNode = null;
  if (phase === "title") {
    body = <TableTalkIntro onStart={start} />;
  } else if (phase === "deal" && lastDeal) {
    body = (
      <DealSummary
        deal={lastDeal}
        runSavings={run.savings}
        runDeals={run.cards}
        onNext={() => spawn(run)}
      />
    );
  } else if (phase === "over") {
    const top = (Object.entries(run.vendorCounts) as [VendorId, number][]).sort(
      (a, b) => b[1] - a[1]
    )[0];
    body = (
      <RunOver
        run={{
          savings: run.savings,
          cards: run.cards,
          bestDeal: run.bestDeal,
          bestDiscountPct: run.bestDiscountPct,
          vendorsSeen: run.vendorsSeen,
          topVendorLabel: top ? VENDORS[top[0]].label : null,
        }}
        onAgain={start}
      />
    );
  } else if (enc) {
    body = (
      <Negotiation
        enc={enc}
        savings={run.savings}
        deals={run.cards}
        vendorNumber={run.vendorsSeen}
        onTactic={doTactic}
        onDeal={takeDeal}
        onWalk={walkAway}
      />
    );
  }

  return (
    <div ref={panelRef} className="mx-auto flex w-full max-w-measure grow scroll-mt-6 flex-col p-5 sm:p-8">
      {body}
    </div>
  );
}
