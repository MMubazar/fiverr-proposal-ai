import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/providers/auth-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ProposalAI — Generate Winning Freelance Proposals in Seconds",
    template: "%s · ProposalAI",
  },
  description:
    "AI-powered proposals, cover letters, and follow-ups that win more freelance clients. Paste a job, generate a tailored proposal in seconds.",
  keywords: [
    "freelance proposals",
    "AI proposal generator",
    "Upwork proposals",
    "Fiverr proposals",
    "cover letter generator",
  ],
  authors: [{ name: "ProposalAI" }],
  openGraph: {
    title: "ProposalAI — Win more freelance clients with AI",
    description:
      "Generate tailored, high-converting proposals in seconds with AI.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-primary/30">
        <AuthProvider>{children}</AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
