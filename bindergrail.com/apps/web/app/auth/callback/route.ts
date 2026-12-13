import { createClient } from "@/lib/supabase/server";
import { getIssues, lookupBeehiivSubscription, subscribeToBeehiiv } from "@/lib/beehiiv";
import {
  ISSUE_COOKIE,
  canReadIssue,
  newsletterPatchFromLookup,
  shouldSubscribeNewAccount,
} from "@/lib/auth-reconcile";
import { cookies } from "next/headers";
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
      let subscribed = false;
      if (user?.email) {
        try {
          // Only write when Beehiiv positively answers (found or 404). Missing
          // keys, timeouts, 429s and 5xx are "unknown": leave the row untouched.
          const lookup = await lookupBeehiivSubscription(user.email);
          let patch = newsletterPatchFromLookup(lookup);
          if (shouldSubscribeNewAccount(lookup, user)) {
            const id = await subscribeToBeehiiv(user.email, "signup");
            patch = { beehiiv_subscriber_id: id ?? null, newsletter_subscribed: true };
          }
          subscribed = patch?.newsletter_subscribed ?? false;
          if (patch) {
            await supabase.from("users").update(patch).eq("id", user.id);
          }
        } catch {
          // Best-effort: never block login on a Beehiiv/DB hiccup.
        }
      }
      // Someone who came to read an issue goes on to it. Only ids Beehiiv
      // lists are followed, so the cookie cannot point anywhere else.
      const cookieStore = await cookies();
      const issueId = cookieStore.get(ISSUE_COOKIE)?.value;
      if (issueId) {
        cookieStore.delete(ISSUE_COOKIE);
        const issues = await getIssues();
        const issue = issues.find((i) => i.id === issueId);
        if (issue) {
          // A locked issue goes to its own page, which offers to subscribe.
          const open = canReadIssue(subscribed, issue.id, issues[0]?.id);
          return NextResponse.redirect(
            (open && issue.url) || `${origin}/newsletter/${issue.id}`
          );
        }
      }
      return NextResponse.redirect(`${origin}/account`);
    }
  }

  // On error, redirect to login
  return NextResponse.redirect(`${origin}/login?error=auth_callback_failed`);
}
