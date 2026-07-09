export type Plan = "free" | "pro" | "agency";

export interface User {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  avatarUrl?: string;
  headline?: string;
  skills: string[];
  proposalsGenerated: number;
  monthlyUsage: number;
  createdAt?: string;
}

export interface Proposal {
  id: string;
  jobTitle: string;
  jobDescription: string;
  skills: string[];
  platform: string;
  tone: string;
  proposal: string;
  coverLetter: string;
  followUp: string;
  saved: boolean;
  score: number;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProposals: number;
  savedProposals: number;
  avgScore: number;
  activity: { label: string; count: number }[];
  platforms: { name: string; value: number }[];
}

export interface Template {
  id: string;
  title: string;
  category: string;
  description: string;
  platform: string;
  tone: string;
  skills: string[];
  jobTitle: string;
  jobDescription: string;
  icon: string;
}

export type GenerationSection = "proposal" | "coverLetter" | "followUp";

export interface GenerateInput {
  jobTitle: string;
  jobDescription: string;
  skills?: string[];
  platform?: string;
  tone?: string;
}
