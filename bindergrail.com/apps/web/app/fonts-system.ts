import { Inter, JetBrains_Mono } from "next/font/google";

// Design system v2 fonts (specs/design-system.md). Kept apart from fonts.ts
// because next/font preloads every face in a module on every route that
// imports it: only migrated layouts import this file.
//
// Inter for text and display, JetBrains Mono for labels and figures.
// Weights 400 and 500 only, so the two static weights load instead of the
// full variable axis. Applied per migrated layout (account so far), never
// the root. The [data-surface] rule in globals.css sets the face from
// these variables.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

// Mono sets small single-line labels only, so a late swap cannot shift
// layout: not preloaded.
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
});

// Sets the v2 font variables on a migrated surface's layout wrapper.
export const systemFontClass = `${inter.variable} ${jetbrainsMono.variable}`;
