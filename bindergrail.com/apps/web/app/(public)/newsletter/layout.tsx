import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

// Newsletter section: palette "newsletter" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function NewsletterLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="newsletter" current="newsletter" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
