import Button from "@/components/ui/Button";
import Kicker from "@/components/ui/Kicker";
import { quietLinkClass } from "@/components/ui/link";
import SmartLink from "@/components/ui/SmartLink";
import { APP_LOGIN_URL, APP_SIGNUP_URL, PROMISES } from "./content";

// Page head: section name, the page's one h1, lead, one primary CTA, a quiet
// sign-in exit, and the promises as a note.
export default function ProductStatement() {
  return (
    <div>
      <Kicker className="mb-4">Pocket Money</Kicker>
      <h1 className="text-display text-balance text-fg">Know what you can spend.</h1>
      <p className="mt-5 max-w-measure-lead text-lead text-pretty text-fg-muted">
        A free budget for your card money. Log a purchase in seconds, see what is coming up, and
        save for your grail without a spreadsheet.
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href={APP_SIGNUP_URL} variant="primary" arrow>
          Start tracking free
        </Button>
        <SmartLink href={APP_LOGIN_URL} className={quietLinkClass}>
          <span className="link-underline">Returning? Sign in</span>
        </SmartLink>
      </div>

      <p className="note mt-4 text-fg-muted">{PROMISES.join(". ")}.</p>
    </div>
  );
}
