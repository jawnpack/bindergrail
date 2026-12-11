/**
 * Single source for site-wide facts that copy and metadata repeat.
 * Change the cadence here and nowhere else; never write "twice weekly" in
 * copy until it actually happens.
 */
export const NEWSLETTER_CADENCE = "weekly" as const;
export type NewsletterCadence = typeof NEWSLETTER_CADENCE;

export const SITE_NAME = "Binder Grail" as const;
export const SITE_ORIGIN = "https://bindergrail.com" as const;
export const NEWSLETTER_NAME = "Common Rare" as const;
export const NEWSLETTER_URL = "https://commonrare.bindergrail.com" as const;
