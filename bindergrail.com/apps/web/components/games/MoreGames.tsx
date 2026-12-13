import SmartLink from "@/components/ui/SmartLink";
import StatusBadge from "@/components/ui/StatusBadge";
import { GAMES, STATUS_LABEL } from "./catalog";

// The other games, as rows in one card (name + status), on every game screen.
// Server component; links never prefetch (each game is its own island).
export default function MoreGames({ currentId, labelId }: { currentId: string; labelId: string }) {
  const others = GAMES.filter((g) => g.id !== currentId);
  return (
    <ul aria-labelledby={labelId} className="card px-4">
      {others.map((g) => (
        <li key={g.id} className="border-line not-first:border-t">
          <SmartLink
            href={g.href}
            prefetch={false}
            className="flex min-h-12 items-center justify-between gap-3 py-2 text-ui text-fg transition-[color] duration-(--motion-fast) ease-system hover:text-accent-text"
          >
            <span className="link-underline">{g.name}</span>
            <StatusBadge status={g.status} label={STATUS_LABEL[g.status]} />
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}
