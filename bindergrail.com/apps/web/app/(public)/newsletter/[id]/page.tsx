import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getIssue } from "@/lib/beehiiv";
import Band from "@/components/ui/Band";
import Kicker from "@/components/ui/Kicker";
import Button from "@/components/ui/Button";

export const dynamic = "force-dynamic";

function formatDate(unix: number) {
  return new Date(unix * 1000).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const issue = await getIssue(id);
  if (!issue) return { title: "Issue Not Found" };
  return {
    title: `${issue.title} | Common Rare`,
    robots: { index: false, follow: false },
  };
}

export default async function NewsletterIssuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const issue = await getIssue(id);
  if (!issue) notFound();

  return (
    <>
      <Band rule={false} rhythm="tight">
        <div className="mx-auto max-w-prose px-(--gutter) md:px-0">
          <Link
            href="/newsletter"
            className="mb-6 inline-flex min-h-11 items-center gap-2 text-meta text-fg-muted hover:text-fg"
          >
            <span aria-hidden="true">←</span> <span className="link-underline">Archive</span>
          </Link>
          <Kicker className="mb-4">
            Common Rare
          </Kicker>
          <h1 className="text-title-l text-balance text-fg">{issue.title}</h1>
          <time
            className="figures mt-5 block text-meta text-fg-muted"
            dateTime={new Date(issue.date * 1000).toISOString()}
          >
            {formatDate(issue.date)}
          </time>
        </div>
      </Band>

      <div className="flex-1 bg-bg px-(--gutter) py-(--section-y-tight)">
        <article
          className="prose mx-auto max-w-measure"
          dangerouslySetInnerHTML={{ __html: issue.content }}
        />
      </div>

      <Band rhythm="tight">
        <div className="mx-auto max-w-prose px-(--gutter) text-center md:px-0">
          <Kicker className="mb-3">
            Common Rare
          </Kicker>
          <p className="mb-6 text-title-m text-fg">Get every issue in your inbox.</p>
          <Button href="/newsletter" variant="primary">
            Browse the archive
          </Button>
        </div>
      </Band>
    </>
  );
}
