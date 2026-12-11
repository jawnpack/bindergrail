import Button from "@/components/ui/Button";
import { NEWSLETTER_CADENCE, NEWSLETTER_URL } from "@/lib/site-config";

// The honest subscribe prompt: a link to the Common Rare newsletter on
// Beehiiv (commonrare.bindergrail.com), with a mono line saying where it
// goes and how often it sends. Cadence comes from lib/site-config only.
const HOST = new URL(NEWSLETTER_URL).host;

export default function SubscribeLink({
  variant = "secondary",
  className = "",
}: {
  variant?: "primary" | "secondary";
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-start gap-(--space-3) ${className}`}>
      {/* {{subscribe.button}} max 18 */}
      <Button href={NEWSLETTER_URL} variant={variant} arrow>
        Subscribe free
      </Button>
      {/* {{subscribe.helper}} max 70, must keep the host and the cadence constant */}
      <p className="font-mono text-meta text-fg-muted">
        Email from {HOST}. Free, {NEWSLETTER_CADENCE}.
      </p>
    </div>
  );
}
