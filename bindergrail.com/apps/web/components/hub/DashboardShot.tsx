import { getImageProps } from "next/image";

// The Pocket Money home screen on the hub, art-directed (Next docs, image.md
// "Art Direction"): the phone screenshot below 768px, where the desktop shot
// would shrink its text to a few pixels, and the desktop shot from 768px up.
// Each <source> carries its own size so the box is reserved for the shot that
// is actually chosen (CLS 0). Server component, lazy (below the fold).
// Screenshots show made-up data.
const ALT =
  "Pocket Money home screen: money still spendable this month, upcoming holds and recurring charges, cash on hand and recent purchases";

const DESKTOP = { src: "/images/pocket-money/pm-home-desktop.png", width: 1800, height: 1200 };
const PHONE = { src: "/images/pocket-money/pm-home-phone.png", width: 780, height: 1688 };
const DESKTOP_SIZES = "(max-width: 1248px) 100vw, 1152px";
const PHONE_SIZES = "24rem";

export default function DashboardShot() {
  const {
    props: { srcSet: desktop },
  } = getImageProps({ alt: ALT, sizes: DESKTOP_SIZES, ...DESKTOP });
  const {
    props: { srcSet: phone, ...rest },
  } = getImageProps({ alt: ALT, sizes: PHONE_SIZES, ...PHONE });

  return (
    <div className="card mx-auto max-w-sm overflow-hidden md:max-w-none">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={desktop}
          sizes={DESKTOP_SIZES}
          width={DESKTOP.width}
          height={DESKTOP.height}
        />
        <img {...rest} srcSet={phone} alt={ALT} className="block h-auto w-full" />
      </picture>
    </div>
  );
}
