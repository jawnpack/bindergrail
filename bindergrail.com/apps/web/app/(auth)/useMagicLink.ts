"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { friendlyMagicLinkError, MAGIC_LINK_ERRORS } from "@/lib/auth-errors";

export type MagicLinkStatus = "idle" | "loading" | "sent" | "error";

// Sends a Supabase magic link and tracks the request. No markup here.
export function useMagicLink() {
  const [status, setStatus] = useState<MagicLinkStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function send(email: string) {
    setStatus("loading");
    setErrorMsg("");

    let error: { message?: string; status?: number; code?: string } | null = null;
    try {
      const supabase = createClient();
      ({ error } = await supabase.auth.signInWithOtp({
        email,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      }));
    } catch {
      setErrorMsg(MAGIC_LINK_ERRORS.network);
      setStatus("error");
      return;
    }

    if (error) {
      setErrorMsg(friendlyMagicLinkError(error));
      setStatus("error");
    } else {
      setStatus("sent");
    }
  }

  return { status, errorMsg, send };
}
