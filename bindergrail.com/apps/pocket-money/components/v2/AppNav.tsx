"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { DEFAULT_AVATAR_COLOR } from "@/lib/pocket-money/avatar";

export type Section = "dashboard" | "activity" | "recurring" | "wishlist";

const LINKS: Array<{ id: Section; href: string; label: string; icon: string }> = [
  { id: "dashboard", href: "/dashboard", label: "Home", icon: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { id: "activity", href: "/activity", label: "Activity", icon: "M5 7h14M5 12h14M5 17h9" },
  { id: "recurring", href: "/recurring", label: "Recurring", icon: "M5 9a7 7 0 0112-3l2 2m0-4v4h-4M19 15a7 7 0 01-12 3l-2-2m0 4v-4h4" },
  { id: "wishlist", href: "/wishlist", label: "Wishlist", icon: "M12 4l2.5 5 5.5.8-4 3.9 1 5.5-5-2.6-5 2.6 1-5.5-4-3.9 5.5-.8z" },
];

function initials(name: string | null): string {
  const parts = name?.trim().split(/\s+/) ?? [];
  if (!parts.length) return "?";
  const letters =
    parts.length === 1
      ? parts[0].slice(0, 2)
      : parts[0][0] + parts[parts.length - 1][0];
  return letters.toUpperCase();
}

/** Header, bottom tabs on phones, and the add button where a page has one. */
export default function AppNav({
  active,
  displayName,
  avatarColor,
  onAdd,
}: {
  active?: Section;
  displayName: string | null;
  avatarColor?: string | null;
  onAdd?: () => void;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !menuRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  async function signOut() {
    await createClient().auth.signOut();
    router.push("/login");
    router.refresh();
  }

  const links = LINKS.map((l) => (
    <Link key={l.id} href={l.href} aria-current={active === l.id ? "page" : undefined}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={l.icon} />
      </svg>
      {l.label}
    </Link>
  ));

  return (
    <>
      <header className="v2-header">
        <div className="v2-bar">
          <Link href="/dashboard" className="v2-mark">
            pocket <span>money</span>
          </Link>
          <nav className="v2-nav" aria-label="Main">
            {links}
          </nav>
          <div className="v2-end">
            {onAdd && (
              <button type="button" className="pm-btn pm-btn-primary v2-add-inline" onClick={onAdd}>
                Log transaction
              </button>
            )}
            <div ref={menuRef} style={{ position: "relative" }}>
              <button
                type="button"
                className="v2-avatar"
                style={{ backgroundColor: avatarColor ?? DEFAULT_AVATAR_COLOR }}
                aria-label="Account menu"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
              >
                {initials(displayName)}
              </button>
              {open && (
                <div className="v2-menu">
                  {displayName && <p>{displayName}</p>}
                  <Link href="/account">Account</Link>
                  <button type="button" onClick={signOut}>
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      <nav className="v2-tabs" aria-label="Sections">
        {links.slice(0, 2)}
        {onAdd ? (
          <button type="button" className="v2-log" onClick={onAdd}>
            <span aria-hidden="true">+</span>
            Log
          </button>
        ) : (
          <Link href="/dashboard?log=1" className="v2-log">
            <span aria-hidden="true">+</span>
            Log
          </Link>
        )}
        {links.slice(2)}
      </nav>
    </>
  );
}
