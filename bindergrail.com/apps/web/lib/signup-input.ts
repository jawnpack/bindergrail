// Pure input validation for the anonymous signup routes
// (/api/subscribe, /api/waitlist). No I/O, so it is unit-tested.

export const MAX_BODY_BYTES = 2048;
const MAX_EMAIL_LENGTH = 254;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Attribution tags: lowercase letters, digits, hyphen, underscore. */
const TAG_RE = /^[a-z0-9][a-z0-9_-]{0,47}$/;

/** Trim, lowercase and validate an email. Returns null when invalid. */
export function normalizeEmail(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const email = value.trim().toLowerCase();
  if (email.length === 0 || email.length > MAX_EMAIL_LENGTH) return null;
  return EMAIL_RE.test(email) ? email : null;
}

/**
 * Validate an attribution tag (waitlist source, Beehiiv utm_source).
 * Missing or empty input yields the fallback; a present but malformed
 * value yields null so the caller can reject it.
 */
export function normalizeTag(value: unknown, fallback: string): string | null {
  if (value === undefined || value === null || value === "") return fallback;
  if (typeof value !== "string") return null;
  const tag = value.trim().toLowerCase();
  return TAG_RE.test(tag) ? tag : null;
}

/**
 * Read a JSON object body with a size cap. Returns null when the body is
 * oversized, not JSON, or not a plain object.
 */
export async function readJsonObject(
  req: Request
): Promise<Record<string, unknown> | null> {
  const declared = Number(req.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) return null;
  let text: string;
  try {
    text = await req.text();
  } catch {
    return null;
  }
  if (text.length > MAX_BODY_BYTES) return null;
  try {
    const parsed: unknown = JSON.parse(text);
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}
