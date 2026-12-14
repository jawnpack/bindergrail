import Shell from "@/components/v2/Shell";
import AppNav, { type Section } from "@/components/v2/AppNav";

// Instant navigation shell for the signed-in routes, shown while the server
// fetches. Uses the real header and tabs so the swap to real content doesn't
// jump. The empty name leaves the avatar blank. Pulse respects reduced motion.
export default function PageSkeleton({
  active,
  blocks = 3,
}: {
  active?: Section;
  blocks?: number;
}) {
  return (
    <Shell>
      <AppNav active={active} displayName="" />
      <div
        aria-busy="true"
        aria-label="Loading"
        className={active === "dashboard" ? "v2-main" : "v2-main v2-narrow"}
      >
        {Array.from({ length: blocks }, (_, i) => (
          <div
            key={i}
            className={`v2-card pm-skeleton ${i === 0 ? "v2-skeleton-lead" : "v2-skeleton"}`}
          />
        ))}
      </div>
    </Shell>
  );
}
