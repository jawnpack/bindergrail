import type { Metadata } from "next";
import { Press_Start_2P, Pixelify_Sans, VT323 } from "next/font/google";
import CrtOverlay from "@/components/arcade/CrtOverlay";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";

const display = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-press-start",
});
const body = Pixelify_Sans({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-pixelify",
});
const num = VT323({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  title: "Arcade",
  description:
    "The Binder Grail Arcade — daily Pokémon TCG games. Grade raw cards in Gut Check, call sold prices in Comp Check, haggle in Table Talk, and open your own shop in The Cardboard Flip.",
  alternates: { canonical: "https://bindergrail.com/arcade" },
  openGraph: {
    type: "website",
    siteName: "Binder Grail",
    title: "Binder Grail Arcade",
    description:
      "Daily Pokémon TCG games — grade cards, call comps, haggle, and flip your way to your own shop.",
    url: "https://bindergrail.com/arcade",
    images: [{ url: "/images/binder_grail_logo.png", width: 511, height: 234 }],
  },
  twitter: { card: "summary_large_image" },
};

export default function ArcadeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Interim (shell pass): the site header and footer are v2 and sit in their
  // own data-surface="arcade" blocks so they take the rose palette. The rest
  // of this layout (pixel fonts, ink ground, CrtOverlay) is the arcade
  // lane's to retire (spec 2026-12-11-revamp-shell-and-kit, lane D).
  // No fonts-system import here until the pixel faces are gone: sharing it
  // made Turbopack merge every font into one CSS chunk and preload all four
  // faces on every route (measured: 4 per route vs 1). Chrome renders in
  // the system sans stack meanwhile.
  return (
    <div
      className={`${display.variable} ${body.variable} ${num.variable} flex min-h-screen flex-col bg-ink-950 bg-[radial-gradient(var(--color-ink-800)_1px,transparent_1px)] [background-size:16px_16px] font-body text-arc-16 leading-[1.45] text-cream-100`}
    >
      <div data-surface="arcade">
        <SiteHeader current="arcade" />
      </div>
      <div className="flex flex-1 flex-col">{children}</div>
      <div data-surface="arcade">
        <Footer />
      </div>
      <CrtOverlay />
    </div>
  );
}
