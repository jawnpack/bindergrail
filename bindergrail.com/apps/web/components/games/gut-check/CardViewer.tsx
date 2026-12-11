"use client";

import { useState } from "react";
import FilterGroup from "@/components/ui/FilterGroup";

// The card image with a front/back toggle and a zoom view. Parent remounts it
// per card (key), which resets side and zoom. The zoom view is a light scrim
// over the page; Escape or any click closes it, and its Escape is marked
// handled so EscapeToGames does not leave the page.
type Side = "front" | "back";

// {{gutcheck.viewer.*}}
const L = {
  sides: "Card side",
  zoom: "Zoom",
  close: "Close zoomed card",
  pending: "Image coming",
  altHidden: "Card to grade",
  altZoom: "Zoomed card",
};

export default function CardViewer({
  frontSrc,
  backSrc,
  revealedName,
}: {
  frontSrc: string | null;
  backSrc: string | null;
  revealedName: string | null;
}) {
  const [side, setSide] = useState<Side>("front");
  const [zoom, setZoom] = useState(false);
  const imgSrc = side === "back" && backSrc ? backSrc : frontSrc;
  const alt = revealedName ?? L.altHidden;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-80 items-center justify-center rounded-2 border border-line bg-bg p-3">
        {imgSrc ? (
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="h-full cursor-zoom-in rounded-1"
            aria-label={`${L.zoom}: ${alt}`}
          >
            {/* Remote Supabase derivative with unknown dimensions; the fixed
                h-80 frame keeps layout stable. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc} alt={alt} loading="lazy" className="h-full w-auto object-contain" />
          </button>
        ) : (
          <span className="font-mono text-caps uppercase text-fg-muted">{L.pending}</span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <FilterGroup<Side>
          label={L.sides}
          options={backSrc ? ["front", "back"] : ["front"]}
          value={side}
          onChange={setSide}
        />
        {imgSrc ? (
          <button
            type="button"
            onClick={() => setZoom(true)}
            className="inline-flex min-h-11 items-center rounded-2 border border-line px-4 font-mono text-caps uppercase text-fg-muted transition-[border-color,color] duration-(--motion-fast) ease-system hover:border-line-strong hover:text-fg"
          >
            {L.zoom}
          </button>
        ) : null}
      </div>

      {zoom && imgSrc ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={L.altZoom}
          className="fixed inset-0 z-60 flex items-center justify-center bg-bg/95 p-4 transition-opacity duration-(--motion-slow) ease-system starting:opacity-0"
        >
          <button
            type="button"
            autoFocus
            aria-label={L.close}
            onClick={() => setZoom(false)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                setZoom(false);
              }
            }}
            className="cursor-zoom-out rounded-1"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc} alt={L.altZoom} className="max-h-[92vh] max-w-[92vw]" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
