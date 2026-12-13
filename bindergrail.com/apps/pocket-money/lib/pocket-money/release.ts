/**
 * Who gets the revamped app. Accounts that existed before it keep the classic
 * screens unless they have finished the new setup; everyone who signs up from
 * the release on gets the new one.
 */
export const REVAMP_SINCE = "2026-12-13T00:00:00Z";

export function usesRevamp(
  createdAt: string | null | undefined,
  onboardedAt: string | null | undefined
): boolean {
  if (onboardedAt) return true;
  if (!createdAt) return false;
  return Date.parse(createdAt) >= Date.parse(REVAMP_SINCE);
}
