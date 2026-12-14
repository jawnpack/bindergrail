// Brand tokens for build-time image generation (favicon, apple-icon,
// manifest icons). ImageResponse/Satori can't read the CSS variables in
// globals.css, so the icon colors live here as the single source of truth.
// Keep these in sync with the matching --pm-* tokens in app/tokens.css.
export const BRAND = {
  accent: "#0B764D", // --accent  (icon tile background)
  accentFg: "#FFFFFF", // --accent-fg (monogram letters)
  bg: "#F5FCF8", // --bg (splash screen background)
  surface: "#FFFFFF", // --surface (app header, so the browser bar matches)
} as const;
