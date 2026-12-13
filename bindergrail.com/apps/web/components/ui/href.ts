// Links that must be a plain <a> (full page load) rather than next/link:
// external URLs, mailto, and the static games under /games/* (plain HTML
// served by a rewrite). Shared by every kit piece that takes an href.
export function isNativeHref(href: string) {
  return /^(https?:|mailto:)/.test(href) || href.startsWith("/games/");
}
