import type { BeehiivLookup } from "./beehiiv.ts";

/** Columns of public.users that mirror Beehiiv state. */
export type NewsletterPatch = {
  beehiiv_subscriber_id: string | null;
  newsletter_subscribed: boolean;
};

/**
 * Decide what to write to public.users after a Beehiiv lookup on login.
 * Returns null (write nothing) unless Beehiiv gave a positive answer, so a
 * missing key, outage or rate limit can never flip a subscriber to false.
 */
export function newsletterPatchFromLookup(lookup: BeehiivLookup): NewsletterPatch | null {
  switch (lookup.status) {
    case "found":
      return { beehiiv_subscriber_id: lookup.id, newsletter_subscribed: lookup.active };
    case "not_found":
      return { beehiiv_subscriber_id: null, newsletter_subscribed: false };
    case "unknown":
      return null;
  }
}
