import Button from "@/components/ui/Button";
import { NEWSLETTER_URL } from "@/lib/site-config";
import RailLayout from "./RailLayout";

// Shown when the issue list is empty: Beehiiv returned nothing, failed, or
// is not configured. It must not claim nothing was ever published, and it
// points to the newsletter's own site, where every issue lives.
export default function ArchiveEmpty() {
  return (
    <RailLayout>
      <div className="border-t border-line-strong pt-(--space-6)">
        <h2 className="text-title-s text-fg">The archive didn’t load.</h2>
        <p className="mt-(--space-2) max-w-measure-lead text-meta text-pretty text-fg-muted">
          Every issue is still on the Common Rare site.
        </p>
        <Button href={NEWSLETTER_URL} variant="quiet" className="mt-(--space-4) text-accent-text">
          Read on Common Rare
        </Button>
      </div>
    </RailLayout>
  );
}
