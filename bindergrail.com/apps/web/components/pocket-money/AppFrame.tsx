import Image from "next/image";
import Mark from "@/components/ui/Mark";

// The one app screenshot on the Spec sheet's product stage, caption in mono.
// Intrinsic width/height reserve the box, and the same ratio is pinned as
// CSS aspect-ratio on the img so the box holds before the file arrives even
// if a stylesheet overrides height (prod mobile CLS was 0.102, Dec 2026). Above the fold at lg it is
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
    // The stage: an emerald band panel (--bg-band, --line-band frame) that
    // fills its column, caption in mono at its head, the phone-width shot
    // centred on it in a plain --bg mount. Stacks full width below lg.
    <figure className="flex w-full flex-col gap-(--space-5) rounded-3 border border-line-band bg-bg-band p-(--space-4) sm:p-(--space-6) lg:p-(--space-7)">
      <figcaption className="flex items-start gap-(--space-3) font-mono text-caps uppercase text-fg-muted">
        <Mark />
        <span>{caption}</span>
      </figcaption>
      <div className="mx-auto w-full max-w-frame rounded-3 border border-line-band bg-bg p-(--space-2)">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="eager"
          fetchPriority="high"
          sizes="(max-width: 480px) calc(100vw - 2.5rem - 52px), 398px"
          style={{ aspectRatio: `${width} / ${height}` }}
          className="block h-auto w-full rounded-2 border border-line"
        />
      </div>
    </figure>
  );
}
