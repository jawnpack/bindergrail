import MetaRow, { type Meta } from "@/components/ui/MetaRow";
import { quietLinkClass } from "@/components/ui/link";
import Link from "next/link";
import RailLayout from "./RailLayout";
import { formatIssueNumber, formatLongDate, issueDateTime } from "./format";

// Issue page header (Reader column): back link, the newsletter name and
// issue number in the rail (stacked above the title below 1024px), the
// page's one h1, then date and reading time in one mono line.
export default function IssueHeader({
  title,
  date,
  number,
  minutes,
}: {
  title: string;
  date: number;
  number?: number;
  minutes: number;
}) {
  const meta: Meta[] = [
    { label: "Published", value: formatLongDate(date), dateTime: issueDateTime(date) },
    // {{issue.meta.reading}} max 12, keeps the minutes figure
    { label: "Reading time", value: `${minutes} min read` },
  ];

  return (
    <>
      <RailLayout className="mb-(--space-6)">
        <Link href="/newsletter" className={quietLinkClass}>
          <span aria-hidden="true">←</span>
          {/* {{issue.backLink}} max 16 */}
          <span className="link-underline">Archive</span>
        </Link>
      </RailLayout>
      <RailLayout
        railBelowLg="stack"
        rail={
          <p className="flex gap-x-(--space-4) font-mono text-caps uppercase text-fg-muted lg:flex-col lg:pt-(--space-2)">
            {/* {{issue.kicker}} max 16 */}
            <span>Common Rare</span>
            {number ? <span className="figures">No. {formatIssueNumber(number)}</span> : null}
          </p>
        }
      >
        <h1 className="max-w-measure text-title-l text-balance text-fg">{title}</h1>
        <MetaRow items={meta} className="mt-(--space-5)" />
      </RailLayout>
    </>
  );
}
