import Shell from "@/components/v2/Shell";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <Shell className="v2-auth">{children}</Shell>;
}
