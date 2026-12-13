import type { createClient } from "@/lib/supabase/server";
import { lookupBeehiivSubscription } from "@/lib/beehiiv";
import { isSubscribed, newsletterPatchFromLookup } from "@/lib/auth-reconcile";

/**
 * Whether a signed-in user gets the newsletter right now. Asks Beehiiv, so an
 * unsubscribe made from an email counts, and keeps public.users in step.
 */
export async function readSubscription(
  supabase: Awaited<ReturnType<typeof createClient>>,
  user: { id: string; email?: string }
): Promise<boolean> {
  const [lookup, { data: profile }] = await Promise.all([
    user.email
      ? lookupBeehiivSubscription(user.email)
      : Promise.resolve({ status: "unknown" } as const),
    supabase.from("users").select("newsletter_subscribed").eq("id", user.id).single(),
  ]);
  const stored = Boolean(profile?.newsletter_subscribed);

  const patch = newsletterPatchFromLookup(lookup);
  if (patch && patch.newsletter_subscribed !== stored) {
    await supabase.from("users").update(patch).eq("id", user.id);
  }
  return isSubscribed(lookup, stored);
}
