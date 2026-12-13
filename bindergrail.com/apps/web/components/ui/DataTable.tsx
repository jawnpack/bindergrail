import type { ReactNode } from "react";

// A real <table> inside a card: caption, header cells, soft row dividers,
// tabular figures in numeric columns. Cells render whatever the column returns
// (a link in the title cell makes the row navigable). Columns marked
// `hideBelow` drop out on narrow screens instead of scrolling sideways.
export type Column<Row> = {
  key: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  align?: "start" | "end";
  numeric?: boolean;
  hideBelow?: "sm" | "md" | "lg";
  /** Layout only (width, wrapping): lands on the header cell and every body cell. */
  className?: string;
  /** Body cells only (type, color): never touches the header. */
  cellClassName?: string;
};

const HIDE = { sm: "hidden sm:table-cell", md: "hidden md:table-cell", lg: "hidden lg:table-cell" } as const;

export default function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
}: {
  caption: string;
  columns: Column<Row>[];
  rows: Row[];
  rowKey: (row: Row) => string;
}) {
  const cellCls = (c: Column<Row>) =>
    `${c.align === "end" || c.numeric ? "text-right" : "text-left"} ${c.numeric ? "figures" : ""} ${c.hideBelow ? HIDE[c.hideBelow] : ""} ${c.className ?? ""}`;

  return (
    <div className="card overflow-hidden">
      <table className="w-full border-collapse text-ui">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-bg-raised">
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                className={`py-3 pr-4 text-label text-fg-muted first:pl-5 last:pr-5 ${cellCls(c)}`}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-t border-line">
              {columns.map((c) => (
                <td
                  key={c.key}
                  className={`py-4 pr-4 align-middle first:pl-5 last:pr-5 ${cellCls(c)} ${c.cellClassName ?? ""}`}
                >
                  {c.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
