import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionNumber from "@/components/ui/SectionNumber";

// One numbered section of a hub page (Index template). A 12-col row: the
// mono rail (section number + label) in cols 1 to 3, the h2 and lead in
// cols 4 to 12. `children` sit under the heading in the same column;
// `full` spans all 12 columns below (grids, tables, screenshots). Below lg
// the rail becomes the eyebrow above the heading.
export default function HubSection({
  n,
  label,
  titleId,
  title,
  lead,
  children,
  full,
}: {
  n: number;
  label: string;
  titleId: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  full?: ReactNode;
}) {
  return (
    <Band labelledBy={titleId}>
      <Container width="wide">
        <div className="grid gap-y-(--space-5) lg:grid-cols-12 lg:gap-x-(--grid-gap)">
          <p className="flex items-center gap-3 font-mono text-caps uppercase text-fg-muted lg:col-span-3 lg:h-fit lg:pt-(--space-3)">
            <SectionNumber n={n} />
            <span>{label}</span>
          </p>
          <div className="lg:col-span-9">
            <h2 id={titleId} className="text-title-l text-balance text-fg">
              {title}
            </h2>
            {lead ? (
              <p className="mt-(--space-5) max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p>
            ) : null}
            {children ? <div className="mt-(--space-7)">{children}</div> : null}
          </div>
        </div>
        {full ? <div className="mt-(--space-8)">{full}</div> : null}
      </Container>
    </Band>
  );
}
