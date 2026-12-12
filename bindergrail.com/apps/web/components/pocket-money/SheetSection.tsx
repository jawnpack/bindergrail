import type { ReactNode } from "react";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionNumber from "@/components/ui/SectionNumber";

// One numbered section of the Spec sheet: a left rail (mono number, h2,
// optional aside) and the content column. Stacks below lg, where the aside
// (a call to action) moves after the content: a phone reader meets the
// questions first, then the action. Only one copy is ever displayed.
export default function SheetSection({
  n,
  id,
  title,
  aside,
  children,
}: {
  n: number;
  id: string;
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Band labelledBy={id}>
      <Container width="wide" className="grid gap-(--space-6) lg:grid-cols-12 lg:gap-(--grid-gap)">
        <header className="lg:col-span-4">
          <SectionNumber n={n} className="block" />
          <h2 id={id} className="mt-(--space-3) text-title-m text-balance text-fg">
            {title}
          </h2>
          {aside ? <div className="mt-(--space-5) hidden lg:block">{aside}</div> : null}
        </header>
        <div className="min-w-0 lg:col-span-8 xl:col-span-7 xl:col-start-6">
          {children}
          {aside ? <div className="mt-(--space-6) lg:hidden">{aside}</div> : null}
        </div>
      </Container>
    </Band>
  );
}
