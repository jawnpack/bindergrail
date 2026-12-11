"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

// The only client code in the site header: opens and closes the small-screen
// menu. The menu itself is server-rendered and passed in as children.
// Keyboard: Enter/Space toggles (native button), Escape closes and returns
// focus to the button, choosing a link closes it.
export default function MenuToggle({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className="-mr-3 inline-flex min-h-11 items-center gap-2 rounded-2 px-3 font-mono text-caps uppercase text-fg lg:hidden"
      >
        <span aria-hidden="true" className="relative block h-2.5 w-4">
          <span
            className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-(--motion-base) ease-system ${open ? "top-1 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 block h-px w-4 bg-current transition-transform duration-(--motion-base) ease-system ${open ? "top-1 -rotate-45" : "top-2"}`}
          />
        </span>
        {open ? "Close" : "Menu"}
      </button>
      <div
        id={panelId}
        hidden={!open}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setOpen(false);
        }}
        // Opens with a 200ms fade and 4px drop (@starting-style); closing is
        // instant. The global reduced-motion block zeroes the transition.
        className="absolute inset-x-0 top-full z-40 border-b border-line bg-bg shadow-overlay transition-[opacity,translate] duration-(--motion-slow) ease-system starting:-translate-y-1 starting:opacity-0 lg:hidden"
      >
        {children}
      </div>
    </>
  );
}
