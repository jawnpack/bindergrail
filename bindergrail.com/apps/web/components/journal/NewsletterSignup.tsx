import SignUpForm from "@/components/SignUpForm";
import { NEWSLETTER_CADENCE, NEWSLETTER_NAME } from "@/lib/site-config";

// End-of-article block: says plainly that this is the newsletter signup
// (revamp decision 4). Server shell; the form is the only client leaf.
export default function NewsletterSignup() {
  return (
    <section aria-labelledby="newsletter-title" className="border-t border-line pt-(--space-7)">
      {/* {{article.cta.kicker}} max 30 */}
      <p className="mb-(--space-4) font-mono text-caps uppercase text-fg-muted">
        {NEWSLETTER_NAME} newsletter
      </p>
      <h2 id="newsletter-title" className="text-title-m text-balance text-fg">
        {/* {{article.cta.title}} max 48 */}
        Get the next guide in your inbox.
      </h2>
      <p className="mt-(--space-4) text-ui text-pretty text-fg-muted">
        {/* {{article.cta.lead}} max 120; cadence comes from NEWSLETTER_CADENCE */}
        {NEWSLETTER_NAME} is the free {NEWSLETTER_CADENCE} newsletter behind these guides.
        Unsubscribe anytime.
      </p>
      <div className="mt-(--space-6)">
        <SignUpForm />
      </div>
    </section>
  );
}
