/**
 * Turns on the logged-out parts of the revamp (intro animation at "/", new
 * setup steps after sign-up). Off unless PM_REVAMP_PUBLIC is exactly "true".
 * Do not set it yet: the app pages are still gated by tester.ts, so a new
 * sign-up would finish setup and land on the old screens.
 * Delete at release, with tester.ts.
 */
export function isRevampPublic(flag: string | undefined = process.env.PM_REVAMP_PUBLIC): boolean {
  return flag === "true";
}
