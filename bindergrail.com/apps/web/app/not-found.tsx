import SiteFrame from "@/components/ui/SiteFrame";
import NotFoundContent from "@/components/NotFoundContent";

// Root 404 (unmatched URLs). Hub palette with the full site chrome. It lives
// in the root segment, so it deliberately imports no next/font module: that
// would preload the face on every route. It renders in the system sans
// stack (--font-jakarta is undefined here, so the [data-surface] stack falls
// back). Status stays 404.
export default function NotFound() {
  return (
    <SiteFrame surface="hub">
      <NotFoundContent />
    </SiteFrame>
  );
}
