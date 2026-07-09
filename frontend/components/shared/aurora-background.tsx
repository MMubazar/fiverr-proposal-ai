"use client";

import { cn } from "@/lib/utils";

/**
 * Animated gradient-mesh + aurora + floating orbs backdrop.
 * Purely decorative; sits behind content with pointer-events disabled.
 */
export function AuroraBackground({
  className,
  grid = true,
}: {
  className?: string;
  grid?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className,
      )}
    >
      {/* base radial wash */}
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_-10%,hsl(var(--primary)/0.18),transparent_60%)]" />

      {/* aurora blobs */}
      <div className="absolute -left-[10%] top-[-15%] h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,hsl(var(--brand-1)/0.35),transparent_65%)] blur-3xl animate-aurora" />
      <div
        className="absolute right-[-12%] top-[5%] h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,hsl(var(--brand-3)/0.32),transparent_65%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-6s" }}
      />
      <div
        className="absolute left-[30%] top-[28%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,hsl(var(--brand-2)/0.28),transparent_65%)] blur-3xl animate-aurora"
        style={{ animationDelay: "-11s" }}
      />

      {grid && (
        <div className="absolute inset-0 bg-grid opacity-[0.5] [mask-image:radial-gradient(70%_55%_at_50%_30%,#000,transparent)]" />
      )}

      {/* fade to background at bottom */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}
