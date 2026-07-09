"use client";

import { motion } from "framer-motion";
import { Check, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const THINKING_STEPS = [
  "Analyzing client requirements…",
  "Understanding project goals…",
  "Generating personalized proposal…",
  "Finalizing response…",
];

export function ThinkingIndicator({ step }: { step: number }) {
  const progress = Math.min(100, ((step + 1) / THINKING_STEPS.length) * 100);

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-primary/12 text-primary">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span className="absolute inset-0 rounded-xl ring-1 ring-primary/30 animate-pulse-glow" />
        </span>
        <div>
          <div className="text-sm font-semibold text-foreground">
            AI is working…
          </div>
          <div className="text-xs text-muted-foreground">
            Crafting your tailored proposal
          </div>
        </div>
      </div>

      <Progress value={progress} className="mb-5" />

      <div className="space-y-3">
        {THINKING_STEPS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-2.5 text-sm transition-colors ${
                done || active
                  ? "text-foreground"
                  : "text-muted-foreground/40"
              }`}
            >
              <span className="flex h-5 w-5 items-center justify-center">
                {done ? (
                  <Check className="h-4 w-4 text-[hsl(var(--success))]" />
                ) : active ? (
                  <span className="flex gap-0.5">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-primary"
                        animate={{ scale: [0.6, 1, 0.6], opacity: [0.4, 1, 0.4] }}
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
              </span>
              {label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
