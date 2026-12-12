import SignUpForm from "@/components/SignUpForm";
import { NEWSLETTER_CADENCE, NEWSLETTER_NAME } from "@/lib/site-config";

// End-of-article block: says plainly that this is the newsletter signup
// (revamp decision 4). Server shell; the form is the only client leaf.
export default function NewsletterSignup() {
  return (
    <section data-print="hide" aria-labelledby="newsletter-title" className="border-t border-line pt-(--space-7)">
      <p className="mb-(--space-4) font-mono text-caps uppercase text-fg-muted">
        {NEWSLETTER_NAME} newsletter
      </p>
      <h2 id="newsletter-title" className="text-title-m text-balance text-fg">
        The newsletter behind these guides.
      </h2>
      <p className="mt-(--space-4) text-ui text-pretty text-fg-muted">
        {NEWSLETTER_NAME}, free and {NEWSLETTER_CADENCE}: market moves and a plain take on every new
        Pokémon TCG product. Unsubscribe anytime.
      </p>
      <div className="mt-(--space-6)">
        <SignUpForm />
      </div>
    </section>
  );
}
