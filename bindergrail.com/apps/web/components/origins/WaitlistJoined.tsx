import { useEffect, useRef } from "react";

// The confirmation that replaces the waitlist form. Takes focus on mount so a
// keyboard or screen reader user lands on it (the submit button is gone).
// Fades in over --motion-base; the global reduced-motion block removes it.
// Rendered only inside the WaitlistForm client island.
export default function WaitlistJoined({ alreadyOnList }: { alreadyOnList: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      className="max-w-measure-lead border-l-2 border-status-ok pl-(--space-4) transition-[opacity,translate] duration-(--motion-base) ease-system starting:translate-y-1 starting:opacity-0 focus:outline-none"
    >
      {/* {{origins.form.success.label}} max 24 */}
      <p className="font-mono text-caps uppercase text-status-ok">
        {alreadyOnList ? "Already on the list" : "On the list"}
      </p>
      {/* {{origins.form.success.body}} max 90 / {{origins.form.success.repeat}} max 90 */}
      <p className="mt-(--space-2) text-ui text-pretty text-fg">
        {alreadyOnList
          ? "This email was already on the Origins waitlist. Nothing else to do."
          : "We will email you when Origins opens."}
      </p>
    </div>
  );
}
