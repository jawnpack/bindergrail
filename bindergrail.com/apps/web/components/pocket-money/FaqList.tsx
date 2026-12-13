// Visible FAQ, one card per question. The page passes the same array it feeds
// to the FAQPage JSON-LD, so markup and structured data never drift.
export default function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <dl className="grid gap-2.5">
      {items.map((f) => (
        <div key={f.q} className="card p-5">
          <dt className="text-ui font-extrabold text-fg">{f.q}</dt>
          <dd className="mt-2 max-w-measure text-ui text-pretty text-fg-muted">{f.a}</dd>
        </div>
      ))}
    </dl>
  );
}
