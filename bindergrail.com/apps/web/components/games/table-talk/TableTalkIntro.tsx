import Button from "@/components/ui/Button";
import { VENDORS } from "@/lib/arcade/tabletalk/data";
import type { VendorId } from "@/lib/arcade/tabletalk/types";

// Title screen: one line on the game, the three vendors as hairline rows,
// Start, and how scoring works. Left aligned.

// {{tabletalk.intro.*}} kicker 28 · body 140 · vendors head 16 · cta 20 · scoring 90
const L = {
  kicker: "Card-show haggling",
  title: "Table Talk",
  body: "Work the table. Read the vendor. Talk the price down, and quit before someone gets annoyed enough to throw you out.",
  vendors: "The vendors",
  start: "Start haggling",
  scoring: "Your score is the money you save before you're thrown out.",
};

const VENDOR_ORDER: VendorId[] = ["friendly", "busy", "tough"];

export default function TableTalkIntro({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <p className="mb-3 font-mono text-caps uppercase text-fg-muted">{L.kicker}</p>
        <h2 className="text-title-m text-fg">{L.title}</h2>
        <p className="mt-3 text-ui text-pretty text-fg-muted">{L.body}</p>
      </div>

      <div>
        <p className="mb-2 font-mono text-caps uppercase text-fg-muted">{L.vendors}</p>
        <ul className="border-b border-line">
          {VENDOR_ORDER.map((v) => (
            <li key={v} className="border-t border-line py-3">
              <p className="text-ui font-medium text-fg">{VENDORS[v].label}</p>
              <p className="mt-1 text-meta text-pretty text-fg-muted">{VENDORS[v].blurb}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3">
        <Button onClick={onStart} arrow className="w-full sm:w-auto sm:self-start">
          {L.start}
        </Button>
        <p className="text-meta text-fg-muted">{L.scoring}</p>
      </div>
    </div>
  );
}
