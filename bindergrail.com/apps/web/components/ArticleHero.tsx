import Image from "next/image";
import MetaRow, { type Meta } from "@/components/ui/MetaRow";

type Props = {
  title: string;
  meta: Meta[];
  lede?: string;
  image?: { src: string; alt: string };
};

// Article head (Reader template): h1, one mono meta line directly under it,
// the lede, an optional hero image, then a hairline that hands off to the
// body. The image is the LCP element when present, so it is preloaded.
export default function ArticleHero({ title, meta, lede, image }: Props) {
  return (
    // The double ink rule repeats the /blog masthead's close (Reader signature).
    <header className="mb-(--space-7) border-b-3 border-double border-fg pb-(--space-7)">
      <h1 className="text-title-l text-balance text-fg">{title}</h1>
      <MetaRow items={meta} className="mt-(--space-4)" />
      {lede ? <p className="mt-(--space-6) text-lead text-pretty text-fg-muted">{lede}</p> : null}
      {image ? (
        <div className="mt-(--space-7) overflow-hidden rounded-2 border border-line">
          <Image
            src={image.src}
            alt={image.alt}
            width={1104}
            height={552}
            preload
            sizes="(max-width: 600px) 100vw, 552px"
            className="block h-auto w-full object-cover"
          />
        </div>
      ) : null}
    </header>
  );
}
