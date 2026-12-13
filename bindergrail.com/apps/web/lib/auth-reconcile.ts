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

/** The cookie that remembers which issue to open after the magic link. */
export const ISSUE_COOKIE = "bg_issue";

/**
 * A new account joins Common Rare (the sign-in pages say so). Only on the
 * first sign-in, and only when Beehiiv positively has no record of the email,
 * so someone who unsubscribed is never added back.
 */
export function shouldSubscribeNewAccount(
  lookup: BeehiivLookup,
  user: { email_confirmed_at?: string; last_sign_in_at?: string }
): boolean {
  if (lookup.status !== "not_found") return false;
  const confirmed = Date.parse(user.email_confirmed_at ?? "");
  const signedIn = Date.parse(user.last_sign_in_at ?? "");
  // The first magic link confirms the email as it signs in (links last an hour).
  return Math.abs(signedIn - confirmed) <= 60 * 60 * 1000;
}

/** Beehiiv's answer wins; the stored flag only covers an outage. */
export function isSubscribed(lookup: BeehiivLookup, stored: boolean): boolean {
  if (lookup.status === "unknown") return stored;
  return lookup.status === "found" && lookup.active;
}

/** Every account reads the newest issue; subscribers read them all. */
export function canReadIssue(subscribed: boolean, issueId: string, newestId?: string): boolean {
  return subscribed || issueId === newestId;
}
