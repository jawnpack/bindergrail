import type { PostMeta } from "@/lib/posts";

// Related reading: up to `n` sibling articles, chosen so every article gets
// at least two inbound links from other articles.
//
// Posts of the same tag form a ring (oldest first, slug as tie-break). Each
// post links to its ring neighbours (next, previous), then to one post of
// another tag at the same position, then further along its own ring. A ring
// with two or more posts gives every member two inbound links; the
// cross-tag pick adds more. Deterministic, so the HTML is identical on
// every build.
export function relatedPosts(posts: PostMeta[], slug: string, n = 3): PostMeta[] {
  const self = posts.find((p) => p.slug === slug);
  if (!self) return [];

  const order = (a: PostMeta, b: PostMeta) =>
    a.date === b.date ? a.slug.localeCompare(b.slug) : a.date.localeCompare(b.date);
  const ring = posts.filter((p) => p.tag === self.tag).sort(order);
  const others = posts.filter((p) => p.tag !== self.tag).sort(order);
  const i = ring.findIndex((p) => p.slug === slug);
  const at = (list: PostMeta[], k: number) =>
    list.length ? list[((k % list.length) + list.length) % list.length] : undefined;

  const candidates = [
    at(ring, i + 1),
    at(ring, i - 1),
    at(others, i),
    at(ring, i + 2),
    at(others, i + 1),
    at(ring, i - 2),
    at(others, i + 2),
  ];

  const picked: PostMeta[] = [];
  for (const c of candidates) {
    if (!c || c.slug === slug || picked.some((p) => p.slug === c.slug)) continue;
    picked.push(c);
    if (picked.length === n) break;
  }
  return picked;
}
