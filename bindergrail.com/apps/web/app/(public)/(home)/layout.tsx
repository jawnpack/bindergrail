import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

// Hub (home) section: palette "hub" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="hub" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
