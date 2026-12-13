import Kicker from "@/components/ui/Kicker";
import MetaRow, { type Meta } from "@/components/ui/MetaRow";
import { NEWSLETTER_CADENCE } from "@/lib/site-config";
import Container from "@/components/ui/Container";
import SubscribeLink from "./SubscribeLink";
import { formatLongDate, issueDateTime } from "./format";

// Archive header: the page's one h1, a lead, one line of archive facts and
// the subscribe prompt, on the tinted panel.
export default function ArchiveHeader({
  issueCount,
  latestDate,
}: {
  issueCount: number;
  latestDate?: number;
}) {
  const meta: Meta[] = [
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
    <Container width="wide" column="content">
      <header className="rounded-4 bg-bg-band p-6 md:p-10">
        <Kicker className="mb-4">Common Rare</Kicker>
        <h1 className="text-title-l text-balance text-fg">Catch up in one read.</h1>
        <p className="mt-4 max-w-measure-lead text-lead text-pretty text-fg-muted">
          Market moves and a plain take on every new Pokémon TCG product. Free with an account. Subscribers
          read every issue.
        </p>
        <MetaRow items={meta} className="mt-5" />
        <SubscribeLink variant="primary" className="mt-6" />
      </header>
    </Container>
  );
}
