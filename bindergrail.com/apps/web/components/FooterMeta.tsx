// The footer's closing row: copyright, one line, the independence disclaimer.
// Shared by the full site Footer and the account shell's MinimalFooter.
export default function FooterMeta({ className = "" }: { className?: string }) {
  return (
    <div className={`note flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-fg-muted ${className}`}>
      <p className="figures">© {new Date().getFullYear()} Binder Grail</p>
      <p>Made for collectors with other things to do.</p>
      <p className="w-full max-w-measure-card">
        Independent. Not affiliated with The Pokémon Company, PSA, or any retailer.
      </p>
    </div>
  );
}
