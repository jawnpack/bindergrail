// Primary navigation for the header. Labels are copy slots (copywriter):
// nav.item max 14 characters, nav.cta max 16. Hrefs are fixed URLs (seo
// inventory: no URL changes). The arcade is labeled "Games" (revamp
// decision 2); its URL stays /arcade and its key stays "arcade".
export type NavKey = "blog" | "newsletter" | "pocket-money" | "origins" | "arcade" | "about";

export type NavItem = { key: NavKey; label: string; href: string; prefetch?: boolean };

export const NAV_ITEMS: NavItem[] = [
  { key: "blog", label: "Guides", href: "/blog" },
  // Dynamic route (session + Beehiiv): never prefetched.
  { key: "newsletter", label: "Newsletter", href: "/newsletter", prefetch: false },
  { key: "pocket-money", label: "Pocket Money", href: "/pocket-money" },
  { key: "origins", label: "Origins", href: "/origins" },
  // The arcade is its own mini-app with its own fonts: no prefetch.
  { key: "arcade", label: "Games", href: "/arcade", prefetch: false },
  { key: "about", label: "About", href: "/about" },
];

export const SIGNUP = { label: "Sign up free", href: "/signup" };
