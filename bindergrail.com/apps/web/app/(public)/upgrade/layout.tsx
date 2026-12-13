import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/json-ld";
import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

const DESCRIPTION =
  "Common Rare Premium is not on sale yet. Join the free waitlist to hear when it opens: the full Sleeper List, PSA population data, and market alerts.";

export const metadata: Metadata = pageMetadata({
  title: "Common Rare Premium waitlist: deeper Pokémon TCG data",
  description: DESCRIPTION,
  path: "/upgrade",
  og: { variant: "newsletter", title: "Common Rare Premium waitlist" },
});

// Hub section (upgrade): palette "hub" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function UpgradeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="hub" className={systemFontClass}>
      <JsonLd
        data={buildWebPageJsonLd({
          name: "Common Rare Premium waitlist",
          path: "/upgrade",
          description: DESCRIPTION,
        })}
      />
      {children}
    </SiteFrame>
  );
}
