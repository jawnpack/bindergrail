// "Skip to content": the first tab stop on every page. Visually hidden until
// focused. Targets the shell's <main id="main" tabIndex={-1}>, so any layout
// that renders it must give its <main> that id.
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-2 focus:bg-bg focus:px-4 focus:text-ui focus:text-fg"
    >
      Skip to content
    </a>
  );
}
