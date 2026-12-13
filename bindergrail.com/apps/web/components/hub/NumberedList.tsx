import type { ReactNode } from "react";

// A list of short points as cards. Each card: optional title, one line.
export type NumberedItem = { title?: string; body: ReactNode };

const COLS = { 1: "", 2: "md:grid-cols-2", 3: "md:grid-cols-3" } as const;

export default function NumberedList({
  items,
  cols = 1,
  label,
}: {
  items: NumberedItem[];
  cols?: keyof typeof COLS;
  label?: string;
}) {
  return (
    <ul aria-label={label} className={`grid gap-4 ${COLS[cols]}`}>
      {items.map((item, i) => (
        <li key={item.title ?? i} className="card flex flex-col gap-2 p-5 md:p-6">
          {item.title ? (
            <>
              <h3 className="text-title-s text-fg">{item.title}</h3>
              <p className="max-w-measure-card text-meta text-pretty text-fg-muted">{item.body}</p>
            </>
          ) : (
            <p className="max-w-measure-card text-ui text-pretty text-fg">{item.body}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
