import type { Metadata } from "next";
import Band from "@/components/ui/Band";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import StatusBadge from "@/components/ui/StatusBadge";

export const metadata: Metadata = {
  title: "About Jon Paek: Pokémon TCG analysis for frugal collectors",
  description:
    "Over a decade in supply chain, applied to the Pokémon TCG. Who writes Binder Grail, why it exists, and the free newsletter and tools it offers collectors.",
  alternates: { canonical: "https://bindergrail.com/about" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "About Binder Grail",
    description:
      "Who writes Binder Grail, why it exists, and the free Pokémon TCG newsletter and tools it offers collectors with a budget.",
    url: "https://bindergrail.com/about",
    images: [{ url: "/images/binder_grail_logo.png", width: 511, height: 234 }],
  },
  twitter: { card: "summary_large_image" },
};

const HERE = [
  {
    name: "Common Rare",
    badge: <StatusBadge status="live" label="Weekly" />,
    body: "Market analysis and collecting strategy, free every week. No spam, no hype.",
  },
  {
    name: "Pocket Money",
    badge: <StatusBadge status="live" />,
    body: "A free budget tracker for the hobby. Set a monthly limit, log what you spend, and save toward your grail. No bank linking, no ads.",
  },
  {
    name: "Origins",
    badge: <StatusBadge status="soon" surface="parchment" />,
    body: "A collection tracker in the works. Log every card, its condition and price paid, and see what your binder is worth.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="flex-1 bg-cream px-(--gutter) pt-(--band-y-tight) pb-(--band-y)">
        <div className="mx-auto max-w-prose">
          <h1 className="font-serif text-display-l text-on-cream">About Binder Grail</h1>
          <p className="mt-4 max-w-measure-lead text-lead text-pretty text-on-cream-muted">
            Pokémon TCG analysis and tools for collectors with a real budget and a life outside the hobby.
          </p>

          <section aria-labelledby="author" className="mt-12 border-t border-cream-hairline pt-10">
            <h2 id="author" className="mb-6 font-serif text-display-m text-on-cream">
              Jon Paek
            </h2>
            <div className="max-w-measure space-y-5 text-body text-pretty text-on-cream">
              <p>
                I spent over a decade in supply chain and ERP: inventory cycles, demand signals, and the gap between what systems say and what markets do. That lens fits the Pokémon TCG. Print cycles are supply problems. Secondary prices are demand signals. Knowing when to hold and when to sell is applied logistics.
              </p>
              <p>
                I grew up with Pokémon, drifted away like a lot of people my age, and came back. A sneakerhead background helped: limited releases, restock hunts, and resale markets work almost the same way. By the time I took sealed product seriously, I already knew how to think about it.
              </p>
              <p>
                I started Binder Grail because most Pokémon content tells you what&apos;s hot, not how to think. There is no shortage of hype. There is a shortage of frameworks: the thinking that lets you make your own call when the next set drops and nobody has covered it yet.
              </p>
              <p>
                What I publish: market analysis, sealed product strategy, grading guidance, and a frugal approach that assumes a real budget and a real life. No hype, no filler, no shopping lists.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="whats-here"
            className="mt-12 rounded-md border border-cream-hairline bg-parchment p-6 md:p-8"
          >
            <h2 id="whats-here" className="mb-5 font-serif text-display-s text-on-cream">
              What&apos;s here
            </h2>
            <dl className="divide-y divide-cream-hairline">
              {HERE.map((h) => (
                <div key={h.name} className="py-4 first:pt-0 last:pb-0">
                  <dt className="flex flex-wrap items-center gap-3 text-ui font-medium text-on-cream">
                    {h.name}
                    {h.badge}
                  </dt>
                  <dd className="mt-1 max-w-measure-card text-meta text-on-cream-muted">{h.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          <Button href="https://commonrare.bindergrail.com" variant="primary-light" className="mt-10">
            Subscribe to Common Rare
          </Button>
        </div>
      </main>

      <Band surface="ink" rhythm="tight" labelledBy="about-cr">
        <div className="mx-auto max-w-prose px-(--gutter) md:px-0">
          <SectionHeader
            id="about-cr"
            surface="ink"
            size="m"
            kicker="Common Rare · Free newsletter"
            title="The weekly read for frugal collectors."
          />
          <Button href="https://commonrare.bindergrail.com" variant="primary" className="mt-6">
            Subscribe to Common Rare
          </Button>
        </div>
      </Band>
    </>
  );
}
