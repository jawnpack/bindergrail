"use client";

// Topic filter: a row of toggle buttons (aria-pressed), 44px tall, mono caps.
// Pressed: --accent-text on --accent-tint (>= 6.82:1) with an --accent edge.
export default function FilterGroup<T extends string>({
  options,
  value,
  onChange,
  label,
  className = "",
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
  className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((t) => {
        const on = value === t;
        return (
          <button
            key={t}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(t)}
            className={`inline-flex min-h-11 items-center rounded-2 border px-4 font-mono text-caps uppercase transition-[border-color,color,background-color] duration-(--motion-fast) ease-system ${
              on
                ? "border-accent bg-accent-tint text-accent-text"
                : "border-line text-fg-muted hover:border-line-strong hover:text-fg"
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}
