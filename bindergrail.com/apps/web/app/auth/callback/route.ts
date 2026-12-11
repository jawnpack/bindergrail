import { createClient } from "@/lib/supabase/server";
import { lookupBeehiivSubscription } from "@/lib/beehiiv";
import { newsletterPatchFromLookup } from "@/lib/auth-reconcile";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Reconcile the Beehiiv newsletter link by email on every login/signup.
      // The handle_new_user trigger has already created the users row.
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user?.email) {
        try {
          // Only write when Beehiiv positively answers (found or 404). Missing
          // keys, timeouts, 429s and 5xx are "unknown": leave the row untouched.
          const patch = newsletterPatchFromLookup(await lookupBeehiivSubscription(user.email));
          if (patch) {
            await supabase.from("users").update(patch).eq("id", user.id);
          }
        } catch {
          // Best-effort: never block login on a Beehiiv/DB hiccup.
        }
      }
      return NextResponse.redirect(`${origin}/account`);
    }
  }

  // On error, redirect to login
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
