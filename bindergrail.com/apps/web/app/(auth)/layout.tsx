import type { Metadata } from "next";
import WordmarkHeader from "@/components/ui/WordmarkHeader";
import { systemFontClass } from "../fonts-system";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Account surface, Form template (specs/design-system.md): the wordmark over a
// hairline, then one narrow column aligned to the page grid. Nothing else to
// wander off to; the form is the whole job.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-surface="account" className={`${systemFontClass} flex min-h-screen flex-col`}>
      <WordmarkHeader />
      <main className="mx-auto w-full max-w-wide flex-1 px-(--gutter) py-(--section-y-tight)">
        <div className="w-full max-w-form">{children}</div>
      </main>
    </div>
  );
}
