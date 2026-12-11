import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionNumber from "@/components/ui/SectionNumber";
import GridLines from "./GridLines";

// Top of every hub page (Index template): section 00 eyebrow, the page's one
// h1 (left, cols 1 to 8), lead, actions. An optional aside takes cols 9 to
// 12 (the /upgrade waitlist panel); an optional footer spans the full width
// under it (the home data strip). The hero sits on the cobalt band with the
// twelve column guides showing (the Index template's signature); body text
// stays --fg / --fg-muted (proven on --bg-band). No entrance motion.
const SIZE = { display: "text-display", "title-l": "text-title-l" } as const;

export default function HubHero({
  kicker,
  title,
  size = "display",
  lead,
  status,
  actions,
  aside,
  footer,
}: {
  kicker: string;
  title: ReactNode;
  size?: keyof typeof SIZE;
  lead?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <Band
      rule={false}
      rhythm="none"
      className="relative isolate border-b border-line-band bg-bg-band pt-(--section-y-tight) pb-(--section-y)"
    >
      <GridLines />
      <Container width="wide">
        <div className="grid gap-y-(--space-8) lg:grid-cols-12 lg:gap-x-(--grid-gap)">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-9"}>
            <p className="flex items-center gap-3 font-mono text-caps uppercase text-fg-muted">
              <SectionNumber n={0} />
              <span>{kicker}</span>
            </p>
            <h1 className={`mt-(--space-6) ${SIZE[size]} text-balance text-fg md:mt-(--space-7)`}>
              {title}
            </h1>
            {status ? <div className="mt-(--space-5)">{status}</div> : null}
            {lead ? (
              <p className="mt-(--space-6) max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p>
            ) : null}
            {actions ? (
              <div className="mt-(--space-7) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
                {actions}
              </div>
            ) : null}
          </div>
          {aside ? <div className="max-w-measure lg:col-span-4 lg:col-start-9 lg:max-w-none lg:self-end">{aside}</div> : null}
        </div>
        {footer ? <div className="mt-(--section-y-tight)">{footer}</div> : null}
      </Container>
    </Band>
  );
}
