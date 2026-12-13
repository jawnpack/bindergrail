import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";

// Top of a page: one tinted, rounded panel holding the page's one h1, lead and
// actions. An optional aside sits to the right from lg (a screenshot on the
// home page, the waitlist panel on /upgrade).
const SIZE = { display: "text-display", "title-l": "text-title-l" } as const;

export default function HubHero({
  kicker,
  title,
  size = "display",
  lead,
  status,
  actions,
  aside,
}: {
  kicker?: string;
  title: ReactNode;
  size?: keyof typeof SIZE;
  lead?: ReactNode;
  status?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <Band rhythm="none" className="pt-4 md:pt-6">
      <Container width="wide">
        <div className="grid gap-8 rounded-4 bg-bg-band p-6 md:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-14">
          <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
            {kicker ? <Kicker className="mb-4">{kicker}</Kicker> : null}
            <h1 className={`${SIZE[size]} text-balance text-fg`}>{title}</h1>
            {status ? <div className="mt-4">{status}</div> : null}
            {lead ? (
              <p className="mt-5 max-w-measure-lead text-lead text-pretty text-fg-muted">{lead}</p>
            ) : null}
            {actions ? <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">{actions}</div> : null}
          </div>
          {aside ? <div className="min-w-0 lg:col-span-5">{aside}</div> : null}
        </div>
      </Container>
    </Band>
  );
}
