import AccountSection from "./AccountSection";
import NewsletterToggle from "./NewsletterToggle";

// The Common Rare opt-in: what it is, the switch, what unsubscribing means.
export default function NewsletterPreferences({ subscribed }: { subscribed: boolean }) {
  return (
    <AccountSection id="acct-news" label="Newsletter preferences">
      <p className="text-title-s text-fg">Common Rare newsletter</p>
      <p className="mt-(--space-1) mb-(--space-5) text-meta text-fg-muted">
        Our free weekly on Pokémon TCG markets and buying advice.
      </p>
      <NewsletterToggle initialSubscribed={subscribed} />
      <p className="mt-(--space-4) text-meta text-pretty text-fg-muted">
        Unsubscribing removes you from Common Rare emails but keeps your Binder Grail account
        active.
      </p>
    </AccountSection>
  );
}
