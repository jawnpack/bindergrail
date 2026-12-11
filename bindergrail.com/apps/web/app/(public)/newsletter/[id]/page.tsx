import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getIssue, getIssues } from "@/lib/beehiiv";
import IssueView from "@/components/newsletter/IssueView";
import { findNeighbors } from "@/components/newsletter/format";

export const dynamic = "force-dynamic";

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

// Auth gate and data only. The list (cached for an hour in lib/beehiiv)
// supplies the issue number and the previous/next neighbors.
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

  const [issue, issues] = await Promise.all([getIssue(id), getIssues()]);
  if (!issue) notFound();

  return <IssueView issue={issue} neighbors={findNeighbors(issues, id)} />;
}
