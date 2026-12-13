import Link from "next/link";
import Button from "@/components/ui/Button";
import Wordmark from "@/components/ui/Wordmark";
import SkipLink from "@/components/ui/SkipLink";
import MenuToggle from "@/components/MenuToggle";
import { NAV_ITEMS, SIGNUP, type NavKey } from "@/components/nav-items";

// Site header, server-rendered: a white bar with the wordmark, the sections and
// one sign-up button. The active section gets the accent underline. It sits
// inside the layout's [data-surface], so both take the section's accent.
// The layout passes `current`; no pathname hook, no client header.
const linkBase =
  "inline-flex min-h-11 items-center text-meta font-bold whitespace-nowrap transition-[color] duration-(--motion-fast) ease-system";

export default function SiteHeader({ current }: { current?: NavKey }) {
  return (
    <header data-print="hide" className="relative bg-surface shadow-card">
      <SkipLink />
      <div className="mx-auto flex h-(--header-h) w-full max-w-wide items-center justify-between gap-6 px-(--gutter)">
        <Wordmark prefetch />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const on = item.key === current;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    prefetch={item.prefetch}
                    aria-current={on ? "page" : undefined}
                    className={`${linkBase} h-(--header-h) border-y-3 border-transparent ${on ? "border-b-accent text-fg" : "text-fg-muted hover:text-fg"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Button href={SIGNUP.href} variant="primary" prefetch={false}>
            {SIGNUP.label}
          </Button>
        </div>

        <MenuToggle>
          <nav aria-label="Menu" className="mx-auto w-full max-w-wide px-(--gutter) pt-2 pb-6">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const on = item.key === current;
                return (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={on ? "page" : undefined}
                      className={`${linkBase} min-h-12 w-full rounded-2 px-3 text-ui ${on ? "bg-accent-tint text-accent-text" : "text-fg"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Button href={SIGNUP.href} variant="primary" prefetch={false} className="mt-5 w-full">
              {SIGNUP.label}
            </Button>
          </nav>
        </MenuToggle>
      </div>
    </header>
  );
}
