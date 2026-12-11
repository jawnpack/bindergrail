import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

// A hairline block. No shadow, no lift: a linked card's boundary darkens to
// --line-strong on hover. Prefer rows (DataTable, IndexBlock) over cards;
// Card is for a single framed object (a featured item, a gate notice).
export default function Card({
  href,
  prefetch,
  className = "",
  children,
}: {
  href?: string;
  prefetch?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const cls =
    "block rounded-2 border border-line bg-bg " +
    (href
      ? "transition-[border-color] duration-(--motion-fast) ease-system hover:border-line-strong "
      : "") +
    className;
  if (!href) return <div className={cls}>{children}</div>;
  return (
    <SmartLink href={href} prefetch={prefetch} className={cls}>
      {children}
    </SmartLink>
  );
}
