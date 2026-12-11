import type { Metadata } from "next";
import { existsSync } from "fs";
import { join } from "path";
import JsonLd from "@/components/JsonLd";
import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import SpecList from "@/components/ui/SpecList";
import Button from "@/components/ui/Button";
import AppFrame from "@/components/pocket-money/AppFrame";
import FaqList from "@/components/pocket-money/FaqList";
import ProductStatement from "@/components/pocket-money/ProductStatement";
import SheetSection from "@/components/pocket-money/SheetSection";
import StepList from "@/components/pocket-money/StepList";
import { APP_SIGNUP_URL, SPECS, STEPS } from "@/components/pocket-money/content";

// Real app screenshot once provided; dynamic card until then.
const PM_OG_FILE = "/images/og/pocket-money-og.png";
const PM_OG = existsSync(join(process.cwd(), "public", PM_OG_FILE))
  ? PM_OG_FILE
  : `/api/og?title=${encodeURIComponent("Pocket Money: envelope budgeting with wallet stashes")}`;

export const metadata: Metadata = {
  title: "Pocket Money — Hobby Budget App with Wallet Stashes",
  description:
    "Free hobby budget app with wallet stashes, holds, and a grail fund. Envelope budgeting, no bank linking ever. Track collecting money the way you spend it.",
  keywords: [
    "hobby budget app",
    "budgeting app for collectors",
    "envelope budgeting app",
    "wallet stashes",
    "wallet buckets",
    "sinking funds app",
    "Pokemon TCG budget tracker",
    "sneaker budget tracker",
    "track hobby spending",
    "free budget app",
  ],
  robots: { index: true, follow: true },
  alternates: { canonical: "https://bindergrail.com/pocket-money" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Pocket Money — Hobby Budget App with Wallet Stashes",
    description:
      "Set a monthly budget, split your cash into spending stashes, track holds before they land, and save toward your grail. Free, built for collectors.",
    url: "https://bindergrail.com/pocket-money",
    images: [{ url: PM_OG, width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: [PM_OG] },
};

const FAQS = [
  {
    q: "Is Pocket Money free?",
    a: "Yes. Pocket Money is completely free. Create an account and your login works across every Binder Grail tool.",
  },
  {
    q: "Does it connect to my bank?",
    a: "No, and it never will. Pocket Money is privacy-first: you log transactions yourself, which takes seconds and keeps your financial accounts completely out of it. Nothing to link, nothing to leak.",
  },
  {
    q: "Is it only for Pokémon cards?",
    a: "No. It was built by a collector for hobby money of every kind. Stashes and custom tags work just as well for sneakers, gaming, vinyl, or whatever you collect.",
  },
  {
    q: "What are wallet stashes?",
    a: "Stashes are envelope budgeting for your hobby cash. Split your wallet into pots like a sneaker fund or a TCG fund, spend from a stash without touching your monthly budget, and watch every balance update automatically.",
  },
  {
    q: "Can I track sneaker and trading card spending separately?",
    a: "That is exactly what Pocket Money is built for. Give each hobby its own stash, tag every purchase with up to 3 tags, and see per-stash balances plus pending holds at a glance.",
  },
  {
    q: "What is a grail fund?",
    a: "Your grail is the one big item you are chasing. Reserve sale money or wallet cash toward it, watch the progress bar fill, and get a full gold celebration when it is fully funded.",
  },
  {
    q: "Does money from sales go back into my budget?",
    a: "You decide. When you log a sale, the proceeds can land in your pocket, in any stash, or get reserved for a wishlist item. Your monthly budget stays honest either way.",
  },
];

export default function PocketMoneyPage() {
  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Pocket Money",
            applicationCategory: "FinanceApplication",
            operatingSystem: "Web",
            url: "https://pocketmoney.bindergrail.com",
            description:
              "Free hobby budgeting app for collectors. Monthly budgets, envelope-style wallet stashes, pending holds, multi-tag transaction tracking, and a grail savings fund.",
            featureList: [
              "Monthly hobby budget with month-by-month history",
              "Wallet stashes for envelope-style category spending",
              "Pending holds that show money before it leaves",
              "Spend, return, and sale logging with up to 3 tags each",
              "Wishlist with reserved funds and one active grail",
              "Sale proceeds routed to wallet, stash, or grail fund",
              "Custom spending tags",
            ],
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: "Binder Grail", url: "https://bindergrail.com" },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      {/* Spec sheet: statement + CTA, beside the one framed screenshot */}
      <Band rule={false} rhythm="none" className="pt-(--section-y-tight) pb-(--section-y)">
        <Container width="wide" className="grid items-center gap-(--space-8) lg:grid-cols-12 lg:gap-(--grid-gap)">
          <div className="lg:col-span-6 xl:col-span-5">
            <ProductStatement />
          </div>
          <div className="lg:col-span-6 xl:col-span-6 xl:col-start-7">
            {/* {{slot:pm.screenshot.alt}} max 140 / {{slot:pm.screenshot.caption}} max 70 */}
            <AppFrame
              src="/images/pocket-money/pm-mobile-dashboard.png"
              alt="Pocket Money's dashboard on a phone: the month's remaining and spent totals, the budget bar, the wallet split into stashes, the active grail, and pending holds"
              width={600}
              height={883}
              caption="The dashboard, on a phone"
            />
          </div>
        </Container>
      </Band>

      {/* {{slot:pm.specs.h2}} max 48 */}
      <SheetSection n={1} id="pm-specs" title="What it does">
        <SpecList items={SPECS} />
      </SheetSection>

      {/* {{slot:pm.steps.h2}} max 48 */}
      <SheetSection n={2} id="pm-steps" title="How it works">
        <StepList steps={STEPS} />
      </SheetSection>

      {/* {{slot:pm.faq.h2}} max 48 / {{slot:pm.faq.cta}} max 24; faq.q/a live in FAQS (60 / 280) */}
      <SheetSection
        n={3}
        id="pm-faq"
        title="Questions collectors ask"
        aside={
          <Button href={APP_SIGNUP_URL} variant="quiet" className="text-accent-text">
            Start budgeting free
          </Button>
        }
      >
        <FaqList items={FAQS} />
      </SheetSection>
    </>
  );
}
