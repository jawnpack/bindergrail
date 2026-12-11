import SiteFrame from "@/components/ui/SiteFrame";
import { systemFontClass } from "@/app/fonts-system";

// Pocket Money section: palette "pocket-money" (specs/2026-12-11-revamp-shell-and-kit.design-spec.md).
export default function PocketMoneyLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame surface="pocket-money" current="pocket-money" className={systemFontClass}>
      {children}
    </SiteFrame>
  );
}
