import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import { quietLinkClass } from "@/components/ui/link";
import SmartLink from "@/components/ui/SmartLink";
import { APP_LOGIN_URL, APP_SIGNUP_URL, PROMISES } from "./content";

// Spec sheet head: kicker, the page's one h1, lead, one primary CTA, a quiet
// sign-in exit, and the mono promise line. Placeholder strings throughout.
export default function ProductStatement() {
  return (
    <div>
      {/* {{slot:pm.hero.kicker}} max 40 */}
      <Kicker className="mb-(--space-5)">Pokémon TCG · Budget tracker</Kicker>
      {/* {{slot:pm.hero.h1}} max 48 (8 words) */}
      <h1 className="text-title-l text-balance text-fg">Collect on a budget. Not a prayer.</h1>
      {/* {{slot:pm.hero.lead}} max 160 */}
      <p className="mt-(--space-5) max-w-measure-lead text-lead text-pretty text-fg-muted">
        Set your monthly limit. Log every purchase. Know where you stand before you swipe.
      </p>

      <div className="mt-(--space-7) flex flex-wrap items-center gap-x-(--space-6) gap-y-(--space-3)">
        {/* {{slot:pm.hero.primaryButton}} max 24 */}
        <Button
          href={APP_SIGNUP_URL}
          variant="primary"
          arrow
          className="[&>span[aria-hidden]]:transition-transform [&>span[aria-hidden]]:duration-(--motion-fast) [&>span[aria-hidden]]:ease-system hover:[&>span[aria-hidden]]:translate-x-0.5"
        >
          Create your free account
        </Button>
        {/* {{slot:pm.hero.signin}} max 24 */}
        <SmartLink href={APP_LOGIN_URL} className={quietLinkClass}>
          <span className="link-underline">Already tracking? Sign in</span>
        </SmartLink>
      </div>

      {/* {{slot:pm.qualifier}} see content.ts PROMISES */}
      <ul
        aria-label="Promises"
        className="mt-(--space-4) flex flex-wrap gap-x-(--space-3) gap-y-(--space-1) font-mono text-caps uppercase text-fg-muted"
      >
        {PROMISES.map((p, i) => (
          <li key={p} className="flex items-center gap-x-(--space-3)">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
