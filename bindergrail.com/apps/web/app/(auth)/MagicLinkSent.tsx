// Confirmation shown in place of the form once the link is on its way.
export default function MagicLinkSent({ email, sentAction }: { email: string; sentAction: string }) {
  return (
    <div role="status">
      <h1 className="text-title-l text-balance text-fg">Check your inbox</h1>
      <p className="mt-(--space-3) text-ui text-pretty text-fg-muted">
        We sent a magic link to <strong className="text-fg break-all">{email}</strong>.
        Click it to {sentAction}. No password needed.
      </p>
    </div>
  );
}
