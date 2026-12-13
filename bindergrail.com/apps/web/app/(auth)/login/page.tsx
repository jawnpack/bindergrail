import MagicLinkForm from "../MagicLinkForm";
import AuthIntro from "../AuthIntro";
import type { Metadata } from "next";

// Private page: robots noindex comes from the route group layout.
export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <MagicLinkForm
      header={<AuthIntro title="Sign in" intro="Enter your email and we'll send you a magic link." />}
      sentAction="sign in"
    />
  );
}
