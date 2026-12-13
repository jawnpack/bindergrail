import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

const lobby = pageMetadata({
  title: "Free Pokémon TCG games: run a card shop, haggle at a show",
  description:
    "Free browser games about the Pokémon TCG hobby. Run a card shop in The Cardboard Flip and haggle in Table Talk. Daily grading and pricing games are coming soon.",
  path: "/arcade",
  og: { variant: "arcade" },
  socialTitle: "Binder Grail games",
  socialDescription:
    "Free Pokémon TCG browser games. Run a card shop, haggle at a show. Daily games are coming soon.",
});

// A plain-string title in a layout drops the root `%s | Binder Grail` template
// for every child page. Re-declare it so each game page keeps the brand suffix.
export const metadata: Metadata = {
  ...lobby,
  title: { default: String(lobby.title), template: "%s | Binder Grail" },
};

// Games section: palette "arcade" (night: dark with gold), system fonts, site header and
// footer from the shell. Metadata above is seo's (unchanged this pass).
export default function ArcadeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="arcade" current="arcade" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
