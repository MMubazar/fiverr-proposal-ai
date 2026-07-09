"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { SkillsInput } from "@/components/dashboard/generator/skills-input";
import { usersApi, apiError } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { initials, cn } from "@/lib/utils";
import type { Plan } from "@/lib/types";

const PLANS: { id: Plan; name: string; price: string; perks: string }[] = [
  { id: "free", name: "Free", price: "$0", perks: "15 proposals / month" },
  { id: "pro", name: "Pro", price: "$19", perks: "500 proposals / month" },
  { id: "agency", name: "Agency", price: "$49", perks: "Unlimited proposals" },
];

export default function SettingsPage() {
  const user = useAuthStore((s) => s.user);
  const setUser = useAuthStore((s) => s.setUser);

  const [name, setName] = useState("");
  const [headline, setHeadline] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [savingProfile, setSavingProfile] = useState(false);
  const [changingPlan, setChangingPlan] = useState<Plan | null>(null);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setHeadline(user.headline ?? "");
      setSkills(user.skills ?? []);
    }
  }, [user]);

  async function saveProfile() {
    setSavingProfile(true);
    try {
      const updated = await usersApi.update({ name, headline, skills });
      setUser(updated);
      toast.success("Profile updated");
    } catch (err) {
      toast.error(apiError(err, "Could not save profile"));
    } finally {
      setSavingProfile(false);
    }
  }

  async function changePlan(plan: Plan) {
    if (plan === user?.plan) return;
    setChangingPlan(plan);
    try {
      const updated = await usersApi.update({ plan });
      setUser(updated);
      toast.success(`Switched to ${plan} plan`);
    } catch (err) {
      toast.error(apiError(err, "Could not change plan"));
    } finally {
      setChangingPlan(null);
    }
  }

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your profile, defaults, and subscription."
      />

      <div className="space-y-5">
        {/* Profile */}
        <section className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-5 flex items-center gap-4">
            <Avatar className="h-14 w-14 text-base">
              <AvatarFallback>
                {user ? initials(user.name) : "?"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="font-semibold text-foreground">{user?.name}</h2>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="headline">Professional headline</Label>
              <Input
                id="headline"
                value={headline}
                placeholder="e.g. Senior Shopify Developer"
                onChange={(e) => setHeadline(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4 space-y-1.5">
            <Label>Default skills</Label>
            <SkillsInput
              value={skills}
              onChange={setSkills}
              placeholder="Add skills used to personalize your proposals"
            />
            <p className="text-xs text-muted-foreground">
              These are used automatically when you don&apos;t specify skills
              for a proposal.
            </p>
          </div>

          <div className="mt-5 flex justify-end">
            <Button
              variant="gradient"
              onClick={saveProfile}
              disabled={savingProfile}
            >
              {savingProfile ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Saving…
                </>
              ) : (
                "Save changes"
              )}
            </Button>
          </div>
        </section>

        {/* Subscription */}
        <section className="rounded-2xl border border-border bg-card p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-foreground">Subscription</h2>
              <p className="text-sm text-muted-foreground">
                Your current plan is{" "}
                <span className="capitalize text-foreground">
                  {user?.plan}
                </span>
                .
              </p>
            </div>
            <Badge variant="glass" className="capitalize">
              <Sparkles className="h-3 w-3 text-primary" /> {user?.plan}
            </Badge>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {PLANS.map((p) => {
              const current = user?.plan === p.id;
              return (
                <div
                  key={p.id}
                  className={cn(
                    "relative rounded-xl border p-5 transition-colors",
                    current
                      ? "border-primary/40 bg-primary/5"
                      : "border-border bg-secondary/20",
                  )}
                >
                  {current && (
                    <span className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Check className="h-3 w-3" />
                    </span>
                  )}
                  <h3 className="font-semibold text-foreground">{p.name}</h3>
                  <div className="mt-1 text-2xl font-semibold tracking-tight">
                    {p.price}
                    <span className="text-sm font-normal text-muted-foreground">
                      {p.id === "free" ? "" : "/mo"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.perks}
                  </p>
                  <Button
                    variant={current ? "secondary" : "gradient"}
                    size="sm"
                    className="mt-4 w-full"
                    disabled={current || changingPlan !== null}
                    onClick={() => changePlan(p.id)}
                  >
                    {changingPlan === p.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : current ? (
                      "Current plan"
                    ) : (
                      "Switch"
                    )}
                  </Button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
