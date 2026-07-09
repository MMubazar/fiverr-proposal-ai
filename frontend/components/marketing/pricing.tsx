"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Free",
    price: "$0",
    cadence: "forever",
    desc: "Perfect for trying things out and landing your first wins.",
    features: [
      "15 proposals / month",
      "Cover letters & follow-ups",
      "Proposal history",
      "3 smart templates",
    ],
    cta: "Start Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "/month",
    desc: "For active freelancers who pitch every single day.",
    features: [
      "500 proposals / month",
      "All smart templates",
      "Advanced tone controls",
      "Priority AI generation",
      "Success scoring",
    ],
    cta: "Upgrade to Pro",
    highlighted: true,
  },
  {
    name: "Agency",
    price: "$49",
    cadence: "/month",
    desc: "For teams and agencies scaling outreach across clients.",
    features: [
      "Unlimited proposals",
      "Everything in Pro",
      "Team workspace (soon)",
      "Custom templates",
      "Dedicated support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border glass px-3 py-1 text-xs font-medium text-primary">
            Pricing
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Simple pricing that{" "}
            <span className="text-gradient">scales with you</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Start free. Upgrade when you&apos;re winning more. No hidden fees.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7",
                  p.highlighted
                    ? "border-primary/40 bg-card glow"
                    : "border-border bg-card",
                )}
              >
                {p.highlighted && (
                  <>
                    <div className="absolute inset-0 -z-10 rounded-2xl bg-[radial-gradient(60%_40%_at_50%_0%,hsl(var(--primary)/0.18),transparent_70%)]" />
                    <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-[linear-gradient(110deg,hsl(var(--brand-1)),hsl(var(--brand-3)))] px-3 py-1 text-[11px] font-semibold text-white shadow-lg">
                      <Sparkles className="h-3 w-3" /> Most Popular
                    </span>
                  </>
                )}

                <h3 className="text-lg font-semibold text-foreground">
                  {p.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    {p.price}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {p.cadence}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <Button
                    asChild
                    variant={p.highlighted ? "gradient" : "secondary"}
                    size="lg"
                    className="w-full"
                  >
                    <Link href="/register">{p.cta}</Link>
                  </Button>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
