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
        <Kicker className="lg:pt-(--space-2)">Common Rare</Kicker>
      }
    >
      <p className="text-title-m text-balance text-fg">Get the next one in your inbox.</p>
      <SubscribeLink variant="primary" className="mt-(--space-6)" />
    </RailLayout>
  );
}
