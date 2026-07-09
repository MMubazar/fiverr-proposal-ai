"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function CTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border glass-strong px-6 py-16 text-center sm:px-12">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,hsl(var(--primary)/0.22),transparent_70%)]" />
            <div className="absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--brand-3)/0.25),transparent_70%)] blur-3xl animate-float-slow" />
            <div className="absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,hsl(var(--brand-1)/0.25),transparent_70%)] blur-3xl animate-float" />

            <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
              Start winning more freelance clients today
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Join thousands of freelancers using AI to pitch faster, smarter,
              and win more often. It&apos;s free to get started.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="gradient" size="xl">
                <Link href="/register">
                  Start Free <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="glass" size="xl">
                <Link href="#pricing">View Pricing</Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
