import Image from "next/image";
import MetaRow, { type Meta } from "@/components/ui/MetaRow";

type Props = {
  title: string;
  meta: Meta[];
  lede?: string;
  image?: { src: string; alt: string };
};

// Article head (Reader template): h1, one mono meta line directly under it,
// the lede, then an optional hero image. The image is the LCP element when present, so it is preloaded.
export default function ArticleHero({ title, meta, lede, image }: Props) {
  return (
    <header className="mb-(--space-7)">
      <h1 className="text-title-l text-balance text-fg">{title}</h1>
      <MetaRow items={meta} className="mt-(--space-4)" />
      {lede ? <p className="mt-(--space-6) text-lead text-pretty text-fg-muted">{lede}</p> : null}
      {image ? (
        <div className="mt-(--space-7) overflow-hidden rounded-3">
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
