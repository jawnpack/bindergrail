import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

// The 404 message and its two exits. Rendered by app/not-found.tsx (inside a
// hub SiteFrame) and by section not-found files (inside their own frame), so
// the chrome is never doubled. Strings are copy slots.
export default function NotFoundContent() {
  return (
    <Container width="content" className="flex flex-1 flex-col justify-center py-(--section-y)">
      <p className="figures mb-6 font-mono text-caps uppercase text-fg-muted">Error 404 · Not found</p>
      <h1 className="max-w-measure text-title-l text-balance text-fg">
        This card&apos;s not in the binder.
      </h1>
      <p className="mt-4 max-w-measure-lead text-lead text-pretty text-fg-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button href="/" variant="primary" prefetch={false}>
          Back to homepage
        </Button>
        <Button href="/blog" variant="quiet" prefetch={false} className="text-fg">
          Browse all posts
        </Button>
      </div>
    </Container>
  );
}
