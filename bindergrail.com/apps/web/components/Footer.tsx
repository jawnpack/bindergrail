import Image from "next/image";
import Link from "next/link";
import SmartLink from "@/components/ui/SmartLink";
import SectionNumber from "@/components/ui/SectionNumber";
import { NEWSLETTER_NAME, NEWSLETTER_URL } from "@/lib/site-config";

// Site footer: wordmark and one line, then four numbered link columns on the
// collapsed hairline grid, then a meta row. Sits inside the layout's
// [data-surface]. Footer links never prefetch. Strings are copy slots:
// footer.column.head 12, footer.link 22, footer.tagline 60,
// footer.disclaimer 110 (copy inventory section 7).
type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Read",
    links: [
      { label: "Posts", href: "/blog" },
      { label: "Newsletter", href: "/newsletter" },
      { label: NEWSLETTER_NAME, href: NEWSLETTER_URL, external: true },
      { label: "Premium", href: "/upgrade" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Pocket Money", href: "/pocket-money" },
      { label: "Origins", href: "/origins" },
    ],
  },
  {
    title: "Games",
    links: [
      { label: "All games", href: "/arcade" },
      { label: "The Cardboard Flip", href: "/games/thecardboardflip" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About", href: "/about" },
      { label: "Sign up", href: "/signup" },
      { label: "Contact", href: "mailto:hello@bindergrail.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-bg">
      <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--section-y-tight)">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center" aria-label="Binder Grail home">
              <Image
                src="/images/binder_grail_logo.png"
                alt=""
                width={511}
                height={234}
                sizes="80px"
                className="h-9 w-auto object-contain object-left"
              />
            </Link>
            <p className="mt-4 max-w-measure-lead text-ui text-pretty text-fg-muted">
              Collect smarter. Spend less. Chase your grail.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((col, i) => (
              <div key={col.title}>
                <p className="mb-2 flex items-center gap-2 font-mono text-caps uppercase text-fg-muted">
                  <SectionNumber n={i + 1} />
                  {col.title}
                </p>
                <ul>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <SmartLink
                        href={link.href}
                        prefetch={false}
                        className="inline-flex min-h-11 items-center gap-1 text-meta text-fg hover:text-accent-text"
                      >
                        <span className="link-underline">{link.label}</span>
                        {link.external ? <span aria-hidden="true" className="text-fg-muted">↗</span> : null}
                      </SmartLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 font-mono text-meta text-fg-muted">
          <p className="figures">© {new Date().getFullYear()} Binder Grail</p>
          <p>Pokémon TCG tools and market analysis for frugal collectors.</p>
          {/* slot footer.disclaimer (110), placeholder from the copy inventory */}
          <p className="w-full max-w-measure-card">
            Independent. Not affiliated with The Pokémon Company, PSA, or any retailer.
          </p>
        </div>
      </div>
    </footer>
  );
}
