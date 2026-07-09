"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Sparkles, Wand2 } from "lucide-react";

const THINKING = [
  "Analyzing client requirements…",
  "Understanding project goals…",
  "Generating personalized proposal…",
  "Finalizing response…",
];

const PROPOSAL = `Hi Sarah — I noticed you need a Shopify store that actually converts, not just looks pretty. That's exactly where I focus.

Here's how I'd approach it:
• Audit your current funnel to find the drop-off points
• Rebuild key pages around a single, clear conversion goal
• Set up clean analytics so we can prove the lift

I'd love to map out a quick plan tailored to your launch timeline. Free to chat this week?`;

export function HeroPreview() {
  const [phase, setPhase] = useState<"thinking" | "typing" | "done">(
    "thinking",
  );
  const [thinkStep, setThinkStep] = useState(0);
  const [typed, setTyped] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const clearAll = () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };

    function run() {
      clearAll();
      setPhase("thinking");
      setThinkStep(0);
      setTyped("");

      THINKING.forEach((_, i) => {
        timers.current.push(
          setTimeout(() => setThinkStep(i), i * 650),
        );
      });

      const typeStart = THINKING.length * 650;
      timers.current.push(
        setTimeout(() => {
          setPhase("typing");
          let i = 0;
          const tick = () => {
            i += Math.floor(Math.random() * 3) + 2;
            setTyped(PROPOSAL.slice(0, i));
            if (i < PROPOSAL.length) {
              timers.current.push(setTimeout(tick, 18));
            } else {
              setPhase("done");
              timers.current.push(setTimeout(run, 3200));
            }
          };
          tick();
        }, typeStart),
      );
    }

    run();
    return clearAll;
  }, []);

  return (
    <div className="overflow-hidden rounded-2xl border border-border glass-strong shadow-2xl">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-border/70 px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex items-center gap-2 rounded-md bg-secondary/50 px-3 py-1 text-[11px] text-muted-foreground">
          <Sparkles className="h-3 w-3 text-primary" />
          proposalai.app/generate
        </div>
      </div>

      <div className="grid gap-px bg-border/40 sm:grid-cols-[0.9fr_1.1fr]">
        {/* input side */}
        <div className="space-y-3 bg-card/60 p-5">
          <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Job Description
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-5/6 rounded-full bg-secondary" />
            <div className="h-2.5 w-full rounded-full bg-secondary" />
            <div className="h-2.5 w-3/4 rounded-full bg-secondary" />
            <div className="h-2.5 w-2/3 rounded-full bg-secondary/70" />
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {["Shopify", "CRO", "Liquid"].map((s) => (
              <span
                key={s}
                className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 rounded-lg bg-[linear-gradient(110deg,hsl(var(--brand-1)),hsl(var(--brand-3)))] py-2 text-xs font-semibold text-white">
            <Wand2 className="h-3.5 w-3.5" /> Generate
          </div>
        </div>

        {/* output side */}
        <div className="relative min-h-[280px] bg-background/40 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Generated Proposal
            </div>
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-secondary/60 text-muted-foreground">
              {phase === "done" ? (
                <Check className="h-3.5 w-3.5 text-[hsl(var(--success))]" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {phase === "thinking" ? (
              <motion.div
                key="thinking"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-2.5 pt-4"
              >
                {THINKING.map((t, i) => (
                  <div
                    key={t}
                    className={`flex items-center gap-2 text-xs transition-colors ${
                      i <= thinkStep
                        ? "text-foreground"
                        : "text-muted-foreground/40"
                    }`}
                  >
                    {i < thinkStep ? (
                      <Check className="h-3.5 w-3.5 text-[hsl(var(--success))]" />
                    ) : i === thinkStep ? (
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map((d) => (
                          <motion.span
                            key={d}
                            className="h-1 w-1 rounded-full bg-primary"
                            animate={{ opacity: [0.3, 1, 0.3] }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              delay: d * 0.18,
                            }}
                          />
                        ))}
                      </span>
                    ) : (
                      <span className="h-1.5 w-1.5 rounded-full border border-current" />
                    )}
                    {t}
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.pre
                key="typing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="whitespace-pre-wrap font-sans text-[12.5px] leading-relaxed text-foreground/90"
              >
                {typed}
                {phase === "typing" && (
                  <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-pulse bg-primary" />
                )}
              </motion.pre>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
