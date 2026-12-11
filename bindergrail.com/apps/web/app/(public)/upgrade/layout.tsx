import type { Metadata } from "next";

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

export default function UpgradeLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
