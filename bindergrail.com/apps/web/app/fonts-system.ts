import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";

// The site's two faces, matching the Pocket Money revamp. Plus Jakarta Sans
// sets everything (500 text, 600 labels, 700 and 800 headings and money);
// Fraunces italic sets the small print notes (the .note class). Kept apart
// from the root layout because next/font preloads every face in a module on
// every route that imports it: each section layout imports this file.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  style: "italic",
  variable: "--font-fraunces",
  display: "swap",
});

// Sets both font variables on a surface's layout wrapper.
export const systemFontClass = `${jakarta.variable} ${fraunces.variable}`;
