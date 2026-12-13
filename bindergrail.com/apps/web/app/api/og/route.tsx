import { ImageResponse } from "next/og";
import { surfaces } from "@/lib/brand/og-tokens";
import { OG_HEIGHT, OG_WIDTH, isOgVariant, type OgVariant } from "@/lib/seo/og";

// Dynamic Open Graph images, 1200x630. The section's tinted panel with
// the wordmark, a headline and one line. Colors come
// from lib/brand/og-tokens.ts (generated from globals.css by
// `node scripts/contrast.mjs --emit-og`); never type a literal here.
//
//   /api/og?variant=home                          hub card (slogan headline)
//   /api/og?variant=<section>[&title=...]         section card
//   /api/og?title=...&tag=Market|Advice|News      article card (journal palette)
//
// Variants: home, hub, journal, newsletter, pocket-money, arcade.

const TAGLINE = "For collectors with a life outside the hobby.";

const SURFACE_OF: Record<OgVariant, keyof typeof surfaces> = {
  home: "hub",
  hub: "hub",
  journal: "journal",
  newsletter: "newsletter",
  "pocket-money": "pocket-money",
  arcade: "arcade",
};

const SECTION_LABEL: Record<OgVariant, string> = {
  home: "Pokémon TCG",
  hub: "Pokémon TCG",
  journal: "Guides",
  newsletter: "Common Rare",
  "pocket-money": "Pocket Money",
  arcade: "Games",
};

const DEFAULT_TITLE: Record<OgVariant, string> = {
  home: "Collect smarter.",
  hub: "Binder Grail",
  journal: "Pokémon TCG guides",
  newsletter: "Common Rare",
  "pocket-money": "Pocket Money",
  arcade: "Free Pokémon TCG games",
};

const DEFAULT_SUB: Partial<Record<OgVariant, string>> = {
  home: "Pokémon TCG tools and market analysis",
  hub: "Pokémon TCG tools and market analysis",
  journal: "Frameworks and data. You make the call.",
  newsletter: "Market moves and a plain take on every new product.",
  "pocket-money": "A free hobby budget app. No bank linking.",
  arcade: "Run a card shop. Haggle at a show.",
};

const MAX_TITLE = 140;
const MAX_TAG = 24;

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawVariant = searchParams.get("variant");
  const rawTitle = searchParams.get("title")?.trim().slice(0, MAX_TITLE);
  const rawTag = searchParams.get("tag")?.trim().slice(0, MAX_TAG);

  // Back-compat: a title with no variant is an article card.
  const variant: OgVariant = isOgVariant(rawVariant) ? rawVariant : rawTitle ? "journal" : "home";
  const c = surfaces[SURFACE_OF[variant]];
  const isHome = variant === "home";

  const title = rawTitle || DEFAULT_TITLE[variant];
  const sub = rawTitle && variant === "journal" ? undefined : DEFAULT_SUB[variant];
  const titleSize = isHome ? 104 : title.length > 90 ? 48 : title.length > 60 ? 56 : title.length > 24 ? 64 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: c["bg-band"],
                    padding: "56px 72px 56px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 32, color: c.fg }}>
            binder <span style={{ color: c.accent, marginLeft: 8 }}>grail</span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            {rawTag ? (
              <div
                style={{
                  display: "flex",
                  fontSize: 22,
                  color: c["accent-text"],
                  backgroundColor: c["accent-tint"],
                  padding: "6px 18px",
                  marginRight: 20,
                  borderRadius: 99,
                }}
              >
                {rawTag}
              </div>
            ) : null}
            <div style={{ display: "flex", fontSize: 24, color: c["fg-muted"], letterSpacing: "1px" }}>
              {SECTION_LABEL[variant]}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1056 }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 500,
              color: c.fg,
              lineHeight: 1.1,
              letterSpacing: "-2px",
            }}
          >
            {title}
          </div>
          {isHome ? (
            <div
              style={{
                display: "flex",
                fontSize: titleSize,
                fontWeight: 500,
                color: c["accent-text"],
                lineHeight: 1.1,
                letterSpacing: "-2px",
              }}
            >
              Keep your evenings.
            </div>
          ) : null}
          {sub ? (
            <div style={{ display: "flex", fontSize: 32, color: c["fg-muted"], marginTop: 28 }}>{sub}</div>
          ) : null}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 26, color: c["fg-muted"] }}>{TAGLINE}</div>
          <div style={{ display: "flex", fontSize: 26, color: c["accent-text"], letterSpacing: "1px" }}>
            bindergrail.com
          </div>
        </div>
      </div>
    ),
    { width: OG_WIDTH, height: OG_HEIGHT },
  );
}
