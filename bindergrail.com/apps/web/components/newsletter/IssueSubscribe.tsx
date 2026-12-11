import Kicker from "@/components/ui/Kicker";
import RailLayout from "./RailLayout";
import SubscribeLink from "./SubscribeLink";

// End of an issue: one line and the subscribe prompt (the page's one
// primary action). Subscribing happens on the Beehiiv-hosted newsletter.
export default function IssueSubscribe() {
  return (
    <RailLayout
      railBelowLg="stack"
      rail={
        // {{issue.cta.kicker}} max 16
        <Kicker className="lg:pt-(--space-2)">Common Rare</Kicker>
      }
    >
      {/* {{issue.cta.line}} max 48 */}
      <p className="text-title-m text-balance text-fg">Get the next issue by email.</p>
      <SubscribeLink variant="primary" className="mt-(--space-6)" />
    </RailLayout>
  );
}
