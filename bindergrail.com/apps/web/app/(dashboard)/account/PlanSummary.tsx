import Button from "@/components/ui/Button";
import AccountSection from "./AccountSection";

// The current plan and the one primary action on the page: upgrade.
export default function PlanSummary() {
  return (
    <AccountSection id="acct-plan" label="Your plan">
      <p className="text-title-s text-fg">Free</p>
      <p className="mt-(--space-1) mb-(--space-5) text-meta text-pretty text-fg-muted">
        Upgrade to Common Rare Premium for exclusive sleeper card coverage and market alerts.
      </p>
      <Button href="/upgrade" variant="primary">
        Upgrade to premium
      </Button>
    </AccountSection>
  );
}
