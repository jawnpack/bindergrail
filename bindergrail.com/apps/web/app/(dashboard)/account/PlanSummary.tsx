import Button from "@/components/ui/Button";
import AccountSection from "./AccountSection";

// The current plan and the one primary action on the page: the premium waitlist.
export default function PlanSummary() {
  return (
    <AccountSection id="acct-plan" label="Your plan">
      <p className="text-title-s text-fg">Free</p>
      <p className="mt-(--space-1) mb-(--space-5) text-meta text-pretty text-fg-muted">
        Common Rare Premium is not on sale yet. Join the waitlist to hear when it opens.
      </p>
      <Button href="/upgrade" variant="primary">
        Join the waitlist
      </Button>
    </AccountSection>
  );
}
