"use client";

import { FileText, Mail, MessageSquareReply } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { CopyButton } from "@/components/shared/copy-button";
import type { Proposal } from "@/lib/types";

function Section({ text }: { text: string }) {
  return (
    <div className="relative">
      <div className="mb-3 flex justify-end">
        <CopyButton value={text} />
      </div>
      <div className="max-h-[45vh] overflow-y-auto whitespace-pre-wrap rounded-xl border border-border bg-secondary/30 p-4 text-sm leading-relaxed text-foreground/90">
        {text || "—"}
      </div>
    </div>
  );
}

export function ProposalViewDialog({
  proposal,
  open,
  onOpenChange,
}: {
  proposal: Proposal | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!proposal) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge variant="outline">{proposal.platform}</Badge>
            <Badge>{proposal.score}% win score</Badge>
          </div>
          <DialogTitle className="pr-6 text-left">
            {proposal.jobTitle}
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="proposal">
          <TabsList className="w-full">
            <TabsTrigger value="proposal" className="flex-1">
              <FileText className="h-4 w-4" /> Proposal
            </TabsTrigger>
            <TabsTrigger value="cover" className="flex-1">
              <Mail className="h-4 w-4" /> Cover Letter
            </TabsTrigger>
            <TabsTrigger value="followup" className="flex-1">
              <MessageSquareReply className="h-4 w-4" /> Follow-Up
            </TabsTrigger>
          </TabsList>
          <TabsContent value="proposal">
            <Section text={proposal.proposal} />
          </TabsContent>
          <TabsContent value="cover">
            <Section text={proposal.coverLetter} />
          </TabsContent>
          <TabsContent value="followup">
            <Section text={proposal.followUp} />
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
