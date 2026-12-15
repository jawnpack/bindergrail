// Types only, so the client can import them without pulling in the cases.

export type Call = "buy" | "fake" | "scam";

export type Case = {
  card: string;
  price: number;
  recentSales: string;
  seller: string;
  pitch: string;
  // Exactly four questions; the player asks two.
  questions: { ask: string; reply: string }[];
  answer: Call;
  why: string;
  lesson: string;
};

// A case as written: the price is looked up live (see live.ts).
export type CardCase = Omit<Case, "price" | "recentSales"> & {
  priceId: string; // TCGdex card id
  variant: string; // TCGplayer price key, such as "holofoil"
  askShare: number; // asking price as a share of today's market price
  priceNote?: string; // replaces "TCGplayer market price", e.g. "Ungraded copy"
};

// What the browser gets before the call: no replies, no answer.
export type PublicCase = Pick<Case, "card" | "price" | "recentSales" | "seller" | "pitch"> & {
  number: number;
  priceLabel?: string; // defaults to "Recent sales"
  questions: string[];
};

export type Reveal = Pick<Case, "answer" | "why" | "lesson"> & { correct: boolean };
