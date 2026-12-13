import Wordmark from "./Wordmark";
import SkipLink from "./SkipLink";

// Form template header: the wordmark, linked home, on a white bar.
// Only inside a [data-surface] layout. The layout's <main> must carry
// id="main" tabIndex={-1} for the skip link.
export default function WordmarkHeader() {
  return (
    <header className="relative bg-surface shadow-card">
      <SkipLink />
      <div className="mx-auto flex h-(--header-h) w-full max-w-wide items-center px-(--gutter)">
        <Wordmark />
      </div>
    </header>
  );
}
