"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export type MagicLinkStatus = "idle" | "loading" | "sent" | "error";

// Sends a Supabase magic link and tracks the request. No markup here.
export function useMagicLink() {
  const [status, setStatus] = useState<MagicLinkStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function send(email: string) {
    setStatus("loading");
    setErrorMsg("");

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });

    if (error) {
      setErrorMsg(error.message);
      setStatus("error");
    } else {
      setStatus("sent");
    }
  }

  return { status, errorMsg, send };
}
