import ArticleRow, { type IndexEntry } from "./ArticleRow";

// The /blog index: one card per guide, two across from lg.
export default function ArticleIndex({ entries }: { entries: IndexEntry[] }) {
  return (
    <ol className="grid gap-4 lg:grid-cols-2">
      {entries.map((e) => (
        <ArticleRow key={e.slug} post={e} />
      ))}
    </ol>
  );
}
