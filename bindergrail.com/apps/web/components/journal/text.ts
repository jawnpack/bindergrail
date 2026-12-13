// Pure text helpers for the Reader template. They live with the journal
// components because lib/ is backend-owned; move them to lib/journal if a
// second surface ever needs them (spec: 2026-12-11-revamp-c2-blog).

// ~230 words a minute, MDX/markdown syntax stripped first.
export function readingMinutes(source: string): number {
  const words = source
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_>`\[\]()!-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

// Heading text to a stable fragment id. Accents are folded ("Pokémon" ->
// "pokemon") so ids stay ASCII and match whether they come from the MDX
// source (outline) or the rendered heading (h2 component).
export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type OutlineItem = { id: string; text: string };

// Every `## ` heading of an MDX body, in order, for the margin outline.
export function extractOutline(source: string): OutlineItem[] {
  const items: OutlineItem[] = [];
  for (const line of source.split("\n")) {
    const m = /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) continue;
    const text = m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
    items.push({ id: slugify(text), text });
  }
  return items;
}

const LONG: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };

// "Feb 25, 2026". Dates are YYYY-MM-DD; formatted in UTC so the day never
// shifts with the build machine's time zone.
export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { ...LONG, timeZone: "UTC" });
}

// "2026-02-25" style, for the index date column (sorts and scans as figures).
export function isoDate(iso: string): string {
  return iso.slice(0, 10);
}
