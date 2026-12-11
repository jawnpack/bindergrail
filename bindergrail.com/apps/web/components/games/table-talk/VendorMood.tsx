// Vendor mood as three hairline cells filled 1 to 3 in the status color, with
// the mood also stated as text (never color alone).
export type Tension = "calm" | "wary" | "edge";

// {{tabletalk.mood.*}} max 20
export const TENSION: Record<Tension, { label: string; fill: string; n: number }> = {
  calm: { label: "Relaxed", fill: "bg-status-ok", n: 1 },
  wary: { label: "Getting impatient", fill: "bg-status-warn", n: 2 },
  edge: { label: "On edge", fill: "bg-status-error", n: 3 },
};

export default function VendorMood({ tension, label }: { tension: Tension; label: string }) {
  const t = TENSION[tension];
  return (
    <div className="flex flex-col items-end gap-1.5">
      <span className="font-mono text-caps uppercase text-fg-muted">{label}</span>
      <span className="flex gap-1" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`h-2 w-5 rounded-1 border border-line-strong ${i < t.n ? t.fill : "bg-bg"}`}
          />
        ))}
      </span>
    </div>
  );
}
