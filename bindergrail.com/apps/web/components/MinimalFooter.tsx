import FooterMeta from "@/components/FooterMeta";

// Account shell footer (Form template): no link columns, nothing to wander
// off to, just the closing row so the page has a contentinfo landmark.
export default function MinimalFooter() {
  return (
    <footer data-print="hide">
      <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--space-5)">
        <FooterMeta />
      </div>
    </footer>
  );
}
