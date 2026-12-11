import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import MenuToggle from "@/components/MenuToggle";
import { NAV_ITEMS, SIGNUP, type NavKey } from "@/components/nav-items";

// Site header, server-rendered. It sits inside the layout's [data-surface],
// so the active item and the Sign up button take the section's accent (D1).
// The layout passes `current`; no pathname hook, no client header.
const linkBase =
  "inline-flex min-h-11 items-center rounded-2 text-ui transition-[color,background-color] duration-(--motion-fast) ease-system";
const linkTone = (on: boolean) =>
  on ? "bg-accent-tint text-accent-text" : "text-fg-muted hover:text-fg";

export default function SiteHeader({ current }: { current?: NavKey }) {
  return (
    <header className="relative border-b border-line bg-bg">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-2 focus:bg-bg focus:px-4 focus:text-ui focus:text-fg"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-(--header-h) w-full max-w-wide items-center justify-between gap-6 px-(--gutter)">
        <Link href="/" className="inline-flex min-h-11 shrink-0 items-center" aria-label="Binder Grail home">
          <Image
            src="/images/binder_grail_logo.png"
            alt=""
            width={511}
            height={234}
            sizes="88px"
            priority
            className="h-10 w-auto object-contain object-left"
          />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const on = item.key === current;
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    prefetch={item.prefetch}
                    aria-current={on ? "page" : undefined}
                    className={`${linkBase} px-3 ${linkTone(on)}`}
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
          <nav aria-label="Main" className="mx-auto w-full max-w-wide px-(--gutter) pt-2 pb-6">
            <ul className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const on = item.key === current;
                return (
                  <li key={item.key} className="border-b border-line">
                    <Link
                      href={item.href}
                      prefetch={false}
                      aria-current={on ? "page" : undefined}
                      className={`${linkBase} my-1 w-full px-3 ${linkTone(on)}`}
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
