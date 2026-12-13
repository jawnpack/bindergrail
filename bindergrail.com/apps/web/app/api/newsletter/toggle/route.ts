import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import {
  lookupBeehiivSubscription,
  subscribeToBeehiiv,
  unsubscribeFromBeehiiv,
} from "@/lib/beehiiv";
import { readJsonObject } from "@/lib/signup-input";

export async function POST(req: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const subscribed = (await readJsonObject(req))?.subscribed;
  if (typeof subscribed !== "boolean") {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Nothing is saved unless Beehiiv confirms it, so the account page never
  // says "Not subscribed" while email is still going out.
  let beehiivId: string | null = null;
  try {
    if (subscribed) {
      beehiivId = (await subscribeToBeehiiv(user.email, "account")) ?? null;
    } else {
      // By email, not the stored id: they may have signed up another way.
      const lookup = await lookupBeehiivSubscription(user.email);
      if (lookup.status === "unknown") throw new Error("Beehiiv lookup failed");
      if (lookup.status === "found") {
        await unsubscribeFromBeehiiv(lookup.id);
        beehiivId = lookup.id;
      }
    }
  } catch (err) {
    console.error("Newsletter toggle:", err instanceof Error ? err.message : "unknown");
    return NextResponse.json({ error: "Update failed" }, { status: 502 });
  }

  await supabase
    .from("users")
    .update({ beehiiv_subscriber_id: beehiivId, newsletter_subscribed: subscribed })
    .eq("id", user.id);

  return NextResponse.json({ success: true, subscribed });
}
