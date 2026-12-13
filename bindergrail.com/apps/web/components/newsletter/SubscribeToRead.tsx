"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Container from "@/components/ui/Container";
import { fieldErrorClass } from "@/components/ui/field";
import { quietLinkClass } from "@/components/ui/link";
import { NEWSLETTER_CADENCE } from "@/lib/site-config";

// Shown in place of an older issue to an account without the newsletter.
export default function SubscribeToRead({ title, url }: { title: string; url?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function subscribe() {
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter/toggle", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscribed: true }),
      });
      if (!res.ok) return setStatus("error");
      if (url) window.location.assign(url);
      else window.location.reload();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex-1 py-(--section-y-tight)">
      <Container width="wide" column="content">
        <Card className="flex max-w-prose flex-col items-start gap-(--space-5) p-5 md:p-8">
          <h1 className="text-title-l text-balance text-fg">
            Subscribe to the newsletter to see this
          </h1>
          <p className="text-ui text-pretty text-fg-muted">
            “{title}” is for Common Rare subscribers. It’s free, {NEWSLETTER_CADENCE}, and you
            can unsubscribe any time. The newest issue is open to every account.
          </p>
          <Button variant="primary" onClick={subscribe} disabled={status === "loading"}>
            {status === "loading" ? "Subscribing…" : "Subscribe and read"}
          </Button>
          {status === "error" ? (
            <p role="alert" className={fieldErrorClass}>
              That didn’t go through. Try again in a minute.
            </p>
          ) : null}
          <Link href="/newsletter" className={quietLinkClass}>
            <span aria-hidden="true">←</span>
            <span className="link-underline">Archive</span>
          </Link>
        </Card>
      </Container>
    </div>
  );
}
