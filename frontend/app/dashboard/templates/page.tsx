"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Code,
  Palette,
  PenLine,
  Video,
  Smartphone,
  Headset,
  Megaphone,
  LayoutGrid,
  ArrowRight,
  LayoutTemplate,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/dashboard/empty-state";
import { templatesApi, apiError } from "@/lib/api";
import { staggerContainer, staggerItem } from "@/components/shared/reveal";
import type { Template } from "@/lib/types";

const ICONS: Record<string, LucideIcon> = {
  code: Code,
  palette: Palette,
  pen: PenLine,
  video: Video,
  smartphone: Smartphone,
  headset: Headset,
  megaphone: Megaphone,
  layout: LayoutGrid,
};

export default function TemplatesPage() {
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const list = await templatesApi.list();
        if (active) setTemplates(list);
      } catch (err) {
        toast.error(apiError(err, "Could not load templates"));
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  function use(t: Template) {
    sessionStorage.setItem("fpa:template", JSON.stringify(t));
    router.push("/dashboard/generate");
  }

  return (
    <div>
      <PageHeader
        title="Smart Templates"
        description="Battle-tested starting points. Pick one to prefill the generator."
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      ) : templates.length === 0 ? (
        <EmptyState
          icon={LayoutTemplate}
          title="No templates available"
          description="Templates will appear here once configured."
        />
      ) : (
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {templates.map((t) => {
            const Icon = ICONS[t.icon] ?? LayoutGrid;
            return (
              <motion.div
                key={t.id}
                variants={staggerItem}
                whileHover={{ y: -4 }}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-secondary/60 text-primary transition-colors group-hover:border-primary/40 group-hover:bg-primary/10">
                    <Icon className="h-5 w-5" />
                  </span>
                  <Badge variant="outline">{t.category}</Badge>
                </div>
                <h3 className="mt-4 font-semibold text-foreground">
                  {t.title}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                  {t.description}
                </p>
                <Button
                  variant="secondary"
                  className="mt-4 w-full group-hover:bg-secondary"
                  onClick={() => use(t)}
                >
                  Use template
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
