import Wordmark from "./Wordmark";
import SkipLink from "./SkipLink";

// v2 Form template header: the wordmark, linked home, over one hairline.
// Only inside a [data-surface] layout (reads --line). `section` names the
// surface beside the wordmark ("Account" on auth and settings pages). The
// layout's <main> must carry id="main" tabIndex={-1} for the skip link.
export default function WordmarkHeader({ section = "Account" }: { section?: string }) {
  return (
    <header className="relative border-b border-line">
      <SkipLink />
      <div className="mx-auto flex h-(--header-h) w-full max-w-wide items-center px-(--gutter)">
        <Wordmark section={section} />
      </div>
    </header>
  );
}
