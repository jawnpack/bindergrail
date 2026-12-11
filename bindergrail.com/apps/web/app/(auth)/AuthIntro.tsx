import type { ReactNode } from "react";

// The page's one heading and its intro line (Form template, account surface).
export default function AuthIntro({ title, intro }: { title: string; intro: ReactNode }) {
  return (
    <header className="mb-(--space-7)">
      <h1 className="text-title-l text-balance text-fg">{title}</h1>
      <p className="mt-(--space-3) text-ui text-pretty text-fg-muted">{intro}</p>
    </header>
  );
}
