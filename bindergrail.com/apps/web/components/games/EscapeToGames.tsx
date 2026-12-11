"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Escape returns to the games list from any game screen. A game that uses
// Escape itself (the Gut Check zoom view) calls preventDefault, and this
// listener then leaves the key alone. Renders nothing.
export default function EscapeToGames() {
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) router.push("/arcade");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router]);
  return null;
}
