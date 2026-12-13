import type { Metadata } from "next";
import WordmarkHeader from "@/components/ui/WordmarkHeader";
import MinimalFooter from "@/components/MinimalFooter";
import { systemFontClass } from "../fonts-system";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Account surface, Form template (specs/design-system.md): the wordmark, then
// one narrow centred card. Nothing else to
// wander off to; the form is the whole job.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-surface="account" className={`${systemFontClass} flex min-h-screen flex-col`}>
      <WordmarkHeader />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--section-y-tight)">
          <div className="w-full card mx-auto max-w-form p-(--space-5) sm:p-(--space-6)">
            {children}
          </div>
        </div>
      </main>
      <MinimalFooter />
    </div>
  );
}
