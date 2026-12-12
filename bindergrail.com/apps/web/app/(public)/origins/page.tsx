import type { Metadata } from "next";
import WaitlistForm from "@/components/WaitlistForm";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import { buildWebPageJsonLd } from "@/lib/seo/json-ld";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import OriginsClaim from "@/components/origins/OriginsClaim";
import OriginsStatusLine from "@/components/origins/OriginsStatusLine";

// Origins: Single focus template (specs/2026-12-11-revamp-c5-origins.design-spec.md).
// One claim, one form, one status line. The app does not exist yet, so the
// page is a waitlist and says so. Metadata structure and JSON-LD are seo's.

export const metadata: Metadata = pageMetadata({
  title: "Origins: a Pokémon TCG collection tracker, coming soon",
  description:
    "Coming soon: Origins, a Pokémon TCG collection tracker that will log condition, price paid, and grading status for every card. Join the waitlist for launch.",
  path: "/origins",
  og: { variant: "origins" },
  socialDescription:
    "Coming soon: a Pokémon TCG collection tracker from Binder Grail. In development. Join the waitlist for launch.",
});

export default function OriginsPage() {
  return (
    <>
      {/* Not live: a waitlist page about a planned tool. No app type, no Offer. */}
      <JsonLd
        data={buildWebPageJsonLd({
          name: "Origins waitlist",
          path: "/origins",
          description:
            "Waitlist for Origins, a planned Pokémon TCG collection tracker for condition, price paid, and grading status. In development, no launch date.",
          about: {
            name: "Origins",
            description: "A planned Pokémon TCG collection tracker. In development.",
          },
        })}
      />


      {/* Fills the space between header and footer on the full-bleed ochre
          band (Single focus signature); the column sits on the left of the
          12-col grid, the rest is open ground on purpose. Field and text
          pairs on --bg-band are proven (contrast.mjs). */}
      <Band rule={false} labelledBy="origins-title" className="flex flex-1 flex-col justify-center bg-bg-band">
        <Container width="wide">
          <div className="grid grid-cols-12 gap-x-(--grid-gap)">
            <div className="col-span-12 md:col-span-10 lg:col-span-7">
              <OriginsClaim
                id="origins-title"
                kicker="Origins · Pokémon TCG collection tracker"
                title={["Your collection.", "Every card.", "One place."]}
                lead="Origins will track every card you own: condition, price paid, and grading status. Join the waitlist to hear when it opens."
              />

              {/* One h2 for the outline, hidden: the Single focus template
                  shows no heading between claim and form. Slot max 40. */}
              <section aria-labelledby="origins-join" className="mt-(--space-7) md:mt-(--space-8)">
                <h2 id="origins-join" className="sr-only">
                  Join the Origins waitlist
                </h2>
                <WaitlistForm app="origins" />
              </section>

              <div className="mt-(--space-7)">
                <OriginsStatusLine
                  label="Status"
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
