import Link from "next/link";
import { inlineLinkClass } from "@/components/ui/link";
import HubHero from "@/components/hub/HubHero";
import HubSection from "@/components/hub/HubSection";
import NumberedList from "@/components/hub/NumberedList";
import Qualifier from "@/components/hub/Qualifier";
import StatusLine from "@/components/hub/StatusLine";
import WaitlistPanel from "@/components/hub/WaitlistPanel";
import PremiumWaitlistForm from "./PremiumWaitlistForm";

// /upgrade: Index template, short form (specs/2026-12-11-revamp-c1-hub.design-spec.md).
// 00 hero with the waitlist panel (the page's one client island), 01 what's
// planned. Server page; metadata lives in layout.tsx (seo). Copy: copywriter
// deck copy/2026-12-11-revamp-copy-a.copy-deck.md.

const FEATURES = [
  {
    title: "The full Sleeper List",
    body: "Overlooked cards in every issue, with PSA population and price against the historical high.",
  },
  {
    title: "Market alerts",
    body: "Restocks and sharp price moves, sent when they happen.",
  },
  {
    title: "Every free issue, too",
    body: "All regular Common Rare issues, with the premium layer on top.",
  },
];

export default function UpgradePage() {
  return (
    <>
      <HubHero
        kicker="Common Rare · Premium"
        title="Common Rare Premium"
        status={<StatusLine term="Status" value="Not on sale yet" />}
        lead="A deeper data layer on top of the free newsletter: the full Sleeper List, PSA population and price history, and market alerts."
        aside={
          <WaitlistPanel
            label="Waitlist"
            intro="Join the free waitlist. It also adds you to the Common Rare newsletter."
            footer={
              <Qualifier>
                Already have an account?{" "}
                <Link href="/account" prefetch={false} className={inlineLinkClass}>
                  Go to your account
                </Link>
              </Qualifier>
            }
          >
            <PremiumWaitlistForm />
          </WaitlistPanel>
        }
      />

      <HubSection
        n={1}
        label="Planned"
        titleId="included"
        title="What's planned"
        full={<NumberedList cols={3} items={FEATURES} label="Planned features" />}
      />
    </>
  );
}
