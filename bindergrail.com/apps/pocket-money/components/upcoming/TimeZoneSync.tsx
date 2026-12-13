"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { localTimeZone } from "@/lib/pocket-money/today";

/** Saves the device's time zone so the server agrees on what "today" is. */
export default function TimeZoneSync({
  userId,
  saved,
}: {
  userId: string;
  saved: string | null;
}) {
  const router = useRouter();

  useEffect(() => {
    const zone = localTimeZone();
    if (!zone || zone === saved) return;
    createClient()
      .from("pm_user_settings")
      .upsert({ user_id: userId, timezone: zone })
      .then(({ error }) => {
        if (!error) router.refresh();
      });
  }, [userId, saved, router]);

  return null;
}
