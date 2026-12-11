import Link from "next/link";
import { quietLinkClass, inlineLinkClass } from "@/components/ui/link";

export default function DeleteAccountPage() {
  return (
    <>
      <h1 className="text-title-l text-balance text-fg">Delete account</h1>
      <p className="mt-(--space-3) mb-(--space-7) text-ui text-pretty text-fg-muted">
        Account deletion is coming soon. In the meantime, email us at{" "}
        <a href="mailto:hello@bindergrail.com" className={inlineLinkClass}>
          hello@bindergrail.com
        </a>{" "}
        and we&apos;ll take care of it promptly.
      </p>
      <Link href="/account" prefetch={false} className={quietLinkClass}>
        <span aria-hidden="true">←</span> <span className="link-underline">Back to account</span>
      </Link>
    </>
  );
}
