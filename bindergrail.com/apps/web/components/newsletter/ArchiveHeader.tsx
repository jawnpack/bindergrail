import Kicker from "@/components/ui/Kicker";
import MetaRow, { type Meta } from "@/components/ui/MetaRow";
import { NEWSLETTER_CADENCE } from "@/lib/site-config";
import RailLayout from "./RailLayout";
import SubscribeLink from "./SubscribeLink";
import { formatLongDate, issueDateTime } from "./format";

// Archive header (Ledger template): kicker in the rail, the page's one h1,
// a lead, one mono line of archive facts, and the subscribe prompt.
export default function ArchiveHeader({
  issueCount,
  latestDate,
}: {
  issueCount: number;
  latestDate?: number;
}) {
  const meta: Meta[] = [
    // {{archive.meta.count}} max 16, {{archive.meta.cadence}} max 22, {{archive.meta.latest}} max 28
    ...(issueCount > 0
      ? [{ label: "Issues", value: `${issueCount} ${issueCount === 1 ? "issue" : "issues"}` }]
      : []),
    { label: "Cadence", value: `Published ${NEWSLETTER_CADENCE}` },
    ...(latestDate
      ? [
          {
            label: "Latest",
            value: `Latest ${formatLongDate(latestDate)}`,
            dateTime: issueDateTime(latestDate),
          },
        ]
      : []),
  ];

  return (
    <RailLayout
      railBelowLg="stack"
      rail={
        // {{archive.kicker}} max 28
        <Kicker className="lg:pt-(--space-2)">Common Rare · Issue archive</Kicker>
      }
    >
      {/* {{archive.h1}} max 32 */}
      <h1 className="text-title-l text-balance text-fg">Every issue, one place.</h1>
      {/* {{archive.lead}} max 140 */}
      <p className="mt-(--space-5) max-w-measure-lead text-lead text-pretty text-fg-muted">
        Pokémon TCG market analysis and collecting strategy for collectors on a budget. Every
        issue is free to read with an account.
      </p>
      <MetaRow items={meta} className="mt-(--space-6)" />
      <SubscribeLink className="mt-(--space-7)" />
    </RailLayout>
  );
}
