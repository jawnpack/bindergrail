import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

// A white card. A linked card tints on hover.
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
    "card block " +
    (href ? "transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised " : "") +
    className;
  if (!href) return <div className={cls}>{children}</div>;
  return (
    <SmartLink href={href} prefetch={prefetch} className={cls}>
      {children}
    </SmartLink>
  );
}
