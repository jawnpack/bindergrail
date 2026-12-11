import type { ReactNode } from "react";

// A real <table>: caption, mono caps header cells, hairline rows, tabular
// figures in numeric columns. Cells render whatever the column returns
// (a link in the title cell makes the row navigable). Columns marked
// `hideBelow` drop out on narrow screens instead of scrolling sideways.
// `head="raised"` fills the header row with --bg-raised and insets the first
// and last columns by --space-3 so text never touches the fill's edge (the
// Index table's scoreboard head).
export type Column<Row> = {
  key: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  align?: "start" | "end";
  numeric?: boolean;
  hideBelow?: "sm" | "md" | "lg";
  /** Layout only (width, wrapping): lands on the header cell and every body cell. */
  className?: string;
  /** Body cells only (type, color): never touches the mono caps header. */
  cellClassName?: string;
};

const HIDE = { sm: "hidden sm:table-cell", md: "hidden md:table-cell", lg: "hidden lg:table-cell" } as const;

export default function DataTable<Row>({
  caption,
  captionHidden = false,
  columns,
  rows,
  rowKey,
  empty,
  head = "plain",
  rowLink = false,
  className = "",
}: {
  caption: string;
  captionHidden?: boolean;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
  empty?: ReactNode;
  head?: "plain" | "raised";
  /** Rows are positioned so one link per row can stretch over it (::after). */
  rowLink?: boolean;
  className?: string;
}) {
  const raised = head === "raised";
  const inset = raised ? "first:pl-(--space-3) last:pr-(--space-3)" : "last:pr-0";
  const cellCls = (c: Column<Row>) =>
    `${c.align === "end" || c.numeric ? "text-right" : "text-left"} ${c.numeric ? "figures font-mono" : ""} ${c.hideBelow ? HIDE[c.hideBelow] : ""} ${c.className ?? ""}`;

  return (
    <table className={`w-full border-collapse text-ui ${className}`}>
      <caption
        className={
          captionHidden ? "sr-only" : "mb-4 text-left font-mono text-caps uppercase text-fg-muted"
        }
      >
        {caption}
      </caption>
      <thead>
        <tr className={`border-b border-line-strong ${raised ? "bg-bg-raised" : ""}`}>
          {columns.map((c) => (
            <th
              key={c.key}
              scope="col"
              className={`py-3 pr-4 font-mono text-caps font-medium uppercase text-fg-muted ${inset} ${cellCls(c)}`}
            >
              {c.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && empty ? (
          <tr>
            <td colSpan={columns.length} className="py-6 text-meta text-fg-muted">
              {empty}
            </td>
          </tr>
        ) : (
          rows.map((row) => (
            <tr
              key={rowKey(row)}
              className={`${rowLink ? "relative" : ""} border-b border-line transition-[background-color] duration-(--motion-fast) ease-system hover:bg-bg-raised`}
            >
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={`py-4 pr-4 align-baseline ${inset} ${cellCls(c)} ${c.cellClassName ?? ""}`}
                >
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
