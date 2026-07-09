"use client";

import { useState, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function SkillsInput({
  value,
  onChange,
  placeholder = "Type a skill and press Enter",
}: {
  value: string[];
  onChange: (skills: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  function add(skill: string) {
    const s = skill.trim();
    if (!s) return;
    if (value.some((v) => v.toLowerCase() === s.toLowerCase())) return;
    if (value.length >= 12) return;
    onChange([...value, s]);
    setDraft("");
  }

  function remove(skill: string) {
    onChange(value.filter((v) => v !== skill));
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(draft);
    } else if (e.key === "Backspace" && !draft && value.length) {
      remove(value[value.length - 1]);
    }
  }

  return (
    <div
      className={cn(
        "flex min-h-11 flex-wrap items-center gap-1.5 rounded-lg border border-input bg-secondary/40 px-2.5 py-2 transition-colors focus-within:border-primary/60 focus-within:ring-2 focus-within:ring-primary/25",
      )}
    >
      {value.map((skill) => (
        <span
          key={skill}
          className="inline-flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-xs font-medium text-primary"
        >
          {skill}
          <button
            type="button"
            onClick={() => remove(skill)}
            className="text-primary/70 hover:text-primary"
            aria-label={`Remove ${skill}`}
          >
            <X className="h-3 w-3" />
          </button>
        </span>
      ))}
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => add(draft)}
        placeholder={value.length === 0 ? placeholder : ""}
        className="min-w-[120px] flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
      />
    </div>
  );
}
