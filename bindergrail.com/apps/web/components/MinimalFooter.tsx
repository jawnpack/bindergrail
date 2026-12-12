import FooterMeta from "@/components/FooterMeta";

// Account shell footer (Form template): no link columns, nothing to wander
// off to, just the meta row over a hairline so the page has a contentinfo
// landmark and the same closing line as every other surface.
export default function MinimalFooter() {
  return (
    <footer data-print="hide" className="border-t border-line bg-bg">
      <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--space-5)">
        <FooterMeta />
      </div>
    </footer>
  );
}
