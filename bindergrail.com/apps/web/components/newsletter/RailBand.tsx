import Container from "@/components/ui/Container";

// The Ledger's signature: one violet column (--bg-band, --w-rail wide) that
// runs behind the archive's rail from the header to the last month, on the
// same frame as every Container, so labels, the topic rail and the month
// cells all sit on it. From 1024px up (below that the rail stacks or drops).
// Decorative. Render first inside a `relative isolate` block.
export default function RailBand() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
      <Container width="wide" column="content" className="h-full [&>div]:h-full">
        <div className="h-full w-(--w-rail) bg-bg-band" />
      </Container>
    </div>
  );
}
