import Link from "next/link";
import MagicLinkForm from "../MagicLinkForm";
import AuthIntro from "../AuthIntro";
import type { Metadata } from "next";

// Private page: robots noindex comes from the route group layout.
export const metadata: Metadata = { title: "Create your account" };

export default function SignUpPage() {
  return (
    <MagicLinkForm
      header={
        <AuthIntro
          title="Create your account"
          intro="A free account opens every Common Rare issue in the archive. Enter your email for a magic link."
        />
      }
      sentAction="create your account"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center text-accent-text underline decoration-1 underline-offset-3 hover:text-fg"
          >
            Sign in
          </Link>
        </>
      }
    />
  );
}
