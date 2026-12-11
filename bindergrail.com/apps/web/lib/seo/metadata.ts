import type { Metadata } from "next";
import { SITE_NAME, SITE_ORIGIN } from "@/lib/site-config";
import { ogImage, ogImagePath, type OgImageOptions } from "./og";

type PageMetadataInput = {
  /** Page title. Rendered through the root `%s | Binder Grail` template unless `absoluteTitle`. */
  title: string;
  /** Use `title` as written, with no template (home only). */
  absoluteTitle?: boolean;
  description: string;
  /** Path starting with "/", no trailing slash, no query. "/" is the home page. */
  path: string;
  /** Social card. `title` falls back to the page title when omitted. */
  og: OgImageOptions;
  /** Social title and description when they should differ from the search ones. */
  socialTitle?: string;
  socialDescription?: string;
  /** Not indexable and not followed. Pair with a sitemap omission. */
  noindex?: boolean;
};

/**
 * Metadata for one indexable (or deliberately noindexed) page: self canonical,
 * a complete openGraph (a child openGraph replaces the root one wholesale, so
 * it must carry its own images) and a matching twitter card.
 */
export function pageMetadata(input: PageMetadataInput): Metadata {
  const url = input.path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${input.path}`;
  const socialTitle = input.socialTitle ?? input.title;
  const socialDescription = input.socialDescription ?? input.description;
  const image = ogImage(input.og);
  return {
    title: input.absoluteTitle ? { absolute: input.title } : input.title,
    description: input.description,
    alternates: { canonical: url },
    ...(input.noindex ? { robots: { index: false, follow: false } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: socialTitle,
      description: socialDescription,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [ogImagePath(input.og)],
    },
  };
}
