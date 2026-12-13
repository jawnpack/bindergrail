import Image from "next/image";

// A phone screenshot in a rounded frame with a note under it. Intrinsic
// width/height reserve the box, and the same ratio is pinned as CSS
// aspect-ratio so it holds before the file arrives. `eager` is for the one
// shot above the fold (the LCP element); `crop` shows only the top of a tall
// screen.
export default function AppFrame({
  src,
  alt,
  width,
  height,
  caption,
  eager = false,
  crop = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  eager?: boolean;
  crop?: boolean;
}) {
  return (
    <figure className="mx-auto flex w-full max-w-[19rem] flex-col gap-3">
      <div className="card overflow-hidden rounded-4!">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          sizes="19rem"
          style={{ aspectRatio: crop ? "390 / 660" : `${width} / ${height}` }}
          className="block h-auto w-full object-cover object-top"
        />
      </div>
      <figcaption className="note text-center text-fg-muted">{caption}</figcaption>
    </figure>
  );
}
