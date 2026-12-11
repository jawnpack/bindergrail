import type { Metadata } from "next";
import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

export const metadata: Metadata = {
  title: "Arcade",
  description:
    "The Binder Grail Arcade — daily Pokémon TCG games. Grade raw cards in Gut Check, call sold prices in Comp Check, haggle in Table Talk, and open your own shop in The Cardboard Flip.",
  alternates: { canonical: "https://bindergrail.com/arcade" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Binder Grail Arcade",
    description:
      "Daily Pokémon TCG games — grade cards, call comps, haggle, and flip your way to your own shop.",
    url: "https://bindergrail.com/arcade",
    images: [{ url: "/images/binder_grail_logo.png", width: 511, height: 234 }],
  },
  twitter: { card: "summary_large_image" },
};

// Games section: palette "arcade" (rose), system fonts, site header and
// footer from the shell. Metadata above is seo's (unchanged this pass).
export default function ArcadeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="arcade" current="arcade" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
