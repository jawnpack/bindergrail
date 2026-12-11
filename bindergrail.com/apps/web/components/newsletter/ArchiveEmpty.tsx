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
        {/* {{empty.title}} max 40 */}
        <h2 className="text-title-s text-fg">The archive didn’t load.</h2>
        {/* {{empty.body}} max 120 */}
        <p className="mt-(--space-2) max-w-measure-lead text-meta text-pretty text-fg-muted">
          Recent issues are on the Common Rare site.
        </p>
        {/* {{empty.action}} max 24 */}
        <Button href={NEWSLETTER_URL} variant="quiet" className="mt-(--space-4) text-accent-text">
          Read on Common Rare
        </Button>
      </div>
    </RailLayout>
  );
}
