import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { getIssues } from "@/lib/beehiiv";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";
import NewsletterArchive from "./NewsletterArchive";

export const metadata: Metadata = {
  title: "Common Rare newsletter archive: Pokémon TCG analysis",
  description: "Every issue of Common Rare in one place: Pokémon TCG market analysis and collecting strategy for budget-minded collectors, free to read with an account.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function NewsletterPage() {
  const [supabase, issues] = await Promise.all([
    createClient(),
    getIssues(),
  ]);

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isLoggedIn = Boolean(user);

  return (
    <>
      <Band surface="ink" rule={false} reveal={false} rhythm="tight">
        <Container width="content">
          <SectionHeader
            as="h1"
            size="xl"
            surface="ink"
            kicker="Common Rare · Issue archive"
            title={
              <>
                Every <em className="text-amber-bright">issue,</em> one place.
              </>
            }
            lead="Pokémon TCG market analysis and collecting strategy for collectors on a budget. Every issue is free to read with an account."
          />
        </Container>
      </Band>

      {/* ── Archive body ────────────────────────────────────────── */}
      <NewsletterArchive issues={issues} isLoggedIn={isLoggedIn} />
    </>
  );
}
