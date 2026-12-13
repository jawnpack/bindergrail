import { SITE_NAME, SITE_ORIGIN } from "@/lib/site-config";

// Typed builders for page-level schema.org objects. Every object describes
// only what is visible on its page; keep descriptions in step with the copy.

const CONTEXT = "https://schema.org" as const;

type WebSiteRef = { "@type": "WebSite"; name: string; url: string };
type OrganizationRef = { "@type": "Organization"; name: string; url: string };

const webSite: WebSiteRef = { "@type": "WebSite", name: SITE_NAME, url: SITE_ORIGIN };
const publisher: OrganizationRef = { "@type": "Organization", name: SITE_NAME, url: SITE_ORIGIN };

export type AboutPageJsonLd = {
  "@context": typeof CONTEXT;
  "@type": "AboutPage";
  name: string;
  url: string;
  description: string;
  isPartOf: WebSiteRef;
  mainEntity: OrganizationRef & {
    description: string;
    founder: { "@type": "Person"; name: string; description: string };
  };
};

/** AboutPage whose subject is the publisher; the named founder is on the page. */
export function buildAboutPageJsonLd(): AboutPageJsonLd {
  return {
    "@context": CONTEXT,
    "@type": "AboutPage",
    name: "About Binder Grail",
    url: `${SITE_ORIGIN}/about`,
    description:
      "Pokémon TCG analysis and tools for collectors with a real budget and a life outside the hobby.",
    isPartOf: webSite,
    mainEntity: {
      ...publisher,
      description:
        "An independent Pokémon TCG site: market analysis, free collecting tools, and the Common Rare newsletter.",
      founder: {
        "@type": "Person",
        name: "Jon Paek",
        description: "Writes Binder Grail. Over a decade in supply chain and ERP, applied to the Pokémon TCG.",
      },
    },
  };
}

export type WebPageJsonLd = {
  "@context": typeof CONTEXT;
  "@type": "WebPage";
  name: string;
  url: string;
  description: string;
  isPartOf: WebSiteRef;
  publisher: OrganizationRef;
  about?: { "@type": "Thing"; name: string; description: string };
};

type WebPageInput = {
  name: string;
  path: string;
  description: string;
  about?: { name: string; description: string };
};

/** Plain WebPage. Use `about` to name a subject that is not live (no Offer, no app type). */
export function buildWebPageJsonLd(input: WebPageInput): WebPageJsonLd {
  return {
    "@context": CONTEXT,
    "@type": "WebPage",
    name: input.name,
    url: `${SITE_ORIGIN}${input.path}`,
    description: input.description,
    isPartOf: webSite,
    publisher,
    ...(input.about ? { about: { "@type": "Thing", ...input.about } } : {}),
  };
}

export type GameListItem = { name: string; url: string; description: string };

export type GamesCollectionJsonLd = {
  "@context": typeof CONTEXT;
  "@type": "CollectionPage";
  name: string;
  url: string;
  description: string;
  isPartOf: WebSiteRef;
  publisher: OrganizationRef;
  mainEntity: {
    "@type": "ItemList";
    numberOfItems: number;
    itemListElement: {
      "@type": "ListItem";
      position: number;
      name: string;
      url: string;
      description: string;
    }[];
  };
};

/** The games lobby. Pass only games that are live: unlaunched games are not listed. */
export function buildGamesCollectionJsonLd(
  page: { name: string; description: string },
  liveGames: GameListItem[],
): GamesCollectionJsonLd {
  return {
    "@context": CONTEXT,
    "@type": "CollectionPage",
    name: page.name,
    url: `${SITE_ORIGIN}/arcade`,
    description: page.description,
    isPartOf: webSite,
    publisher,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: liveGames.length,
      itemListElement: liveGames.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.name,
        url: g.url,
        description: g.description,
      })),
    },
  };
}

export type GameJsonLd = {
  "@context": typeof CONTEXT;
  "@type": "SoftwareApplication";
  "@id": string;
  name: string;
  applicationCategory: "GameApplication";
  operatingSystem: "Web";
  url: string;
  description: string;
  offers: { "@type": "Offer"; price: "0"; priceCurrency: "USD" };
  publisher: OrganizationRef;
};

/** A live, free, browser-playable game. Never call this for an unlaunched game. */
export function buildGameJsonLd(input: { slug: string; name: string; description: string }): GameJsonLd {
  const url = `${SITE_ORIGIN}${input.slug}`;
  return {
    "@context": CONTEXT,
    "@type": "SoftwareApplication",
    "@id": `${url}#game`,
    name: input.name,
    applicationCategory: "GameApplication",
    operatingSystem: "Web",
    url,
    description: input.description,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher,
  };
}

export type BreadcrumbJsonLd = {
  "@context": typeof CONTEXT;
  "@type": "BreadcrumbList";
  itemListElement: { "@type": "ListItem"; position: number; name: string; item: string }[];
};

/** Breadcrumb labels must match the visible navigation labels (nav says "Guides"). */
export function buildBreadcrumbJsonLd(trail: { name: string; item: string }[]): BreadcrumbJsonLd {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })),
  };
}
