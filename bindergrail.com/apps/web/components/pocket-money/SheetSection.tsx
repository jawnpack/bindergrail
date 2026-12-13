import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";

// One section of the Pocket Money page: heading (and optional aside) beside
// the content from lg. Below lg the aside (a call to action) moves after the
// content. Only one copy is ever displayed.
export default function SheetSection({
  id,
  title,
  aside,
  children,
}: {
  id: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Band labelledBy={id} rhythm="none" className="pb-(--section-y)">
      <Container width="wide" className="grid gap-6 lg:grid-cols-12 lg:gap-(--grid-gap)">
        <header className="lg:col-span-4">
          <h2 id={id} className="text-title-l text-balance text-fg">
            {title}
          </h2>
          {aside ? <div className="mt-5 hidden lg:block">{aside}</div> : null}
        </header>
        <div className="min-w-0 lg:col-span-8">
          {children}
          {aside ? <div className="mt-6 lg:hidden">{aside}</div> : null}
        </div>
      </Container>
    </Band>
  );
}
