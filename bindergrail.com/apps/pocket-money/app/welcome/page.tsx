import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Shell from "@/components/v2/Shell";
import WelcomeWizard from "@/components/v2/WelcomeWizard";
import { createServerClient } from "@/lib/supabase/server";
import {
  getActiveGrail,
  getAllBudgets,
  getUserSettings,
} from "@/lib/pocket-money/queries";
import { isRevampPublic } from "@/lib/pocket-money/release";
import { isTester } from "@/lib/pocket-money/tester";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Set up", robots: { index: false } };

export default async function WelcomePage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");
  if (!isRevampPublic() && !isTester(user.id)) notFound();

  // Accounts confirmed by email never got a profile row: sign-up had no session
  // to write it with. Create it here from what they typed.
  const { data: profile } = await supabase
    .from("users")
    .select("currency")
    .eq("id", user.id)
    .maybeSingle();
  if (!profile) {
    await supabase.from("users").insert({
      id: user.id,
      email: user.email ?? "",
      display_name: (user.user_metadata.display_name as string | undefined) ?? null,
      currency: (user.user_metadata.currency as string | undefined) ?? "USD",
    });
  }

  const [settings, budgets, grail] = await Promise.all([
    getUserSettings(supabase, user.id),
    getAllBudgets(supabase, user.id),
    getActiveGrail(supabase, user.id),
  ]);
  const latest = [...budgets].sort((a, b) => b.year - a.year || b.month - a.month)[0];

  return (
    <Shell className="v2-flat">
      <WelcomeWizard
        userId={user.id}
        currency={latest?.currency ?? (user.user_metadata.currency as string | undefined) ?? "USD"}
        budget={latest?.budget_amount ?? null}
        cash={Number(settings.cash_reserve)}
        grailName={grail?.name ?? null}
      />
    </Shell>
  );
}
