import type { Metadata } from "next";
import IntroPlayer from "@/components/v2/IntroPlayer";
import Shell from "@/components/v2/Shell";

export const metadata: Metadata = { title: "What it does" };

export default function IntroPage() {
  return (
    <Shell className="v2-flat">
      <IntroPlayer />
    </Shell>
  );
}
