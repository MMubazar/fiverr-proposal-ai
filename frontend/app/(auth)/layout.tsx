import Link from "next/link";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { Logo } from "@/components/shared/logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <AuroraBackground grid={false} />
      <header className="flex items-center justify-between px-6 py-6">
        <Logo />
        <Link
          href="/"
          className="text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          ← Back home
        </Link>
      </header>
      <div className="flex flex-1 items-center justify-center px-5 pb-16">
        {children}
      </div>
    </div>
  );
}
