import type { ReactNode } from "react";
import SectionNumber from "@/components/ui/SectionNumber";

// An ordered list on the collapsed hairline grid (same rule as IndexGrid,
// but the cells are not links). Each cell: mono number, optional title-s
// h3, one line of text. Pick `cols` so the item count fills every row:
// an empty cell would show the --line ground.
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
    <ol aria-label={label} className={`grid gap-px border border-line bg-line ${COLS[cols]}`}>
      {items.map((item, i) => (
        <li key={item.title ?? i} className="flex flex-col gap-(--space-3) bg-bg p-(--space-5) md:p-(--space-6)">
          <SectionNumber n={i + 1} />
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
    </ol>
  );
}
