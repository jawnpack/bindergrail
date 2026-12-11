import MagicLinkForm from "../MagicLinkForm";
import AuthIntro from "../AuthIntro";

export default function LoginPage() {
  return (
    <MagicLinkForm
      header={<AuthIntro title="Sign in" intro="Enter your email and we'll send you a magic link." />}
      sentAction="sign in"
    />
  );
}
