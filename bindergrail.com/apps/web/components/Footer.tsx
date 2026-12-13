import Wordmark from "@/components/ui/Wordmark";
import SmartLink from "@/components/ui/SmartLink";
import FooterMeta from "@/components/FooterMeta";
import { NEWSLETTER_NAME, NEWSLETTER_URL } from "@/lib/site-config";

// Site footer: wordmark and one line, then four link columns, then a closing
// row. Sits inside the layout's [data-surface] on the section's
// raised tint (--bg-raised), so every page ends in its own color; text is
// --fg / --fg-muted on it (proven pairs). Footer links never prefetch. Strings are copy slots:
// footer.column.head 12, footer.link 22, footer.tagline 60,
// footer.disclaimer 110 (copy inventory section 7).
type FooterLink = { label: string; href: string; external?: boolean };

const COLUMNS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Read",
    links: [
      { label: "Guides", href: "/blog" },
      { label: "Issue archive", href: "/newsletter" },
      { label: NEWSLETTER_NAME, href: NEWSLETTER_URL, external: true },
      { label: "Premium waitlist", href: "/upgrade" },
    ],
  },
  {
    title: "Tools",
    links: [
      { label: "Pocket Money", href: "/pocket-money" },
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
      { label: "About Binder Grail", href: "/about" },
      { label: "Sign up", href: "/signup" },
      { label: "Contact", href: "mailto:hello@bindergrail.com" },
    ],
  },
];

export default function Footer() {
  return (
    <footer data-print="hide" className="mt-auto bg-bg-raised">
      <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--section-y-tight)">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark />
            <p className="note mt-3 max-w-measure-lead text-pretty text-fg-muted">
              Collect smarter. Keep the rest of your life.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <p className="mb-2 text-meta font-extrabold text-fg">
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

        <FooterMeta className="mt-12" />
      </div>
    </footer>
  );
}
