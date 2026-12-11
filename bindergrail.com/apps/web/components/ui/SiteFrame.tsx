import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import type { NavKey } from "@/components/nav-items";

// The page shell for every public section: header, <main>, footer, all
// inside one [data-surface] wrapper so chrome and page share the section's
// palette. The layout passes its surface, its nav key and its font class
// (app/fonts-system.ts); this component never imports a font module.
export type SurfaceName =
  | "hub"
  | "journal"
  | "newsletter"
  | "pocket-money"
  | "origins"
  | "arcade"
  | "account";

export default function SiteFrame({
  surface,
  current,
  className = "",
  children,
}: {
  surface: SurfaceName;
  current?: NavKey;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div data-surface={surface} className={`flex min-h-screen flex-col ${className}`}>
      <SiteHeader current={current} />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  );
}
