import type { Metadata } from "next";
import WordmarkHeader from "@/components/ui/WordmarkHeader";
import MinimalFooter from "@/components/MinimalFooter";
import { systemFontClass } from "../fonts-system";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Account surface, Form template, settings variant (specs/design-system.md):
// the same shell as (auth), with a measure-wide column because settings rows
// pair a label with a value.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-surface="account" className={`${systemFontClass} flex min-h-screen flex-col`}>
      <WordmarkHeader />
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-wide flex-1 px-(--gutter) py-(--section-y-tight) focus:outline-none">
        <div className="w-full max-w-measure">{children}</div>
      </main>
      <MinimalFooter />
    </div>
  );
}
