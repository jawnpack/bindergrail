// Status as mono caps text on a hairline (status is text, never a dot alone).
//  live  --status-ok (>= 5.93:1) with a dot in the same color
//  soon  --fg-muted
//  new   --accent-text
type Status = "live" | "soon" | "new";

const TONE: Record<Status, string> = {
  live: "text-status-ok",
  soon: "text-fg-muted",
  new: "text-accent-text",
};

export default function StatusBadge({ status, label }: { status: Status; label?: string }) {
  return (
    <span
      className={`inline-flex min-h-6 items-center gap-1.5 rounded-1 border border-line px-2 font-mono text-caps uppercase ${TONE[status]}`}
    >
      {status === "live" ? <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> : null}
      {label ?? status}
    </span>
  );
}
