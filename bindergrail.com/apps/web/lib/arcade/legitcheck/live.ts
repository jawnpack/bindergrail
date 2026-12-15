import { CASES } from "./cases";
import { caseFor, resolve, toPublic } from "./logic";
import type { Case, PublicCase } from "./types";

// Prices come from TCGdex (free, no key; TCGplayer market price, refreshed
// upstream hourly), cached here for a day. If a price can't be fetched the
// case fails rather than guessing.
// BEFORE LAUNCH: TCGdex passes through TCGplayer data, and TCGplayer's API
// terms limit use to purposes it approves in writing. Confirm this is allowed.

async function marketPrice(id: string, variant: string): Promise<{ usd: number; updated: string }> {
  const res = await fetch(`https://api.tcgdex.net/v2/en/cards/${id}`, {
    next: { revalidate: 86_400 },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`price lookup failed: ${res.status}`);
  const data = (await res.json()) as {
    pricing?: { tcgplayer?: { updated?: string; [variant: string]: unknown } };
  };
  const tcg = data.pricing?.tcgplayer;
  const usd = (tcg?.[variant] as { marketPrice?: number } | undefined)?.marketPrice;
  if (!tcg?.updated || !usd || usd <= 0) throw new Error("no market price");
  return { usd, updated: tcg.updated };
}

export async function getCase(number: number): Promise<{ full: Case; open: PublicCase }> {
  const card = caseFor(CASES, number);
  const { usd, updated } = await marketPrice(card.priceId, card.variant);
  const day = new Date(updated).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "America/New_York",
  });
  const full = resolve(card, usd);
  return {
    full,
    open: { ...toPublic(full, number), priceLabel: `${card.priceNote ?? "TCGplayer market price"}, ${day}` },
  };
}
