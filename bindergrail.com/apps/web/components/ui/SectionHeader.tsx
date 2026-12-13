import type { ReactNode } from "react";
import Kicker from "./Kicker";

// kicker, heading, lead with fixed spacing. Sizes map to the v2 scale:
// display (one per page), l (title-l, page h1), m (title-m, section h2).
const SIZE = { display: "text-display", l: "text-title-l", m: "text-title-m" } as const;

export default function SectionHeader({
  kicker,
  title,
  lead,
  as: Tag = "h2",
  id,
  size = "l",
  className = "",
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
  size?: keyof typeof SIZE;
  className?: string;
}) {
  return (
    <header className={className}>
      {kicker ? <Kicker className="mb-4">{kicker}</Kicker> : null}
      <Tag id={id} className={`${SIZE[size]} text-balance text-fg`}>
        {title}
      </Tag>
      {lead ? (
        <p className="mt-5 max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p>
      ) : null}
    </header>
  );
}
