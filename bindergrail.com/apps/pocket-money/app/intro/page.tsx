import type { Metadata } from "next";
import { notFound } from "next/navigation";
import IntroPlayer from "@/components/v2/IntroPlayer";
import Shell from "@/components/v2/Shell";
import { createServerClient } from "@/lib/supabase/server";
import { isRevampPublic } from "@/lib/pocket-money/release";
import { isTester } from "@/lib/pocket-money/tester";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "What it does", robots: { index: false } };

export default async function IntroPage() {
  // Public once released. Until then only a signed-in tester can preview it.
  if (!isRevampPublic()) {
    const supabase = await createServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!isTester(user?.id)) notFound();
  }

  return (
    <Shell className="v2-flat">
      <IntroPlayer />
    </Shell>
  );
}
