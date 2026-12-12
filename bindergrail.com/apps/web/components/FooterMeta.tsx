// The footer's closing meta row: copyright, one line, the independence
// disclaimer. Shared by the full site Footer and the account shell's
// MinimalFooter. Strings are copy slots (footer.tagline 60, footer.disclaimer 110).
export default function FooterMeta({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-between gap-4 font-mono text-meta text-fg-muted ${className}`}>
      <p className="figures">© {new Date().getFullYear()} Binder Grail</p>
      <p>Pokémon TCG tools and market analysis for frugal collectors.</p>
      <p className="w-full max-w-measure-card">
        Independent. Not affiliated with The Pokémon Company, PSA, or any retailer.
      </p>
    </div>
  );
}
