"use client";

import { useState } from "react";
import FilterGroup from "@/components/ui/FilterGroup";
import type { Issue } from "@/lib/beehiiv";
import IssueGate from "./IssueGate";
import IssueLedger from "./IssueLedger";

// The archive's one island: topic filter state and the gate decision.
// Signed-in readers without the newsletter see every title, open the newest.
// Gating is unchanged from the pre-revamp archive: signed-out readers see
// the first FREE_PREVIEW_COUNT issues of the current filter, then the gate
// with the locked count and up to three faded teasers. Every issue page is
// also gated by proxy.ts and the page's own getUser() check.
const TAGS = ["All", "Market", "Advice", "News"] as const;
type Tag = (typeof TAGS)[number];
const FREE_PREVIEW_COUNT = 2;
const TEASER_COUNT = 3;

export type Access = "guest" | "reader" | "subscriber";

export default function IssueArchive({
  issues,
  access,
}: {
  issues: Issue[];
  access: Access;
}) {
  const isLoggedIn = access !== "guest";
  const [activeTag, setActiveTag] = useState<Tag>("All");

  const filtered = activeTag === "All" ? issues : issues.filter((i) => i.tag === activeTag);
  const showGate = !isLoggedIn && filtered.length > FREE_PREVIEW_COUNT;
  const visibleBeforeGate = isLoggedIn ? filtered : filtered.slice(0, FREE_PREVIEW_COUNT);
  const lockedIssues = isLoggedIn ? [] : filtered.slice(FREE_PREVIEW_COUNT);

  return (
    <>
      <FilterGroup
        options={TAGS}
        value={activeTag}
        onChange={setActiveTag}
        label="Filter issues by topic"
        className="mb-5"
      />

      {/* key remounts the rows on a filter change so they fade in (160ms, off under reduced motion) */}
      <IssueLedger
        key={activeTag}
        issues={visibleBeforeGate}
        caption="Common Rare issues, newest first"
        access={access}
        newestId={issues[0]?.id}
        empty={`No ${activeTag} issues yet.`}
      />

      {showGate ? (
        <div className="mt-6">
          <IssueGate
            key={activeTag}
            lockedCount={lockedIssues.length}
            teasers={lockedIssues.slice(0, TEASER_COUNT)}
          />
        </div>
      ) : null}
    </>
  );
}
