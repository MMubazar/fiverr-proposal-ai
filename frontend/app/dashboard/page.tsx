"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bookmark,
  FileText,
  Gauge,
  Sparkles,
  Zap,
} from "lucide-react";
import { StatCard } from "@/components/dashboard/stat-card";
import { ActivityChart, PlatformChart } from "@/components/dashboard/charts";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { proposalsApi, apiError } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import type { DashboardStats, Proposal } from "@/lib/types";
import { relativeTime } from "@/lib/utils";
import { toast } from "sonner";

const PLAN_LIMIT: Record<string, number> = {
  free: 15,
  pro: 500,
  agency: 100000,
};

const PIE_COLORS = [
  "hsl(217 92% 60%)",
  "hsl(244 84% 66%)",
  "hsl(280 80% 64%)",
  "hsl(190 90% 55%)",
  "hsl(330 80% 62%)",
];

export default function DashboardHome() {
  const user = useAuthStore((s) => s.user);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recent, setRecent] = useState<Proposal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [s, list] = await Promise.all([
          proposalsApi.stats(),
          proposalsApi.list(),
        ]);
        if (!active) return;
        setStats(s);
        setRecent(list.slice(0, 5));
      } catch (err) {
        toast.error(apiError(err, "Could not load dashboard"));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const limit = PLAN_LIMIT[user?.plan ?? "free"];
  const usage = user?.monthlyUsage ?? 0;
  const firstName = user?.name?.split(" ")[0] ?? "there";

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${firstName} 👋`}
        description="Here's how your proposals are performing."
      >
        <Button asChild variant="gradient">
          <Link href="/dashboard/generate">
            <Sparkles className="h-4 w-4" /> New Proposal
          </Link>
        </Button>
      </PageHeader>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-2xl" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={FileText}
            label="Total Proposals"
            value={stats?.totalProposals ?? 0}
            hint="All time"
            delay={0}
          />
          <StatCard
            icon={Bookmark}
            label="Saved Proposals"
            value={stats?.savedProposals ?? 0}
            hint="Bookmarked"
            delay={0.06}
          />
          <StatCard
            icon={Zap}
            label="Usage This Month"
            value={usage}
            suffix={` / ${limit > 9999 ? "∞" : limit}`}
            hint={`${user?.plan ?? "free"} plan`}
            delay={0.12}
          />
          <StatCard
            icon={Gauge}
            label="Avg Success Score"
            value={stats?.avgScore ?? 0}
            suffix="%"
            hint="Across proposals"
            delay={0.18}
          />
        </div>
      )}

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-2xl border border-border bg-card p-5"
        >
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Activity</h3>
              <p className="text-xs text-muted-foreground">
                Proposals generated this week
              </p>
            </div>
            <Badge variant="glass">Last 7 days</Badge>
          </div>
          {loading ? (
            <Skeleton className="h-[240px] rounded-xl" />
          ) : (
            <ActivityChart data={stats?.activity ?? []} />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="rounded-2xl border border-border bg-card p-5"
        >
          <div className="mb-4">
            <h3 className="font-semibold text-foreground">Platforms</h3>
            <p className="text-xs text-muted-foreground">
              Where you&apos;re pitching
            </p>
          </div>
          {loading ? (
            <Skeleton className="h-[240px] rounded-xl" />
          ) : (
            <>
              <PlatformChart data={stats?.platforms ?? []} />
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                {(stats?.platforms ?? []).map((p, i) => (
                  <div
                    key={p.name}
                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        background: PIE_COLORS[i % PIE_COLORS.length],
                      }}
                    />
                    {p.name}
                  </div>
                ))}
              </div>
            </>
          )}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.32 }}
        className="mt-5 rounded-2xl border border-border bg-card p-5"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Recent proposals</h3>
          <Button asChild variant="ghost" size="sm">
            <Link href="/dashboard/history">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {loading ? (
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-14 rounded-xl" />
            ))}
          </div>
        ) : recent.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-sm text-muted-foreground">
              No proposals yet. Generate your first one to get started.
            </p>
            <Button asChild variant="gradient" size="sm" className="mt-4">
              <Link href="/dashboard/generate">
                <Sparkles className="h-4 w-4" /> Generate Proposal
              </Link>
            </Button>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {recent.map((p) => (
              <Link
                key={p.id}
                href="/dashboard/history"
                className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-accent/40 -mx-2 rounded-lg px-2"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-medium text-foreground">
                    {p.jobTitle}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {p.platform} · {relativeTime(p.createdAt)}
                  </div>
                </div>
                <Badge variant="outline">{p.score}%</Badge>
              </Link>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
