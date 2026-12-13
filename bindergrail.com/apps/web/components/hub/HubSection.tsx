import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";

// One section of a page: heading and lead, then content. `children` sit under
// the heading at reading width; `full` spans the page below (grids, lists).
export default function HubSection({
  titleId,
  title,
  lead,
  children,
  full,
}: {
  titleId: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  full?: ReactNode;
}) {
  return (
    <Band labelledBy={titleId}>
      <Container width="wide">
        <h2 id={titleId} className="max-w-prose text-title-l text-balance text-fg">
          {title}
        </h2>
        {lead ? <p className="mt-3 max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p> : null}
        {children ? <div className="mt-6">{children}</div> : null}
        {full ? <div className="mt-6">{full}</div> : null}
      </Container>
    </Band>
  );
}
