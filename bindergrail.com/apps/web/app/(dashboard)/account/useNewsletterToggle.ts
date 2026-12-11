import { useState } from "react";

type Status = "idle" | "loading" | "error";

// Subscription state and the request that flips it. The switch only renders.
export function useNewsletterToggle(initialSubscribed: boolean) {
  const [subscribed, setSubscribed] = useState(initialSubscribed);
  const [status, setStatus] = useState<Status>("idle");

  async function toggle() {
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscribed: !subscribed }),
      });
      if (res.ok) {
        setSubscribed((prev) => !prev);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return { subscribed, status, toggle };
}
