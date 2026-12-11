// Open Graph image URLs. The card itself is drawn by app/api/og/route.tsx;
// this module is the one place that builds the query string, so a page can
// never ship a malformed or unsized image.

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

/** Section variants. Each maps to one surface palette in the OG route. */
export const OG_VARIANTS = [
  "home",
  "hub",
  "journal",
  "newsletter",
  "pocket-money",
  "origins",
  "arcade",
] as const;

export type OgVariant = (typeof OG_VARIANTS)[number];

export type OgImageOptions = {
  variant: OgVariant;
  /** Headline on the card. Omit to use the variant's default. */
  title?: string;
  /** Short label chip (articles pass their tag). */
  tag?: string;
};

export function isOgVariant(value: string | null): value is OgVariant {
  return value !== null && (OG_VARIANTS as readonly string[]).includes(value);
}

export function ogImagePath({ variant, title, tag }: OgImageOptions): string {
  const params = new URLSearchParams({ variant });
  if (title) params.set("title", title);
  if (tag) params.set("tag", tag);
  return `/api/og?${params.toString()}`;
}

export function ogImage(options: OgImageOptions) {
  return { url: ogImagePath(options), width: OG_WIDTH, height: OG_HEIGHT };
}
