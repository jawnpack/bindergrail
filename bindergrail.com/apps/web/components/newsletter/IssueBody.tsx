// The issue's HTML from Beehiiv inside the shared .prose column (app/prose.css,
// lane C2). The HTML is cleaned in lib/beehiiv.ts (backend stub 2 covers
// sanitizing and image sizing); the arbitrary variants below only stop
// email-sized images and tables from overflowing the measure on phones.
// Requested as .prose rules in the C3 spec; drop them here once C2 adds them.
export default function IssueBody({ html }: { html: string }) {
  return (
    <article
      className="prose [&_img]:h-auto [&_img]:max-w-full [&_table]:block [&_table]:max-w-full [&_table]:overflow-x-auto"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
