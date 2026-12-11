// Visible FAQ as a hairline definition list. The page passes the same array
// it feeds to the FAQPage JSON-LD, so markup and structured data never drift.
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="border-b border-line">
      {items.map((f) => (
        <div key={f.q} className="border-t border-line py-(--space-5)">
          <dt className="text-ui font-medium text-fg">{f.q}</dt>
          <dd className="mt-(--space-2) max-w-measure text-ui text-pretty text-fg-muted">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
