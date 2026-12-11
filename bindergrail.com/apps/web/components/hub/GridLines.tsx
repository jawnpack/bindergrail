// The Index template's visible grid: twelve column guides in --line (one step
// lighter than the strip's --line-band, so text over them stays quiet),
// drawn behind the hero from 1024px up (below that the page is one column
// and the guides would only be noise). Decorative. Render as the first child
// of a `relative isolate` block; it fills it and sits under the content.
export default function GridLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      <div className="mx-auto grid h-full w-full max-w-wide grid-cols-12 gap-x-(--grid-gap) px-(--gutter)">
        {Array.from({ length: 12 }, (_, i) => (
          <span key={i} className={`border-l border-line ${i === 11 ? "border-r" : ""}`} />
        ))}
      </div>
    </div>
  );
}
