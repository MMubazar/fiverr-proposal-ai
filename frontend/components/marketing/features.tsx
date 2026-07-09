"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Mail,
  MessageSquareReply,
  History,
  LayoutTemplate,
  Sparkles,
} from "lucide-react";
import { Reveal, StaggerGroup, staggerItem } from "@/components/shared/reveal";

const features = [
  {
    icon: FileText,
    title: "AI Proposal Generation",
    desc: "Paste a job post and get a tailored, persuasive proposal in seconds — structured to win replies, not get ignored.",
    span: "md:col-span-2",
  },
  {
    icon: Mail,
    title: "Cover Letters",
    desc: "Polished, formal cover letters generated alongside every proposal.",
  },
  {
    icon: MessageSquareReply,
    title: "Follow-Up Messages",
    desc: "Smart nudges that add value and bring clients back to the table.",
  },
  {
    icon: History,
    title: "Proposal History",
    desc: "Every generation saved, searchable, and ready to reuse or refine.",
  },
  {
    icon: LayoutTemplate,
    title: "Smart Templates",
    desc: "Battle-tested starting points for dev, design, writing, marketing and more.",
    span: "md:col-span-2",
  },
];

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border glass px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="h-3.5 w-3.5" /> Features
          </span>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything you need to{" "}
            <span className="text-gradient">win more clients</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A complete AI workspace designed around the way freelancers
            actually pitch — from first message to closed deal.
          </p>
        </Reveal>

        <StaggerGroup className="mt-14 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              className={f.span ?? ""}
            >
              <FeatureCard {...f} />
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof FileText;
  title: string;
  desc: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.25),transparent_70%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary/60 text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="relative mt-5 text-base font-semibold text-foreground">
        {title}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">
        {desc}
      </p>
    </motion.div>
  );
}
