// Two-tone heading text: the claim in --fg, the qualifier in --fg-muted,
// inside one heading element (no subhead). Renders spans only; the caller
// owns the heading tag and its size. `stacked` puts the qualifier on its own
// line from md up (display headlines); below md both wrap as one sentence.
export default function TwoTone({
  claim,
  rest,
  stacked = false,
}: {
  claim: string;
  rest?: string;
  stacked?: boolean;
}) {
  return (
    <>
      <span className="text-fg">{claim}</span>
      {rest ? <span className={`text-fg-muted ${stacked ? "md:block" : ""}`}> {rest}</span> : null}
    </>
  );
}
