import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { subscribeToBeehiiv } from "@/lib/beehiiv";
import { sendWaitlistConfirmation } from "@/lib/resend";
import { normalizeEmail, normalizeTag, readJsonObject } from "@/lib/signup-input";

export async function POST(req: Request) {
  const body = await readJsonObject(req);
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = normalizeEmail(body.email);
  if (!email) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const source = normalizeTag(body.source, "origins");
  const flag = body.optedIntoNewsletter;
  if (!source || (flag !== undefined && typeof flag !== "boolean")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const optedIntoNewsletter = flag === true;

  // Every submission writes a waitlist row. This is the owned contact list;
  // Beehiiv is only touched on explicit opt-in below.
  const supabase = await createClient();
  const { error: insertError } = await supabase.from("waitlist").insert({
    email,
    source,
    opted_into_newsletter: optedIntoNewsletter,
  });

  let alreadyOnList = false;
  if (insertError) {
    // 23505 = unique violation: already on the list, treat as success
    if (insertError.code === "23505") {
      alreadyOnList = true;
    } else {
      console.error("Waitlist insert failed:", insertError.code, insertError.message);
      return NextResponse.json(
        { error: "Failed to join waitlist" },
        { status: 500 }
      );
    }
  }

  // Explicit opt-in only: push to Beehiiv with the source tag
  if (optedIntoNewsletter && !alreadyOnList) {
    try {
      await subscribeToBeehiiv(email, `${source}-waitlist`);
    } catch (err) {
      // Waitlist row is saved; newsletter subscription is best-effort
      console.error("Beehiiv subscribe failed:", err instanceof Error ? err.message : "unknown");
    }
  }

  // Confirmation via Resend, best-effort
  if (!alreadyOnList) {
    try {
      await sendWaitlistConfirmation(email);
    } catch (err) {
      console.error("Waitlist confirmation email failed:", err instanceof Error ? err.message : "unknown");
    }
  }

  return NextResponse.json({ success: true, alreadyOnList });
}
