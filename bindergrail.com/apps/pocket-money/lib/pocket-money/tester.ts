/**
 * Release gate for the revamp. New features show only to the user ids listed in
 * PM_TESTER_IDS (comma separated). Server-side only: the variable has no
 * NEXT_PUBLIC_ prefix, so pass the boolean result down to client components.
 *
 * Fails closed: no list, or no user, means the current app. Delete this module
 * at release.
 */
export function isTester(
  userId: string | null | undefined,
  allowlist: string | undefined = process.env.PM_TESTER_IDS
): boolean {
  if (!userId || !allowlist) return false;
  return allowlist
    .split(",")
    .some((id) => id.trim().toLowerCase() === userId.toLowerCase());
}
