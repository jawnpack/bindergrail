import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

// One card of the index: a heading, one muted line, an optional status pill.
// The whole card is the link's hit area (the link's ::after covers it); the
// heading stays a heading. Render inside IndexGrid (it is an <li>).
export default function IndexBlock({
  title,
  description,
  href,
  prefetch,
  status,
  headingLevel: H = "h2",
}: {
  title: string;
  description: ReactNode;
  href: string;
  prefetch?: boolean;
  status?: ReactNode;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <li className="card group relative flex flex-col gap-2 p-5 transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <H className="text-title-s text-fg">
          <SmartLink href={href} prefetch={prefetch} className="after:absolute after:inset-0 after:content-['']">
            <span className="link-underline">{title}</span>
          </SmartLink>
        </H>
        {status ? <span className="flex">{status}</span> : null}
      </div>
      <p className="max-w-measure-card text-meta text-pretty text-fg-muted">{description}</p>
      {/* The arrow nudges 4px on hover (transform only; zero under reduced motion). */}
      <span
        aria-hidden="true"
        className="mt-auto w-fit pt-1 text-ui font-bold text-accent-text transition-transform duration-(--motion-fast) ease-system group-hover:translate-x-1"
      >
        →
      </span>
    </li>
  );
}
