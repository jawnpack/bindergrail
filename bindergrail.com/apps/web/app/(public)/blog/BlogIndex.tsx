"use client";

import { useState, useMemo, type ReactNode } from "react";
import type { PostMeta } from "@/lib/posts";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import FilterGroup from "@/components/ui/FilterGroup";

const TAGS = ["All", "Market", "Advice"] as const;

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogIndex({ posts, banner }: { posts: PostMeta[]; banner?: ReactNode }) {
  const [activeTag, setActiveTag] = useState<(typeof TAGS)[number]>("All");

  const filtered = useMemo(
    () => (activeTag === "All" ? posts : posts.filter((p) => p.tag === activeTag)),
    [posts, activeTag]
  );

  return (
    <div className="flex-1 bg-bg pt-(--section-y-tight) pb-(--section-y)">
      <Container width="content">
        <h1 className="mb-8 text-title-l text-fg">All posts</h1>

        <FilterGroup
          options={TAGS}
          value={activeTag}
          onChange={setActiveTag}
          label="Filter posts by topic"
          className="mb-10"
        />

        {banner && <div className="mb-8">{banner}</div>}

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((post) => (
            <li key={post.slug}>
              <Card href={`/blog/${post.slug}`} className="flex h-full flex-col p-6">
                <span className="mb-3 flex items-center gap-4">
                  <span
                    className={`font-mono text-caps uppercase ${post.tag === "Market" ? "text-accent-text" : "text-fg-muted"}`}
                  >
                    {post.tag}
                  </span>
                  <time dateTime={post.date} className="figures text-meta text-fg-muted">
                    {formatDate(post.date)}
                  </time>
                </span>
                <h2 className="text-title-s text-balance text-fg">
                  <span className="link-underline">{post.title}</span>
                </h2>
                <p className="mt-3 max-w-measure-card text-meta text-pretty text-fg-muted">
                  {post.description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
