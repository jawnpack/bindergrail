import { useEffect, useRef, type RefObject } from "react";

// When `step` changes (a new phase, card or vendor), bring the top of the
// game panel back into view if it has scrolled above the viewport. On a phone
// the panel is taller than the screen, so without this the next screen can
// open out of sight. Skips the first render; instant under reduced motion.
export function useKeepInView(ref: RefObject<HTMLElement | null>, step: string) {
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top >= 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" });
  }, [ref, step]);
}
