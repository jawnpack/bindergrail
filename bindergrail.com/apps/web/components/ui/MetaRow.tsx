// One mono line of metadata under a title: date, reading time, tag, issue
// number. Items with `dateTime` render as <time>. Separators are spacing,
// not glyphs.
export type Meta = { value: string; dateTime?: string; label?: string };

export default function MetaRow({ items, className = "" }: { items: Meta[]; className?: string }) {
  return (
    <p className={`figures flex flex-wrap gap-x-5 gap-y-1 font-mono text-meta text-fg-muted ${className}`}>
      {items.map((m) => (
        <span key={m.label ?? m.value}>
          {m.label ? <span className="sr-only">{m.label}: </span> : null}
          {m.dateTime ? <time dateTime={m.dateTime}>{m.value}</time> : m.value}
        </span>
      ))}
    </p>
  );
}
