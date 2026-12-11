import Image from "next/image";

// The one app screenshot: hairline frame on the raised tint, caption in mono.
// Intrinsic width/height reserve the box (CLS 0). Above the fold at lg it is
// the LCP element, so it loads eagerly at high priority (Next 16: preferred
// over the deprecated `priority` and over `preload`, docs image.md#preload).
export default function AppFrame({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  return (
    // Left-aligned with the text when stacked; centered in its column at lg.
    <figure className="w-full max-w-[26rem] lg:mx-auto">
      <div className="rounded-3 border border-line bg-bg-raised p-(--space-2)">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 480px) calc(100vw - 2.5rem - 18px), 398px"
          className="block h-auto w-full rounded-2 border border-line"
        />
      </div>
      <figcaption className="mt-(--space-3) font-mono text-caps uppercase text-fg-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
