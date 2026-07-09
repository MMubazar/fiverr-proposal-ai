"use client";

import { CountUp } from "@/components/shared/count-up";
import { Reveal } from "@/components/shared/reveal";

const stats = [
  { to: 10000, suffix: "+", label: "Proposals Generated" },
  { to: 2500, suffix: "+", label: "Freelancers" },
  { to: 85, suffix: "%", label: "Faster Proposal Writing" },
  { to: 4.9, suffix: "/5", label: "Average Rating", decimals: 1 },
];

const brands = [
  "Upwork",
  "Fiverr",
  "Freelancer",
  "Toptal",
  "PeoplePerHour",
  "Contra",
  "Guru",
];

export function SocialProof() {
  return (
    <section className="relative border-y border-border/60 py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-center">
                <div className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  <CountUp
                    to={s.to}
                    suffix={s.suffix}
                    decimals={s.decimals ?? 0}
                    className="text-gradient"
                  />
                </div>
                <div className="mt-1.5 text-xs text-muted-foreground sm:text-sm">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-14 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground/60">
            Built for every major freelance platform
          </p>
          <div className="relative mt-6 overflow-hidden mask-fade-x">
            <div className="flex w-max animate-marquee gap-12">
              {[...brands, ...brands].map((b, i) => (
                <span
                  key={`${b}-${i}`}
                  className="text-lg font-semibold tracking-tight text-muted-foreground/45"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
