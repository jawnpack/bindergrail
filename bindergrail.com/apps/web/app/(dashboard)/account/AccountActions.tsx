import Link from "next/link";
import { quietLinkClass } from "@/components/ui/link";

// Low-emphasis exits under the settings: delete account, sign out.
export default function AccountActions() {
  return (
    <div className="mt-(--space-7) flex flex-col items-start border-t border-line pt-(--space-4)">
      <Link href="/account/delete" prefetch={false} className={quietLinkClass}>
        <span className="link-underline">Delete account</span>
      </Link>
      <form action="/auth/signout" method="POST">
        <button type="submit" className={quietLinkClass}>
          <span className="link-underline">Sign out</span>
        </button>
      </form>
    </div>
  );
}
