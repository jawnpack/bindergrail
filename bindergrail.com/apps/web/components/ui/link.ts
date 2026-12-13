// ─── v2 (inside a [data-surface] layout) ────────────────────────────
// Quiet secondary link or text button: 44px hit area, meta size, muted
// until hover. Wrap the text in a span.link-underline for the underline.
export const quietLinkClass =
  "inline-flex min-h-11 items-center gap-(--space-2) text-meta text-fg-muted " +
  "transition-[color] duration-(--motion-fast) ease-system hover:text-fg";

// Inline link inside running text: accent text, always underlined.
export const inlineLinkClass =
  "text-accent-text underline underline-offset-3 hover:text-fg";
