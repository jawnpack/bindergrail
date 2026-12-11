import Container from "@/components/ui/Container";
import ArticleIndex from "@/components/journal/ArticleIndex";
import TagFilter from "@/components/journal/TagFilter";
import type { IndexEntry } from "@/components/journal/ArticleRow";

const TAGS = ["All", "Market", "Advice"] as const;
type Tag = (typeof TAGS)[number];

// /blog body (Reader template, index): title block, then the hairline list.
// Server component: every row and link is in the HTML; TagFilter is the one
// client leaf and only toggles visibility.
export default function BlogIndex({ entries }: { entries: IndexEntry[] }) {
  const counts = Object.fromEntries(
    TAGS.map((t) => [t, t === "All" ? entries.length : entries.filter((e) => e.tag === t).length])
  ) as Record<Tag, number>;

  return (
    <div className="flex-1 pt-(--section-y-tight) pb-(--section-y)">
      <Container width="wide">
        <header className="mb-(--space-8) max-w-measure">
          {/* {{index.kicker}} max 30 */}
          <p className="mb-(--space-4) font-mono text-caps uppercase text-fg-muted">
            Binder Grail guides
          </p>
          {/* {{index.h1}} max 24 */}
          <h1 className="text-title-l text-balance text-fg">Guides</h1>
          {/* {{index.lead}} max 140 */}
          <p className="mt-(--space-5) text-lead text-pretty text-fg-muted">
            Pokémon TCG guides on sealed product, grading, print cycles and set releases.
          </p>
        </header>

        <TagFilter
          options={TAGS}
          counts={counts}
          label="Filter guides by topic"
          noun={{ one: "guide", many: "guides" }}
        >
          <ArticleIndex entries={entries} />
        </TagFilter>
      </Container>
    </div>
  );
}
