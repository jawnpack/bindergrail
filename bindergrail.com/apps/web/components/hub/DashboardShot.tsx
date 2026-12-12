import { getImageProps } from "next/image";

// The Pocket Money dashboard on the hub, art-directed (Next docs, image.md
// "Art Direction"): the phone screenshot below 768px, where the desktop
// shot would shrink its text to about 4px, and the desktop shot from 768px
// up. Each <source> carries its own size so the box is reserved for the
// shot that is actually chosen (CLS 0). Server component, lazy (below fold).
const ALT =
  "The Pocket Money dashboard showing a monthly budget, a wallet split into stashes, holds, an active grail, and a transaction log";

const DESKTOP = { src: "/images/pocket-money/pm-dashboard-desktop.png", width: 1328, height: 699 };
const PHONE = { src: "/images/pocket-money/pm-mobile-dashboard.png", width: 600, height: 883 };
const DESKTOP_SIZES = "(max-width: 1024px) 100vw, 900px";
const PHONE_SIZES = "24rem";

export default function DashboardShot() {
  const {
    props: { srcSet: desktop },
  } = getImageProps({ alt: ALT, sizes: DESKTOP_SIZES, ...DESKTOP });
  const {
    props: { srcSet: phone, ...rest },
  } = getImageProps({ alt: ALT, sizes: PHONE_SIZES, ...PHONE });

  return (
    <div className="max-w-sm overflow-hidden rounded-3 border border-line md:max-w-none">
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
