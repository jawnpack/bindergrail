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
import { usesRevamp } from "@/lib/pocket-money/release";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Set up", robots: { index: false } };

export default async function WelcomePage() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const [settings, budgets, grail] = await Promise.all([
    getUserSettings(supabase, user.id),
    getAllBudgets(supabase, user.id),
    getActiveGrail(supabase, user.id),
  ]);
  // Classic accounts don't get the new setup.
  if (!usesRevamp(user.created_at, settings.onboarded_at)) notFound();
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
