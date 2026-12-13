import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { NEWSLETTER_CADENCE, NEWSLETTER_URL } from "@/lib/site-config";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
import Button from "@/components/ui/Button";
import Chip from "@/components/ui/Chip";
import IndexGrid from "@/components/ui/IndexGrid";
import IndexBlock from "@/components/ui/IndexBlock";
import StatusBadge from "@/components/ui/StatusBadge";
import HubHero from "@/components/hub/HubHero";
import HubSection from "@/components/hub/HubSection";
import LatestPosts from "@/components/hub/LatestPosts";
import NumberedList from "@/components/hub/NumberedList";
import Qualifier from "@/components/hub/Qualifier";
import TwoTone from "@/components/hub/TwoTone";
import DashboardShot from "@/components/hub/DashboardShot";
import AppFrame from "@/components/pocket-money/AppFrame";

export const metadata: Metadata = pageMetadata({
  title: "Binder Grail: collect Pokémon TCG smarter on a budget",
  absoluteTitle: true,
  description:
    "For Pokémon TCG collectors with a budget and a busy life: guides that show the math, a free budget app, and one newsletter to stay caught up.",
  path: "/",
  og: { variant: "home" },
  socialDescription: "Collect Pokémon TCG smarter, on the time and money you have.",
});

// Home: who this is for and the budget app up front, then where to start,
// recent guides, Pocket Money, the free game and Common Rare.

const PM_SIGNUP = "https://pocketmoney.bindergrail.com/signup";

const PM_POINTS = [
  {
    title: "One number to check",
    body: "What you can still spend this month, after purchases and anything set aside.",
  },
  {
    title: "No surprise charges",
    body: "Preorders, holds and recurring boxes show up in date order before they hit.",
  },
  {
    title: "A grail you can see coming",
    body: "Reserve money or sale proceeds for the one card you want, and watch the bar fill.",
  },
];

const PM_PROMISES = ["Free forever", "No bank linking, ever"];

export default function HomePage() {
  const latest = getAllPosts().slice(0, 4);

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
        kicker="For Pokémon collectors with a life outside the hobby"
        title={<TwoTone claim="Collect smarter." rest="Keep your budget, and your evenings." stacked />}
        lead={`A free budget app, guides that show the math, and one ${NEWSLETTER_CADENCE} newsletter. Built for people who have other things to do.`}
        actions={
          <>
            <Button href={PM_SIGNUP} variant="primary">
              Start a free budget
            </Button>
            <Button href="/blog" variant="secondary">
              Read the guides
            </Button>
            <Qualifier className="w-full">No bank linking, ever.</Qualifier>
          </>
        }
        aside={
          <AppFrame
            src="/images/pocket-money/pm-home-phone.png"
            alt="Pocket Money on a phone showing $72.51 spendable this month, with a recurring box and a preorder coming up"
            width={780}
            height={1688}
            caption="Pocket Money, with made-up numbers."
            eager
            crop
          />
        }
      />

      <HubSection
        titleId="start-title"
        title={<TwoTone claim="Short on time?" rest="Start where you need to." />}
        full={
          <IndexGrid cols={2} label="Sections">
            <IndexBlock
              headingLevel="h3"
              title="Pocket Money"
              description="Know what you can spend before you spend it. A free budget app for hobby money."
              href="/pocket-money"
              status={<StatusBadge status="live" />}
            />
            <IndexBlock
              headingLevel="h3"
              title="Guides"
              description="Judge a set, a sealed box or a grading fee yourself. Read once, reuse every release."
              href="/blog"
              status={<StatusBadge status="live" />}
            />
            <IndexBlock
              headingLevel="h3"
              title="Common Rare"
              description="Catch up in one read: market moves and a plain take on new products."
              href="/newsletter"
              prefetch={false}
              status={<StatusBadge status="live" label={NEWSLETTER_CADENCE === "weekly" ? "Weekly" : NEWSLETTER_CADENCE} />}
            />
            <IndexBlock
              headingLevel="h3"
              title="Games"
              description="Free browser games about the hobby. Run a card shop without spending a dollar."
              href="/arcade"
              prefetch={false}
              status={<StatusBadge status="live" />}
            />
          </IndexGrid>
        }
      />

      <HubSection
        titleId="latest-title"
        title={<TwoTone claim="Recent guides." rest="How to decide, not what to buy." />}
        full={
          <>
            <LatestPosts posts={latest} />
            <div className="mt-3 flex justify-end">
              <Button href="/blog" variant="quiet" prefetch={false} className="text-accent-text">
                All guides
              </Button>
            </div>
          </>
        }
      />

      <HubSection
        titleId="pm-title"
        title={<TwoTone claim="Your hobby budget," rest="in one number." />}
        lead="Log a purchase in seconds. Pocket Money does the rest of the math."
        full={
          <>
            <NumberedList cols={3} items={PM_POINTS} label="What Pocket Money does" />
            <figure className="mt-6">
              <DashboardShot />
              <figcaption className="note mt-3 text-center text-fg-muted">
                The home screen, with made-up numbers.
              </figcaption>
            </figure>
          </>
        }
      >
        <ul className="flex flex-wrap gap-2" aria-label="Promises">
          {PM_PROMISES.map((label) => (
            <li key={label}>
              <Chip>{label}</Chip>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={PM_SIGNUP} variant="primary">
            Start tracking free
          </Button>
          <Button href="/pocket-money" variant="quiet" prefetch={false} className="text-fg">
            See how it works
          </Button>
        </div>
      </HubSection>

      <HubSection
        titleId="flip-title"
        title={<TwoTone claim="The Cardboard Flip." rest="A 30-day card shop sim." />}
        lead="You start with $1,500 and 30 days. Read the rumors, trade sealed product, make rent each week, and try to open your own card shop."
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href="/games/thecardboardflip" variant="secondary" arrow>
            Play free
          </Button>
          <Button href="/arcade" variant="quiet" prefetch={false} className="text-fg">
            All games
          </Button>
        </div>
        <Qualifier className="mt-3">Plays in your browser, about 10 minutes a run. No sign-up.</Qualifier>
      </HubSection>

      <HubSection
        titleId="cr-title"
        title={<TwoTone claim="Stay caught up" rest="without living online." />}
        lead={`Common Rare is the ${NEWSLETTER_CADENCE} email: market moves and a plain take on every new Pokémon TCG product.`}
      >
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Button href={NEWSLETTER_URL} variant="primary">
            Subscribe to Common Rare
          </Button>
          <Qualifier>Free. Unsubscribe anytime.</Qualifier>
        </div>
      </HubSection>
    </>
  );
}
