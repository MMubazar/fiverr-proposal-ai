"use client";

import { motion } from "framer-motion";
import { Bookmark, Eye, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { relativeTime, truncate, cn } from "@/lib/utils";
import type { Proposal } from "@/lib/types";

export function ProposalCard({
  proposal,
  onView,
  onToggleSaved,
  onDelete,
}: {
  proposal: Proposal;
  onView: () => void;
  onToggleSaved: () => void;
  onDelete: () => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.3 }}
      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold text-foreground">
            {proposal.jobTitle}
          </h3>
          <div className="mt-1.5 flex items-center gap-2">
            <Badge variant="outline">{proposal.platform}</Badge>
            <span className="text-xs text-muted-foreground">
              {relativeTime(proposal.createdAt)}
            </span>
          </div>
        </div>
        <button
          onClick={onToggleSaved}
          aria-label={proposal.saved ? "Unsave" : "Save"}
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border transition-colors hover:bg-accent",
            proposal.saved && "border-primary/40 bg-primary/10 text-primary",
          )}
        >
          <Bookmark
            className={cn("h-4 w-4", proposal.saved && "fill-current")}
          />
        </button>
      </div>

      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {truncate(proposal.proposal || proposal.jobDescription, 140)}
      </p>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-1.5 text-xs">
          <span className="font-semibold text-primary">{proposal.score}%</span>
          <span className="text-muted-foreground">win score</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Button variant="secondary" size="sm" onClick={onView}>
            <Eye className="h-4 w-4" /> View
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            aria-label="Delete"
            className="h-9 w-9 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
