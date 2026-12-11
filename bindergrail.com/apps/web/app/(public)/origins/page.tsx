import type { Metadata } from "next";
import WaitlistForm from "@/components/WaitlistForm";
import JsonLd from "@/components/JsonLd";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import OriginsClaim from "@/components/origins/OriginsClaim";
import OriginsStatusLine from "@/components/origins/OriginsStatusLine";

// Origins: Single focus template (specs/2026-12-11-revamp-c5-origins.design-spec.md).
// One claim, one form, one status line. The app does not exist yet, so the
// page is a waitlist and says so. Metadata and JSON-LD are seo's (unchanged).

export const metadata: Metadata = {
  title: "Origins — Pokémon TCG Collection Tracker",
  description:
    "Track every card you own. Search the full Pokémon TCG database, log condition and price paid, and see your collection value at a glance. Coming soon from Binder Grail.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://bindergrail.com/origins" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Origins — Pokémon TCG Collection Tracker",
    description:
      "Track every card you own. Search the full Pokémon TCG database, log condition and price paid, and see your collection value at a glance.",
    url: "https://bindergrail.com/origins",
    images: [{ url: "/images/binder_grail_logo.png", width: 511, height: 234 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function OriginsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Origins",
          applicationCategory: "LifestyleApplication",
          operatingSystem: "Web",
          url: "https://bindergrail.com/origins",
          description:
            "Track every Pokémon card you own. Log condition and price paid, and see your collection value at a glance.",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: "Binder Grail", url: "https://bindergrail.com" },
        }}
      />

      {/* Fills the space between header and footer; the column sits on the
          left of the 12-col grid, the rest is white space on purpose. */}
      <Band rule={false} labelledBy="origins-title" className="flex flex-1 flex-col justify-center">
        <Container width="wide">
          <div className="grid grid-cols-12 gap-x-(--grid-gap)">
            <div className="col-span-12 md:col-span-10 lg:col-span-7">
              <OriginsClaim
                id="origins-title"
                // {{origins.kicker}} max 40
                kicker="Origins · Pokémon TCG collection tracker"
                // {{origins.h1}} 1 to 3 fragments, max 18 each, 48 total
                title={["Your collection.", "Every card.", "One place."]}
                // {{origins.lead}} max 160
                lead="A collection tracker for every card you own: condition, price paid and grading status. It is in development. Join the waitlist for launch."
              />

              <div className="mt-(--space-7) md:mt-(--space-8)">
                <WaitlistForm app="origins" />
              </div>

              <div className="mt-(--space-7)">
                <OriginsStatusLine
                  // {{origins.status.label}} max 12
                  label="Status"
                  // {{origins.status.facts}} 3 items, max 24 each, 60 total
                  facts={["In development", "Waitlist only", "No launch date"]}
                />
              </div>
            </div>
          </div>
        </Container>
      </Band>
    </>
  );
}
