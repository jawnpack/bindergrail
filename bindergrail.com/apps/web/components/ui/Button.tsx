import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

// Three variants, all 44px tall with the global focus ring. Hover changes
// color only, never position.
//  primary    --accent fill, --accent-fg text (>= 5.44:1 on every surface).
//             One per view region.
//  secondary  --line-strong boundary (>= 4.09:1), --fg text, raised on hover
//  quiet      text + arrow, underline on hover. Inherits its color, so set
//             one with className (text-fg, text-accent-text).
// Labels never wrap (pass 3): a two-line button reads as two buttons.
// Keep labels within the copy slot (24 chars) so they fit at 320px.
type Variant = "primary" | "secondary" | "quiet";

const VARIANT: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-accent-hover px-5",
  secondary: "border border-line-strong text-fg hover:bg-bg-raised px-5",
  quiet: "px-0",
};

const BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2 text-ui font-medium whitespace-nowrap " +
  "transition-[background-color,border-color,color] duration-(--motion-fast) ease-system";

export default function Button({
  href,
  variant = "primary",
  arrow = false,
  prefetch,
  className = "",
  type = "button",
  onClick,
  disabled,
  children,
}: {
  href?: string;
  variant?: Variant;
  arrow?: boolean;
  prefetch?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  const quiet = variant === "quiet";
  const cls = `${BASE} ${VARIANT[variant]} ${disabled ? "opacity-60 pointer-events-none" : ""} ${className}`;
  const inner = (
    <>
      <span className={quiet ? "link-underline" : ""}>{children}</span>
      {arrow || quiet ? <span aria-hidden="true">→</span> : null}
    </>
  );

  if (href) {
    return (
      <SmartLink href={href} prefetch={prefetch} className={cls}>
        {inner}
      </SmartLink>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}
