import Link from "next/link";
import type { ReactNode } from "react";
import { isNativeHref } from "./href";

// One link element for the kit: next/link for app routes, a plain <a> for
// external URLs, mailto and the static games. Renders nothing else.
export default function SmartLink({
  href,
  prefetch,
  className,
  ariaCurrent,
  ariaLabel,
  children,
}: {
  href: string;
  prefetch?: boolean;
  className?: string;
  ariaCurrent?: "page";
  ariaLabel?: string;
  children: ReactNode;
}) {
  return isNativeHref(href) ? (
    <a href={href} className={className} aria-current={ariaCurrent} aria-label={ariaLabel}>
      {children}
    </a>
  ) : (
    <Link
      href={href}
      prefetch={prefetch}
      className={className}
      aria-current={ariaCurrent}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
