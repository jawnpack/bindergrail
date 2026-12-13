import type { ReactNode } from "react";

// A block of the newsletter pages: an optional label above the content. With
// railBelowLg="hide" the label is decorative and dropped.
export default function RailLayout({
  rail,
  railBelowLg = "hide",
  className = "",
  children,
}: {
  rail?: ReactNode;
  railBelowLg?: "stack" | "hide";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`max-w-prose ${className}`}>
      {railBelowLg === "stack" ? <div className="mb-3">{rail}</div> : null}
      <div className="min-w-0">{children}</div>
    </div>
  );
}
