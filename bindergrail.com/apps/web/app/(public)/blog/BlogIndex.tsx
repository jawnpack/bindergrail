import Container from "@/components/ui/Container";
import ArticleIndex from "@/components/journal/ArticleIndex";
import TagFilter from "@/components/journal/TagFilter";
import type { IndexEntry } from "@/components/journal/ArticleRow";

const TAGS = ["All", "Market", "Advice"] as const;
type Tag = (typeof TAGS)[number];

// /blog body: a tinted page head, then the guides as cards. Server component:
// every card and link is in the HTML; TagFilter is the one client leaf and
// only toggles visibility.
export default function BlogIndex({ entries }: { entries: IndexEntry[] }) {
  const counts = Object.fromEntries(
    TAGS.map((t) => [t, t === "All" ? entries.length : entries.filter((e) => e.tag === t).length])
  ) as Record<Tag, number>;

  return (
    <div className="flex-1 pb-(--section-y)">
      <Container width="wide" className="pt-4 md:pt-6">
        <header className="rounded-4 bg-bg-band p-6 md:p-10">
          <h1 className="text-display text-fg">Guides</h1>
          <p className="mt-3 max-w-measure-lead text-lead text-pretty text-fg-muted">
            How to judge a set, a sealed box or a grading fee on your own. Read once, use it every
            release.
          </p>
        </header>
      </Container>

      <Container width="wide" className="pt-6">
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
