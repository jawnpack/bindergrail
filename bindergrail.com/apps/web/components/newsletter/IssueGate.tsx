import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import type { Issue } from "@/lib/beehiiv";
import { formatIssueNumber, formatShortDate } from "./format";

// The gate, one framed object: the next few locked rows fade out under a
// mask (decorative, hidden from assistive tech and inert), then the notice
// and its two actions. Gating itself is decided by IssueArchive.
export default function IssueGate({
  lockedCount,
  teasers,
}: {
  lockedCount: number;
  teasers: Issue[];
}) {
  return (
    <Card className="overflow-hidden transition-opacity duration-(--motion-base) ease-system starting:opacity-0 motion-reduce:transition-none">
      {teasers.length > 0 ? (
        <ul aria-hidden="true" inert className="fade-out select-none">
          {teasers.map((issue) => (
            <li
              key={issue.id}
              className="grid grid-cols-[3.5rem_minmax(0,1fr)_auto] items-baseline border-b border-line px-(--space-5) py-(--space-4) last:border-b-0 sm:grid-cols-[4.5rem_minmax(0,1fr)_auto] md:px-(--space-6)"
            >
              <span className="figures font-mono text-meta text-fg-muted">
                {formatIssueNumber(issue.number)}
              </span>
              <span className="truncate pr-4 text-ui text-fg">{issue.title}</span>
              <span className="figures font-mono text-meta text-fg-muted">
                {formatShortDate(issue.date)}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="border-t border-line px-(--space-5) py-(--space-6) md:px-(--space-6) md:py-(--space-7)">
        {/* {{gate.title}} max 32, keeps the {lockedCount} expression */}
        <h2 className="text-title-s text-fg">
          <span className="figures">{lockedCount}</span> more in the archive
        </h2>
        {/* {{gate.body}} max 110 */}
        <p className="mt-(--space-2) max-w-measure-lead text-meta text-pretty text-fg-muted">
          Create a free Binder Grail account to read every issue. No payment needed.
        </p>
        <div className="mt-(--space-6) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          {/* {{gate.primary}} max 24 */}
          <Button href="/signup" variant="primary">
            Create a free account
          </Button>
          {/* {{gate.secondary}} max 12 */}
          <Button href="/login" variant="quiet" className="text-fg">
            Sign in
          </Button>
        </div>
      </div>
    </Card>
  );
}
