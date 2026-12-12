"use client";

import { useEffect, useState } from "react";
import type { OutlineItem } from "./text";

// Margin outline for the Reader template: the article's h2 list, with the
// section being read marked in --accent-text. The links are server-rendered
// (plain fragment anchors, work without JS); the only client work is one
// IntersectionObserver that moves the marker. Shown at 1280px+ by its parent.
export default function Outline({ items, label }: { items: OutlineItem[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => el !== null);
    if (headings.length === 0) return;

    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target.id);
          else visible.delete(e.target.id);
        }
        // First heading (in document order) inside the reading band wins;
        // between headings the last marked one stays.
        const first = headings.find((h) => visible.has(h.id));
        if (first) setActive(first.id);
      },
      // Reading band: the top 40% of the viewport.
      { rootMargin: "0px 0px -60% 0px" }
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label={label}>
      <p className="mb-4 font-mono text-caps uppercase text-fg-muted">{label}</p>
      <ol className="border-l border-line">
        {items.map((it, i) => {
          const on = it.id === active;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={on ? "location" : undefined}
                className={`-ml-px flex gap-3 border-l py-1.5 pl-4 text-meta transition-[color,border-color] duration-(--motion-fast) ease-system ${
                  on
                    ? "border-accent text-accent-text"
                    : "border-transparent text-fg-muted hover:text-fg"
                }`}
              >
                <span aria-hidden="true" className="figures shrink-0 font-mono">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-balance">{it.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
