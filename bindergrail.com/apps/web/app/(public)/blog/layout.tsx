import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

// Journal section: palette "journal" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="journal" current="blog" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
