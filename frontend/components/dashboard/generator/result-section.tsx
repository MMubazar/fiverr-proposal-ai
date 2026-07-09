"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Pencil, X, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { CopyButton } from "@/components/shared/copy-button";

export function ResultSection({
  icon: Icon,
  title,
  text,
  streaming,
  active,
  editable,
  onSave,
  delay = 0,
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  streaming?: boolean;
  active?: boolean;
  editable?: boolean;
  onSave?: (value: string) => Promise<void> | void;
  delay?: number;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(text);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!editing) setDraft(text);
  }, [text, editing]);

  async function save() {
    setSaving(true);
    try {
      await onSave?.(draft);
      setEditing(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-2xl border border-border bg-card p-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/60 text-primary">
            <Icon className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {active && streaming && (
            <span className="flex gap-0.5">
              {[0, 1, 2].map((d) => (
                <motion.span
                  key={d}
                  className="h-1 w-1 rounded-full bg-primary"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                />
              ))}
            </span>
          )}
        </div>

        {!streaming && text && (
          <div className="flex items-center gap-1.5">
            {editable &&
              (editing ? (
                <>
                  <Button
                    size="sm"
                    variant="gradient"
                    onClick={save}
                    disabled={saving}
                  >
                    <Check className="h-4 w-4" /> Save
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-9 w-9"
                    onClick={() => setEditing(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setEditing(true)}
                >
                  <Pencil className="h-4 w-4" /> Edit
                </Button>
              ))}
            {!editing && <CopyButton value={text} />}
          </div>
        )}
      </div>

      {editing ? (
        <Textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="min-h-[200px] font-sans text-sm leading-relaxed"
        />
      ) : (
        <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">
          {text}
          {active && streaming && (
            <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-primary align-middle" />
          )}
        </div>
      )}
    </motion.div>
  );
}
