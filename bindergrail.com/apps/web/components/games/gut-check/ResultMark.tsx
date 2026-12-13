// One square in the Gut Check progress and result rows. States differ by fill
// and edge, not hue alone, so the row reads without color:
//  exact    solid --accent
//  close    --accent edge on --accent-tint
//  miss     --line-strong edge, ground fill
//  current  dashed --fg edge
//  empty    --line edge
// Decorative: the caller states the result in text.
export type MarkState = "exact" | "close" | "miss" | "current" | "empty";

const STATE: Record<MarkState, string> = {
  exact: "border-accent bg-accent",
  close: "border-accent bg-accent-tint",
  miss: "border-line-strong bg-bg",
  current: "border-dashed border-fg bg-bg",
  empty: "border-line bg-bg",
};

export default function ResultMark({ state, size = "sm" }: { state: MarkState; size?: "sm" | "lg" }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-1 border ${size === "lg" ? "size-8" : "size-4"} ${STATE[state]}`}
    />
  );
}
