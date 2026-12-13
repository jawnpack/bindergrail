import AccountSection from "./AccountSection";
import { formatMemberSince } from "./format";

// Who is signed in: email, plan tag, member-since date.
export default function AccountDetails({ email, createdAt }: { email?: string; createdAt?: string }) {
  return (
    <AccountSection id="acct-you" label="Your account">
      <p className="text-ui font-bold break-all text-fg">{email}</p>
      <div className="mt-(--space-3) flex flex-wrap items-center gap-(--space-3)">
        <span className="inline-flex min-h-6 items-center rounded-full bg-bg-band px-(--space-3) text-label text-fg">
          Free
        </span>
        {createdAt && (
          <span className="figures text-meta text-fg-muted">
            Member since {formatMemberSince(createdAt)}
          </span>
        )}
      </div>
    </AccountSection>
  );
}
