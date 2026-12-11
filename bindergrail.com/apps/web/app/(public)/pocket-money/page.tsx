import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";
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

export const metadata: Metadata = pageMetadata({
  title: "Pocket Money: a free hobby budget app with wallet stashes",
  description:
    "A free budget app for Pokémon TCG and other hobby money: monthly limits, wallet stashes, pending holds, and a grail fund. No bank linking, ever. No ads.",
  path: "/pocket-money",
  og: { variant: "pocket-money" },
  socialDescription:
    "Set a monthly budget, split cash into stashes, track holds, and save for your grail. Free, no bank linking.",
});

const FAQS = [
  {
    q: "Is Pocket Money free?",
    a: "Yes. Free forever, with no ads. Pocket Money signs in with an email and a password, separate from the email link that signs you in on bindergrail.com.",
  },
  {
    q: "Does it connect to my bank?",
    a: "No, and it never will. You log each entry yourself, which takes seconds and keeps your bank accounts out of it. Nothing to link, nothing to leak.",
  },
  {
    q: "Is it only for Pokémon cards?",
    a: "No. A collector built it for hobby money of every kind. Stashes and custom tags work as well for sneakers, gaming, vinyl, or whatever you collect.",
  },
  {
    q: "What are wallet stashes?",
    a: "Stashes are envelope budgeting for your hobby cash. Split your wallet into pots like a sneaker fund or a TCG fund, spend from a stash without touching your monthly budget, and see every balance update as you go.",
  },
  {
    q: "Can I track sneaker and trading card spending separately?",
    a: "That is what Pocket Money is for. Give each hobby its own stash, tag every purchase with up to 3 tags, and see per-stash balances and pending holds at a glance.",
  },
  {
    q: "What is a grail fund?",
    a: "Your grail is the one big item you are chasing. Reserve sale money or wallet cash toward it, watch the progress bar fill, and get a gold celebration when it is funded.",
  },
  {
    q: "Does money from sales go back into my budget?",
    a: "You decide. When you log a sale, the proceeds can go to your pocket or any stash, or be reserved for a wishlist item. Your monthly budget stays honest either way.",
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
            <AppFrame
              src="/images/pocket-money/pm-mobile-dashboard.png"
              alt="Pocket Money dashboard on a phone: remaining and spent totals, budget bar, wallet stashes, the active grail, and pending holds"
              width={600}
              height={883}
              caption="The dashboard, on a phone"
            />
          </div>
        </Container>
      </Band>

      <SheetSection n={1} id="pm-specs" title="What it does">
        <SpecList items={SPECS} />
      </SheetSection>

      <SheetSection n={2} id="pm-steps" title="How it works">
        <StepList steps={STEPS} />
      </SheetSection>

      {/* FAQS feeds both this list and the FAQPage JSON-LD: edit them together. */}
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
