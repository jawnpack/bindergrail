import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getIssue, getIssues } from "@/lib/beehiiv";
import IssueView from "@/components/newsletter/IssueView";
import SubscribeToRead from "@/components/newsletter/SubscribeToRead";
import { canReadIssue } from "@/lib/auth-reconcile";
import { readSubscription } from "@/lib/subscription";
import { findNeighbors } from "@/components/newsletter/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const issue = await getIssue(id);
  if (!issue) return { title: "Issue not found" };
  return {
    title: issue.title,
    robots: { index: false, follow: false },
  };
}

// Auth and subscriber gates, and data. The list (cached for an hour in lib/beehiiv)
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

  const subscribed = await readSubscription(supabase, user);
  if (!canReadIssue(subscribed, id, issues[0]?.id)) {
    return <SubscribeToRead title={issue.title} url={issues.find((i) => i.id === id)?.url} />;
  }

  return <IssueView issue={issue} neighbors={findNeighbors(issues, id)} />;
}
