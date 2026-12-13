import AppFrame from "@/components/pocket-money/AppFrame";
import Button from "@/components/ui/Button";

// Real screens from the playable games only: unlaunched games get no picture.
// Retake these after changing the arcade colours.
const SHOTS = [
  {
    src: "/images/arcade/cardboard-flip-night.png",
    alt: "The Cardboard Flip on day one: $1,500 in cash and a list of sealed boxes to buy at the local game store.",
    caption: "The Cardboard Flip: thirty days to open a card shop.",
    href: "/games/thecardboardflip",
    cta: "Play The Cardboard Flip",
  },
  {
    src: "/images/arcade/table-talk-night.png",
    alt: "Table Talk: a friendly vendor's asking price for a made-up card, with a list of haggling tactics.",
    caption: "Table Talk: talk the price down before they lose patience.",
    href: "/arcade/table-talk",
    cta: "Play Table Talk",
  },
];

export default function GameShots() {
  return (
    <ul className="grid gap-10 sm:grid-cols-2">
      {SHOTS.map((s) => (
        <li key={s.href} className="flex flex-col items-center gap-4">
          <AppFrame src={s.src} alt={s.alt} width={780} height={1560} caption={s.caption} crop />
          <Button href={s.href} variant="secondary" arrow prefetch={false}>
            {s.cta}
          </Button>
        </li>
      ))}
    </ul>
  );
}
