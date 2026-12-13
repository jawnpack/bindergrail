import { NextResponse } from "next/server";
import { subscribeToBeehiiv } from "@/lib/beehiiv";
import { normalizeEmail, normalizeTag, readJsonObject } from "@/lib/signup-input";

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const email = normalizeEmail(body.email);
  if (!email) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  const utmSource = normalizeTag(body.utmSource, "site");
  if (!utmSource) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // If Beehiiv isn't configured yet, succeed silently
  if (!process.env.BEEHIIV_API_KEY || !process.env.BEEHIIV_PUBLICATION_ID) {
    console.warn("Beehiiv not configured, skipping subscription");
    return NextResponse.json({ success: true });
  }

  try {
    await subscribeToBeehiiv(email, utmSource);
    return NextResponse.json({ success: true });
  } catch (err) {
    // Log the error message only: never the email or the full error object.
    console.error(
      "Subscribe error:",
      err instanceof Error ? err.message : "unknown"
    );
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}
