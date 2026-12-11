import Link from "next/link";
import MagicLinkForm from "../MagicLinkForm";
import AuthIntro from "../AuthIntro";

export default function SignUpPage() {
  return (
    <MagicLinkForm
      header={
        <AuthIntro
          title="Create your account"
          intro="Enter your email and we'll send you a magic link to get started."
        />
      }
      sentAction="create your account"
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-accent-text underline decoration-1 underline-offset-3 hover:text-fg"
          >
            Sign in
          </Link>
        </>
      }
    />
  );
}
