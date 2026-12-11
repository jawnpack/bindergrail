import Container from "@/components/ui/Container";
import Kicker from "@/components/ui/Kicker";
import { isoDate } from "@/components/journal/text";
import ArticleIndex from "@/components/journal/ArticleIndex";
import TagFilter from "@/components/journal/TagFilter";
import type { IndexEntry } from "@/components/journal/ArticleRow";

const TAGS = ["All", "Market", "Advice"] as const;
type Tag = (typeof TAGS)[number];

// /blog body (Reader template, index): graphite masthead, then the hairline list.
// Server component: every row and link is in the HTML; TagFilter is the one
// client leaf and only toggles visibility.
export default function BlogIndex({ entries }: { entries: IndexEntry[] }) {
  const counts = Object.fromEntries(
    TAGS.map((t) => [t, t === "All" ? entries.length : entries.filter((e) => e.tag === t).length])
  ) as Record<Tag, number>;

  const latest = entries[0]?.date;

  return (
    <div className="flex-1 pb-(--section-y)">
      {/* Masthead: full-bleed graphite band closed by a double ink rule, the
          Reader template's signature. Text is --fg / --fg-muted on
          --bg-band (proven). The list below sits on the plain ground. */}
      <header className="border-b-3 border-double border-fg bg-bg-band">
        <Container width="wide" className="pt-(--section-y-tight) pb-(--space-8)">
          <div className="flex flex-wrap items-start justify-between gap-x-(--space-6) gap-y-(--space-3)">
            <Kicker>Pokémon TCG · Analysis</Kicker>
            {latest ? (
              <p className="figures font-mono text-caps uppercase text-fg-muted">
                Latest <time dateTime={latest}>{isoDate(latest)}</time>
              </p>
            ) : null}
          </div>
          <div className="mt-(--space-7) grid gap-y-(--space-5) lg:grid-cols-12 lg:gap-x-(--grid-gap)">
            <h1 className="text-display text-balance text-fg lg:col-span-5">Guides</h1>
            <p className="max-w-measure-lead text-lead text-pretty text-fg-muted lg:col-span-6 lg:col-start-7 lg:self-end">
              Frameworks and data on sealed product, grading, print cycles, and set releases. You
              make the call.
            </p>
          </div>
        </Container>
      </header>

      <Container width="wide" className="pt-(--space-7)">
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
