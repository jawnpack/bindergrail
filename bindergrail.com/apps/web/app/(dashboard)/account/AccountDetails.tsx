import AccountSection from "./AccountSection";
import { formatMemberSince } from "./format";

// Who is signed in: email, plan tag, member-since date.
export default function AccountDetails({ email, createdAt }: { email?: string; createdAt?: string }) {
  return (
    <AccountSection id="acct-you" label="Your account">
      <p className="text-ui font-medium break-all text-fg">{email}</p>
      <div className="mt-(--space-3) flex flex-wrap items-center gap-(--space-3)">
        <span className="inline-flex min-h-6 items-center rounded-1 border border-line-strong px-(--space-2) font-mono text-caps uppercase text-fg">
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
