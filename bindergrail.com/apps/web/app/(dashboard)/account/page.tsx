import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AccountDetails from "./AccountDetails";
import NewsletterPreferences from "./NewsletterPreferences";
import PlanSummary from "./PlanSummary";
import AccountActions from "./AccountActions";
import type { Metadata } from "next";

// Private page: robots noindex comes from the route group layout.
export const metadata: Metadata = { title: "Account" };

// Loads the signed-in user and their profile, then composes the settings.
export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // newsletter_subscribed reflects a real Beehiiv opt-in (reconciled at
  // login), so it defaults false when unknown.
  const { data: profile } = await supabase
    .from("users")
    .select("newsletter_subscribed")
    .eq("id", user.id)
    .single();

  return (
    <>
      <h1 className="mb-(--space-7) text-title-l text-balance text-fg">Account</h1>
      <div className="flex flex-col gap-(--space-7)">
        <AccountDetails email={user.email} createdAt={user.created_at} />
        <NewsletterPreferences subscribed={profile?.newsletter_subscribed ?? false} />
        <PlanSummary />
      </div>
      <AccountActions />
    </>
  );
}
