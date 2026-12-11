import type { Metadata } from "next";
import { NEWSLETTER_CADENCE, NEWSLETTER_URL } from "@/lib/site-config";
import Button from "@/components/ui/Button";
import IndexGrid from "@/components/ui/IndexGrid";
import IndexBlock from "@/components/ui/IndexBlock";
import SpecList from "@/components/ui/SpecList";
import StatusBadge from "@/components/ui/StatusBadge";
import HubHero from "@/components/hub/HubHero";
import HubSection from "@/components/hub/HubSection";
import Qualifier from "@/components/hub/Qualifier";
import TwoTone from "@/components/hub/TwoTone";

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

// About: Index template, short form (specs/2026-12-11-revamp-c1-hub.design-spec.md).
// 00 hero, 01 author (facts + bio), 02 what's here (index grid),
// 03 Common Rare. Strings marked {{slot name (max)}} are copywriter
// placeholders.

const cadence = NEWSLETTER_CADENCE.charAt(0).toUpperCase() + NEWSLETTER_CADENCE.slice(1);

// {{slot about.facts x3: term (16), detail (90)}}
const FACTS = [
  { term: "Background", detail: "Over a decade in supply chain and ERP" },
  { term: "Publishes", detail: "Market analysis, sealed product strategy, grading guidance" },
  { term: "Never", detail: "Hype, filler, or shopping lists" },
];

// {{slot about.bio x4 (420 each)}}
const BIO = [
  "I spent over a decade in supply chain and ERP: inventory cycles, demand signals, and the gap between what systems say and what markets do. That lens fits the Pokémon TCG. Print cycles are supply problems. Secondary prices are demand signals. Reading the market is applied logistics.",
  "I grew up with Pokémon, drifted away like a lot of people my age, and came back. A sneakerhead background helped: limited releases, restock hunts, and resale markets work almost the same way. By the time I took sealed product seriously, I already knew how to think about it.",
  "I started Binder Grail because most Pokémon content tells you what's hot, not how to think. There is no shortage of hype. There is a shortage of frameworks: the thinking that lets you make your own call when the next set drops and nobody has covered it yet.",
  "What I publish: market analysis, sealed product strategy, grading guidance, and a frugal approach that assumes a real budget and a real life. No hype, no filler, no shopping lists.",
];

export default function AboutPage() {
  return (
    <>
      <HubHero
        kicker="About" // {{slot about.hero.kicker (40)}}
        size="title-l"
        title="About Binder Grail" // {{slot about.hero.h1 (48)}}
        // {{slot about.hero.lead (160)}}
        lead="Pokémon TCG analysis and tools for collectors with a real budget and a life outside the hobby."
      />

      <HubSection
        n={1}
        label="Author" // {{slot about.author.label (16)}}
        titleId="author"
        title={<TwoTone claim="Jon Paek." rest="Supply chain, applied to cardboard." />} // {{slot about.author.h2 (48)}}
      >
        <SpecList items={FACTS} className="max-w-measure" />
        <div className="mt-(--space-8) max-w-measure space-y-(--space-5) text-body text-pretty text-fg">
          {BIO.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </HubSection>

      <HubSection
        n={2}
        label="What's here" // {{slot about.here.label (16)}}
        titleId="whats-here"
        title={<TwoTone claim="What's here." rest="Free, and honest about status." />} // {{slot about.here.h2 (48)}}
        full={
          <IndexGrid cols={4} label="What's here">
            {/* {{slot about.here.block x4: label (12), title (20), description (90)}} */}
            <IndexBlock
              n={1}
              headingLevel="h3"
              label="Read"
              title="Common Rare"
              description="Market analysis and collecting strategy, free every week. No spam, no hype."
              href={NEWSLETTER_URL}
              status={<StatusBadge status="live" label={cadence} />}
            />
            <IndexBlock
              n={2}
              headingLevel="h3"
              label="Tool"
              title="Pocket Money"
              description="Set a monthly limit, log what you spend, and save toward your grail. No bank linking, no ads."
              href="/pocket-money"
              status={<StatusBadge status="live" />}
            />
            <IndexBlock
              n={3}
              headingLevel="h3"
              label="Tool"
              title="Origins"
              description="A collection tracker in the works. Log every card, its condition and price paid."
              href="/origins"
              prefetch={false}
              status={<StatusBadge status="soon" />}
            />
            <IndexBlock
              n={4}
              headingLevel="h3"
              label="Play"
              title="Games"
              description="Free Pokémon TCG games. Start with The Cardboard Flip."
              href="/arcade"
              prefetch={false}
              status={<StatusBadge status="new" />}
            />
          </IndexGrid>
        }
      />

      <HubSection
        n={3}
        label="Common Rare" // {{slot about.cr.label (16)}}
        titleId="about-cr"
        title={<TwoTone claim="The weekly read" rest="for frugal collectors." />} // {{slot about.cr.h2 (48)}}
      >
        <div className="flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href={NEWSLETTER_URL} variant="primary">
            Subscribe to Common Rare {/* {{slot about.cr.button (24)}} */}
          </Button>
          <Qualifier>Free. Unsubscribe anytime.{/* {{slot about.cr.qualifier (60)}} */}</Qualifier>
        </div>
      </HubSection>
    </>
  );
}
