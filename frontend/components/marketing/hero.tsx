"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { AuroraBackground } from "@/components/shared/aurora-background";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "./hero-preview";

const ease = [0.16, 1, 0.3, 1] as const;

function Particles() {
  const dots = Array.from({ length: 18 });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {dots.map((_, i) => {
        const left = (i * 53) % 100;
        const top = (i * 37) % 100;
        const delay = (i % 6) * 0.7;
        const size = (i % 3) + 2;
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-primary/60"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: size,
              height: size,
              boxShadow: "0 0 12px 2px hsl(var(--primary) / 0.6)",
            }}
            animate={{ y: [0, -22, 0], opacity: [0.15, 0.8, 0.15] }}
            transition={{
              duration: 5 + (i % 4),
              repeat: Infinity,
              delay,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <AuroraBackground />
      <Particles />

      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            <Link
              href="#features"
              className="group inline-flex items-center gap-2 rounded-full border border-border glass px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span className="flex h-5 items-center gap-1.5 rounded-full bg-primary/15 px-2 text-[11px] font-semibold text-primary">
                <Sparkles className="h-3 w-3" /> New
              </span>
              Powered by Google Gemini
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease }}
            className="mt-7 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl"
          >
            <span className="text-gradient-soft">Generate Winning</span>
            <br className="hidden sm:block" />{" "}
            <span className="text-gradient">Freelance Proposals</span>{" "}
            <span className="text-gradient-soft">in Seconds</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease }}
            className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Paste any job description and let AI craft a tailored proposal,
            cover letter, and follow-up that actually get replies — so you can
            spend less time writing and more time winning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button asChild variant="gradient" size="xl" className="w-full sm:w-auto">
              <Link href="/register">
                Start Free <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
              <Link href="#how-it-works">
                <PlayCircle className="h-5 w-5" /> Watch Demo
              </Link>
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="mt-5 text-xs text-muted-foreground/70"
          >
            No credit card required · Free forever plan · Cancel anytime
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div className="absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(50%_50%_at_50%_0%,hsl(var(--primary)/0.25),transparent_70%)] blur-2xl" />
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
