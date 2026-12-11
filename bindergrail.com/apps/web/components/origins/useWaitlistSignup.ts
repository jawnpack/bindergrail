import { useState } from "react";

// State and request for the waitlist form (used only by the WaitlistForm
// client island, which is the "use client" boundary). Contract unchanged: POST
// /api/waitlist { email, source, optedIntoNewsletter } -> 200
// { success, alreadyOnList } | 400 { error } (bad email or body) | 500.
export type WaitlistStatus = "idle" | "loading" | "joined" | "invalid" | "failed";

function readAlreadyOnList(data: unknown): boolean {
  return (
    typeof data === "object" &&
    data !== null &&
    "alreadyOnList" in data &&
    (data as { alreadyOnList: unknown }).alreadyOnList === true
  );
}

export function useWaitlistSignup(source: string) {
  const [status, setStatus] = useState<WaitlistStatus>("idle");
  const [alreadyOnList, setAlreadyOnList] = useState(false);

  async function join(email: string, optedIntoNewsletter: boolean) {
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, optedIntoNewsletter }),
      });
      if (res.ok) {
        const data: unknown = await res.json().catch(() => null);
        setAlreadyOnList(readAlreadyOnList(data));
        setStatus("joined");
      } else {
        // 400 is the route rejecting the address; anything else is on us.
        setStatus(res.status === 400 ? "invalid" : "failed");
      }
    } catch {
      setStatus("failed");
    }
  }

  return { status, alreadyOnList, join, markInvalid: () => setStatus("invalid") };
}
