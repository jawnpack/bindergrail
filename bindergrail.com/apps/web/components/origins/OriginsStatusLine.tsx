// Single focus template, part 3: one mono line that says plainly what this
// page is (a waitlist for an app in development). Label in --fg, facts in
// --fg-muted, a --line-band hairline above (it sits on the ochre band). Each fact carries its trailing separator and
// never breaks inside, so a wrap at 375 never starts a line with "/".
export default function OriginsStatusLine({ label, facts }: { label: string; facts: string[] }) {
  return (
    <p className="flex flex-wrap gap-x-(--space-3) gap-y-(--space-2) border-t border-line-band pt-(--space-4) font-mono text-caps uppercase text-fg-muted">
      <span className="text-fg">{label}</span>
      {facts.map((fact, i) => (
        <span key={fact} className="whitespace-nowrap">
          {fact}
          {i < facts.length - 1 ? (
            <span aria-hidden="true" className="ml-(--space-3)">
              /
            </span>
          ) : null}
        </span>
      ))}
    </p>
  );
}
