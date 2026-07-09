"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { History, Search } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { ProposalCard } from "@/components/dashboard/proposal-card";
import { ProposalViewDialog } from "@/components/dashboard/proposal-view-dialog";
import { EmptyState } from "@/components/dashboard/empty-state";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { proposalsApi, apiError } from "@/lib/api";
import type { Proposal } from "@/lib/types";

export default function HistoryPage() {
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "saved">("all");
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await proposalsApi.list();
        if (active) setProposals(list);
      } catch (err) {
        toast.error(apiError(err, "Could not load history"));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    return proposals.filter((p) => {
      if (filter === "saved" && !p.saved) return false;
      if (query && !p.jobTitle.toLowerCase().includes(query.toLowerCase()))
        return false;
      return true;
    });
  }, [proposals, filter, query]);

  function view(p: Proposal) {
    setSelected(p);
    setOpen(true);
  }

  async function toggleSaved(p: Proposal) {
    setProposals((prev) =>
      prev.map((x) => (x.id === p.id ? { ...x, saved: !x.saved } : x)),
    );
    try {
      await proposalsApi.toggleSaved(p.id);
    } catch {
      toast.error("Could not update");
      setProposals((prev) =>
        prev.map((x) => (x.id === p.id ? { ...x, saved: p.saved } : x)),
      );
    }
  }

  async function remove(p: Proposal) {
    setProposals((prev) => prev.filter((x) => x.id !== p.id));
    try {
      await proposalsApi.remove(p.id);
      toast.success("Proposal deleted");
    } catch {
      toast.error("Could not delete");
      setProposals((prev) => [p, ...prev]);
    }
  }

  return (
    <div>
      <PageHeader
        title="Proposal History"
        description="Every proposal you've generated, ready to reuse."
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search proposals…"
            className="w-full pl-10 sm:w-64"
          />
        </div>
      </PageHeader>

      <Tabs
        value={filter}
        onValueChange={(v) => setFilter(v as "all" | "saved")}
        className="mb-6"
      >
        <TabsList>
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="saved">Saved</TabsTrigger>
        </TabsList>
      </Tabs>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-2xl" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <EmptyState
          icon={History}
          title={
            query || filter === "saved"
              ? "No matching proposals"
              : "No proposals yet"
          }
          description={
            query || filter === "saved"
              ? "Try a different search or filter."
              : "Generate your first proposal to see it here."
          }
          actionLabel={
            query || filter === "saved" ? undefined : "Generate Proposal"
          }
          actionHref="/dashboard/generate"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {visible.map((p) => (
              <ProposalCard
                key={p.id}
                proposal={p}
                onView={() => view(p)}
                onToggleSaved={() => toggleSaved(p)}
                onDelete={() => remove(p)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <ProposalViewDialog
        proposal={selected}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}
