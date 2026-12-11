import ArticleRow, { type IndexEntry } from "./ArticleRow";

// The /blog index as a hairline list (Reader template). Column labels show
// at lg+ only, where the rows align into columns; they are decorative (each
// row's own meta reads on its own), so they are hidden from screen readers.
export default function ArticleIndex({ entries }: { entries: IndexEntry[] }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="hidden border-b border-line-strong px-(--space-3) pb-3 font-mono text-caps uppercase text-fg-muted lg:grid lg:grid-cols-[7rem_minmax(0,1fr)_6rem_5rem] lg:gap-x-6"
      >
        <span>Date</span>
        <span>Title</span>
        <span>Tag</span>
        <span className="text-right">Time</span>
      </div>
      <ol className="border-t border-line lg:border-t-0">
        {entries.map((e) => (
          <ArticleRow key={e.slug} post={e} />
        ))}
      </ol>
    </>
  );
}
