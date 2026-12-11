import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

// Origins section: palette "origins" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function OriginsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="origins" current="origins" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
