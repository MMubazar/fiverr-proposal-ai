"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  FileText,
  Mail,
  MessageSquareReply,
  RotateCw,
  Sparkles,
  Wand2,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { SkillsInput } from "@/components/dashboard/generator/skills-input";
import {
  ThinkingIndicator,
} from "@/components/dashboard/generator/thinking-indicator";
import { ResultSection } from "@/components/dashboard/generator/result-section";
import { EmptyState } from "@/components/dashboard/empty-state";
import { streamGeneration, proposalsApi } from "@/lib/api";
import { useAuthStore } from "@/store/auth-store";
import { generateSchema, type GenerateValues } from "@/lib/validations";

const PLATFORMS = ["Fiverr", "Upwork", "Freelancer", "Toptal", "Contra", "Other"];
const TONES = [
  { value: "professional", label: "Professional" },
  { value: "friendly", label: "Friendly" },
  { value: "persuasive", label: "Persuasive" },
  { value: "concise", label: "Concise" },
  { value: "enthusiastic", label: "Enthusiastic" },
];

type Status = "idle" | "generating" | "done" | "error";
type Sections = { proposal: string; coverLetter: string; followUp: string };
const EMPTY: Sections = { proposal: "", coverLetter: "", followUp: "" };

export default function GeneratePage() {
  const fetchMe = useAuthStore((s) => s.fetchMe);

  const [skills, setSkills] = useState<string[]>([]);
  const [platform, setPlatform] = useState("Fiverr");
  const [tone, setTone] = useState("professional");

  const [status, setStatus] = useState<Status>("idle");
  const [sections, setSections] = useState<Sections>(EMPTY);
  const [activeKind, setActiveKind] = useState<keyof Sections | null>(null);
  const [thinkStep, setThinkStep] = useState(0);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [usingFallback, setUsingFallback] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<GenerateValues>({ resolver: zodResolver(generateSchema) });

  // Prefill from a template chosen on the Templates page.
  useEffect(() => {
    const raw = sessionStorage.getItem("fpa:template");
    if (!raw) return;
    sessionStorage.removeItem("fpa:template");
    try {
      const t = JSON.parse(raw);
      setValue("jobTitle", t.jobTitle ?? "");
      setValue("jobDescription", t.jobDescription ?? "");
      setSkills(t.skills ?? []);
      if (t.platform) setPlatform(t.platform);
      if (t.tone) setTone(t.tone);
      toast.success(`Loaded "${t.title}" template`);
    } catch {
      /* ignore */
    }
  }, [setValue]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function run(values: GenerateValues) {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setStatus("generating");
    setSections(EMPTY);
    setActiveKind(null);
    setThinkStep(0);
    setSavedId(null);

    await streamGeneration(
      { ...values, skills, platform, tone },
      {
        onMeta: (m) => {
          setUsingFallback(m.fallback);
          setThinkStep(1);
        },
        onSection: (s) => {
          const kind = s.kind as keyof Sections;
          setActiveKind(kind);
          setThinkStep(
            kind === "proposal" ? 2 : kind === "coverLetter" ? 2 : 3,
          );
        },
        onChunk: (c) => {
          const kind = c.kind as keyof Sections;
          setSections((prev) => ({ ...prev, [kind]: prev[kind] + c.text }));
        },
        onDone: async (d) => {
          setActiveKind(null);
          setThinkStep(3);
          setSavedId(d.id);
          setStatus("done");
          toast.success("Proposal generated & saved");
          fetchMe();
        },
        onError: (msg) => {
          setStatus("error");
          toast.error(msg);
        },
      },
      controller.signal,
    );
  }

  async function saveSection(field: keyof Sections, value: string) {
    setSections((prev) => ({ ...prev, [field]: value }));
    if (!savedId) return;
    try {
      await proposalsApi.update(savedId, { [field]: value });
      toast.success("Saved changes");
    } catch {
      toast.error("Could not save changes");
    }
  }

  const generating = status === "generating";

  return (
    <div>
      <PageHeader
        title="Proposal Generator"
        description="Paste a job, tune the details, and let AI craft your pitch."
      />

      <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
        {/* ── Input panel ── */}
        <form
          onSubmit={handleSubmit(run)}
          className="h-fit space-y-5 rounded-2xl border border-border bg-card p-6 lg:sticky lg:top-20"
        >
          <div className="space-y-1.5">
            <Label htmlFor="jobTitle">Job Title</Label>
            <Input
              id="jobTitle"
              placeholder="e.g. Build a Shopify store that converts"
              {...register("jobTitle")}
            />
            {errors.jobTitle && (
              <p className="text-xs text-destructive">
                {errors.jobTitle.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="jobDescription">Job Description</Label>
            <Textarea
              id="jobDescription"
              placeholder="Paste the full job post here…"
              className="min-h-[180px]"
              {...register("jobDescription")}
            />
            {errors.jobDescription && (
              <p className="text-xs text-destructive">
                {errors.jobDescription.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Your Skills</Label>
            <SkillsInput value={skills} onChange={setSkills} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Platform</Label>
              <Select value={platform} onValueChange={setPlatform}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PLATFORMS.map((p) => (
                    <SelectItem key={p} value={p}>
                      {p}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label>Tone</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TONES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button
            type="submit"
            variant="gradient"
            size="lg"
            className="w-full"
            disabled={generating}
          >
            {generating ? (
              <>
                <Sparkles className="h-4 w-4 animate-pulse" /> Generating…
              </>
            ) : status === "done" ? (
              <>
                <RotateCw className="h-4 w-4" /> Regenerate
              </>
            ) : (
              <>
                <Wand2 className="h-4 w-4" /> Generate Proposal
              </>
            )}
          </Button>
        </form>

        {/* ── Output panel ── */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <EmptyState
                  icon={Sparkles}
                  title="Your AI workspace"
                  description="Fill in the job details on the left and hit Generate. Your proposal, cover letter, and follow-up will appear here."
                />
              </motion.div>
            )}

            {generating && sections.proposal === "" && (
              <motion.div
                key="thinking"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <ThinkingIndicator step={thinkStep} />
              </motion.div>
            )}

            {(status === "done" ||
              (generating && sections.proposal !== "")) && (
              <motion.div
                key="results"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-4"
              >
                {usingFallback && (
                  <div className="flex items-start gap-2 rounded-xl border border-[hsl(var(--warning)/0.3)] bg-[hsl(var(--warning)/0.08)] p-3 text-xs text-[hsl(var(--warning))]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                    Demo mode: set a Gemini API key in the backend for live AI
                    generation.
                  </div>
                )}

                {status === "done" && (
                  <div className="flex items-center justify-between rounded-xl border border-border bg-card px-4 py-2.5">
                    <span className="text-sm text-muted-foreground">
                      Generated & saved to your history
                    </span>
                    <Badge variant="success">Complete</Badge>
                  </div>
                )}

                <ResultSection
                  icon={FileText}
                  title="Proposal"
                  text={sections.proposal}
                  streaming={generating}
                  active={activeKind === "proposal"}
                  editable={status === "done"}
                  onSave={(v) => saveSection("proposal", v)}
                />
                {(sections.coverLetter || activeKind === "coverLetter") && (
                  <ResultSection
                    icon={Mail}
                    title="Cover Letter"
                    text={sections.coverLetter}
                    streaming={generating}
                    active={activeKind === "coverLetter"}
                    editable={status === "done"}
                    onSave={(v) => saveSection("coverLetter", v)}
                    delay={0.05}
                  />
                )}
                {(sections.followUp || activeKind === "followUp") && (
                  <ResultSection
                    icon={MessageSquareReply}
                    title="Follow-Up Message"
                    text={sections.followUp}
                    streaming={generating}
                    active={activeKind === "followUp"}
                    editable={status === "done"}
                    onSave={(v) => saveSection("followUp", v)}
                    delay={0.1}
                  />
                )}
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                key="error"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <EmptyState
                  icon={Info}
                  title="Generation failed"
                  description="Something went wrong while generating. Please try again."
                />
                <Button
                  variant="secondary"
                  className="mt-3 w-full"
                  onClick={() => run(getValues())}
                >
                  <RotateCw className="h-4 w-4" /> Try again
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
