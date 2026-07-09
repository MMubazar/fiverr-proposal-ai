"use client";

import { motion } from "framer-motion";
import { ClipboardPaste, Sparkles, Send } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";

const steps = [
  {
    icon: ClipboardPaste,
    step: "01",
    title: "Paste Job Description",
    desc: "Drop in the job post from Upwork, Fiverr, or anywhere. Add your skills and pick a tone.",
  },
  {
    icon: Sparkles,
    step: "02",
    title: "AI Generates Proposal",
    desc: "Watch the AI analyze the brief and craft a tailored proposal, cover letter, and follow-up in real time.",
  },
  {
    icon: Send,
    step: "03",
    title: "Send to Client",
    desc: "Copy, refine, or regenerate. Paste it into your platform and start winning more replies.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-24">
      <div className="absolute inset-0 -z-10 bg-dots opacity-40 [mask-image:radial-gradient(60%_50%_at_50%_50%,#000,transparent)]" />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border glass px-3 py-1 text-xs font-medium text-primary">
            How it works
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            From job post to{" "}
            <span className="text-gradient">winning pitch</span> in 3 steps
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-[2.75rem] hidden h-px bg-gradient-to-r from-transparent via-border to-transparent md:block" />

          {steps.map((s, i) => (
            <Reveal key={s.step} delay={i * 0.12} className="relative">
              <div className="flex flex-col items-center text-center">
                <motion.div
                  whileHover={{ scale: 1.06 }}
                  className="relative z-10 flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-2xl border border-border glass-strong"
                >
                  <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.25),transparent_70%)]" />
                  <s.icon className="relative h-7 w-7 text-primary" />
                  <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[linear-gradient(135deg,hsl(var(--brand-1)),hsl(var(--brand-3)))] text-[11px] font-bold text-white shadow-lg">
                    {s.step}
                  </span>
                </motion.div>
                <h3 className="mt-6 text-lg font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
