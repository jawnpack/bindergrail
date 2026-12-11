import type { Metadata } from "next";
import Image from "next/image";
import { getAllPosts } from "@/lib/posts";
import { NEWSLETTER_CADENCE, NEWSLETTER_URL } from "@/lib/site-config";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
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

export const metadata: Metadata = pageMetadata({
  title: "Binder Grail: Pokémon TCG tools and market analysis",
  absoluteTitle: true,
  description:
    "Pokémon TCG market analysis that shows its math, a free budget tracker, and the Common Rare newsletter. For collectors with a real budget and a life.",
  path: "/",
  og: { variant: "home" },
  socialDescription: "Pokémon TCG tools and market analysis for budget-minded collectors.",
});

// Hub home: Index template (specs/2026-12-11-revamp-c1-hub.design-spec.md).
// 00 hero + data strip, 01 index of every section, 02 latest posts,
// 03 Pocket Money, 04 the free game, 05 Common Rare. Copy: copywriter deck
// copy/2026-12-11-revamp-copy-a.copy-deck.md.

const cadence = NEWSLETTER_CADENCE.charAt(0).toUpperCase() + NEWSLETTER_CADENCE.slice(1);

const PM_FEATURES = [
  "A monthly budget envelope, with every purchase logged against it",
  "Holds for pre-orders and known costs, so nothing sneaks up on you",
  "A wishlist with one active grail and a fund that fills as you save",
  "Sales and returns that put the money back in your budget",
  "Tags and category stashes that show where the money goes",
  "Month-by-month history, so you see the trend",
];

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
        kicker="Pokémon TCG · For frugal collectors"
        title={
          <TwoTone claim="Budget the hobby." rest="Keep the grail." stacked />
        }
        lead={`Pokémon TCG analysis that shows its math, a free budget tracker, and a ${NEWSLETTER_CADENCE} newsletter. For collectors with a life outside the hobby.`}
        actions={
          <>
            <Button href="/blog" variant="primary">
              Read the guides
            </Button>
            <Button href={NEWSLETTER_URL} variant="quiet" className="text-fg">
              Read Common Rare
            </Button>
          </>
        }
        footer={
          <StatStrip
            label="Binder Grail at a glance"
            items={[
              {
                term: "Guides",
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
              { term: "Cost", value: "$0" },
            ]}
          />
        }
      />

      <HubSection
        n={1}
        label="Index"
        titleId="index-title"
        title={<TwoTone claim="Everything here." rest="What's live and what's coming." />}
        full={
          <IndexGrid cols={3} label="Sections">
            <IndexBlock
              n={1}
              headingLevel="h3"
              label="Read"
              title="Guides"
              description="Market analysis, sealed product strategy, and grading frameworks. You make the call."
              href="/blog"
              status={<BlockFigure>{posts.length} guides</BlockFigure>}
            />
            <IndexBlock
              n={2}
              headingLevel="h3"
              label="Read"
              title="Common Rare"
              description={`The ${NEWSLETTER_CADENCE} newsletter: market moves and a plain take on every new product.`}
              href="/newsletter"
              prefetch={false}
              status={<StatusBadge status="live" label={cadence} />}
            />
            <IndexBlock
              n={3}
              headingLevel="h3"
              label="Tool"
              title="Pocket Money"
              description="A free Pokémon TCG budget tracker. Set a monthly limit and log every purchase."
              href="/pocket-money"
              status={<StatusBadge status="live" />}
            />
            <IndexBlock
              n={4}
              headingLevel="h3"
              label="Tool"
              title="Origins"
              description="A collection tracker in development: condition, price paid, and grading for every card."
              href="/origins"
              prefetch={false}
              status={<StatusBadge status="soon" />}
            />
            <IndexBlock
              n={5}
              headingLevel="h3"
              label="Play"
              title="Games"
              description="Free browser games about the hobby. Start with The Cardboard Flip."
              href="/arcade"
              prefetch={false}
              status={<StatusBadge status="new" />}
            />
            <IndexBlock
              n={6}
              headingLevel="h3"
              label="About"
              title="Jon Paek"
              description="Over a decade in supply chain, applied to the Pokémon TCG. Why Binder Grail exists."
              href="/about"
            />
          </IndexGrid>
        }
      />

      <HubSection
        n={2}
        label="Latest"
        titleId="latest-title"
        title={<TwoTone claim="Latest guides." rest="Frameworks, not shopping lists." />}
        full={
          <>
            <LatestPosts posts={latest} caption="Latest guides" />
            <div className="mt-(--space-5) flex justify-end">
              <Button href="/blog" variant="quiet" prefetch={false} className="text-accent-text">
                All guides
              </Button>
            </div>
          </>
        }
      />

      <HubSection
        n={3}
        label="Pocket Money"
        titleId="pm-title"
        title={<TwoTone claim="A Pokémon budget tracker." rest="Free, no catch." />}
        lead="Set a monthly limit, log every purchase, and save toward your grail. Know where you stand before you spend."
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
            Start tracking free
          </Button>
          <Button href="/pocket-money" variant="quiet" prefetch={false} className="text-fg">
            See how it works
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
            Pocket Money dashboard: budget, stashes, holds, and grail
          </figcaption>
        </figure>
      </HubSection>

      <HubSection
        n={4}
        label="Free game"
        titleId="flip-title"
        title={<TwoTone claim="The Cardboard Flip." rest="A 30-day card shop sim." />}
        lead="You start with $1,500 and 30 days. Read the rumors, trade sealed product, make rent each week, and try to open your own card shop."
      >
        <MetaRow
          items={[{ value: "Plays in your browser" }, { value: "No sign-up" }, { value: "About 10 min a run" }]}
        />
        <div className="mt-(--space-6) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href="/games/thecardboardflip" variant="secondary" arrow>
            Play free
          </Button>
          <Button href="/arcade" variant="quiet" prefetch={false} className="text-fg">
            All games
          </Button>
        </div>
      </HubSection>

      <HubSection
        n={5}
        label="Common Rare"
        titleId="cr-title"
        title={<TwoTone claim={`The ${NEWSLETTER_CADENCE} read`} rest="for frugal collectors." />}
        lead="Market moves and a plain take on every new Pokémon TCG product, written by the author of these guides."
      >
        <div className="flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
          <Button href={NEWSLETTER_URL} variant="primary">
            Subscribe to Common Rare
          </Button>
          <Qualifier>Free. Unsubscribe anytime.</Qualifier>
        </div>
      </HubSection>
    </>
  );
}
