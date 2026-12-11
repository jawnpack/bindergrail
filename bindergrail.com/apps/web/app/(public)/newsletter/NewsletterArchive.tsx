"use client";

import { useState, useMemo } from "react";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FilterGroup from "@/components/ui/FilterGroup";
import type { Issue } from "@/lib/beehiiv";

const TAGS = ["All", "Market", "Advice", "News"] as const;
const FREE_PREVIEW_COUNT = 2;

function formatDate(unix: number) {
  return new Date(unix * 1000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function Tag({ tag }: { tag: Issue["tag"] }) {
  const tone = tag === "Market" ? "text-accent-text" : "text-fg-muted";
  return <span className={`font-mono text-caps uppercase ${tone}`}>{tag}</span>;
}

function IssueCard({ issue, locked }: { issue: Issue; locked: boolean }) {
  const inner = (
    <>
      <span
        aria-hidden="true"
        className="figures flex w-16 shrink-0 items-center justify-center bg-bg text-title-m text-fg-muted"
      >
        {issue.number < 10 ? `0${issue.number}` : issue.number}
      </span>
      <span className="block flex-1 px-5 py-4">
        <span className="mb-2 flex items-center gap-4">
          <Tag tag={issue.tag} />
          <time className="figures text-meta text-fg-muted">{formatDate(issue.date)}</time>
        </span>
        <span className="block text-title-s text-balance text-fg">
          <span className={locked ? "" : "link-underline"}>{issue.title}</span>
        </span>
        {issue.subtitle && (
          <span className="mt-1 line-clamp-2 block max-w-measure-card text-meta text-fg-muted">
            {issue.subtitle}
          </span>
        )}
      </span>
    </>
  );

  if (locked) {
    return (
      <div aria-hidden="true" inert className="fade-out flex overflow-hidden rounded-2 border border-line bg-bg-raised blur-xs select-none">
        {inner}
      </div>
    );
  }
  return (
    <Card href={`/newsletter/${issue.id}`} className="flex overflow-hidden">
      {inner}
    </Card>
  );
}

function GateCard({ lockedCount }: { lockedCount: number }) {
  return (
    <div className="rounded-2 border border-accent bg-bg-raised p-8 text-center">
      <div className="mb-5 flex justify-center">
        <div className="flex size-10 items-center justify-center rounded-full bg-bg text-fg">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <rect x="3" y="7" width="10" height="8" rx="1.5" fill="currentColor" />
            <path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      </div>
      <h3 className="mb-2 text-title-s text-fg">
        {lockedCount} more in the archive
      </h3>
      <p className="mx-auto mb-7 max-w-measure-lead text-meta text-fg-muted">
        Create a free Binder Grail account to read every issue. No payment needed.
      </p>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button href="/signup" variant="primary">
          Create free account
        </Button>
        <Button href="/login" variant="quiet" className="text-fg">
          Sign in
        </Button>
      </div>
    </div>
  );
}

export default function NewsletterArchive({
  issues,
  isLoggedIn,
}: {
  issues: Issue[];
  isLoggedIn: boolean;
}) {
  const [activeTag, setActiveTag] = useState<(typeof TAGS)[number]>("All");

  const filtered = useMemo(
    () => (activeTag === "All" ? issues : issues.filter((i) => i.tag === activeTag)),
    [issues, activeTag]
  );

  const showGate = !isLoggedIn && filtered.length > FREE_PREVIEW_COUNT;
  const visibleBeforeGate = isLoggedIn ? filtered : filtered.slice(0, FREE_PREVIEW_COUNT);
  const lockedIssues = isLoggedIn ? [] : filtered.slice(FREE_PREVIEW_COUNT);

  if (issues.length === 0) {
    return (
      <div className="flex-1 bg-bg py-(--section-y-tight)">
        <Container width="content">
          <p className="text-ui text-fg-muted">No issues to show right now. Check back soon.</p>
        </Container>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-bg pt-10 pb-(--section-y)">
      <Container width="content">
        <FilterGroup
          options={TAGS}
          value={activeTag}
          onChange={setActiveTag}
          label="Filter issues by topic"
          className="mb-8"
        />

        <div className="flex flex-col gap-3">
          {visibleBeforeGate.map((issue) => (
            <IssueCard key={issue.id} issue={issue} locked={false} />
          ))}
          {showGate && <GateCard lockedCount={lockedIssues.length} />}
          {/* Blurred locked issues (decorative, behind the gate) */}
          {showGate &&
            lockedIssues.slice(0, 3).map((issue) => <IssueCard key={issue.id} issue={issue} locked />)}
        </div>
      </Container>
    </div>
  );
}
