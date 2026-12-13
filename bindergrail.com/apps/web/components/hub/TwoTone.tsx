// Two-tone heading text: the claim in --fg, the qualifier in --fg-muted,
// inside one heading element (no subhead). Renders spans only; the caller
// owns the heading tag and its size. `stacked` puts the qualifier on its own
// line at every width (display headlines: "Common Rare / Premium").
// Short leading words (a, an, the, for, of, to, no) are bound to the next
// word with a no-break space, so a line never ends on "A" (pass 3).
const SHORT_WORD = /(^|\s)(a|an|the|for|of|to|no)\s+/gi;

function bindShortWords(text: string): string {
  return text.replace(SHORT_WORD, (_m, lead: string, word: string) => `${lead}${word}\u00a0`);
}

export default function TwoTone({
  claim,
  rest,
  stacked = false,
}: {
  claim: string;
  rest?: string;
  stacked?: boolean;
}) {
  // When the claim is a whole sentence, the qualifier is a second sentence:
  // below md it starts its own line instead of wrapping mid-thought.
  const sentence = /[.!?]$/.test(claim.trim());
  const restLayout = stacked ? "block" : sentence ? "max-md:block" : "";
  return (
    <>
      <span className="text-fg">{bindShortWords(claim)}</span>
      {rest ? <span className={`text-fg-muted ${restLayout}`}> {bindShortWords(rest)}</span> : null}
    </>
  );
}
