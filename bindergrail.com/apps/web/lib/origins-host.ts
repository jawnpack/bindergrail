/**
 * origins.bindergrail.com serves the Origins landing page from this app.
 * Only page navigations are rewritten. API and auth routes must reach their
 * own handlers, otherwise the waitlist form on the subdomain posts to
 * /api/waitlist and gets the HTML page back.
 */
export function shouldRewriteToOrigins(hostname: string, pathname: string): boolean {
  if (!hostname.startsWith("origins.")) return false;
  if (pathname === "/api" || pathname.startsWith("/api/")) return false;
  if (pathname === "/auth" || pathname.startsWith("/auth/")) return false;
  return true;
}
