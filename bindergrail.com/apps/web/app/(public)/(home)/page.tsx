import type { Metadata } from "next";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import { NEWSLETTER_CADENCE, NEWSLETTER_URL } from "@/lib/site-config";
import JsonLd from "@/components/JsonLd";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import IndexGrid from "@/components/ui/IndexGrid";
import IndexBlock from "@/components/ui/IndexBlock";
import MetaRow from "@/components/ui/MetaRow";
import Sparkline from "@/components/ui/Sparkline";
import StatusBadge from "@/components/ui/StatusBadge";
import BlockFigure from "@/components/hub/BlockFigure";
import HubHero from "@/components/hub/HubHero";
import HubSection from "@/components/hub/HubSection";
import LatestPosts from "@/components/hub/LatestPosts";
import NumberedList from "@/components/hub/NumberedList";
import Qualifier from "@/components/hub/Qualifier";
import StatStrip from "@/components/hub/StatStrip";
import TwoTone from "@/components/hub/TwoTone";
import { cumulativeByMonth, formatPostDate } from "@/components/hub/post-stats";

export const metadata: Metadata = {
  title: { absolute: "Binder Grail: Pokémon TCG tools and market analysis" },
  description:
    "Market analysis, a free Pokémon TCG budget tracker, and the Common Rare newsletter. Binder Grail helps budget-minded collectors spend smarter.",
  alternates: { canonical: "https://bindergrail.com" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    url: "https://bindergrail.com",
    title: "Binder Grail: Pokémon TCG tools and market analysis",
    description: "Pokémon TCG tools and market analysis for budget-minded collectors.",
    images: [{ url: "/api/og?variant=home", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Binder Grail: Pokémon TCG tools and market analysis",
    description: "Pokémon TCG tools and market analysis for budget-minded collectors.",
    images: ["/api/og?variant=home"],
  },
};

// Hub home: Index template (specs/2026-12-11-revamp-c1-hub.design-spec.md).
// 00 hero + data strip, 01 index of every section, 02 latest posts,
// 03 Pocket Money, 04 the free game, 05 Common Rare. Strings marked
// {{slot name (max)}} are copywriter placeholders.

const cadence = NEWSLETTER_CADENCE.charAt(0).toUpperCase() + NEWSLETTER_CADENCE.slice(1);

const PM_FEATURES = [
  // {{slot hub.pm.feature x6 (90)}}
  "A monthly budget envelope, with every purchase logged against it",
  "Holds for pre-orders and known costs, so nothing sneaks up on you",
  "A wishlist with one active grail and a fund that fills as you save",
  "Sale and return logging that flows the money back into your budget",
  "Tags and category stashes, so you see where the money goes",
  "Month-by-month history to spot the trend",
];

// {{slot promise.chip x4 (22)}}
const PM_PROMISES = ["Free forever", "No bank linking, ever", "No ads", "Your data is yours"];

export default function HomePage() {
  const posts = getAllPosts();
  const latest = posts.slice(0, 5);
  const growth = cumulativeByMonth(
    posts.map((p) => p.date),
    12,
  );

  return (
    <>
      {/* Compact SoftwareApplication for Pocket Money. The full node
          (featureList + FAQ) lives on /pocket-money; same url + @id here
          so search engines treat them as one app, not a duplicate. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "@id": "https://pocketmoney.bindergrail.com/#app",
          name: "Pocket Money",
          applicationCategory: "FinanceApplication",
          operatingSystem: "Web",
          url: "https://pocketmoney.bindergrail.com",
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: {
            "@type": "Organization",
            name: "Binder Grail",
            url: "https://bindergrail.com",
          },
        }}
      />

      <HubHero
        kicker="Pokémon TCG · For frugal collectors" // {{slot hub.hero.kicker (40)}}
        title={
          // {{slot hub.hero.h1 (48): claim + qualifier}}
          <TwoTone claim="Collect smarter." rest="Spend less. Chase your grail." stacked />
        }
        // {{slot hub.hero.lead (160)}}
        lead={`Market analysis, a free budget tracker, and a ${NEWSLETTER_CADENCE} newsletter for Pokémon TCG collectors on a budget.`}
        actions={
          <>
            <Button href="/blog" variant="primary">
              Explore Binder Grail {/* {{slot hub.hero.primaryButton (24)}} */}
            </Button>
            <Button href={NEWSLETTER_URL} variant="quiet" className="text-fg">
              Read Common Rare {/* {{slot hub.hero.secondaryButton (24)}} */}
            </Button>
          </>
        }
        footer={
          <StatStrip
            label="Binder Grail at a glance" // {{slot hub.stats.label (40)}}
            items={[
              {
                term: "Guides", // {{slot hub.stats.term x4 (16)}}
                value: posts.length,
                visual: (
                  <Sparkline
                    values={growth}
                    label={`Guides published, cumulative, last 12 months: ${growth[0] ?? 0} to ${growth.at(-1) ?? 0}`}
                    className="text-accent-text"
                  />
                ),
              },
              {
                term: "Last published",
                value: posts[0] ? <time dateTime={posts[0].date}>{formatPostDate(posts[0].date)}</time> : "None",
              },
              { term: "Newsletter", value: cadence },
              { term: "Cost", value: "$0" }, // {{slot hub.stats.cost (8)}}
            ]}
          />
        }
      />

      <HubSection
        n={1}
        label="Index" // {{slot hub.index.label (16)}}
        titleId="index-title"
        // {{slot hub.index.h2 (48)}}
        title={<TwoTone claim="Everything on Binder Grail." rest="Six doors, one budget." />}
        full={
          <IndexGrid cols={3} label="Sections">
            {/* {{slot hub.index.block x6: label (12), title (20), description (90)}} */}
            <IndexBlock
              n={1}
              headingLevel="h3"
              label="Read"
              title="Posts"
              description="Market analysis, sealed product strategy, and grading guidance."
              href="/blog"
              status={<BlockFigure>{posts.length} posts</BlockFigure>}
            />
            <IndexBlock
              n={2}
              headingLevel="h3"
              label="Read"
              title="Common Rare"
              description="The weekly newsletter: market moves, restocks, a plain verdict on every product."
              href="/newsletter"
              prefetch={false}
              status={<StatusBadge status="live" label={cadence} />}
            />
            <IndexBlock
              n={3}
              headingLevel="h3"
              label="Tool"
              title="Pocket Money"
              description="A free Pokémon budget tracker. Set a monthly budget and log what you buy."
              href="/pocket-money"
              status={<StatusBadge status="live" />}
            />
            <IndexBlock
              n={4}
              headingLevel="h3"
              label="Tool"
              title="Origins"
              description="A collection tracker in the works. Log every card, its condition and price paid."
              href="/origins"
              prefetch={false}
              status={<StatusBadge status="soon" />}
            />
            <IndexBlock
              n={5}
              headingLevel="h3"
              label="Play"
              title="Games"
              description="Free Pokémon TCG games. Start with The Cardboard Flip."
              href="/arcade"
              prefetch={false}
              status={<StatusBadge status="new" />}
            />
            <IndexBlock
              n={6}
              headingLevel="h3"
              label="About"
              title="About"
              description="Who writes Binder Grail, and why it exists."
              href="/about"
              status={<BlockFigure />}
            />
          </IndexGrid>
        }
      />

      <HubSection
        n={2}
        label="Latest" // {{slot hub.latest.label (16)}}
        titleId="latest-title"
        title={<TwoTone claim="Latest posts." rest="Frameworks, not shopping lists." />} // {{slot hub.latest.h2 (48)}}
        full={
          <>
            <LatestPosts posts={latest} caption="Latest posts" />
            <div className="mt-(--space-5) flex justify-end">
              <Button href="/blog" variant="quiet" prefetch={false} className="text-accent-text">
                All posts {/* {{slot hub.latest.all (20)}} */}
              </Button>
            </div>
          </>
        }
      />

      <HubSection
        n={3}
        label="Pocket Money" // {{slot hub.pm.label (16)}}
        titleId="pm-title"
        // {{slot hub.pm.h2 (48)}}
        title={<TwoTone claim="A Pokémon budget tracker" rest="that's actually free." />}
        // {{slot hub.pm.lead (160)}}
        lead="Set a monthly budget, log every purchase, and know where you stand. No fees, no catch."
        full={<NumberedList cols={3} items={PM_FEATURES.map((body) => ({ body }))} label="Pocket Money features" />}
      >
        <ul className="flex flex-wrap gap-(--space-2)" aria-label="Promises">
          {PM_PROMISES.map((label) => (
            <li key={label}>
              <Chip>{label}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-(--space-7) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href="https://pocketmoney.bindergrail.com/signup" variant="primary">
            Start tracking free {/* {{slot hub.pm.primaryButton (24)}} */}
          </Button>
          <Button href="/pocket-money" variant="quiet" prefetch={false} className="text-fg">
            See how it works {/* {{slot hub.pm.secondaryButton (24)}} */}
          </Button>
        </div>
        <figure className="mt-(--space-8)">
          <div className="overflow-hidden rounded-3 border border-line">
            <Image
              src="/images/pocket-money/pm-dashboard-desktop.png"
              alt="The Pocket Money dashboard showing a monthly budget, a wallet split into stashes, holds, an active grail, and a transaction log"
              width={1328}
              height={699}
              sizes="(max-width: 1024px) 100vw, 900px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-(--space-3) font-mono text-meta text-fg-muted">
            Pocket Money, dashboard view {/* {{slot hub.pm.caption (70)}} */}
          </figcaption>
        </figure>
      </HubSection>

      <HubSection
        n={4}
        label="Free game" // {{slot hub.game.label (16)}}
        titleId="flip-title"
        title={<TwoTone claim="The Cardboard Flip." rest="A card shop sim in your browser." />} // {{slot hub.game.h2 (48)}}
        // {{slot hub.game.lead (160)}}
        lead="You've got $1,500, 30 days, and a card shop across the street. Read the rumors and open your own shop before rent catches up."
      >
        <MetaRow
          // {{slot hub.game.meta x3 (22)}}
          items={[{ value: "Plays in your browser" }, { value: "No sign-up" }, { value: "About 10 min a run" }]}
        />
        <div className="mt-(--space-6) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href="/games/thecardboardflip" variant="secondary" arrow>
            Play free {/* {{slot hub.game.primaryButton (20)}} */}
          </Button>
          <Button href="/arcade" variant="quiet" prefetch={false} className="text-fg">
            All games {/* {{slot hub.game.secondaryButton (20)}} */}
          </Button>
        </div>
      </HubSection>

      <HubSection
        n={5}
        label="Common Rare" // {{slot hub.cr.label (16)}}
        titleId="cr-title"
        title={<TwoTone claim="The weekly read" rest="for frugal collectors." />} // {{slot hub.cr.h2 (48)}}
        // {{slot hub.cr.lead (160)}}
        lead="Market moves and a plain read on every new Pokémon TCG product. Free."
      >
        <div className="flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href={NEWSLETTER_URL} variant="primary">
            Subscribe to Common Rare {/* {{slot hub.cr.button (24)}} */}
          </Button>
          <Qualifier>Free. Unsubscribe anytime.{/* {{slot hub.cr.qualifier (60)}} */}</Qualifier>
        </div>
      </HubSection>
    </>
  );
}
