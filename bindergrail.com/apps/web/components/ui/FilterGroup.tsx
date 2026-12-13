"use client";

// Topic filter: a row of pill toggle buttons (aria-pressed), 44px tall.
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
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-meta font-bold transition-[color,background-color] duration-(--motion-fast) ease-system ${
              on ? "bg-accent text-accent-fg" : "bg-surface text-fg-muted shadow-card hover:text-fg"
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}
