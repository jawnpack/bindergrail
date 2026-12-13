import MagicLinkForm from "../MagicLinkForm";
import AuthIntro from "../AuthIntro";
import type { Metadata } from "next";
import { getIssues } from "@/lib/beehiiv";

// Private page: robots noindex comes from the route group layout.
export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ issue?: string | string[] }>;
}) {
  const { issue: issueId } = await searchParams;
  const issue = issueId ? (await getIssues()).find((i) => i.id === issueId) : undefined;

  return (
    <MagicLinkForm
      header={
        issue ? (
          <AuthIntro
            title="Log in to see this article"
            intro={`“${issue.title}” is free with a Binder Grail account. Enter your email and we'll send you a magic link.`}
          />
        ) : (
          <AuthIntro title="Sign in" intro="Enter your email and we'll send you a magic link." />
        )
      }
      sentAction={issue ? "sign in and read" : "sign in"}
      issueId={issue?.id}
    />
  );
}
