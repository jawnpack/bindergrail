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
// planned. Server page; metadata lives in layout.tsx (seo). Strings marked
// {{slot name (max)}} are copywriter placeholders.

// {{slot upgrade.planned x3: title (28), body (140)}}
const FEATURES = [
  {
    title: "The full Sleeper List",
    body: "Overlooked cards each week, with PSA population and price against the historical high.",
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
        kicker="Common Rare · Premium" // {{slot upgrade.hero.kicker (40)}}
        title="Common Rare Premium" // {{slot upgrade.hero.h1 (48)}}
        status={<StatusLine term="Status" value="Not on sale yet" />} // {{slot status.line (60)}}
        // {{slot upgrade.hero.lead (160)}}
        lead="A deeper data layer on top of the free newsletter: the full Sleeper List, PSA population and price history, and market alerts."
        aside={
          <WaitlistPanel
            label="Waitlist" // {{slot upgrade.panel.label (16)}}
            // {{slot upgrade.panel.intro (120)}}
            intro="Join the free waitlist. It also adds you to the Common Rare newsletter."
            footer={
              <Qualifier>
                Already have an account?{" "}
                <Link href="/account" prefetch={false} className={inlineLinkClass}>
                  Go to your account
                </Link>
                {/* {{slot upgrade.panel.account (60)}} */}
              </Qualifier>
            }
          >
            <PremiumWaitlistForm />
          </WaitlistPanel>
        }
      />

      <HubSection
        n={1}
        label="Planned" // {{slot upgrade.planned.label (16)}}
        titleId="included"
        title="What's planned" // {{slot upgrade.planned.h2 (48)}}
        full={<NumberedList cols={3} items={FEATURES} label="Planned features" />}
      />
    </>
  );
}
