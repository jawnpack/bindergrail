import Link from "next/link";
import Image from "next/image";

// v2 Form template header: the wordmark, linked home, over one hairline.
// Only inside a [data-surface] layout (reads --line).
export default function WordmarkHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto w-full max-w-wide px-(--gutter) py-(--space-4)">
        <Link href="/" prefetch={false} className="inline-flex min-h-11 items-center" aria-label="Binder Grail home">
          <Image
            src="/images/binder_grail_logo.png"
            alt="Binder Grail"
            width={511}
            height={234}
            sizes="96px"
            priority
            className="h-11 w-auto object-contain object-left"
          />
        </Link>
      </div>
    </header>
  );
}
