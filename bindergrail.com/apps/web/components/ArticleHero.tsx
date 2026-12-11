import Kicker from "@/components/ui/Kicker";

type Props = {
  title: string;
  tag: string;
  date: string;
  dateTime: string;
  readingMinutes: number;
  lede?: string;
};

// The article title block, set like a printed page: kicker, headline, lede,
// a meta line, and a hairline rule beneath that hands off to the body.
export default function ArticleHero({ title, tag, date, dateTime, readingMinutes, lede }: Props) {
  return (
    <header className="mb-10 border-b border-line pb-8">
      <Kicker className="mb-4">{tag}</Kicker>
      <h1 className="text-title-l text-balance text-fg">{title}</h1>
      {lede ? (
        <p className="mt-5 max-w-measure text-lead text-pretty text-fg-muted">{lede}</p>
      ) : null}
      <p className="figures mt-6 text-meta text-fg-muted">
        <time dateTime={dateTime}>{date}</time>
        <span aria-hidden="true" className="mx-2">·</span>
        {readingMinutes} min read
      </p>
    </header>
  );
}
