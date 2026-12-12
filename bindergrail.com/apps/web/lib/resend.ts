import { surfaces } from "@/lib/brand/og-tokens";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const RESEND_FROM =
  process.env.RESEND_FROM ?? "Binder Grail <hello@bindergrail.com>";

function isConfigured() {
  return Boolean(RESEND_API_KEY);
}

async function sendEmail(to: string, subject: string, html: string) {
  if (!isConfigured()) {
    console.warn("Resend not configured, skipping email:", subject);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({ from: RESEND_FROM, to: [to], subject, html }),
  });
  if (!res.ok) {
    console.error("Resend send failed:", res.status, await res.text());
  }
}

// Email clients cannot read CSS variables, so the template inlines the hub
// surface values from the generated token module (house rule 2 exception).
const t = surfaces.hub;
const SANS =
  "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const MONO =
  "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

export async function sendWaitlistConfirmation(email: string) {
  const html = `
  <div style="font-family: ${SANS}; font-weight: 400; max-width: 520px; margin: 0 auto; padding: 32px 24px; color: ${t.fg};">
    <p style="font-family: ${MONO}; font-size: 12px; font-weight: 500; letter-spacing: 0.08em; text-transform: uppercase; color: ${t["accent-text"]}; margin: 0 0 16px;">Binder Grail</p>
    <h1 style="font-size: 24px; line-height: 1.25; font-weight: 500; margin: 0 0 16px; color: ${t.fg};">You're on the Origins waitlist.</h1>
    <p style="font-size: 15px; line-height: 1.6; color: ${t.fg};">
      Origins is the collection tracker Binder Grail is building: every card you own,
      with condition, price paid, and grading status.
    </p>
    <p style="font-size: 15px; line-height: 1.6; color: ${t.fg};">
      We'll email you when it opens.
    </p>
    <p style="font-size: 13px; line-height: 1.6; color: ${t["fg-muted"]}; margin-top: 28px; padding-top: 16px; border-top: 1px solid ${t.line};">
      In the meantime, our free newsletter Common Rare covers the Pokémon TCG market every week:
      <a href="https://commonrare.bindergrail.com" style="color: ${t["accent-text"]};">commonrare.bindergrail.com</a>
    </p>
  </div>`;
  await sendEmail(email, "You're on the Origins waitlist", html);
}
