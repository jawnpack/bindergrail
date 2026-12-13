// Maps raw Supabase auth errors to friendly copy. Raw provider text never reaches users.
export const MAGIC_LINK_ERRORS = {
  rateLimit: "Too many links requested. Wait a minute and try again.",
  invalidEmail: "That email doesn't look right. Check it and try again.",
  network: "Couldn't reach the server. Check your connection and try again.",
  unknown: "The link didn't send. Try again in a minute.",
} as const;

export function friendlyMagicLinkError(error: { message?: string; status?: number; code?: string } | null | undefined): string {
  const text = `${error?.code ?? ""} ${error?.message ?? ""}`.toLowerCase();
  if (error?.status === 429 || /rate limit|too many|over_email_send_rate_limit|security purposes/.test(text)) {
    return MAGIC_LINK_ERRORS.rateLimit;
  }
  if (/invalid.*email|email.*invalid|validation_failed|unable to validate email|email address.*not valid/.test(text)) {
    return MAGIC_LINK_ERRORS.invalidEmail;
  }
  if (/fetch|network|failed to|timeout|timed out|offline/.test(text) || error?.status === 0) {
    return MAGIC_LINK_ERRORS.network;
  }
  return MAGIC_LINK_ERRORS.unknown;
}
