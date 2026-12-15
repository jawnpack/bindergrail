import { CABINETS, type Cabinet, type CabinetType } from "@/lib/arcade/config";

// Presentation layer for the games list. lib/arcade/config.ts stays the one
// source for which games exist, their URLs and the `launched` flag; this file
// only maps them to display strings and a status. Display strings: name max
// 20, oneLiner max 90, type max 14, status max 10 (copywriter).
// The config titles are all caps (arcade era): needs backend-developer to
// sentence-case them, then `name` here can read config directly.

export type GameStatus = "live" | "new" | "soon";

export type Game = {
  id: string;
  href: string;
  type: CabinetType;
  launched: boolean;
  status: GameStatus;
  name: string;
  oneLiner: string;
};

const COPY: Record<string, { name: string; oneLiner: string }> = {
  "cardboard-flip": {
    name: "The Cardboard Flip",
    oneLiner: "A 30-day story game. Make rent, dodge debt, and open your own card shop.",
  },
  "table-talk": {
    name: "Table Talk",
    oneLiner: "Talk a card-show vendor down before they lose patience.",
  },
  "gut-check": {
    name: "Gut Check",
    oneLiner: "Five graded cards a day, shown raw. Call the grade.",
  },
  "legit-check": {
    name: "Legit Check",
    oneLiner: "One listing a day. Buy it, call it fake, or walk from a scam.",
  },
  "comp-check": {
    name: "Comp Check",
    oneLiner: "Did the next card sell for more or less? Build the longest streak.",
  },
};

export const TYPE_LABEL: Record<CabinetType, string> = {
  story: "Story",
  arcade: "Quick play",
  daily: "Daily",
};

function toGame(c: Cabinet): Game {
  const copy = COPY[c.id] ?? { name: c.title, oneLiner: c.blurb };
  const status: GameStatus = !c.launched ? "soon" : c.status === "new" ? "new" : "live";
  return {
    id: c.id,
    href: c.href,
    type: c.type,
    launched: c.launched,
    status,
    name: copy.name,
    oneLiner: copy.oneLiner,
  };
}

// Playable games first, in config order; unlaunched games after.
export const GAMES: Game[] = CABINETS.map(toGame).sort(
  (a, b) => Number(b.launched) - Number(a.launched)
);

export function getGame(id: string): Game | undefined {
  return GAMES.find((g) => g.id === id);
}

export const STATUS_LABEL: Record<GameStatus, string> = {
  live: "Live",
  new: "New",
  soon: "Coming",
};
