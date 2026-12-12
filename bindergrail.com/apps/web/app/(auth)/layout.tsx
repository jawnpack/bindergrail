import type { Metadata } from "next";
import WordmarkHeader from "@/components/ui/WordmarkHeader";
import MinimalFooter from "@/components/MinimalFooter";
import { systemFontClass } from "../fonts-system";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Account surface, Form template (specs/design-system.md): the wordmark over a
// hairline, then one narrow sheet aligned to the page grid. Nothing else to
// wander off to; the form is the whole job.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-surface="account" className={`${systemFontClass} flex min-h-screen flex-col`}>
      <WordmarkHeader />
      {/* The Form template's signature: one plain sheet (--bg, hairline,
          --round-3) on the graphite desk (--bg-band), left-aligned on the
          page grid. Text and fields sit on the sheet, never on the desk. */}
      <main id="main" tabIndex={-1} className="flex-1 bg-bg-band focus:outline-none">
        <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--section-y-tight)">
          <div className="w-full max-w-form rounded-3 border border-line-band bg-bg p-(--space-5) sm:p-(--space-6)">
            {children}
          </div>
        </div>
      </main>
      <MinimalFooter />
    </div>
  );
}
