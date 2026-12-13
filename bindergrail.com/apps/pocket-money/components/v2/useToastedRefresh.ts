"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

/** Show a message and reload server data after a write. */
export function useToastedRefresh() {
  const router = useRouter();
  const [toast, setToast] = useState<string | null>(null);
  return {
    toast,
    setToast,
    done(message: string) {
      setToast(message);
      router.refresh();
    },
  };
}
