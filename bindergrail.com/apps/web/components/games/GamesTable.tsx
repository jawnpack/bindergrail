import DataTable, { type Column } from "@/components/ui/DataTable";
import StatusBadge from "@/components/ui/StatusBadge";
import SmartLink from "@/components/ui/SmartLink";
import SectionNumber from "@/components/ui/SectionNumber";
import { puzzleLabel } from "@/lib/arcade/dailySeed";
import { GAMES, STATUS_LABEL, TYPE_LABEL, type Game } from "./catalog";
import BestRun from "./BestRun";
import DailyPlayed from "./DailyPlayed";

// The games index (template "Index table", design-system.md section 4): one
// row per game. Below sm the row is number, game and the play link, with the
// status badge folded under the one-liner (its own column would squeeze the
// game cell to ~100px); status, today, type and best get columns from sm/lg
// up instead of scrolling sideways. Only one badge is ever displayed.
// Display strings: headers max 10, cells max 14.
const L = {
  caption: "All games",
  game: "Game",
  type: "Type",
  status: "Status",
  today: "Today",
  best: "Best",
  play: "Play",
  unlimited: "Unlimited",
  notOpen: "Not open",
  played: "Played",
  noBest: "None yet",
  notTracked: "Not tracked",
  playCta: "Play",
  previewCta: "Preview",
};

function TodayCell({ game, number, dateET }: { game: Game; number: number; dateET: string }) {
  if (!game.launched) return <span className="text-fg-muted">{L.notOpen}</span>;
  if (game.type !== "daily") return <span className="text-fg">{L.unlimited}</span>;
  const open = `Daily ${puzzleLabel(number)}`;
  return game.id === "gut-check" ? (
    <DailyPlayed dateET={dateET} openLabel={open} playedLabel={L.played} />
  ) : (
    <span className="text-fg">{open}</span>
  );
}

function BestCell({ game }: { game: Game }) {
  if (game.id === "cardboard-flip") return <BestRun emptyLabel={L.noBest} />;
  return <span className="text-fg-muted">{L.notTracked}</span>;
}

function PlayCell({ game }: { game: Game }) {
  const label = game.launched ? L.playCta : L.previewCta;
  return (
    <SmartLink
      href={game.href}
      prefetch={false}
      ariaLabel={`${label} ${game.name}`}
      className={`inline-flex min-h-11 items-center justify-end gap-2 whitespace-nowrap transition-[color] duration-(--motion-fast) ease-system hover:text-fg ${
        game.launched ? "text-accent-text" : "text-fg-muted"
      }`}
    >
      <span className="link-underline">{label}</span>
      <span aria-hidden="true">→</span>
    </SmartLink>
  );
}

export default function GamesTable({ number, dateET }: { number: number; dateET: string }) {
  const columns: Column<Game>[] = [
    {
      // Index number ("#01"): the Index table's row motif. Read as data
      // under a visually hidden "No." header.
      key: "n",
      header: <span className="sr-only">No.</span>,
      className: "w-px whitespace-nowrap",
      cell: (g) => <SectionNumber n={GAMES.indexOf(g) + 1} decorative={false} />,
    },
    {
      key: "game",
      header: L.game,
      cell: (g) => (
        <span className="flex flex-col gap-1">
          <span className="text-ui font-medium text-fg">{g.name}</span>
          <span className="max-w-measure-card text-meta text-pretty text-fg-muted">{g.oneLiner}</span>
          <span className="mt-1 sm:hidden">
            <StatusBadge status={g.status} label={STATUS_LABEL[g.status]} />
          </span>
        </span>
      ),
    },
    {
      key: "type",
      header: L.type,
      // Type and Best are the least-needed columns: from 640 to 1023px they
      // drop so the game name and one-liner keep a readable width.
      hideBelow: "lg",
      className: "whitespace-nowrap",
      cell: (g) => <span className="font-mono text-meta text-fg-muted">{TYPE_LABEL[g.type]}</span>,
    },
    {
      key: "status",
      header: L.status,
      hideBelow: "sm",
      className: "w-px whitespace-nowrap",
      cell: (g) => <StatusBadge status={g.status} label={STATUS_LABEL[g.status]} />,
    },
    {
      key: "today",
      header: L.today,
      hideBelow: "sm",
      className: "whitespace-nowrap",
      cell: (g) => (
        <span className="figures font-mono text-meta">
          <TodayCell game={g} number={number} dateET={dateET} />
        </span>
      ),
    },
    {
      key: "best",
      header: L.best,
      numeric: true,
      hideBelow: "lg",
      className: "whitespace-nowrap",
      cell: (g) => (
        <span className="text-meta">
          <BestCell game={g} />
        </span>
      ),
    },
    {
      key: "play",
      header: <span className="sr-only">{L.play}</span>,
      align: "end",
      className: "w-px",
      cell: (g) => <PlayCell game={g} />,
    },
  ];

  return (
    <DataTable
      head="raised"
      caption={L.caption}
      columns={columns}
      rows={GAMES}
      rowKey={(g) => g.id}
    />
  );
}
