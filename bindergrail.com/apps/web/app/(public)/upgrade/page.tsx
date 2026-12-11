import Band from "@/components/ui/Band";
import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";
import SectionNumber from "@/components/ui/SectionNumber";
import { inlineLinkClass } from "@/components/ui/link";
import Link from "next/link";
import PremiumWaitlistForm from "./PremiumWaitlistForm";

// Server page; the form is the only client island. Structure is interim
// (shell pass): the hub lane rebuilds it on the Index template.
const FEATURES = [
  {
    title: "The full Sleeper List",
    desc: "Overlooked cards each week, with PSA population and price against the historical high.",
  },
  {
    title: "Market alerts",
    desc: "Restocks and sharp price moves, sent when they happen.",
  },
  {
    title: "Every free issue, too",
    desc: "All regular Common Rare issues, with the premium layer on top.",
  },
];

export default function UpgradePage() {
  return (
    <>
      <Band rule={false} rhythm="tight">
        <Container width="content">
          <Kicker className="mb-4">Common Rare · Premium</Kicker>
          <h1 className="text-display text-fg">Common Rare Premium</h1>
          <p className="mt-4 font-mono text-caps uppercase text-fg-muted">Not on sale yet</p>
          <p className="mt-6 max-w-measure-lead text-lead text-pretty text-fg-muted">
            A deeper data layer on top of the free newsletter: the full Sleeper List, PSA population and
            price history, and market alerts.
          </p>
          <p className="mt-10 mb-4 max-w-measure-lead text-ui text-fg">
            Join the free waitlist. It also adds you to the Common Rare newsletter.
          </p>
          <PremiumWaitlistForm />
        </Container>
      </Band>

      <Band labelledBy="included" rhythm="tight" className="flex-1">
        <Container width="content">
          <h2 id="included" className="mb-8 text-title-m text-fg">
            What&apos;s planned
          </h2>
          <ol className="divide-y divide-line border-y border-line">
            {FEATURES.map((f, i) => (
              <li key={f.title} className="flex items-baseline gap-5 py-6 md:gap-8">
                <SectionNumber n={i + 1} className="w-8 shrink-0" />
                <div>
                  <p className="text-ui font-medium text-fg">{f.title}</p>
                  <p className="mt-1 max-w-measure text-meta text-fg-muted">{f.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-meta text-fg-muted">
            Already have an account?{" "}
            <Link href="/account" prefetch={false} className={inlineLinkClass}>
              Go to your account
            </Link>
          </p>
        </Container>
      </Band>
    </>
  );
}
