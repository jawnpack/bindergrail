import type { ReactNode } from "react";
import SectionNumber from "./SectionNumber";
import SmartLink from "./SmartLink";

// One cell of the Index template: section number and mono label, a title-s
// heading, one muted line, and an arrow link. The whole cell is the link's
// hit area (the link's ::after covers it); the heading stays a heading.
// Render inside IndexGrid (it is an <li>).
export default function IndexBlock({
  n,
  label,
  title,
  description,
  href,
  prefetch,
  status,
  headingLevel: H = "h2",
}: {
  n: number;
  label: string;
  title: string;
  description: ReactNode;
  href: string;
  prefetch?: boolean;
  status?: ReactNode;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <li className="group relative flex flex-col gap-3 bg-bg p-(--space-5) transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised md:p-(--space-6)">
      {/* min-h-6: the row is 24px with or without a status, so titles in
          one grid row line up. */}
      <p className="flex min-h-6 items-center gap-3">
        <SectionNumber n={n} />
        <span className="font-mono text-caps uppercase text-fg-muted">{label}</span>
        {/* flex, so the badge sits in no line box (an inline wrapper adds
            baseline space and pushes the row past 24px). */}
        {status ? <span className="ml-auto flex">{status}</span> : null}
      </p>
      <H className="text-title-s text-fg">
        <SmartLink
          href={href}
          prefetch={prefetch}
          className="after:absolute after:inset-0 after:content-['']"
        >
          <span className="link-underline">{title}</span>
        </SmartLink>
      </H>
      <p className="max-w-measure-card text-meta text-pretty text-fg-muted">{description}</p>
      {/* The arrow nudges 4px on hover (transform only; zero under reduced motion). */}
      <span
        aria-hidden="true"
        className="mt-auto w-fit pt-2 font-mono text-meta text-accent-text transition-transform duration-(--motion-fast) ease-system group-hover:translate-x-1"
      >
        →
      </span>
    </li>
  );
}
