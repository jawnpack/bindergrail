"use client";

import { useState } from "react";
import FilterGroup from "@/components/ui/FilterGroup";
import type { Issue } from "@/lib/beehiiv";
import IssueGate from "./IssueGate";
import IssueLedger from "./IssueLedger";
import RailLayout from "./RailLayout";

// The archive's one island: topic filter state and the gate decision.
// Gating is unchanged from the pre-revamp archive: signed-out readers see
// the first FREE_PREVIEW_COUNT issues of the current filter, then the gate
// with the locked count and up to three faded teasers. Every issue page is
// also gated by proxy.ts and the page's own getUser() check.
const TAGS = ["All", "Market", "Advice", "News"] as const;
type Tag = (typeof TAGS)[number];
const FREE_PREVIEW_COUNT = 2;
const TEASER_COUNT = 3;

export default function IssueArchive({
  issues,
  isLoggedIn,
}: {
  issues: Issue[];
  isLoggedIn: boolean;
}) {
  const [activeTag, setActiveTag] = useState<Tag>("All");

  const filtered = activeTag === "All" ? issues : issues.filter((i) => i.tag === activeTag);
  const showGate = !isLoggedIn && filtered.length > FREE_PREVIEW_COUNT;
  const visibleBeforeGate = isLoggedIn ? filtered : filtered.slice(0, FREE_PREVIEW_COUNT);
  const lockedIssues = isLoggedIn ? [] : filtered.slice(FREE_PREVIEW_COUNT);

  return (
    <>
      <RailLayout
        className="mb-(--space-7)"
        rail={
          // {{filter.rail}} max 10 (visual label; the group's aria-label is filter.label)
          <span aria-hidden="true" className="inline-flex min-h-11 items-center font-mono text-caps uppercase text-fg-muted">
            Topic
          </span>
        }
      >
        {/* {{filter.label}} max 24 */}
        <FilterGroup
          options={TAGS}
          value={activeTag}
          onChange={setActiveTag}
          label="Filter issues by topic"
        />
      </RailLayout>

      {/* key remounts the rows on a filter change so they fade in (160ms, off under reduced motion) */}
      <IssueLedger
        key={activeTag}
        issues={visibleBeforeGate}
        // {{ledger.caption}} max 40 (screen readers only)
        caption="Common Rare issues, newest first"
        // {{ledger.empty}} max 60
        empty={`No ${activeTag} issues yet.`}
      />

      {showGate ? (
        <RailLayout className="mt-(--space-6)">
          <IssueGate
            key={activeTag}
            lockedCount={lockedIssues.length}
            teasers={lockedIssues.slice(0, TEASER_COUNT)}
          />
        </RailLayout>
      ) : null}
    </>
  );
}
