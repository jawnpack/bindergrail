import type { Metadata } from "next";
import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

export const metadata: Metadata = {
  title: "Common Rare Premium waitlist: deeper Pokémon TCG data",
  description:
    "Common Rare Premium is not on sale yet. Join the free waitlist to hear when it opens: the full Sleeper List, PSA population data and market alerts.",
  alternates: { canonical: "https://bindergrail.com/upgrade" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Common Rare Premium waitlist: deeper Pokémon TCG data",
    description:
      "Common Rare Premium is not on sale yet. Join the free waitlist to hear when it opens: the full Sleeper List, PSA population data and market alerts.",
    url: "https://bindergrail.com/upgrade",
    images: [{ url: "/images/binder_grail_logo.png", width: 511, height: 234 }],
  },
  twitter: { card: "summary_large_image" },
};

// Hub section (upgrade): palette "hub" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function UpgradeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="hub" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
