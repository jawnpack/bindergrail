import { Plus_Jakarta_Sans } from "next/font/google";

// The revamp's one typeface. Kept here, not in the root layout, so the current
// app doesn't preload it.
export const appFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-app",
  display: "swap",
});
