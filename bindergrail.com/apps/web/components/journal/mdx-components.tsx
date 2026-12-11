import { Children, isValidElement, type ReactNode } from "react";
import Image from "next/image";
import { BLOG_IMAGE_DIMENSIONS } from "@/lib/blog-images";
import PullQuote from "@/components/PullQuote";
import { slugify } from "./text";

// Element map for article MDX bodies (Reader template). Body is 17px/1.65 at
// --measure; h2s carry fragment ids (same slug as the margin outline) and a
// scroll margin so a jump lands with air above the heading.
type Kids = { children?: ReactNode };

// Plain text of a node, for ids and run-in detection.
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<Kids>(node)) return textOf(node.props.children);
  return "";
}

function Strong({ children }: Kids) {
  return <strong className="font-medium">{children}</strong>;
}

// A run-in head is a paragraph opening with a short bold phrase ending in
// "." or ":" ("**Phase 1: Initial release.** The first wave..."). It is set
// as a mono caps label over a hairline, so a run of them reads as a spec
// list. Long bold sentences stay ordinary bold.
const RUN_IN_MAX = 56;

function isRunIn(children: ReactNode) {
  const first = Children.toArray(children)[0];
  if (!isValidElement<Kids>(first) || first.type !== Strong) return false;
  const text = textOf(first.props.children).trim();
  return /[.:]$/.test(text) && text.length <= RUN_IN_MAX;
}

function Paragraph({ children }: Kids) {
  if (isRunIn(children)) {
    const [first, ...rest] = Children.toArray(children);
    // A label alone ("**The inputs:**" over a list) sits close to its list.
    const labelOnly = textOf(rest).trim() === "";
    return (
      <p className={`${labelOnly ? "-mb-2" : "mb-6"} border-t border-line pt-4 text-body text-pretty text-fg`}>
        {isValidElement<Kids>(first) ? (
          <strong className="mb-1 block font-mono text-caps font-medium uppercase text-fg">
            {textOf(first.props.children).trim().replace(/[.:]$/, "")}
          </strong>
        ) : null}
        {/* The label is set on its own line, so the sentence after a
            "Label: lower-case text" run-in starts its own line too: capitalize
            its first letter on screen (the source text is unchanged). */}
        {!labelOnly ? <span className="block first-letter:uppercase">{rest}</span> : null}
      </p>
    );
  }
  return <p className="mb-6 text-body text-pretty text-fg">{children}</p>;
}

function BodyImage({ src, alt }: { src?: string; alt?: string }) {
  const dims = src ? BLOG_IMAGE_DIMENSIONS[src] : undefined;
  return (
    <span className="my-8 block overflow-hidden rounded-2 border border-line">
      {src && dims ? (
        <Image
          src={src}
          alt={alt ?? ""}
          width={dims.width}
          height={dims.height}
          sizes="(max-width: 600px) 100vw, 552px"
          className="block h-auto w-full"
        />
      ) : (
        // Unregistered image: plain img, lazy (register dimensions in lib/blog-images.ts).
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? ""}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full object-contain"
        />
      )}
    </span>
  );
}

export const mdxComponents = {
  h2: ({ children }: Kids) => (
    <h2
      id={slugify(textOf(children))}
      className="mt-(--space-8) mb-(--space-4) scroll-mt-(--space-7) md:mt-(--space-9) text-title-m text-balance text-fg"
    >
      {children}
    </h2>
  ),
  h3: ({ children }: Kids) => (
    <h3 className="mt-(--space-7) mb-(--space-3) text-title-s text-balance text-fg">{children}</h3>
  ),
  p: Paragraph,
  strong: Strong,
  em: ({ children }: Kids) => <em className="italic">{children}</em>,
  a: ({ href, children }: Kids & { href?: string }) => (
    <a
      href={href}
      className="text-accent-text underline decoration-1 underline-offset-3 transition-[color] duration-(--motion-fast) ease-system hover:text-fg"
    >
      {children}
    </a>
  ),
  ul: ({ children }: Kids) => (
    <ul className="my-6 ml-5 list-disc space-y-2 text-body text-fg marker:text-fg-muted">
      {children}
    </ul>
  ),
  ol: ({ children }: Kids) => (
    <ol className="figures my-6 ml-6 list-decimal space-y-2 text-body text-fg marker:font-mono marker:text-meta marker:text-fg-muted">
      {children}
    </ol>
  ),
  li: ({ children }: Kids) => <li className="pl-1 text-pretty">{children}</li>,
  blockquote: ({ children }: Kids) => (
    <blockquote className="my-8 border-l border-line-strong pl-5 text-fg-muted [&>p:last-child]:mb-0">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-(--space-8) border-line" />,
  code: ({ children }: Kids) => (
    <code className="rounded-1 bg-bg-raised px-1 font-mono text-meta">{children}</code>
  ),
  img: BodyImage,
  PullQuote,
};
