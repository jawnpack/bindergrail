import { Fragment } from "react";
import Kicker from "@/components/ui/Kicker";

// Single focus template, part 1: the one claim. Mono kicker, the page's only
// h1 (display: the template's large type), one lead line. Strings come from the page (copy slots).
// The title is a list of short fragments; each never breaks inside, so the
// claim wraps between fragments only (three lines at 375, two at 1440).
export default function OriginsClaim({
  id,
  kicker,
  title,
  lead,
}: {
  id: string;
  kicker: string;
  title: string[];
  lead: string;
}) {
  return (
    <header>
      <Kicker className="mb-(--space-5)">{kicker}</Kicker>
      <h1 id={id} className="text-display text-fg">
        {title.map((fragment, i) => (
          <Fragment key={fragment}>
            {i > 0 ? " " : null}
            <span className="whitespace-nowrap">{fragment}</span>
          </Fragment>
        ))}
      </h1>
      <p className="mt-(--space-6) max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p>
    </header>
  );
}
