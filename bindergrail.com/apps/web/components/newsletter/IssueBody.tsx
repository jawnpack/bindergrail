// The issue's HTML from Beehiiv inside the shared .prose column (app/prose.css,
// lane C2). The HTML is cleaned in lib/beehiiv.ts (backend stub 2 covers
// sanitizing and image sizing); .prose keeps email-sized images and tables
// inside the measure (img height auto + max-width, tables scroll in a block).
export default function IssueBody({ html }: { html: string }) {
  return <article className="prose" dangerouslySetInnerHTML={{ __html: html }} />;
}
