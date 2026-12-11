import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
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
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--space-4)">
          <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center" aria-label="Binder Grail home">
            <Image
              src="/images/binder_grail_logo.png"
              alt="Binder Grail"
              width={511}
              height={234}
              sizes="96px"
              priority
              className="h-11 w-auto object-contain object-left"
            />
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-wide flex-1 px-(--gutter) py-(--section-y-tight)">
        <div className="w-full max-w-form">{children}</div>
      </main>
    </div>
  );
}
