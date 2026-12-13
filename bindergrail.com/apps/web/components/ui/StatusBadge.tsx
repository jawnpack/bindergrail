// Status as a pill (status is text, never a dot alone).
//  live  --status-ok with a dot in the same color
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
      className={`inline-flex min-h-7 items-center gap-1.5 rounded-full bg-bg px-3 text-label whitespace-nowrap ${TONE[status]}`}
    >
      {status === "live" ? <span aria-hidden="true" className="size-1.5 rounded-full bg-current" /> : null}
      {label ?? status[0].toUpperCase() + status.slice(1)}
    </span>
  );
}
